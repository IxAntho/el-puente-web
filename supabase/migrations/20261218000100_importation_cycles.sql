begin;

create table public.cms_import_cycles (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 100 and name !~ '[<>[:cntrl:]]'
    and name !~ U&'[\202A-\202E\2066-\2069]'),
  opens_on date not null,
  order_deadline date not null,
  ships_on date not null,
  arrives_on date not null,
  note text not null check (char_length(btrim(note, E' \n\t')) between 1 and 700 and note !~ '[<>]'
    and regexp_replace(note, E'[\n\t]', '', 'g') !~ '[[:cntrl:]]'
    and note !~ U&'[\202A-\202E\2066-\2069]'),
  status text not null check (status in ('upcoming', 'open', 'closed', 'in_transit', 'delivered')),
  revision integer not null default 1 check (revision > 0),
  published_revision integer,
  state text not null default 'draft' check (state in ('draft', 'published', 'archived')),
  check (opens_on >= date '0001-01-01' and arrives_on <= date '9999-12-31'
    and opens_on <= order_deadline and order_deadline <= ships_on and ships_on <= arrives_on),
  check ((state = 'published') = (published_revision is not null)),
  check (published_revision between 1 and revision)
);

create table cms_private.import_cycle_snapshots (
  id uuid primary key references public.cms_import_cycles(id),
  name text not null,
  opens_on date not null,
  order_deadline date not null,
  ships_on date not null,
  arrives_on date not null,
  note text not null,
  status text not null
);

create table public.cms_import_cycle_audit (
  id bigint generated always as identity primary key,
  cycle_id uuid not null references public.cms_import_cycles(id),
  actor_id uuid not null,
  operation text not null check (operation in ('create', 'edit', 'publish', 'archive')),
  occurred_at timestamptz not null default now()
);
create index cms_import_cycle_audit_history on public.cms_import_cycle_audit (cycle_id, id desc);

alter table public.cms_import_cycles enable row level security;
alter table public.cms_import_cycle_audit enable row level security;
alter table cms_private.import_cycle_snapshots enable row level security;
revoke all on public.cms_import_cycles, public.cms_import_cycle_audit, cms_private.import_cycle_snapshots
  from public, anon, authenticated, service_role;
grant select on public.cms_import_cycles, public.cms_import_cycle_audit to authenticated;
create policy import_cycles_admin_read on public.cms_import_cycles for select to authenticated
  using ((select public.cms_can_read_admin()));
create policy import_cycle_audit_admin_read on public.cms_import_cycle_audit for select to authenticated
  using ((select public.cms_can_read_admin()));

create function public.cms_save_import_cycle(cycle_id uuid, expected_revision integer, content jsonb)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare
  saved_id uuid;
  fields public.cms_import_cycles;
