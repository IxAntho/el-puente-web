begin;

create table cms_private.security_settings (
  singleton boolean primary key default true check (singleton),
  admin_enabled boolean not null default false,
  server_key_digest text check (server_key_digest ~ '^[0-9a-f]{64}$')
);
insert into cms_private.security_settings default values;
alter table cms_private.security_settings enable row level security;

alter table cms_private.administrators
  add column approved_factor_id uuid unique references auth.mfa_factors(id) on delete set null;

create table cms_private.admin_activity (
  session_id uuid primary key references auth.sessions(id) on delete cascade,
  last_active timestamptz not null
);
alter table cms_private.admin_activity enable row level security;

create function cms_private.trusted_server() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from cms_private.security_settings
    where server_key_digest = encode(sha256(convert_to(
      nullif(current_setting('request.headers', true), '')::jsonb->>'x-el-puente-cms-key', 'UTF8'
    )), 'hex')
  )
$$;

create function cms_private.approved_factor() returns uuid
language sql stable security definer set search_path = ''
as $$
  select a.approved_factor_id
  from cms_private.administrators a
  join auth.mfa_factors f on f.id = a.approved_factor_id and f.user_id = a.user_id
  join auth.sessions s on s.user_id = a.user_id
    and s.id = (auth.jwt()->>'session_id')::uuid
  where a.user_id = (select auth.uid())
    and f.factor_type = 'totp' and f.status = 'verified'
    and (s.not_after is null or s.not_after > now())
    and s.created_at > now() - interval '8 hours'
    and (auth.jwt()->>'exp')::bigint > extract(epoch from now())
    and (select cms_private.trusted_server())
    and (select admin_enabled from cms_private.security_settings)
$$;

create or replace function public.cms_is_administrator() returns boolean
language sql stable security definer set search_path = ''
as $$
  select cms_private.approved_factor() is not null
$$;

create function public.cms_approved_factor() returns uuid
language sql stable security definer set search_path = ''
as $$
  select cms_private.approved_factor()
$$;

create function cms_private.live_mfa_session() returns uuid
language sql stable security definer set search_path = ''
as $$
  select s.id from auth.sessions s
  where s.id = (auth.jwt()->>'session_id')::uuid
    and s.aal = 'aal2' and (auth.jwt()->>'aal') = 'aal2'
    and s.factor_id = (select cms_private.approved_factor())
$$;

create function cms_private.fresh_mfa(session uuid, max_age interval) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from auth.mfa_amr_claims m where m.session_id = session
      and m.authentication_method = 'totp' and m.updated_at > now() - max_age
  )
$$;

create function public.cms_admin_session(renew boolean) returns boolean
language plpgsql security definer set search_path = ''
as $$
declare
  active_id uuid := cms_private.live_mfa_session();
begin
  if active_id is null then return false; end if;
  if renew then
    if not cms_private.fresh_mfa(active_id, interval '2 minutes') then return false; end if;
    insert into cms_private.admin_activity values (active_id, now())
    on conflict (session_id) do update set last_active = excluded.last_active;
    return true;
  end if;
  update cms_private.admin_activity
    set last_active = now()
    where session_id = active_id and last_active > now() - interval '30 minutes';
  return found;
end
$$;

create function public.cms_can_read_admin() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from cms_private.admin_activity
    where session_id = (select cms_private.live_mfa_session())
      and last_active > now() - interval '30 minutes'
  )
$$;

create function public.cms_close_admin_session() returns void
language sql volatile security definer set search_path = ''
as $$
  delete from cms_private.admin_activity
  where session_id = (auth.jwt()->>'session_id')::uuid
    and (select cms_private.trusted_server())
$$;

create policy cms_entries_live_session on public.cms_entries as restrictive for select to authenticated
using ((select public.cms_can_read_admin()));
create policy cms_audit_live_session on public.cms_audit as restrictive for select to authenticated
using ((select public.cms_can_read_admin()));

-- Keep the content transactions and remove direct access to their former public RPCs.
alter function public.cms_save_content(text, integer, jsonb) set schema cms_private;
alter function public.cms_set_publication(text, integer, text) set schema cms_private;
revoke all on function cms_private.cms_save_content(text, integer, jsonb),
  cms_private.cms_set_publication(text, integer, text) from public, anon, authenticated;

