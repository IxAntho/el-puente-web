-- Run as the database owner on a disposable database with no cycles and a provisioned test administrator.
\set ON_ERROR_STOP on
begin;

select set_config('cms.test_admin_id', :'cms_admin_id', true),
  set_config('cms.test_session', gen_random_uuid()::text, true),
  set_config('cms.test_server_key', replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), true) \gset

update cms_private.security_settings set admin_enabled = true,
  server_key_digest = encode(sha256(convert_to(current_setting('cms.test_server_key'), 'UTF8')), 'hex');
select set_config('request.headers', json_build_object(
  'x-el-puente-cms-key', current_setting('cms.test_server_key'))::text, true) \gset

insert into auth.sessions (id, user_id, created_at, updated_at, factor_id, aal)
  select current_setting('cms.test_session')::uuid, user_id, now(), now(), approved_factor_id, 'aal2'
  from cms_private.administrators where user_id = current_setting('cms.test_admin_id')::uuid;
insert into auth.mfa_amr_claims (id, session_id, authentication_method, created_at, updated_at)
  values (gen_random_uuid(), current_setting('cms.test_session')::uuid, 'totp', now(), now());

set local role anon;
do $$
begin
  if exists (select 1 from public.cms_public_import_cycles()) then
    raise exception 'Expected empty public cycle feed in the test database';
  end if;
  if has_table_privilege('public.cms_import_cycles', 'SELECT')
    or has_table_privilege('public.cms_import_cycle_audit', 'SELECT')
    or has_function_privilege('public.cms_save_import_cycle(uuid, integer, jsonb)', 'EXECUTE')
    or has_function_privilege('public.cms_set_import_cycle_publication(uuid, integer, text)', 'EXECUTE')
  then
    raise exception 'Anonymous role has access to protected cycle data or operations';
  end if;
end
$$;
reset role;

select set_config('request.jwt.claims', json_build_object('sub', current_setting('cms.test_admin_id'),
  'role', 'authenticated', 'aal', 'aal1', 'session_id', current_setting('cms.test_session'),
  'exp', extract(epoch from now())::bigint + 300)::text, true) \gset
set local role authenticated;
do $$
begin
  begin
    perform public.cms_save_import_cycle(null, null, '{}'::jsonb);
    raise exception 'Password-only cycle write accepted';
  exception when insufficient_privilege then null;
  end;
end
$$;
reset role;

select set_config('request.jwt.claims', jsonb_set(current_setting('request.jwt.claims')::jsonb,
  '{aal}', '"aal2"')::text, true) \gset
set local role authenticated;
do $$
declare
  today date := (statement_timestamp() at time zone 'America/Guatemala')::date;
  payload jsonb := jsonb_build_object('name', 'Caja de prueba abierta', 'opens_on', today - 2,
    'order_deadline', today, 'ships_on', today + 1, 'arrives_on', today + 4,
    'note', 'Nota pública de prueba', 'status', 'open');
  cycle uuid;
  expired uuid;
  upcoming uuid;
