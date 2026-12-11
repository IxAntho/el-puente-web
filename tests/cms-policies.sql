-- Run as the database owner on a disposable development project after both migrations.
-- Supply an existing authorized user's UUID with psql -v cms_admin_id='<uuid>'.
\set ON_ERROR_STOP on
begin;

select set_config('cms.test_admin_id', :'cms_admin_id', true) as cms_admin_id \gset

do $$
begin
  if not exists (select 1 from cms_private.administrators
    where user_id = current_setting('cms.test_admin_id')::uuid) then
    raise exception 'Use a provisioned test administrator';
  end if;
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
  json_build_object('sub', current_setting('cms.test_admin_id'), 'role', 'authenticated', 'aal', 'aal1')::text,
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
  json_build_object('sub', gen_random_uuid(), 'role', 'authenticated', 'aal', 'aal2')::text,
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
  json_build_object('sub', current_setting('cms.test_admin_id'), 'role', 'authenticated', 'aal', 'aal2')::text,
  true) as claims \gset
set local role authenticated;
do $$
declare
  item text;
  content jsonb := jsonb_build_object('kind', 'category', 'title', 'Draft verification',
    'description', 'Fixture used only inside this transaction.', 'image_key', 'shoes',
    'display_order', 1, 'verified_on', (now() at time zone 'America/Guatemala')::date);
begin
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

rollback;