begin
  if not public.cms_admin_session(false) then
    raise exception 'Administrator session required' using errcode = '42501';
  end if;
  if content is null or jsonb_typeof(content) <> 'object' or pg_column_size(content) > 8192
  then
    raise exception 'Invalid cycle' using errcode = '22023';
  end if;
  if content - array['name', 'opens_on', 'order_deadline', 'ships_on', 'arrives_on', 'note', 'status'] <> '{}'::jsonb
    or (select count(*) from jsonb_each(content) as field where jsonb_typeof(field.value) = 'string') <> 7
    or (select count(*) from jsonb_each_text(content) as field
        where field.key in ('opens_on', 'order_deadline', 'ships_on', 'arrives_on')
          and field.value ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$') <> 4
    or (cycle_id is null) <> (expected_revision is null)
  then
    raise exception 'Invalid cycle' using errcode = '22023';
  end if;

  fields := jsonb_populate_record(null::public.cms_import_cycles, content);
  if cycle_id is null then
    insert into public.cms_import_cycles (name, opens_on, order_deadline, ships_on, arrives_on, note, status)
    values (btrim(fields.name), fields.opens_on, fields.order_deadline, fields.ships_on, fields.arrives_on,
      btrim(fields.note), fields.status)
    returning id into saved_id;
  else
    update public.cms_import_cycles c
    set name = btrim(fields.name), opens_on = fields.opens_on, order_deadline = fields.order_deadline,
      ships_on = fields.ships_on, arrives_on = fields.arrives_on, note = btrim(fields.note), status = fields.status,
      state = case when c.state = 'archived' then 'draft' else c.state end, revision = c.revision + 1
    where c.id = cycle_id and c.revision = expected_revision
    returning c.id into saved_id;
  end if;

  if saved_id is null then
    -- A stale editor must reload. Returning HTTP 409 avoids serialization retries in PostgREST.
    raise exception 'Cycle changed' using errcode = 'PT409';
  end if;
  insert into public.cms_import_cycle_audit (cycle_id, actor_id, operation)
    values (saved_id, (select auth.uid()), case when cycle_id is null then 'create' else 'edit' end);
  return saved_id;
end
$$;

create function public.cms_set_import_cycle_publication(cycle_id uuid, expected_revision integer, operation text)
returns void language plpgsql security definer set search_path = ''
as $$
declare
  entry public.cms_import_cycles;
begin
  if not public.cms_admin_session(false) then
    raise exception 'Administrator session required' using errcode = '42501';
  end if;
  if not cms_private.fresh_mfa(cms_private.live_mfa_session(), interval '5 minutes') then
    raise exception 'Recent MFA required' using errcode = 'P0001';
  end if;
  if operation is null or operation not in ('publish', 'archive') then
    raise exception 'Invalid publication operation' using errcode = '22023';
  end if;

  select * into entry from public.cms_import_cycles c
    where c.id = cycle_id and c.revision = expected_revision for update;
  if not found then
    raise exception 'Cycle changed' using errcode = 'PT409';
  end if;

  if operation = 'publish' then
    insert into cms_private.import_cycle_snapshots (id, name, opens_on, order_deadline, ships_on, arrives_on, note, status)
    values (entry.id, entry.name, entry.opens_on, entry.order_deadline, entry.ships_on, entry.arrives_on, entry.note, entry.status)
    on conflict (id) do update set name = excluded.name, opens_on = excluded.opens_on,
      order_deadline = excluded.order_deadline, ships_on = excluded.ships_on, arrives_on = excluded.arrives_on,
      note = excluded.note, status = excluded.status;
  else
    delete from cms_private.import_cycle_snapshots s where s.id = entry.id;
  end if;

  update public.cms_import_cycles c set revision = c.revision + 1,
    state = case when operation = 'publish' then 'published' else 'archived' end,
    published_revision = case when operation = 'publish' then c.revision + 1 end
    where c.id = entry.id;

  insert into public.cms_import_cycle_audit (cycle_id, actor_id, operation)
    values (entry.id, (select auth.uid()), operation);
end
$$;

create function public.cms_public_import_cycles()
returns table (
  name text, opens_on date, order_deadline date, ships_on date, arrives_on date,
  note text, status text, placement text
)
language sql stable security definer set search_path = ''
as $$
  with today as (
    select (statement_timestamp() at time zone 'America/Guatemala')::date as at_date
  ), schedule as (
    select s.*, t.at_date,
      case
        when s.status in ('upcoming', 'open') and s.order_deadline < t.at_date then 'closed'
        when s.status = 'open' and s.opens_on > t.at_date then 'upcoming'
        else s.status
      end as effective_status
    from cms_private.import_cycle_snapshots s cross join today t
  ),
  current_cycle as (
    select * from schedule
    where opens_on <= at_date and effective_status <> 'upcoming'
    order by (effective_status = 'open') desc, opens_on desc, order_deadline, id
    limit 1
  ),
  next_cycle as (
    select * from schedule
    where effective_status = 'upcoming'
    order by opens_on, order_deadline, id
    limit 1
  )
  select c.name, c.opens_on, c.order_deadline, c.ships_on, c.arrives_on, c.note, c.effective_status, 'current'
    from current_cycle c
  union all
  select n.name, n.opens_on, n.order_deadline, n.ships_on, n.arrives_on, n.note, n.effective_status, 'next'
    from next_cycle n
  order by 8
$$;

revoke all on function public.cms_save_import_cycle(uuid, integer, jsonb),
  public.cms_set_import_cycle_publication(uuid, integer, text), public.cms_public_import_cycles()
  from public, anon, authenticated, service_role;
grant execute on function public.cms_save_import_cycle(uuid, integer, jsonb),
  public.cms_set_import_cycle_publication(uuid, integer, text) to authenticated;
grant execute on function public.cms_public_import_cycles() to anon, authenticated;

commit;
