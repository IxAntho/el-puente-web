-- Run as the database owner on a disposable development project after all three migrations.
-- Supply an existing authorized user's UUID with psql -v cms_admin_id='<uuid>'.
\set ON_ERROR_STOP on
begin;

select set_config('cms.test_admin_id', :'cms_admin_id', true) as cms_admin_id \gset

-- The fixture simulates trusted request claims at the database boundary. The browser suite
-- separately verifies that Supabase issues these claims only after successful MFA.
select set_config('cms.test_server_key',
  replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), true) as local_key \gset
select set_config('cms.test_session', gen_random_uuid()::text, true) as local_session \gset
update cms_private.security_settings set admin_enabled = true,
  server_key_digest = encode(sha256(convert_to(current_setting('cms.test_server_key'), 'UTF8')), 'hex');
select set_config('request.headers', json_build_object('x-el-puente-cms-key', current_setting('cms.test_server_key'))::text, true) as private_headers \gset

do $$
declare
  admin_id uuid := current_setting('cms.test_admin_id')::uuid;
  factor_id uuid;
  live_id uuid := current_setting('cms.test_session')::uuid;
begin
  select approved_factor_id into factor_id from cms_private.administrators where user_id = admin_id;
  if factor_id is null then raise exception 'Use a provisioned test administrator with an approved factor'; end if;
  insert into auth.sessions (id, user_id, created_at, updated_at, factor_id, aal)
    values (live_id, admin_id, now(), now(), factor_id, 'aal2');
  insert into auth.mfa_amr_claims (id, session_id, authentication_method, created_at, updated_at)
    values (gen_random_uuid(), live_id, 'totp', now(), now());
end
$$;

set local role anon;
do $$
begin
  if not exists (select 1 from public.cms_published where id = 'shoes') then
    raise exception 'The anonymous reader cannot see the approved snapshot';
  end if;
  begin
    perform public.cms_save_content(null, null, '{}'::jsonb);
    raise exception 'Anonymous content write admitted';
  exception when insufficient_privilege then null;
  end;
  begin
    perform 1 from public.cms_entries;
    raise exception 'Anonymous draft read admitted';
  exception when insufficient_privilege then null;
  end;
end
$$;
reset role;

select set_config('request.jwt.claims',
  json_build_object('sub', current_setting('cms.test_admin_id'), 'role', 'authenticated', 'aal', 'aal1',
    'session_id', current_setting('cms.test_session'), 'exp', extract(epoch from now())::bigint + 300)::text,
  true) as claims \gset
set local role authenticated;
do $$
begin
  if not public.cms_is_administrator() or exists (select 1 from public.cms_entries) then
    raise exception 'An administrator without MFA should see no drafts';
  end if;
  begin
    perform public.cms_save_content(null, null, '{}'::jsonb);
    raise exception 'AAL1 content write admitted';
  exception when insufficient_privilege then null;
  end;
end
$$;
reset role;

select set_config('request.jwt.claims',
  json_build_object('sub', gen_random_uuid(), 'role', 'authenticated', 'aal', 'aal2',
    'session_id', current_setting('cms.test_session'), 'exp', extract(epoch from now())::bigint + 300)::text,
  true) as claims \gset
set local role authenticated;
do $$
begin
  if public.cms_is_administrator() or exists (select 1 from public.cms_entries) then
    raise exception 'MFA alone must not grant administrator access';
  end if;
  begin
    perform public.cms_set_publication('shoes', 1, 'archive');
    raise exception 'Non-administrator publication operation admitted';
  exception when insufficient_privilege then null;
  end;
end
$$;
reset role;

select set_config('request.jwt.claims',
  json_build_object('sub', current_setting('cms.test_admin_id'), 'role', 'authenticated', 'aal', 'aal2',
    'session_id', current_setting('cms.test_session'), 'exp', extract(epoch from now())::bigint + 300)::text,
  true) as claims \gset
set local role authenticated;
do $$
declare
  item text;
  content jsonb := jsonb_build_object('kind', 'category', 'title', 'Draft verification',
    'description', 'Fixture used only inside this transaction.', 'image_key', 'shoes',
    'display_order', 1, 'verified_on', (now() at time zone 'America/Guatemala')::date);
