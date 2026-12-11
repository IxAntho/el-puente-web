begin;

create schema if not exists cms_private;
revoke all on schema cms_private from public, anon, authenticated;

create table cms_private.administrators (
  user_id uuid primary key references auth.users(id) on delete cascade,
  added_at timestamptz not null default now()
);
alter table cms_private.administrators enable row level security;

create function public.cms_is_administrator() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from cms_private.administrators where user_id = (select auth.uid())
  )
$$;
revoke all on function public.cms_is_administrator() from public, anon, authenticated;
grant execute on function public.cms_is_administrator() to authenticated;

create table cms_private.approved_images (
  kind text not null check (kind in ('category', 'recommendation', 'season')),
  image_key text not null,
  primary key (kind, image_key)
);
alter table cms_private.approved_images enable row level security;

create table public.cms_entries (
  id text primary key check (id ~ '^[a-z0-9][a-z0-9-]{0,63}$'),
  kind text not null check (kind in ('category', 'recommendation', 'season')),
  slot text,
  title text not null check (char_length(btrim(title)) between 1 and 100 and title !~ '[<>[:cntrl:]]'),
  description text not null check (char_length(btrim(description)) between 1 and 700 and description !~ '[<>]'),
  image_key text not null,
  display_order integer not null check (display_order between 0 and 999),
  verified_on date,
  expires_on date,
  revision integer not null default 1 check (revision > 0),
  state text not null default 'draft' check (state in ('draft', 'published', 'archived')),
  updated_at timestamptz not null default now(),
  foreign key (kind, image_key) references cms_private.approved_images(kind, image_key),
  check ((kind = 'season' and slot is not null and slot in ('fall', 'winter', 'summer'))
    or (kind <> 'season' and slot is null)),
  check (expires_on is null or (verified_on is not null and expires_on >= verified_on))
);

create table public.cms_published (
  id text primary key references public.cms_entries(id),
  kind text not null,
  slot text,
  title text not null,
  description text not null,
  image_key text not null,
  display_order integer not null,
  verified_on date,
  expires_on date,
  revision integer not null,
  published_at timestamptz not null default now(),
  foreign key (kind, image_key) references cms_private.approved_images(kind, image_key)
);
create index cms_published_display on public.cms_published (display_order, id);
create unique index cms_published_one_per_season on public.cms_published (slot) where kind = 'season';

create table public.cms_audit (
  id bigint generated always as identity primary key,
  entry_id text not null references public.cms_entries(id),
  actor_id uuid not null,
  operation text not null check (operation in ('create', 'edit', 'publish', 'archive')),
  occurred_at timestamptz not null default now()
);

alter table public.cms_entries enable row level security;
alter table public.cms_published enable row level security;
alter table public.cms_audit enable row level security;
revoke all on public.cms_entries, public.cms_published, public.cms_audit from public, anon, authenticated;
grant select on public.cms_published to anon, authenticated;
grant select on public.cms_entries, public.cms_audit to authenticated;

create policy cms_entries_admin_read on public.cms_entries for select to authenticated
using ((select auth.jwt()->>'aal') = 'aal2' and (select public.cms_is_administrator()));
create policy cms_audit_admin_read on public.cms_audit for select to authenticated
using ((select auth.jwt()->>'aal') = 'aal2' and (select public.cms_is_administrator()));
create policy cms_current_public_read on public.cms_published for select to anon, authenticated
using (expires_on is null or expires_on >= (now() at time zone 'America/Guatemala')::date);

create function public.cms_save_content(entry_id text, expected_revision integer, content jsonb) returns text
language plpgsql security definer set search_path = ''
as $$
declare
  saved_id text;
  today date := (now() at time zone 'America/Guatemala')::date;
  verified date;
  expires date;
