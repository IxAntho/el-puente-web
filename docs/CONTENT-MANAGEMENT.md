# Content management

The Spanish admin panel at `/admin` manages discovery cards, curated recommendations and seasonal guidance. Supabase Auth provides password login and TOTP. PostgreSQL stores drafts, published snapshots and a basic audit trail. The site continues to treat product recommendations as availability inquiries.

## Connect a Supabase development project

1. Create a dedicated development project in the Supabase dashboard. Keep the development project, owner access and website environment variables separate from production.
2. Under **Authentication → Sign In / Providers**, disable public sign-ups and anonymous sign-ins. Leave email/password sign-in available for accounts the owner creates. Enable TOTP enrollment and verification in the MFA settings. Set **Authentication → URL Configuration** to the authorized development website. Use the Supabase Auth rate limits and review the configured JWT expiry.
3. Install the [Supabase CLI](https://supabase.com/docs/guides/local-development/cli/getting-started). From the repository root, authenticate the CLI and connect it to the **development** project. Check the project reference and reviewed migration list before applying the migrations.

   ```sh
   supabase login
   supabase link --project-ref <development-project-reference>
   supabase db push --dry-run
   supabase db push
   ```

   The first migration creates the roles boundary, content tables, policies and operations. The second seeds the 12 approved entries with their existing identifiers, order and photographs. The initial evergreen entries carry neither invented verification dates nor expiration dates.
4. In **Authentication → Users**, create the account after verifying the identity through a separate trusted channel. Keep the account outside the CMS allowlist until its authenticator has been verified. On a private terminal with the project's publishable configuration, run `node --env-file=.env.local scripts/enroll-admin.mjs`. Enter the account credentials, configure the authenticator if needed and verify its six-digit code. The script returns the user and factor UUIDs. The owner confirms both identifiers in the authorized setup session and records them in the development SQL editor.

   ```sql
   insert into cms_private.administrators (user_id, approved_factor_id)
   values ('<authorized-user-uuid>', '<verified-factor-uuid>')
   on conflict (user_id) do update set approved_factor_id = excluded.approved_factor_id;
   ```

   To revoke a user, remove the membership row and revoke their Supabase sessions and gateway access. For recovery, keep the user unlisted while verifying identity, replacing the credentials and factor, and confirming the new identifiers.
5. Set the development configuration from the project's **Connect** dialog. Use the publishable key and a separate random 64-character hexadecimal CMS server secret. Keep the server secret in `.env.local` or the hosting secret manager and store only the SHA-256 hex digest in the SQL editor.

   ```dotenv
   SUPABASE_URL=https://<development-project-reference>.supabase.co
   SUPABASE_PUBLISHABLE_KEY=<publishable-key>
   EL_PUENTE_ADMIN_ORIGIN=http://localhost:3000
   EL_PUENTE_ADMIN_ENABLED=1
   EL_PUENTE_CMS_SERVER_KEY=<random-64-character-hex-secret>
   ```

   ```sql
   update cms_private.security_settings
   set server_key_digest = '<sha256-hex-digest>', admin_enabled = true;
   ```

   Use the same configuration for build and start. The frontend reads published content when the database is configured. The two admin switches are independent. Hosted admin access also requires the HTTPS gateway configuration and verification described in [Security](./SECURITY.md#owner-configuration-and-production-blockers).
6. Run `npm run dev` and open `http://localhost:3000/admin`. Sign in with the approved credentials and authenticator. Use **Verificá tu autenticador** before publishing or archiving if the last check was more than five minutes ago. Choose **Cerrar sesión** at the end of work.

For local Supabase, run `supabase start` from the repository root. The checked-in configuration disables public registration and enables TOTP. Use the local Studio or an authorized Auth Admin API client to create the test identity, then follow the private enrollment and allowlist process above. Use the local API origin and local anon key in the app configuration.

## Editorial workflow

1. Go to **Contenido → Crear contenido**, select the type and add the public title, description, approved image and display order. Entries with lower order numbers appear first. Only validated fields are saved. Admins select existing assets, including the approved crops for recommendation photographs.
2. Save the draft and open **Previsualizar borrador** to check the saved text and image. Editing a published entry leaves the previous public version in place until the new draft is explicitly published.
3. Enter the date the recommendation was checked. Add an expiration date when advice or an opportunity is time-sensitive. The expiration day is inclusive in Guatemala. For the seasonal guide, publish one entry per season. Edit its existing entry, archive it before publishing a replacement, or let a dated entry expire.
4. Select **Publicar borrador** to replace the public snapshot. Select **Archivar** to remove it. An archived entry can be edited or published again after its dates are reviewed. The overview reports whether a record is a draft, published, expired, archived, or has unpublished changes.

Prices, stock counts, cycles, commercial policies, official contact links, and brand settings are outside this editor. Catalog entries retain immutable public identifiers, including across title, order and photo changes. The quote page and API resolve a managed selection against currently published data. A disappeared product link opens the general quotation flow, and a submitted stale selection asks the visitor to reopen the form. Analytics still accepts approved catalog IDs and classifies WhatsApp activity as intent.

## Architecture and protection

- `cms_entries` holds the editable records. `cms_published` holds independent public snapshots. A successful publish or archive is atomic with its append-only audit entry. Revision checks reject a write based on an outdated editor.
- Public snapshots are readable anonymously within their publication dates. Private reads and writes require the trusted server credential, an allowlisted identity, approved TOTP, and a live Supabase session. Direct table writes are denied. PostgreSQL checks inactivity, expiry and recent MFA before sensitive operations.
- The Next.js Proxy refreshes scoped cookies and sends the admin nonce policy. Pages and actions recheck authorization. Hosted access additionally requires a signed Cloudflare Access assertion for the same identity as Supabase. Admin responses use private no-store caching and no indexing and are excluded from analytics.
- Admin actions require the explicitly configured same origin. Fields are validated in the app and constrained in PostgreSQL. Audit entries record the actor UUID, operation, entry identifier and time.
- Login and MFA share PostgreSQL rate counters across application instances. Use provider and ingress limits in the intended hosted environment. [Operational controls](./SECURITY.md#owner-configuration-and-production-blockers)
- Configured public reads run on each request and share only a request-local snapshot. Publication and archiving invalidate the affected website routes. RLS and the app both exclude expired snapshots. With a configured database outage, the site keeps its public shell and quote/contact routes while replacing managed records with neutral guidance. The bundled original entries are used only when Supabase is unconfigured, so a configured outage never restores withdrawn or expired content.

The repository supplies the migrations and setup instructions. A hosted Supabase project, owner account and production activation require separate authorization. No owner credentials or hosted resources are stored in the repository.

## Database regression check

Run the policy check against a disposable database with all migrations applied, as the database owner. Supply a provisioned test administrator's UUID and an authorized database connection through local environment variables. The test rolls back its changes.

```sh
psql "$CMS_TEST_DATABASE_URL" -v cms_admin_id="$CMS_TEST_ADMIN_ID" -f tests/cms-policies.sql
```