begin
  if public.cms_can_read_admin() then raise exception 'AAL2 was accepted before opening a session'; end if;
  if not public.cms_admin_session(true) then raise exception 'Fresh approved MFA rejected'; end if;
  perform set_config('request.headers', '{}', true);
  if public.cms_can_read_admin() or exists (select 1 from public.cms_entries) then
    raise exception 'Direct access without the server key was accepted';
  end if;
  begin
    perform public.cms_set_publication('shoes', 1, 'archive');
    raise exception 'Direct publication without the server key was accepted';
  exception when insufficient_privilege then null;
  end;
  perform set_config('request.headers', json_build_object('x-el-puente-cms-key', current_setting('cms.test_server_key'))::text, true);
  begin
    perform public.cms_save_content(null, null, content || jsonb_build_object('state', 'published'));
    raise exception 'Unexpected publication field was accepted';
  exception when invalid_parameter_value then null;
  end;
  item := public.cms_save_content(null, null, content);
  if exists (select 1 from public.cms_published where id = item) then
    raise exception 'The draft appeared publicly';
  end if;

  perform public.cms_set_publication(item, 1, 'publish');
  if not exists (select 1 from public.cms_published where id = item and title = 'Draft verification') then
    raise exception 'The published snapshot is missing';
  end if;
  begin
    update public.cms_entries set title = 'Direct edit' where id = item;
    raise exception 'Direct table edit admitted';
  exception when insufficient_privilege then null;
  end;
  begin
    perform public.cms_save_content(item, 1, content);
    raise exception 'A stale revision overwrite was accepted';
  exception when serialization_failure then null;
  end;
  perform public.cms_save_content(item, 2, jsonb_set(content, '{title}', '"Updated unapproved draft"'));
  if not exists (select 1 from public.cms_published where id = item and title = 'Draft verification') then
    raise exception 'Editing a published entry exposed its new draft';
  end if;
  perform public.cms_set_publication(item, 3, 'archive');
  if exists (select 1 from public.cms_published where id = item)
    or (select count(*) from public.cms_audit where entry_id = item) <> 4 then
    raise exception 'Archive or audit trail is inconsistent';
  end if;
end
$$;
reset role;

update auth.mfa_amr_claims set updated_at = now() - interval '6 minutes'
  where session_id = current_setting('cms.test_session')::uuid;
set local role authenticated;
do $$
begin
  if not public.cms_can_read_admin() then raise exception 'A normal session requires recent MFA'; end if;
  begin
    perform public.cms_set_publication('shoes', 1, 'archive');
    raise exception 'Archive with stale MFA accepted';
  exception when raise_exception then
    if sqlerrm <> 'Recent MFA required' then raise; end if;
  end;
end
$$;
reset role;

update cms_private.admin_activity set last_active = now() - interval '31 minutes'
  where session_id = current_setting('cms.test_session')::uuid;
set local role authenticated;
do $$
begin
  if public.cms_admin_session(false) then raise exception 'Expired inactivity accepted'; end if;
  if public.cms_admin_session(true) then raise exception 'Expired inactivity renewed without MFA'; end if;
end
$$;
reset role;

update auth.sessions set not_after = now() - interval '1 minute'
  where id = current_setting('cms.test_session')::uuid;
set local role authenticated;
do $$
begin
  if public.cms_is_administrator() then raise exception 'Expired Supabase session accepted'; end if;
end
$$;
reset role;
update auth.sessions set not_after = null where id = current_setting('cms.test_session')::uuid;

delete from auth.sessions where id = current_setting('cms.test_session')::uuid;
set local role authenticated;
do $$
begin
  if public.cms_is_administrator() then raise exception 'Revoked authentication session accepted'; end if;
end
$$;
reset role;

set local role anon;
do $$
declare
  i integer;
  bucket text := repeat('a', 64);
begin
  perform set_config('request.headers', '{}', true);
  begin
    perform public.cms_take_rate_limit('quote', bucket);
    raise exception 'Direct access to shared quotas accepted';
  exception when insufficient_privilege then null;
  end;
  perform set_config('request.headers', json_build_object('x-el-puente-cms-key', current_setting('cms.test_server_key'))::text, true);
  for i in 1..12 loop
    if public.cms_take_rate_limit('quote', bucket) <> 0 then raise exception 'Quote limited early'; end if;
  end loop;
  if public.cms_take_rate_limit('quote', bucket) <= 0 then raise exception 'Shared client limit failed'; end if;
end
$$;
reset role;

rollback;
