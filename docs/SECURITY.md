# El Puente security hardening

Reviewed against the OWASP Top 10:2025, the OWASP ASVS 5.0 Level 2 controls applicable to this application, and the OWASP API Security Top 10:2023. This is a repository and disposable-environment assessment. Hosting controls, Supabase tenant configuration, and external identity policies require verification on the intended infrastructure. [OWASP Top 10](https://owasp.org/Top10/2025/) · [ASVS](https://owasp.org/www-project-application-security-verification-standard/) · [API Security Top 10](https://owasp.org/API-Security/editions/2023/en/0x11-t10/)

## Threat model

- Internet clients can reach public pages, quote requests, public Supabase snapshots, and published deployment aliases. Expect arbitrary submissions, high traffic, malicious URLs, and forged forwarding headers.
- Passwords, administrator cookies, gateway assertions, and API keys can be stolen. Privileged content and audit access must survive the loss of any one ordinary client credential. Supabase owners and operators of the application host and the gateway are trusted administrative parties.
- The application processes quotations in memory for manual WhatsApp handoff. Admin storage contains editorial content and actor UUIDs. Operational logs must exclude request bodies, quote URLs and content, credentials, MFA material, cookies, and private forwarding headers.
- Production assets and CI receive public repository history and pinned dependencies. A compromised source account, CI action, or dependency can bypass application-level controls.

## Findings and corrections

| Severity | Finding | Status |
| --- | --- | --- |
| High | Next.js 16.5.0 was inside all eight December 15 advisory ranges, including high-severity Server Action, build-artifact, image optimization, and streaming route findings. | Upgraded Next.js and its ESLint configuration to 16.5.3. The advisories identify 16.5.2 as the minimum fixed 16.x version. |
| High | A password-only administrator could enroll a first authenticator. Controller-only checks could also be bypassed by a sufficiently privileged Supabase token presented directly to PostgREST. | Removed application self-enrollment. PostgreSQL binds privileged access to the owner-approved TOTP factor, a live matching Auth session, a recent activity record and a server credential scoped to CMS requests. |
| High | Preview aliases and direct origins needed an independently enforced admin boundary. | Implemented exact-origin and host checks and signed Cloudflare Access verification on hosted requests. The gateway assertion and Supabase identity must identify the same email. Supabase and application authorization remain separate. The hosted gateway and alternate-origin denial remain unverified. |
| High | Original media metadata and an earlier internal rule remain reachable through historical Git objects. | Keep approved replacements in deployment artifacts. Obtain the owner's containment decision for existing branches, retained GitHub refs, forks, clones and caches. Coordinate a separate visibility or history change only with approval. [Historical assessment](./FRONTEND-READINESS.md#historical-exposure-and-containment) |
| Medium | Admin authorization needed expiry controls and step-up authentication. | PostgreSQL checks the live Supabase session and signed token expiry, enforces an eight-hour maximum and a 30-minute inactivity limit, and requires TOTP in the previous five minutes for publication and archiving. Login creates a fresh provider session. Logout closes the app activity record and revokes the provider session when reachable. |
| Medium | Admin bootstrap scripts shared the public site's inline-script policy. | Admin documents carry per-request nonces, private no-store response headers, frame denial and no indexing. Admin styles still allow inline styles for responsive images. Static public pages retain their inline bootstrap policy. HSTS is set on configured public production deployments. |
| Medium | Process-local limits did not coordinate replicas. | Login and MFA use shared PostgreSQL counters with keyed identity digests and an aggregate cap. Quote requests retain local limits and can also use a shared counter. Production ingress and provider-level limits still need configuration. |
| Medium | Mutations needed tighter payload and origin checks. | Admin actions recheck origin, gateway and session. Actions have a 32 KiB body limit. Quote JSON keeps its 12 KiB and five-second read bounds. Repeated action fields and ambiguous legacy quote selectors are rejected or discarded. Legacy redirects use a configured or loopback origin and retain approved context only. |
| Low | Routine secret and dependency checks depended on manual runs. | Added least-privilege CI with a checksummed Gitleaks release, pinned action commits, locked installs, npm audit, lint, type checking, production builds, and quotation and WhatsApp regressions. Dependabot prepares weekly updates. |

Application checks use schema validation, parameterized Supabase access, RLS and constrained procedures. The admin database functions use fixed search paths and explicit grants. Admin data and proof headers are scoped to the server and requests to the configured Supabase REST origin. Hosted verification must cover edge-side parser behavior, request smuggling defenses, direct-origin rejection, shared cache settings, and upstream resource limits. The app does not make outbound requests to quotation URLs.

The importation cycles module uses the existing origin, active session and MFA controls. Private snapshots stay behind a read-only public function that returns only the display fields. The cycle audit records the administrator UUID, cycle ID, operation and time. A publication or archive updates the snapshot and audit in one transaction. [Cycles](./IMPORTATION-CYCLES.md)

## Dependency review

| Package | Before | After |
| --- | --- | --- |
| Next.js | 16.5.0 | 16.5.3 |
| eslint-config-next | 16.5.0 | 16.5.3 |
| React and React DOM | 19.3.1 | 19.3.1 |
| @supabase/supabase-js | 2.120.0 | 2.120.1 |
| @supabase/ssr | 0.12.7 | 0.12.7 |
| jose | — | 6.3.1 |

The December 15, 2026 Next.js batch covers [credential disclosure](https://github.com/vercel/next.js/security/advisories/GHSA-4f2j-f7g9-g3gf), [private build artifacts](https://github.com/vercel/next.js/security/advisories/GHSA-rq6j-fh97-5944), [streaming HEAD requests](https://github.com/vercel/next.js/security/advisories/GHSA-88fg-wmqf-r2vf), [TIFF optimization](https://github.com/vercel/next.js/security/advisories/GHSA-8887-pcm3-cj28), [image optimization resource use](https://github.com/vercel/next.js/security/advisories/GHSA-7v27-pfr2-q832), [cross-origin prefetch](https://github.com/vercel/next.js/security/advisories/GHSA-v7pf-f7p7-pj9g), [Proxy query parameters](https://github.com/vercel/next.js/security/advisories/GHSA-v3w4-h9c5-whmh), and [Turbopack font fetching](https://github.com/vercel/next.js/security/advisories/GHSA-ccxq-p9j9-rxm5). The patched Next.js release also updates its bundled React server code. Reviewed React and Supabase first-party advisories, GitHub's package advisory index, npm audit, and OSV's package-version batch lookup. [Next.js advisories](https://github.com/vercel/next.js/security/advisories) · [React advisories](https://github.com/facebook/react/security/advisories) · [Supabase client advisories](https://github.com/supabase/supabase-js/security/advisories)

npm audit reported zero known issues in the lockfile. OSV returned zero matches for 457 queried package versions. Gitleaks reported zero credential matches in 41 reachable baseline commits. Credential-pattern scans do not detect all confidential text, private media metadata or external copies.

## Owner configuration and production blockers

The owner configured the development Supabase project and verified administrator login, MFA and the CMS editorial workflow through archiving. Hosted development Auth policy settings, migration and seed records, and effective database permissions still require separate confirmation. [Development verification](./CONTENT-MANAGEMENT.md#phase-042-verification) · [Remaining development configuration checks](./CONTENT-MANAGEMENT.md#remaining-development-configuration-checks)

All Phase 07 production requirements remain pending. The following controls apply to the intended production infrastructure after approval. [Roadmap gates](./ROADMAP.md#phase-07-mandatory-pre-launch-security-gates)

1. Use a separate production Supabase project. Review the migration dry run before applying the approved CMS migrations. Verify the migration ledger and effective database permissions. Disable public sign-ups and anonymous sign-ins. Configure short Auth JWT lifetimes, password policies, rate limits and session revocation. Provision identities and bind each administrator to the verified factor through the private setup flow. Use the production project's URL and publishable key in the site environment. [Content setup](./CONTENT-MANAGEMENT.md) · [Supabase production checklist](https://supabase.com/docs/guides/deployment/going-into-prod)
2. Generate a separate 32-byte production key encoded as 64 lowercase hexadecimal characters in a private terminal or password manager. Store it as the server-only environment value `EL_PUENTE_CMS_SERVER_KEY`. Put only its SHA-256 hex digest in `cms_private.security_settings.server_key_digest` using the Supabase SQL editor. Keep the header and secret out of app and provider logs. The application credential is independent of the Supabase service role and access-gateway signing keys.
3. Create a Cloudflare Access self-hosted application for the exact HTTPS admin origin covering `/admin` and `/admin/*`. Configure the policy to allow named work identities only, with no bypass policy and a short session. Prefer an identity provider that requires phishing-resistant passkeys or security keys. Set the exact origin in `EL_PUENTE_ADMIN_ORIGIN`, the team origin in `EL_PUENTE_ACCESS_TEAM_URL` and this application's audience in `EL_PUENTE_ACCESS_AUDIENCE`. The gateway assertion is checked without trusting a supplied email header. Keep admin settings out of Vercel preview environments. Verify that custom domain access succeeds for an authorized identity and that direct deployment URLs, preview aliases, unapproved hosts, and direct Server Action requests are denied with absent or invalid gateway proof. [Access JWT validation](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/) · [Vercel Deployment Protection](https://vercel.com/docs/deployment-protection)
4. Apply Vercel Firewall or equivalent ingress rules across all deployment aliases. Rate-limit admin requests and authentication by verified client and aggregate volume. Cap quote request size, read time and concurrency at the edge. Keep the original quote ingress header disabled until verified infrastructure strips external copies of `x-el-puente-client-ip`, supplies a canonical IP and prevents origin bypass. Use `EL_PUENTE_QUOTE_SHARED_RATE_LIMIT=1` after configuring the shared PostgreSQL key if shared application counters are desired. Quotations fall back to the finite process-local limiter if PostgreSQL is unavailable. Admin authentication fails closed in that situation. The application's fixed windows permit bursts at boundaries. The database layer supplements ingress limits and Supabase Auth limits. Avoid CAPTCHA on quotations unless measured abuse justifies it.
5. Review the historical exposure with the owner and verify HTTPS, caching, HSTS, proxy headers, response sizes, direct Supabase authorization and telemetry on the intended deployment. Require reviewed pull requests and the security checks on protected branches, restrict force pushes, and confirm GitHub dependency alerts and backup coverage. Only then opt in by setting `admin_enabled = true` for the database singleton and `EL_PUENTE_ADMIN_ENABLED=1` on the approved server. Keep both switches off while activation is pending. Gateway, WAF, production alerts, hosted auth and backups have not been activated in this iteration.

**High priority, open.** Original media metadata and earlier internal terms remain reachable through the public repository history. Prioritize an owner decision on containment and assess known copies promptly. The current branch retains the approved replacements. Credential scanning covers recognized secret patterns and cannot clear this finding. Production approval is gated on Phase 07.1 and the other infrastructure checks. [Historical findings](./FRONTEND-READINESS.md#historical-exposure-and-containment) · [Roadmap gates](./ROADMAP.md#phase-07-mandatory-pre-launch-security-gates)

## Validation

The automated checks below used local or disposable services. The database suite runs after migrations against real PostgreSQL. Admin flow tests exercise real Supabase Auth with PostgREST and Chromium. The gateway denial check uses a local configuration. The owner's hosted development smoke test is recorded separately. [Phase 04.2 verification](./CONTENT-MANAGEMENT.md#phase-042-verification)

| Check | Result |
| --- | --- |
| Lint, type checking and production build | Passed on Next.js 16.5.3 with bundled and managed public content configurations. |
| Quote and WhatsApp regressions | All 13 quote tests and five WhatsApp tests passed. Chromium verified the three quote flows, mobile handoff, privacy behavior and recovery from network errors. |
| Admin and database | Passed checks for anonymous, non-member and password-only denial, valid TOTP, reauthentication for publication, restricted direct database access, revocation, inactivity, database expiry, cross-origin writes and unexpected content fields. |
| Hosting-related checks | Verified per-response admin CSP nonces, private caching, frame denial, body and media-type rejection, and denial of alternate hosts and missing or invalid gateway assertions. Live Access, WAF, HSTS and Vercel preview behavior remain unverified. |
| Limits and emergency mode | Two independent Next.js processes shared a PostgreSQL quote bucket. The database admin switch denied privileged access while public content remained available. |
| Credential scans | Gitleaks found zero matches in the history, staged changes and compiled client assets. |

## Monitoring and response

Route the sampled `security` event codes and existing application errors to the hosting platform's protected logs. Alerts should cover increases in gateway denials, failed password and TOTP checks, quota rejections, shared-limiter failure, repeated authorization denials, and write failures. Correlate timestamps against Supabase Auth, WAF metrics and `cms_audit`. Restrict audit access to named operators and redact private headers and payloads from provider settings. Monitor a scheduled public quote smoke test and the administrative login health without storing test credentials in logs.

**Emergency stop.** In the Supabase SQL editor run `update cms_private.security_settings set admin_enabled = false;`. This denies subsequent privileged reads and writes even on already-running deployments. Published snapshots and quotations can still be served. Set the application flag to `0` for subsequent deployments and deny the admin path in the gateway while investigating.

**Account incident.** Remove the affected UUID from `cms_private.administrators`, revoke its sessions in Supabase and disable its gateway identity. Review successful logins and publication changes around the incident. Reset the password and factor through the verified owner-managed recovery process, then approve the replacement factor UUID. Handle any key rotation separately through the owner and coordinate the secret and digest updates.

**Restore or roll back.** Keep provider-managed backups and periodic protected exports of the database according to the owner's retention policy. Test restoration to an isolated Supabase project and check published snapshots, audit integrity, draft exclusion, and auth configuration before switching an application origin. Keep administrative access off after a restore until membership, approved factors, keys and sessions are reviewed. Use a Git revert on the feature branch for code rollback and a forward migration for schema corrections. Rolling back to pre-hardening code while the database gate remains closed preserves public snapshots and leaves admin disabled. Never downgrade to a known-vulnerable framework to restore admin access.

## Recurring maintenance

- Weekly, review Dependabot and framework, Supabase Auth and GitHub advisory feeds. Verify lockfile changes and rerun CI for patches.
- Monthly, verify the gateway identity list, approved factors, admin and quote limits, denied direct access, alert routing and a sample of activity logs.
- Quarterly and after major changes, rehearse an isolated database restore and review branch protection, secret scanning, forwarding headers and incident contacts.
