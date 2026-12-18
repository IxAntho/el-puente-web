# El Puente Web — Roadmap

This is the source of truth for sequencing and release gates. El Puente helps people in Guatemala discover products, understand purchase options and start a qualified quotation. [Product](./PRODUCT.md) · [Website](./WEBSITE.md) · [Design](./DESIGN.md)

## Execution

| Phase | Status | Exit criteria |
| --- | --- | --- |
| 01 — Security foundation | Repository complete | Input boundaries, secure headers, rate-limit interfaces and privacy-safe errors are implemented and regression-tested. |
| 02 — Quotations | Repository complete | Clientes, Casillero and Negocios validate server-side and prepare a reviewed, contextual WhatsApp handoff. The user confirms sending in WhatsApp. |
| 03 — Analytics | Repository complete | Allowlisted, privacy-conscious events and settings are implemented and validated with fixtures. Live activation belongs to Phase 09. |
| 04 — Content management | Repository complete | The approved catalog is seeded, and editors can preview drafts, publish or archive snapshots, and review audit records in a disposable stack. |
| 04.1 — Advanced security hardening | Repository complete | Enforced TOTP binding, live-session checks, a separate server credential, shared safeguards, and hosted gateway verification logic pass defensive regression tests. Live infrastructure checks belong to Phase 07. |
| 04.2 — Supabase configuration and CMS verification | Complete in development | The disposable stack passed migration, seed and permission checks. The owner confirmed development setup and verified admin login, MFA, content creation, editing, previewing, publishing and archiving on the development project. |
| 05 — Importation cycles | Open | The branch includes the migration, admin workflow and homepage schedule. Apply the migration to the configured development project and obtain owner verification of the full workflow. |
| 06 — Inventory | Pending | Track verified immediate-delivery availability with proven update and expiry rules. Keep recommendations distinct from confirmed availability. |
| 07 — Production security and infrastructure | Pending | Pass and record evidence for every gate below on the intended infrastructure. |
| 08 — Final security and functionality audit | Pending | Review production-equivalent journeys, policy consistency, accessibility and privacy. Resolve release blockers and record sign-off. |
| 09 — Analytics activation and public deployment | Pending | Obtain approval, enable analytics on the approved host, verify collection and alerts, and deploy with a tested rollback path. |

Phase 04.2 development verification is recorded. Remaining checks of the development configuration are tracked separately. Phase 05 remains open pending the owner's development integration check. [Cycle upgrade and verification](./IMPORTATION-CYCLES.md#upgrade-the-existing-development-project) · [CMS verification](./CONTENT-MANAGEMENT.md#phase-042-verification) · [Development configuration checks](./CONTENT-MANAGEMENT.md#remaining-development-configuration-checks)

## Release acceptance

- Verify the approved discovery, education and quotation journeys across mobile and desktop, with accessible focus and form feedback. Use confirmed availability, dates, terms and trust claims.
- Confirm the production domain, quote responder, response expectations, commercial and privacy wording, and content owner. Verify delivery methods, restrictions and returns before launch.
- Require the production build, public metadata, review of the infrastructure gates and an end-to-end quotation handoff on the approved origin.

## Phase 07 mandatory pre-launch security gates

| Gate | Status | Exit criteria |
| --- | --- | --- |
| 07.1 — Historical repository exposure and containment | Pending | Owner assesses the exposure and approves a containment plan. Verify the public release artifacts and determine how to handle reachable history, retained refs and known external copies. |
| 07.2 — Cloudflare Zero Trust configuration | Pending | Verify named identities, gateway MFA and matching signed assertions across the exact admin origin. Verify that direct origins and preview aliases deny access. |
| 07.3 — Web Application Firewall configuration | Pending | Apply and test ingress controls for admin, Auth and quotations, including body limits and origin bypass protection. |
| 07.4 — Production monitoring and security alerts | Pending | Verify redacted logs, protected audit access, alert delivery and named responders. |
| 07.5 — Automated backups and recovery testing | Pending | Confirm backup coverage and restore a protected backup into an isolated environment. Verify content and authorization before any traffic switch. |
| 07.6 — Production rate limiting | Pending | Verify shared and ingress limits, trusted client identification, aggregate budgets and degraded behavior on multiple instances. |
| 07.7 — HTTPS, HSTS and infrastructure verification | Pending | Verify HTTPS, HSTS, exact hosts, cache separation, proxy behavior and separation of development and production credentials. |

The historical exposure still needs an owner decision. Merge, deployment, production analytics, visibility changes and history changes each require the applicable approval. [Security](./SECURITY.md) · [Historical findings](./FRONTEND-READINESS.md#historical-exposure-and-containment)