create function public.cms_save_content(entry_id text, expected_revision integer, content jsonb) returns text
language plpgsql security definer set search_path = ''
as $$
begin
  if not public.cms_admin_session(false) then
    raise exception 'Administrator session required' using errcode = '42501';
  end if;
  if pg_column_size(content) > 8192 or jsonb_typeof(content) <> 'object'
    or content - array['kind', 'slot', 'title', 'description', 'image_key', 'display_order', 'verified_on', 'expires_on'] <> '{}'::jsonb
  then
    raise exception 'Invalid content' using errcode = '22023';
  end if;
  return cms_private.cms_save_content(entry_id, expected_revision, content);
end
$$;

create function public.cms_set_publication(entry_id text, expected_revision integer, operation text) returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if not public.cms_admin_session(false) then
    raise exception 'Administrator session required' using errcode = '42501';
  end if;
  if not cms_private.fresh_mfa(cms_private.live_mfa_session(), interval '5 minutes') then
    raise exception 'Recent MFA required' using errcode = 'P0001';
  end if;
  perform cms_private.cms_set_publication(entry_id, expected_revision, operation);
end
$$;

create table cms_private.request_limits (
  operation text not null,
  bucket text not null,
  window_start timestamptz not null,
  attempts integer not null,
  primary key (operation, bucket, window_start)
);
create index request_limit_expiration on cms_private.request_limits (window_start);
alter table cms_private.request_limits enable row level security;

create function public.cms_take_rate_limit(operation text, identity_digest text) returns integer
language plpgsql volatile security definer set search_path = ''
as $$
declare
  period_seconds integer;
  overall_limit integer;
  identity_limit integer;
  bucket_start timestamptz;
  retry_after integer;
begin
  if not cms_private.trusted_server() then
    raise exception 'Trusted application required' using errcode = '42501';
  end if;

  case operation
    when 'quote' then period_seconds := 60; overall_limit := 90; identity_limit := 12;
    when 'login' then period_seconds := 900; overall_limit := 48; identity_limit := 8;
    when 'mfa' then period_seconds := 900; overall_limit := 48; identity_limit := 12;
    else raise exception 'Unknown limit' using errcode = '22023';
  end case;
  if identity_digest is not null and identity_digest !~ '^[0-9a-f]{64}$' then
    raise exception 'Invalid bucket' using errcode = '22023';
  end if;

  bucket_start := date_bin(make_interval(secs => period_seconds), now(), '2000-01-01 UTC');
  retry_after := greatest(1, ceil(extract(epoch from bucket_start + make_interval(secs => period_seconds) - now()))::integer);

  if random() < 0.01 then
    delete from cms_private.request_limits r where r.window_start < now() - interval '30 minutes';
  end if;

  insert into cms_private.request_limits as r values (operation, '', bucket_start, 1)
    on conflict on constraint request_limits_pkey do update set attempts = r.attempts + 1
    where r.attempts < overall_limit;
  if not found then return retry_after; end if;

  if identity_digest is not null then
    insert into cms_private.request_limits as r values (operation, identity_digest, bucket_start, 1)
      on conflict on constraint request_limits_pkey do update set attempts = r.attempts + 1
      where r.attempts < identity_limit;
    if not found then return retry_after; end if;
  end if;
  return 0;
end
$$;

revoke execute on all functions in schema cms_private from public, anon, authenticated;
revoke all on function public.cms_approved_factor(), public.cms_admin_session(boolean),
  public.cms_can_read_admin(), public.cms_close_admin_session(), public.cms_save_content(text, integer, jsonb),
  public.cms_set_publication(text, integer, text), public.cms_take_rate_limit(text, text)
  from public, anon, authenticated;
grant execute on function public.cms_approved_factor(), public.cms_admin_session(boolean),
  public.cms_can_read_admin(), public.cms_close_admin_session(), public.cms_save_content(text, integer, jsonb),
  public.cms_set_publication(text, integer, text) to authenticated;
grant execute on function public.cms_take_rate_limit(text, text) to anon, authenticated;

commit;
