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
| 04.2 — Supabase configuration and CMS verification | In progress | Verify the three migrations, seed and permissions, then provision the owner-approved account and complete the CMS smoke test with the authorized development project. Disposable-stack verification passed. Hosted setup and owner sign-in are pending. |
| 05 — Importation cycles | Pending | Define the source of cycle dates, admin changes and public availability behavior, then verify lifecycle and freshness. |
| 06 — Inventory | Pending | Track verified immediate-delivery availability with proven update and expiry rules. Keep recommendations distinct from confirmed availability. |
| 07 — Production security and infrastructure | Pending | Pass and record evidence for every gate below on the intended infrastructure. |
| 08 — Final security and functionality audit | Pending | Review production-equivalent journeys, policy consistency, accessibility and privacy. Resolve release blockers and record sign-off. |
| 09 — Analytics activation and public deployment | Pending | Obtain approval, enable analytics on the approved host, verify collection and alerts, and deploy with a tested rollback path. |

Current work is Phase 04.2. Record the development tenant validation before starting Phase 05. [CMS setup and verification](./CONTENT-MANAGEMENT.md)

## Release acceptance

- Verify the approved discovery, education and quotation journeys across mobile and desktop, with accessible focus and form feedback. Use confirmed availability, dates, terms and trust claims.
- Confirm the production domain, quote responder, response expectations, commercial and privacy wording, and content owner. Verify delivery methods, restrictions and returns before launch.
- Require the production build, public metadata, review of the infrastructure gates and an end-to-end quotation handoff on the approved origin.

## Phase 07 mandatory pre-launch security gates

| Gate | Exit criteria |
| --- | --- |
| 07.1 — Historical repository exposure and containment | Owner assesses the exposure and approves a containment plan. Verify the public release artifacts and determine how to handle reachable history, retained refs and known external copies. |
| 07.2 — Cloudflare Zero Trust configuration | Verify named identities, gateway MFA and matching signed assertions across the exact admin origin. Verify that direct origins and preview aliases deny access. |
| 07.3 — Web Application Firewall configuration | Apply and test ingress controls for admin, Auth and quotations, including body limits and origin bypass protection. |
| 07.4 — Production monitoring and security alerts | Verify redacted logs, protected audit access, alert delivery and named responders. |
| 07.5 — Automated backups and recovery testing | Confirm backup coverage and restore a protected backup into an isolated environment. Verify content and authorization before any traffic switch. |
| 07.6 — Production rate limiting | Verify shared and ingress limits, trusted client identification, aggregate budgets and degraded behavior on multiple instances. |
| 07.7 — HTTPS, HSTS and infrastructure verification | Verify HTTPS, HSTS, exact hosts, cache separation, proxy behavior and separation of development and production credentials. |

The historical exposure still needs an owner decision. Phase 04.2 local work can proceed while containment is assessed. Merge, deployment, production analytics, visibility changes and history changes each require the applicable approval. [Security](./SECURITY.md) · [Historical findings](./FRONTEND-READINESS.md#historical-exposure-and-containment)