begin
  if not public.cms_is_administrator() or (select auth.jwt()->>'aal') is distinct from 'aal2' then
    raise exception 'Administrator MFA required' using errcode = '42501';
  end if;
  verified := nullif(content->>'verified_on', '')::date;
  expires := nullif(content->>'expires_on', '')::date;
  if verified > today then
    raise exception 'Invalid verification date' using errcode = '22023';
  end if;

  if entry_id is null and expected_revision is null then
    insert into public.cms_entries (id, kind, slot, title, description, image_key, display_order, verified_on, expires_on)
    values ('cms-' || gen_random_uuid()::text, content->>'kind', nullif(content->>'slot', ''),
      btrim(content->>'title'), btrim(content->>'description'), content->>'image_key',
      (content->>'display_order')::integer, verified, expires)
    returning id into saved_id;
  else
    update public.cms_entries e
    set slot = nullif(content->>'slot', ''), title = btrim(content->>'title'),
      description = btrim(content->>'description'), image_key = content->>'image_key',
      display_order = (content->>'display_order')::integer, verified_on = verified, expires_on = expires,
      state = case when e.state = 'archived' then 'draft' else e.state end,
      revision = e.revision + 1, updated_at = now()
    where e.id = entry_id and e.revision = expected_revision and e.kind = content->>'kind'
    returning e.id into saved_id;
  end if;
  if saved_id is null then
    raise exception 'Content changed' using errcode = '40001';
  end if;

  insert into public.cms_audit (entry_id, actor_id, operation)
  values (saved_id, (select auth.uid()), case when entry_id is null then 'create' else 'edit' end);
  return saved_id;
end
$$;

create function public.cms_set_publication(entry_id text, expected_revision integer, operation text) returns void
language plpgsql security definer set search_path = ''
as $$
declare
  entry public.cms_entries;
  today date := (now() at time zone 'America/Guatemala')::date;
begin
  if not public.cms_is_administrator() or (select auth.jwt()->>'aal') is distinct from 'aal2' then
    raise exception 'Administrator MFA required' using errcode = '42501';
  end if;
  select * into entry from public.cms_entries e
  where e.id = entry_id and e.revision = expected_revision for update;
  if not found then
    raise exception 'Content changed' using errcode = '40001';
  end if;

  if operation = 'publish' then
    if entry.verified_on is null or entry.verified_on > today or entry.expires_on < today then
      raise exception 'Invalid publication dates' using errcode = '22023';
    end if;

    -- Expired seasonal snapshots already fail RLS. Remove them so they cannot reserve a slot.
    if entry.kind = 'season' then
      delete from public.cms_published p where p.kind = 'season' and p.slot = entry.slot and p.expires_on < today;
    end if;

    insert into public.cms_published (id, kind, slot, title, description, image_key, display_order, verified_on, expires_on, revision)
    values (entry.id, entry.kind, entry.slot, entry.title, entry.description, entry.image_key,
      entry.display_order, entry.verified_on, entry.expires_on, entry.revision + 1)
    on conflict (id) do update set slot = excluded.slot, title = excluded.title,
      description = excluded.description, image_key = excluded.image_key, display_order = excluded.display_order,
      verified_on = excluded.verified_on, expires_on = excluded.expires_on, revision = excluded.revision,
      published_at = now();
  elsif operation = 'archive' then
    delete from public.cms_published p where p.id = entry.id;
  else
    raise exception 'Invalid publication operation' using errcode = '22023';
  end if;

  update public.cms_entries e set
    state = case when operation = 'publish' then 'published' else 'archived' end,
    revision = e.revision + 1, updated_at = now()
  where e.id = entry.id;

  insert into public.cms_audit (entry_id, actor_id, operation)
  values (entry.id, (select auth.uid()), operation);
end
$$;

revoke all on function public.cms_save_content(text, integer, jsonb),
  public.cms_set_publication(text, integer, text) from public, anon, authenticated;
grant execute on function public.cms_save_content(text, integer, jsonb),
  public.cms_set_publication(text, integer, text) to authenticated;

commit;
