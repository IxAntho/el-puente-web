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
4. In **Authentication → Users**, use **Add user** to create the owner-approved account. Confirm the address after verifying ownership. Give the administrator credentials through the approved secure channel. In the development project's SQL editor, add the exact user UUID listed by Supabase Auth.

   ```sql
   insert into cms_private.administrators (user_id)
   values ('<authorized-user-uuid>');
   ```

   This is an owner operation. The app has no registration page, role editor or provider credential capable of creating administrator accounts. To revoke access, remove the UUID from the allowlist and revoke the user's sessions in Supabase Auth. Removing the row immediately blocks the database policies and subsequent app authorization.
5. Copy the project URL and **publishable key** from the project's **Connect** dialog. Set the following server environment values, using `.env.local` for local development. Keep Supabase management credentials and secret/service-role keys out of the application.

   ```dotenv
   SUPABASE_URL=https://<development-project-reference>.supabase.co
   SUPABASE_PUBLISHABLE_KEY=<publishable-key>
   EL_PUENTE_ADMIN_ORIGIN=http://localhost:3000
   ```

   `EL_PUENTE_ADMIN_ORIGIN` is the exact website origin, including the port when present. A hosted environment requires HTTPS. The project URL and older anon JWT keys from the local Supabase CLI are accepted. Privileged key types are rejected. The CMS activates once these environment values are loaded by the app. Changes to content then take effect without another deployment.
6. Run `npm run dev` and open `http://localhost:3000/admin`. Sign in with the authorized account. On first access, add the displayed TOTP setup key to an authenticator and verify the current six-digit code. Later sign-ins require a code from that enrolled authenticator. Choose **Cerrar sesión** at the end of work.

For a local Supabase project, run `supabase start` from the repository root. The checked-in config disables public registrations, enables TOTP and applies the migrations on a new instance. Use the local Studio or an authorized Auth Admin API client to create the test user, then run the allowlist insert on the local database. Use the local API origin and local anon key in the app configuration.

## Editorial workflow

1. Go to **Contenido → Crear contenido**, select the type and add the public title, description, approved image and display order. Entries with lower order numbers appear first. Only validated fields are saved. Admins select existing assets, including the approved crops for recommendation photographs.
2. Save the draft and open **Previsualizar borrador** to check the saved text and image. Editing a published entry leaves the previous public version in place until the new draft is explicitly published.
3. Enter the date the recommendation was checked. Add an expiration date when advice or an opportunity is time-sensitive. The expiration day is inclusive in Guatemala. For the seasonal guide, publish one entry per season. Edit its existing entry, archive it before publishing a replacement, or let a dated entry expire.
4. Select **Publicar borrador** to replace the public snapshot. Select **Archivar** to remove it. An archived entry can be edited or published again after its dates are reviewed. The overview reports whether a record is a draft, published, expired, archived, or has unpublished changes.

Prices, stock counts, cycles, commercial policies, official contact links, and brand settings are outside this editor. Catalog entries retain immutable public identifiers, including across title, order and photo changes. The quote page and API resolve a managed selection against currently published data. A disappeared product link opens the general quotation flow, and a submitted stale selection asks the visitor to reopen the form. Analytics still accepts approved catalog IDs and classifies WhatsApp activity as intent.

## Architecture and protection

- `cms_entries` holds the editable records. `cms_published` holds independent public snapshots. A successful publish or archive is atomic with its append-only audit entry. Revision checks reject a write based on an outdated editor.
- PostgreSQL grants anonymous users read access to current public snapshots only. Authenticated users need an administrator membership and an `aal2` claim to see drafts or audit records. Writes use dedicated RPCs with the same checks. Direct table writes and anonymous RPC calls are denied. The app uses only the publishable/anon key and the signed-in administrator's scoped session.
- The Next.js Proxy refreshes Supabase admin cookies before rendering. The app verifies the signed identity, checks the membership against the database and requires MFA independently for the dashboard, editor, preview and mutations. Cookies are HTTP-only, SameSite Strict, scoped to `/admin`, secure over HTTPS and cleared on logout. Admin responses use private no-store caching and no indexing. Public analytics is excluded from the panel.
- Admin actions require the explicitly configured same origin. Fields are validated in the app and constrained in PostgreSQL. Text is rendered as text, without arbitrary HTML. Audit entries record the actor UUID, operation, entry identifier and time. They contain no passwords, MFA codes, quote contents or financial data.
- The app limits login and MFA attempts by operation and hashed identity within each process. Supabase Auth also has provider-level limits. Configure a shared ingress limit for administrative actions before public activation on a multi-instance host. Verify HTTPS, trusted forwarded headers and session expiry on that host. The local process limiter does not coordinate replicas.
- Configured public reads run on each request and share only a request-local snapshot. Publication and archiving invalidate the affected website routes. RLS and the app both exclude expired snapshots. With a configured database outage, the site keeps its public shell and quote/contact routes while replacing managed records with neutral guidance. The bundled original entries are used only when Supabase is unconfigured, so a configured outage never restores withdrawn or expired content.

The repository supplies the migrations and setup instructions. A hosted Supabase project, owner account and production activation require separate authorization. No owner credentials or hosted resources are stored in the repository.

## Database regression check

Run the policy check against a disposable database with both migrations applied, as the database owner. Supply a provisioned test administrator's UUID and an authorized database connection through local environment variables. The test rolls back its changes.

```sh
psql "$CMS_TEST_DATABASE_URL" -v cms_admin_id="$CMS_TEST_ADMIN_ID" -f tests/cms-policies.sql
```
