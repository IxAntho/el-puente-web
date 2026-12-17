select
  (select count(*) from public.cms_entries) as entries,
  (select count(*) from public.cms_published) as snapshots,
  (select count(*) = 3 from supabase_migrations.schema_migrations
     where version in ('20261211000100', '20261211000200', '20261217000100')) as reviewed_migrations_applied,
  (select count(*) = 3 and bool_and(relrowsecurity) from pg_class
     where oid in ('public.cms_entries'::regclass, 'public.cms_published'::regclass,
                   'public.cms_audit'::regclass)) as cms_rls_enabled,
  has_table_privilege('anon', 'public.cms_published', 'SELECT') as public_snapshots_readable,
  not has_table_privilege('anon', 'public.cms_entries', 'SELECT') as drafts_private,
  not has_table_privilege('anon', 'public.cms_audit', 'SELECT') as audit_private,
  not has_table_privilege('authenticated', 'public.cms_entries', 'UPDATE') as direct_writes_blocked,
  not has_function_privilege('anon', 'public.cms_save_content(text, integer, jsonb)', 'EXECUTE') as anonymous_save_blocked,
  not has_function_privilege('anon', 'public.cms_set_publication(text, integer, text)', 'EXECUTE') as anonymous_publication_blocked;