begin
  if not public.cms_admin_session(true) then raise exception 'Expected an approved active MFA session'; end if;
  begin
    perform public.cms_save_import_cycle(null, null, payload || jsonb_build_object('private_field', 'fixture'));
    raise exception 'Extra fields accepted';
  exception when invalid_parameter_value then null;
  end;
  begin
    perform public.cms_save_import_cycle(null, null, payload || jsonb_build_object('arrives_on', today - 1));
    raise exception 'Out-of-order shipment dates accepted';
  exception when check_violation then null;
  end;
  begin
    perform public.cms_save_import_cycle(null, null, payload || jsonb_build_object('order_deadline', '2026-02-30'));
    raise exception 'Impossible calendar date accepted';
  exception when datetime_field_overflow then null;
  end;
  begin
    perform public.cms_save_import_cycle(null, null, payload || jsonb_build_object('note', '<b>Etiqueta de prueba</b>'));
    raise exception 'Markup in a cycle note accepted';
  exception when check_violation then null;
  end;

  cycle := public.cms_save_import_cycle(null, null, payload);
  perform set_config('cms.test_cycle', cycle::text, true);
  if not exists (select 1 from public.cms_import_cycles where id = cycle and state = 'draft')
    or exists (select 1 from public.cms_public_import_cycles())
  then
    raise exception 'Draft is missing or visible in the public feed';
  end if;
  begin
    update public.cms_import_cycles set status = 'delivered' where id = cycle;
    raise exception 'Direct cycle update accepted';
  exception when insufficient_privilege then null;
  end;

  perform set_config('request.headers', '{}', true);
  if exists (select 1 from public.cms_import_cycles) or exists (select 1 from public.cms_import_cycle_audit) then
    raise exception 'Private cycle rows visible without the trusted server';
  end if;
  begin
    perform public.cms_set_import_cycle_publication(cycle, 1, 'publish');
    raise exception 'Direct publication accepted without the trusted server';
  exception when insufficient_privilege then null;
  end;
  perform set_config('request.headers', json_build_object(
    'x-el-puente-cms-key', current_setting('cms.test_server_key'))::text, true);

  perform public.cms_set_import_cycle_publication(cycle, 1, 'publish');
  if not exists (select 1 from public.cms_public_import_cycles()
    where name = 'Caja de prueba abierta' and status = 'open' and placement = 'current')
  then
    raise exception 'The inclusive Guatemala deadline should still show open';
  end if;

  perform public.cms_save_import_cycle(cycle, 2, payload || jsonb_build_object('note', 'Nota revisada', 'status', 'in_transit'));
  if exists (select 1 from public.cms_public_import_cycles() where note = 'Nota revisada') then
    raise exception 'Draft changes leaked into the publication';
  end if;
  begin
    perform public.cms_save_import_cycle(cycle, 2, payload);
    raise exception 'Stale edit accepted';
  exception when sqlstate 'PT409' then null;
  end;
  begin
    perform public.cms_set_import_cycle_publication(cycle, 2, 'archive');
    raise exception 'Stale archive accepted';
  exception when sqlstate 'PT409' then null;
  end;
  perform public.cms_set_import_cycle_publication(cycle, 3, 'publish');
  if not exists (select 1 from public.cms_public_import_cycles() where note = 'Nota revisada' and status = 'in_transit') then
    raise exception 'Explicit transit status or latest published version missing';
  end if;

  expired := public.cms_save_import_cycle(null, null, payload || jsonb_build_object('name', 'Caja vencida',
    'opens_on', today - 4, 'order_deadline', today - 1));
  upcoming := public.cms_save_import_cycle(null, null, payload || jsonb_build_object('name', 'Caja siguiente',
    'opens_on', today + 3, 'order_deadline', today + 6, 'ships_on', today + 7, 'arrives_on', today + 9));
  perform public.cms_set_import_cycle_publication(expired, 1, 'publish');
  perform public.cms_set_import_cycle_publication(upcoming, 1, 'publish');
  if (select count(*) from public.cms_public_import_cycles()) <> 2
    or not exists (select 1 from public.cms_public_import_cycles()
      where placement = 'next' and name = 'Caja siguiente' and status = 'upcoming')
  then
    raise exception 'Expected the current and next cycles with future opening protected';
  end if;

  perform public.cms_set_import_cycle_publication(cycle, 4, 'archive');
  if not exists (select 1 from public.cms_public_import_cycles()
    where placement = 'current' and name = 'Caja vencida' and status = 'closed')
    or exists (select 1 from public.cms_public_import_cycles() where name = 'Caja de prueba abierta')
  then
    raise exception 'Expired deadline or archive was not reflected in the public feed';
  end if;
  if (select array_agg(operation order by id) from public.cms_import_cycle_audit
        where cycle_id = cycle and actor_id = current_setting('cms.test_admin_id')::uuid)
    is distinct from array['create', 'publish', 'edit', 'publish', 'archive']
  then
    raise exception 'Incomplete cycle audit history';
  end if;
end
$$;
reset role;

-- Expire the step-up while retaining the active session.
update auth.mfa_amr_claims set updated_at = now() - interval '6 minutes'
  where session_id = current_setting('cms.test_session')::uuid and authentication_method = 'totp';
set local role authenticated;
do $$
begin
  if not public.cms_can_read_admin() then raise exception 'The active session should still allow editorial reads'; end if;
  begin
    perform public.cms_set_import_cycle_publication(current_setting('cms.test_cycle')::uuid, 5, 'publish');
    raise exception 'Stale MFA publication accepted' using errcode = 'XX000';
  exception when raise_exception then null;
  end;
end
$$;
reset role;

set local role anon;
do $$
begin
  if (select count(*) from public.cms_public_import_cycles()) <> 2
    or exists (select 1 from public.cms_public_import_cycles() p
      where to_jsonb(p) - array['name', 'opens_on', 'order_deadline', 'ships_on', 'arrives_on', 'note', 'status', 'placement'] <> '{}'::jsonb)
  then
    raise exception 'The anonymous feed must contain only published customer-facing fields';
  end if;
end
$$;
reset role;
rollback;
