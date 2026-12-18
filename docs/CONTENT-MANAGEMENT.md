# Content management

The Spanish admin panel at `/admin` manages discovery cards, curated recommendations, seasonal guidance and importation cycles. Supabase Auth provides password login and TOTP. PostgreSQL stores drafts, published snapshots and a basic audit trail. The site continues to treat product recommendations as availability inquiries.

## Configure the dedicated development project

The owner has configured the development Supabase project and verified the CMS workflow. Use these setup instructions when provisioning a fresh development environment. Apply the [importation cycles upgrade](./IMPORTATION-CYCLES.md#upgrade-the-existing-development-project) separately on an existing setup. [Verification results](#phase-042-verification)

1. In the Supabase dashboard, create a separate **el-puente-dev** project in a Free organization. Select East US (North Virginia) when available. Keep its database, accounts and secrets separate from any production project.
2. Under **Authentication → Sign In / Providers**, disable public sign-ups and anonymous sign-ins. Keep email/password sign-in available for accounts the owner creates. Enable TOTP enrollment and verification in the MFA settings. Under **Authentication → URL Configuration**, set the Site URL to `http://localhost:3000` and omit wildcard redirects. Confirm Auth rate limits and a JWT expiry of one hour or less. Set a minimum password length of 16 characters. Provision a unique, randomly generated administrator password from a password manager.
3. In **Authentication → Users**, create the administrator account after verifying the identity through a separate trusted channel. Use a controlled address and confirm its ownership before marking it as verified. Keep the owner account and authenticator setup in a private terminal. The setup script will ask for the project reference and the public `sb_publishable_…` key from **Connect**. Keep the database password and all account secrets on the owner's machine.

### Windows PowerShell

From a private checkout of `feature/backend-foundation`, with Node.js 22 or later installed, run these commands in Windows PowerShell 5.1 or newer. The release includes a native Windows ARM64 binary. The download is verified against the release checksum.

```powershell
git switch feature/backend-foundation
git pull --ff-only origin feature/backend-foundation
npm.cmd ci

$arch = if ((Get-CimInstance Win32_Processor | Select-Object -First 1).Architecture -eq 12) { 'arm64' } else { 'amd64' }
$release = 'https://github.com/supabase/cli/releases/download/v3.6.0'
$asset = "supabase_3.6.0_windows_$arch.zip"
$cliDir = Join-Path $env:TEMP ('el-puente-supabase-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $cliDir | Out-Null
$archive = Join-Path $cliDir $asset
$checksums = Join-Path $cliDir 'checksums.txt'
Invoke-WebRequest -UseBasicParsing -Uri "$release/$asset" -OutFile $archive
Invoke-WebRequest -UseBasicParsing -Uri "$release/checksums.txt" -OutFile $checksums
$hash = Get-Content $checksums | Where-Object { $_ -match ("^[a-f0-9]{64}\s+\*?" + [regex]::Escape($asset) + '$') }
if (!$hash -or (Get-FileHash $archive -Algorithm SHA256).Hash -ne ($hash -split '\s+')[0]) { throw 'Supabase CLI checksum mismatch.' }
Expand-Archive -LiteralPath $archive -DestinationPath $cliDir
$cli = (Get-ChildItem -LiteralPath $cliDir -Filter supabase.exe -File -Recurse | Select-Object -First 1).FullName

& $cli login
if ($LASTEXITCODE -ne 0) { throw 'Supabase login failed.' }
powershell.exe -NoProfile -File .\scripts\setup-supabase.ps1 -CliPath $cli
if ($LASTEXITCODE -ne 0) { throw 'CMS development setup did not complete.' }
npm.cmd run dev -- --hostname 127.0.0.1
```

Review the migration dry run before typing `APPLY`. The approved versions are:

| Version | Role |
| --- | --- |
| `20261211000100` | Creates the content schema, RLS, audit and editorial functions. |
| `20261211000200` | Seeds the 12 approved entries and their published snapshots. |
| `20261217000100` | Adds owner-approved TOTP binding, session checks, independent activation and shared rate counters. |
| `20261218000100` | Adds importation cycle drafts, snapshots and audit records without seeding dates. |

A fresh project should report 12 editorial records and 12 snapshots. A previously edited project can report different counts. The setup checks the public API and database permissions, creates or reuses the server key in `.env.local` and invokes `scripts/enroll-admin.mjs`. Approve the two UUIDs only after checking the account and the authenticator binding. PostgreSQL rechecks that the factor belongs to the account and is verified. It stores only the SHA-256 digest, then the script enables the loopback application. To set up migrations and public content before creating the Auth account, pass `-PrepareOnly` and rerun without the switch when the account is ready. Each database command targets the explicitly selected development reference.

Open [http://localhost:3000/admin](http://localhost:3000/admin). Sign in and confirm TOTP. Before publishing or archiving, use **Verificá tu autenticador** if the last check was more than five minutes ago. Sign out through **Cerrar sesión** and restart Next.js after changing local environment settings.

### Smoke test for a fresh development setup

- Check the four applied migrations and initial content in the development dashboard. Confirm public registration and anonymous sign-in are off, TOTP is enabled and the local checkout uses the development API endpoint. Keep production administrator access disabled.
- Sign in and sign out. With a disposable draft, select an approved image, change its order, set verification and expiration dates, and open the private preview. Publish and check the public view and its quote context, then archive. Verify the activity log and confirm the archived content is absent from the public site. Leave live analytics off.
- Keep `.env.local` private. The script refuses a different existing CMS target, an unexpected digest, a conflicting factor and a previously initialized database with the emergency switch off. Owner recovery and credential rotation are separate actions. [Security and recovery](./SECURITY.md#monitoring-and-response)

For a disposable local Supabase stack, run `supabase start` from the repository root. The checked-in configuration disables public registration and anonymous sign-ins and enables TOTP. Use the authorized local Studio to create the test account, and use the local API origin and publishable or anon key. Run enrollment with `node --env-file=.env.local scripts/enroll-admin.mjs`. The checked-in activation SQL requires the UUIDs of the verified account and factor, and the SHA-256 digest of the local server credential. Keep the app and database gates independent.

## Editorial workflow

1. Go to **Contenido → Crear contenido**, select the type and add the public title, description, approved image and display order. Entries with lower order numbers appear first. Only validated fields are saved. Admins select existing assets, including the approved crops for recommendation photographs.
2. Save the draft and open **Previsualizar borrador** to check the saved text and image. Editing a published entry leaves the previous public version in place until the new draft is explicitly published.
3. Enter the date the recommendation was checked. Add an expiration date when advice or an opportunity is time-sensitive. The expiration day is inclusive in Guatemala. For the seasonal guide, publish one entry per season. Edit its existing entry, archive it before publishing a replacement, or let a dated entry expire.
4. Select **Publicar borrador** to replace the public snapshot. Select **Archivar** to remove it. An archived entry can be edited or published again after its dates are reviewed. The overview reports whether a record is a draft, published, expired, archived, or has unpublished changes.

Prices, stock counts, commercial policies, official contact links and brand settings are outside the content editor. Use **Ciclos de importación** to manage shipping dates. [Cycle workflow](./IMPORTATION-CYCLES.md#editorial-workflow) Catalog entries retain immutable public identifiers, including across title, order and photo changes. The quote page and API resolve a managed selection against currently published data. A disappeared product link opens the general quotation flow, and a submitted stale selection asks the visitor to reopen the form. Analytics still accepts approved catalog IDs and classifies WhatsApp activity as intent.

## Architecture and protection

- `cms_entries` holds the editable records. `cms_published` holds independent public snapshots. A successful publish or archive is atomic with its append-only audit entry. Revision checks reject a write based on an outdated editor.
- Public snapshots are readable anonymously within their publication dates. Private reads and writes require the trusted server credential, an allowlisted identity, approved TOTP, and a live Supabase session. Direct table writes are denied. PostgreSQL checks inactivity, expiry and recent MFA before sensitive operations.
- The Next.js Proxy refreshes scoped cookies and sends the admin nonce policy. Pages and actions recheck authorization. Hosted access additionally requires a signed Cloudflare Access assertion for the same identity as Supabase. Admin responses use private no-store caching and no indexing and are excluded from analytics.
- Admin actions require the explicitly configured same origin. Fields are validated in the app and constrained in PostgreSQL. Audit entries record the actor UUID, operation, entry identifier and time.
- Login and MFA share PostgreSQL rate counters across application instances. Use provider and ingress limits in the intended hosted environment. [Operational controls](./SECURITY.md#owner-configuration-and-production-blockers)
- Configured public reads run on each request and share only a request-local snapshot. Publication and archiving invalidate the affected website routes. RLS and the app both exclude expired snapshots. With a configured database outage, the site keeps its public shell and quote/contact routes while replacing managed records with neutral guidance. The bundled original entries are used only when Supabase is unconfigured, so a configured outage never restores withdrawn or expired content.

The repository supplies the migrations and setup instructions. Keep owner credentials and project secrets in approved private storage. Production activation requires separate approval and verification. [Production gates](./ROADMAP.md#phase-07-mandatory-pre-launch-security-gates)

## Database regression check

Run the policy check against a disposable database with all migrations applied, as the database owner. Supply a provisioned test administrator's UUID and an authorized database connection through local environment variables. The test rolls back its changes.

```powershell
psql.exe -X "$env:CMS_TEST_DATABASE_URL" -W -v "cms_admin_id=$env:CMS_TEST_ADMIN_ID" -f .\tests\cms-policies.sql
```

Use the disposable database's connection URI without an embedded password and enter the password privately at the prompt. Use a session-capable connection and keep the CMS's app and database switches enabled for the disposable test.

## Phase 04.2 verification

The owner confirmed that the development Supabase project is configured and that administrator login, MFA, content creation, editing, previewing, publishing and archiving all passed in that environment.

The earlier disposable-stack and setup fixture checks covered the following workflows and controls.

| Check | Result |
| --- | --- |
| Fresh database | Rollback-only dry run followed by all three migrations in order. Verified 12 entries, 12 snapshots and the initially closed admin gate. |
| Owner enrollment and setup | Real TOTP enrollment and activation SQL passed on disposable services. Verified repeat activation and rejection of an unverified factor, a different digest and an emergency-disabled database. PowerShell setup passed fixture checks for repeat execution, project selection, migration consent and database preflight. |
| Editorial workflow | Chromium verified dashboard and logout, private preview, image selection, order, verification and expiry dates, draft edits, publishing, archiving, public updates, quotation context, WhatsApp handoff and the audit trail. The SQL suite rejected a stale revision. During a database API outage the admin denied entry while public contact and quotations remained available. |
| Security | Verified disabled registration and anonymous sign-in, password-only denial, private caching, cross-origin write rejection, session expiry and revocation, blocked direct writes, and a shared PostgreSQL quota across application instances. |

### Remaining development configuration checks

- Confirm the hosted migration ledger, initial seed and effective database grants and RLS on the development project. The disposable stack covered these separately.
- Confirm the hosted Auth policy values, including disabled public registration and anonymous sign-in, allowed redirect URLs, JWT expiry, password rules, and rate limits. Check session revocation and emergency shutdown settings in the development environment.
- Native Windows execution of the PowerShell setup remains unverified.

All production security gates are pending. [Roadmap](./ROADMAP.md#phase-07-mandatory-pre-launch-security-gates)
