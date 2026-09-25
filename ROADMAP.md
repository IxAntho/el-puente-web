# El Puente Web — Roadmap

> Source of truth for project execution, milestones, implementation priorities, phase boundaries, acceptance criteria, pending decisions, and the planned evolution of El Puente Web.

**Status:** Active  
**Current date:** September 25, 2026  
**Current project phase:** Foundation  
**Current milestone:** Documentation and project foundation  
**Working language:** English

---

## 1. Purpose of This Document

This document defines **what should be built now, what comes next, and what must remain out of scope until a later phase**.

It should be consulted before:

- starting a significant new feature;
- changing project priorities;
- expanding MVP scope;
- introducing future-platform capabilities;
- deciding what Antigravity should work on next;
- changing milestones;
- creating implementation tasks;
- accepting a phase as complete.

This document does **not** redefine:

- product strategy;
- website structure;
- visual design;
- technical architecture.

Those responsibilities belong to:

- `PRODUCT.md` → what the product is and why it exists;
- `WEBSITE.md` → how the website experience is structured;
- `DESIGN.md` → how the interface should look and behave;
- `ARCHITECTURE.md` → how the system should be built.

---

## 2. Roadmap Principles

The roadmap follows several rules.

### 2.1 Validate Before Expanding

Do not build advanced infrastructure before the MVP proves that users and operations need it.

### 2.2 Conversion Before Platform Complexity

The first objective is to prove that the website can generate and improve qualified quote requests.

### 2.3 Manual Before Automated

Start with reliable manual or curated workflows.

Automate only when:

- volume justifies it;
- the workflow is already understood;
- the automation can remain reliable.

### 2.4 Content Before Catalog Scale

El Puente should first prove that curated discovery and education create demand.

Do not build a massive catalog before confirming that users benefit from it.

### 2.5 Operational Reality Before Digital Features

Customer accounts, tracking, checkout, and automation must reflect real operational processes.

Software should not invent processes the business has not yet stabilized.

### 2.6 One Phase at a Time

Future architecture may be anticipated conceptually, but implementation should remain focused on the active milestone.

---

## 3. Product Evolution

The planned evolution is:

```text
PHASE 0
Foundation
    ↓
PHASE 1
Conversion MVP
    ↓
PHASE 1.5
Content & Discovery Hub
    ↓
PHASE 2
Connected Operations
    ↓
PHASE 3
Customer Platform
    ↓
PHASE 4
Digital Transactions
```

The roadmap is directional.

Phase content may change when:

- customer behavior provides new evidence;
- operations change;
- technical constraints become clearer;
- business priorities change.

Changes should be documented rather than introduced silently.

---

# PART I — CURRENT STATE

## 4. Current Project Status

The project is currently in:

> **Phase 0 — Foundation**

Completed or substantially established:

- [x] Website project concept defined.
- [x] El Puente product positioning defined.
- [x] Discovery → Education → Transaction model defined.
- [x] Conversion-oriented MVP selected.
- [x] Git installed and configured.
- [x] GitHub repository created.
- [x] Remote repository connected.
- [x] Google Antigravity selected as the primary AI-assisted development environment.
- [x] Documentation architecture simplified.
- [x] English established as the project working language.
- [x] `README.md` created.
- [x] `AGENTS.md` created.
- [x] `docs/PRODUCT.md` created.
- [x] `docs/WEBSITE.md` created.
- [x] `docs/DESIGN.md` created.
- [x] `docs/ARCHITECTURE.md` created.
- [x] `docs/ROADMAP.md` created.

The project is now ready to transition from **documentation architecture** into **implementation foundation**.

---

## 5. Current Milestone

### Milestone

> **M0 — Project Foundation**

### Objective

Prepare a coherent repository, documentation system, development environment, design direction, and implementation baseline before building production-facing features.

### Status

```text
DOCUMENTATION     Nearly complete
REPOSITORY        Ready
ANTIGRAVITY       Selected
GIT / GITHUB      Ready
APPLICATION       Not yet fully scaffolded
DESIGN SYSTEM     Defined conceptually
HOMEPAGE          Not yet implemented
QUOTE FLOW        Not yet implemented
DEPLOYMENT        Not yet configured
```

### Exit Condition

M0 is complete when:

- documentation is committed to the repository;
- all project documents reference the correct sources of truth;
- the Next.js application is initialized and running;
- the initial directory structure exists;
- code-quality tooling runs successfully;
- the first design tokens are implemented;
- a development baseline can be built successfully.

---

# PART II — PHASE 0: FOUNDATION

## 6. Phase 0 — Foundation

### Goal

Create the technical and strategic foundation required to build the MVP without ambiguity.

### Scope

Phase 0 covers:

- documentation;
- repository setup;
- development environment;
- application scaffold;
- technical conventions;
- initial design tokens;
- content-model baseline;
- wireframing;
- implementation planning.

---

## 7. Phase 0 — Documentation

### Completed

- [x] Define project README.
- [x] Define AI-agent rules.
- [x] Define product strategy.
- [x] Define website architecture.
- [x] Define design system.
- [x] Define technical architecture.
- [x] Define execution roadmap.

### Remaining

- [ ] Replace the old repository documentation with the finalized English documents.
- [ ] Verify all internal Markdown links.
- [ ] Remove obsolete duplicate `.md` files.
- [ ] Confirm that `AGENTS.md` points to the final documentation paths.
- [ ] Commit documentation foundation to Git.

### Acceptance Criteria

Documentation is complete when:

- there is one source of truth for each domain;
- no obsolete Spanish project documentation remains active;
- no major strategic content is duplicated unnecessarily;
- Antigravity can identify which document owns each decision.

---

## 8. Phase 0 — Application Scaffold

### Tasks

- [ ] Initialize or verify Next.js project.
- [ ] Enable TypeScript.
- [ ] Configure App Router.
- [ ] Configure Tailwind CSS.
- [ ] Confirm ESLint configuration.
- [ ] Confirm npm scripts.
- [ ] Configure path aliases.
- [ ] Create `.env.example`.
- [ ] Verify `.gitignore`.
- [ ] Remove starter/demo content that does not belong to El Puente.

### Initial Commands to Validate

```bash
npm install
npm run dev
npm run lint
npm run build
```

### Acceptance Criteria

- development server runs;
- TypeScript compiles;
- lint passes;
- production build succeeds;
- no starter-template content remains visible.

---

## 9. Phase 0 — Initial Repository Structure

Create only the directories required for current work.

Initial structure:

```text
src/
├── app/
├── components/
├── data/
├── lib/
└── types/
```

### Tasks

- [ ] Create shared UI location.
- [ ] Create layout-component location.
- [ ] Create homepage-component location when implementation begins.
- [ ] Create initial typed data source.
- [ ] Create domain type definitions.
- [ ] Avoid creating unused future directories.

### Acceptance Criteria

The codebase has a clear location for:

- pages;
- shared UI;
- layout components;
- feature components;
- structured data;
- utilities;
- shared types.

---

## 10. Phase 0 — Design Foundation

### Tasks

- [ ] Confirm official El Puente color palette.
- [ ] Confirm final Montserrat font weights.
- [ ] Collect approved logo files.
- [ ] Define initial color tokens.
- [ ] Define typography tokens.
- [ ] Define spacing tokens.
- [ ] Define radius tokens.
- [ ] Define container widths.
- [ ] Define initial responsive breakpoints.
- [ ] Define button variants.
- [ ] Define input styles.
- [ ] Define focus treatment.

### Acceptance Criteria

A small set of design primitives is available for implementation without inventing styles inside individual components.

---

## 11. Phase 0 — Homepage Wireframe

### Objective

Validate information hierarchy before visual polish.

### Tasks

Create mobile-first wireframes for:

- [ ] Header.
- [ ] Hero.
- [ ] Quick product request.
- [ ] Store discovery.
- [ ] Why buy in the U.S.
- [ ] Current opportunities.
- [ ] Shopping calendar.
- [ ] Current shipping box.
- [ ] How it works.
- [ ] Guides preview.
- [ ] About preview.
- [ ] Final quote CTA.
- [ ] Footer.

### Tools

Stitch may be used for design exploration.

Antigravity remains the implementation environment.

### Acceptance Criteria

- information order matches `WEBSITE.md`;
- primary CTA is clear;
- mobile flow is coherent;
- no unnecessary sections have been introduced;
- design direction matches `DESIGN.md`.

---

## 12. Phase 0 — Content Inputs

Before MVP implementation is considered production-ready, the project needs real business information.

### Required Inputs

- [ ] Official brand colors.
- [ ] Approved logo assets.
- [ ] Initial launch stores.
- [ ] Initial product categories.
- [ ] Current shipping-box information.
- [ ] Quote-request fields confirmed with operations.
- [ ] Official WhatsApp/contact information.
- [ ] Delivery methods.
- [ ] Current delivery locations.
- [ ] Customer policies.
- [ ] Privacy requirements.
- [ ] FAQ answers.
- [ ] Initial trust evidence.
- [ ] Initial homepage imagery.

Do not invent missing operational data.

---

# PART III — PHASE 1: CONVERSION MVP

## 13. Phase 1 — Conversion MVP

### Objective

Launch a complete, credible website that converts relevant visitors into qualified quote requests.

### Core Hypothesis

> If El Puente clearly communicates access to the U.S. market, provides curated discovery and trust, and makes requesting a product easy, visitors will submit qualified purchase requests.

---

## 14. Phase 1 — Core Pages

Required pages:

- [ ] Homepage.
- [ ] How It Works.
- [ ] Request Product.
- [ ] About.
- [ ] Shipping Boxes.
- [ ] FAQ.
- [ ] Policies.
- [ ] Privacy.

Supporting discovery pages may begin in simplified form during this phase.

---

## 15. Phase 1 — Homepage

### Required Sections

- [ ] Header.
- [ ] Hero.
- [ ] Quick product request.
- [ ] Featured stores.
- [ ] Why buy in the United States.
- [ ] Selected opportunities.
- [ ] Shopping calendar preview.
- [ ] Current / next shipping box.
- [ ] How It Works preview.
- [ ] Educational-content preview.
- [ ] About preview.
- [ ] Final quote CTA.
- [ ] Footer.

### Acceptance Criteria

- value proposition is understandable quickly;
- primary CTA is visible above the fold on common mobile layouts;
- user can reach quote flow without unnecessary navigation;
- discovery exists for users without a product link;
- shipping-cycle information is visible;
- layout works on mobile and desktop.

---

## 16. Phase 1 — Header and Navigation

### Tasks

- [ ] Implement desktop navigation.
- [ ] Implement mobile navigation.
- [ ] Add primary request CTA.
- [ ] Add active/focus states.
- [ ] Test keyboard navigation.
- [ ] Test small mobile layouts.

### Acceptance Criteria

- navigation is understandable;
- mobile menu is accessible;
- primary conversion action remains easy to find;
- no navigation item leads to an unfinished public dead end.

---

## 17. Phase 1 — Quote Request

### Tasks

- [ ] Build request form UI.
- [ ] Confirm required fields.
- [ ] Implement client usability validation.
- [ ] Implement authoritative server validation.
- [ ] Implement submission endpoint.
- [ ] Add spam/abuse protection.
- [ ] Connect operational destination.
- [ ] Implement loading state.
- [ ] Implement error state.
- [ ] Implement success state.
- [ ] Preserve relevant source context.
- [ ] Track conversion events.

### Acceptance Criteria

The flow works from:

```text
Homepage
Store / Opportunity
Direct request page
```

The business receives enough information to evaluate the request.

---

## 18. Phase 1 — Quote Request Data

Initial expected customer inputs:

- [ ] Product description.
- [ ] Product URL, optional.
- [ ] Variant, when relevant.
- [ ] Quantity.
- [ ] Budget, optional.
- [ ] Customer name.
- [ ] WhatsApp.
- [ ] Delivery preference, if useful.
- [ ] Notes, optional.
- [ ] Contact consent.

Reference image support:

- [ ] Decide whether image upload belongs in the first release.
- [ ] If not, provide a lower-complexity alternative.

---

## 19. Phase 1 — Shipping Box Surface

### Tasks

- [ ] Define structured shipping-box record.
- [ ] Show current or next box on homepage.
- [ ] Implement Shipping Boxes page.
- [ ] Display real status.
- [ ] Display opening date.
- [ ] Display order deadline.
- [ ] Display estimated shipping date.
- [ ] Display public notes.
- [ ] Add relevant CTA.

### Acceptance Criteria

A shipping date is updated in one source and reflected everywhere that consumes it.

---

## 20. Phase 1 — Store Discovery

### Objective

Give users useful paths into the U.S. market without building full retailer catalogs.

### Tasks

- [ ] Confirm launch stores.
- [ ] Create store domain model.
- [ ] Create basic store data.
- [ ] Add featured stores to homepage.
- [ ] Implement Explore page.
- [ ] Implement initial store pages if ready.
- [ ] Add quote CTA from store contexts.

### Acceptance Criteria

Store discovery communicates:

- what the retailer is relevant for;
- what El Puente may recommend;
- how to request a product.

---

## 21. Phase 1 — Opportunities

### Tasks

- [ ] Create opportunity model.
- [ ] Create manual opportunity data source.
- [ ] Add homepage opportunity preview.
- [ ] Implement opportunities page.
- [ ] Add verification metadata.
- [ ] Add expiration handling.
- [ ] Add quote CTA.

### Acceptance Criteria

Expired offers cannot appear indistinguishably as active opportunities.

---

## 22. Phase 1 — How It Works

### Tasks

- [ ] Implement process overview.
- [ ] Explain quote step.
- [ ] Explain confirmation.
- [ ] Explain import process.
- [ ] Explain delivery.
- [ ] Add FAQ links.
- [ ] Add request CTA.

### Acceptance Criteria

A first-time user can understand the purchase process without direct assistance.

---

## 23. Phase 1 — Trust and Policies

### Tasks

- [ ] Publish FAQ.
- [ ] Publish policies.
- [ ] Publish privacy information.
- [ ] Publish delivery information.
- [ ] Clarify quote validity.
- [ ] Clarify timing assumptions.
- [ ] Clarify restrictions.
- [ ] Add verified business contact information.

### Acceptance Criteria

No major customer expectation depends on hidden or undocumented information.

---

## 24. Phase 1 — About Page

### Tasks

- [ ] Explain El Puente's role.
- [ ] Explain market-access positioning.
- [ ] Explain the difference from simple resale.
- [ ] Add real trust evidence when available.
- [ ] Add request CTA.

Avoid generic corporate copy.

---

## 25. Phase 1 — Analytics

### Minimum Events

- [ ] `view_home`
- [ ] `click_primary_cta`
- [ ] `start_quote_request`
- [ ] `submit_quote_request`
- [ ] `click_whatsapp`
- [ ] `view_store`
- [ ] `view_opportunity`
- [ ] `view_shipping_box`

### Acceptance Criteria

The team can measure:

```text
Traffic
→ Intent
→ Quote Start
→ Quote Completion
```

Do not collect unnecessary personal information in analytics.

---

## 26. Phase 1 — Technical SEO

### Tasks

- [ ] Route titles.
- [ ] Route descriptions.
- [ ] Open Graph metadata.
- [ ] Sitemap.
- [ ] Robots configuration.
- [ ] Canonical handling where required.
- [ ] Semantic heading structure.
- [ ] Descriptive internal links.
- [ ] Image alt strategy.

### Acceptance Criteria

Production pages can be indexed correctly and shared with useful previews.

---

## 27. Phase 1 — Performance

### Tasks

- [ ] Optimize homepage images.
- [ ] Minimize unnecessary client components.
- [ ] Optimize font delivery.
- [ ] Avoid unnecessary third-party scripts.
- [ ] Check layout stability.
- [ ] Validate mobile performance.

Performance should not be sacrificed for decorative effects.

---

## 28. Phase 1 — Accessibility

### Tasks

- [ ] Keyboard navigation.
- [ ] Visible focus.
- [ ] Form labels.
- [ ] Error associations.
- [ ] Semantic landmarks.
- [ ] Alt text.
- [ ] Color contrast.
- [ ] Reduced-motion support where required.
- [ ] Touch target review.

Target:

> WCAG 2.2 AA practical baseline.

---

## 29. Phase 1 — Production Readiness

Before launch:

- [ ] `npm run lint` succeeds.
- [ ] `npm run build` succeeds.
- [ ] Critical form flow tested.
- [ ] Mobile navigation tested.
- [ ] Desktop navigation tested.
- [ ] Links checked.
- [ ] Legal/policy pages present.
- [ ] Production environment variables configured.
- [ ] Production domain configured.
- [ ] Analytics configured.
- [ ] Error handling reviewed.
- [ ] No secrets committed.
- [ ] No placeholder business information visible.
- [ ] Real mobile-device testing completed.

---

## 30. Phase 1 Exit Criteria

Phase 1 is complete when:

1. the website communicates El Puente's proposition clearly;
2. a user can submit a quote request on mobile and desktop;
3. El Puente reliably receives the request;
4. current shipping information can be updated centrally;
5. curated stores and opportunities can be displayed;
6. the process is understandable;
7. trust information is available;
8. analytics capture the main conversion funnel;
9. production build is stable;
10. the site is publicly deployable.

---

# PART IV — PHASE 1.5: CONTENT & DISCOVERY HUB

## 31. Phase 1.5 — Objective

Expand El Puente from a conversion landing experience into a useful destination customers can return to for discovery and buying guidance.

This phase should begin only after the Phase 1 foundation is stable.

---

## 32. Phase 1.5 — Shopping Calendar

### Tasks

- [ ] Implement annual calendar page.
- [ ] Create shopping-event data model.
- [ ] Add confirmed vs estimated date handling.
- [ ] Create event pages.
- [ ] Link relevant stores.
- [ ] Link relevant categories.
- [ ] Link relevant shipping boxes.
- [ ] Add quote pathways.

---

## 33. Phase 1.5 — Guides

### Tasks

- [ ] Implement Guides index.
- [ ] Implement guide pages.
- [ ] Publish first useful guides.
- [ ] Add related-store links.
- [ ] Add related-event links.
- [ ] Add relevant quote pathways.
- [ ] Add update dates.
- [ ] Implement editorial metadata.

Initial guide candidates:

- [ ] How to use Black Friday from Guatemala.
- [ ] What may be worth buying during Prime Day.
- [ ] How to choose sizes from U.S. stores.
- [ ] How to identify a real discount.
- [ ] What El Puente checks before recommending a purchase.
- [ ] When importing may not be worth it.
- [ ] What to check before buying electronics in the United States.

---

## 34. Phase 1.5 — Store Pages

Expand store pages with:

- [ ] editorial description;
- [ ] featured categories;
- [ ] selected products;
- [ ] current opportunities;
- [ ] related guides;
- [ ] quote CTA.

Do not mirror complete retailer catalogs.

---

## 35. Phase 1.5 — Product Recommendations

### Tasks

- [ ] Create reusable product record.
- [ ] Implement product recommendation surfaces.
- [ ] Add editorial reason.
- [ ] Add verification context.
- [ ] Add retailer relationship.
- [ ] Add quote path.
- [ ] Add status management.

---

## 36. Phase 1.5 — Content Management Decision

At this stage, evaluate whether repository-based content remains sufficient.

### Continue Local Content If

- updates remain manageable;
- developers are comfortable editing content;
- publishing frequency remains moderate.

### Evaluate CMS If

- non-developers need to publish frequently;
- content volume becomes substantial;
- preview workflow becomes important;
- editorial state becomes operationally difficult.

Do not adopt a CMS merely because the site now contains content.

---

## 37. Phase 1.5 — SEO Expansion

Potential organic topics:

- retailer guides;
- shopping-event guides;
- product buying advice;
- category guidance;
- U.S. shopping timing;
- import decision guidance.

SEO content must remain useful to customers.

Do not create low-value pages solely for keywords.

---

## 38. Phase 1.5 — Content Analytics

Add measurement for:

- [ ] `view_guide`
- [ ] `view_calendar_event`
- [ ] product recommendation views
- [ ] guide-to-quote conversion
- [ ] event-to-quote conversion
- [ ] store-to-quote conversion
- [ ] recurring calendar visitors

---

## 39. Phase 1.5 Exit Criteria

Phase 1.5 is complete when:

- the website contains a useful content library;
- important U.S. shopping events are documented;
- users can discover products through multiple paths;
- content generates measurable quote intent;
- content can be updated sustainably;
- the site provides a reason to return beyond a one-time quote.

---

# PART V — PHASE 2: CONNECTED OPERATIONS

## 40. Phase 2 — Objective

Connect website demand generation with El Puente's internal operational workflow.

This phase should begin only after the business has enough request volume to justify operational tooling.

---

## 41. Phase 2 — Operational Questions

Before implementation, define:

- Who receives quote requests?
- Who owns each request?
- What statuses exist?
- What data is required?
- What is the target response time?
- How are quotes currently calculated?
- How are customers contacted?
- Where is operational history stored?
- Which steps cause the most manual work?

Do not digitize an undefined process.

---

## 42. Phase 2 — Persistence

Potential need:

> Introduce a database.

Before doing so, confirm requirements in `ARCHITECTURE.md`.

Potential records:

```text
Quote Request
Quote
Customer
Operational Note
Status History
```

Do not introduce order/payment entities prematurely.

---

## 43. Phase 2 — Internal Quote Management

Potential capabilities:

- [ ] request inbox;
- [ ] request assignment;
- [ ] request status;
- [ ] internal notes;
- [ ] quote record;
- [ ] customer contact history;
- [ ] source tracking;
- [ ] timestamps;
- [ ] filters.

This interface is internal and should prioritize operational efficiency over public-site visual patterns.

---

## 44. Phase 2 — Notifications

Potential automation:

- [ ] new-request notification;
- [ ] quote-ready notification;
- [ ] customer follow-up;
- [ ] operational reminders.

Automations should reflect real workflow rules.

---

## 45. Phase 2 — Data Quality

Measure:

- missing product information;
- incomplete variants;
- invalid links;
- unsupported products;
- average processing time;
- frequent manual corrections.

Use these observations to improve the public quote form.

---

## 46. Phase 2 — Content Operations

Potential improvements:

- [ ] internal content editor;
- [ ] offer expiration reminders;
- [ ] shipping-box update workflow;
- [ ] price verification reminders;
- [ ] content publishing states.

---

## 47. Phase 2 — External Data Evaluation

Evaluate selectively:

- official retailer APIs;
- affiliate feeds;
- approved feeds;
- notification integrations;
- CRM integrations.

Do not introduce broad scraping as the default solution.

---

## 48. Phase 2 Exit Criteria

Phase 2 is complete when:

- requests can be managed reliably in one workflow;
- operational status is structured;
- customer follow-up is more consistent;
- request processing can be measured;
- content updates are sustainable;
- the business has a reliable operational data foundation.

---

# PART VI — PHASE 3: CUSTOMER PLATFORM

## 49. Phase 3 — Objective

Provide customers with persistent access to their relationship with El Puente.

This phase requires mature operational data.

---

## 50. Phase 3 — Authentication

Potential capabilities:

- [ ] customer registration;
- [ ] secure login;
- [ ] account recovery;
- [ ] session management;
- [ ] authorization.

Authentication should use a secure managed approach unless requirements justify otherwise.

---

## 51. Phase 3 — Customer Dashboard

Potential sections:

```text
Quotes
Orders
Tracking
Favorites
Notifications
Profile
```

Only expose data that internal operations can maintain accurately.

---

## 52. Phase 3 — Saved Quotes

Potential capabilities:

- [ ] quote history;
- [ ] quote status;
- [ ] quote details;
- [ ] quote validity;
- [ ] accept / decline workflow if operationally supported.

---

## 53. Phase 3 — Orders

Potential capabilities:

- [ ] order history;
- [ ] order status;
- [ ] product details;
- [ ] related shipping box;
- [ ] delivery status.

Order state must match real operational processes.

---

## 54. Phase 3 — Tracking

Possible progression:

```text
Purchase Confirmed
↓
Ordered
↓
Received in U.S.
↓
Assigned to Shipping Box
↓
In Transit
↓
Arrived in Guatemala
↓
Ready for Delivery
↓
Delivered
```

Do not expose tracking stages that the business cannot maintain accurately.

---

## 55. Phase 3 — Favorites

Potential capabilities:

- [ ] save product;
- [ ] save store;
- [ ] save guide;
- [ ] follow shopping event.

Favorites become more useful when linked to future alerts.

---

## 56. Phase 3 — Alerts

Potential alerts:

- shipping-box opening;
- shipping deadline;
- retailer sale;
- shopping event;
- saved-product opportunity;
- quote status.

Notifications must be permission-based.

---

## 57. Phase 3 — Personalization

Only after sufficient behavior and customer data exist, evaluate:

- category interests;
- retailer interests;
- purchase history;
- saved products;
- event interests.

Do not infer sensitive user characteristics.

Personalization should improve relevance without creating unnecessary profiling.

---

## 58. Phase 3 Exit Criteria

Phase 3 is complete when:

- customers can securely access their data;
- quotes and orders are reliable;
- tracking reflects actual operations;
- notifications provide useful information;
- customer accounts reduce support friction.

---

# PART VII — PHASE 4: DIGITAL TRANSACTIONS

## 59. Phase 4 — Objective

Enable more of the purchase transaction to occur directly through El Puente Web.

This should be attempted only when:

- quoting is stable;
- operations are structured;
- pricing logic is reliable;
- payment processes are understood;
- customer-account infrastructure is mature.

---

## 60. Phase 4 — Checkout

Potential flow:

```text
Product / Quote
↓
Validated Price
↓
Customer Confirmation
↓
Checkout
↓
Payment
↓
Order Creation
↓
Operational Processing
```

Do not build checkout around unstable manual assumptions.

---

## 61. Phase 4 — Payments

Before implementation, define:

- supported payment methods;
- currencies;
- fees;
- refunds;
- failed-payment handling;
- settlement;
- accounting requirements;
- fraud handling.

Prefer established payment providers over custom payment processing.

---

## 62. Phase 4 — Automated Pricing

Potential long-term capability:

```text
Retail Price
+
Applicable Fees
+
Logistics
+
Business Rules
=
Customer Quote
```

Automated pricing should only be introduced when business rules are sufficiently deterministic.

Do not automate ambiguous pricing.

---

## 63. Phase 4 — Retailer Integrations

Potential use cases:

- product information;
- availability;
- price monitoring;
- purchase automation where permitted;
- affiliate attribution.

Each retailer must be evaluated independently.

---

## 64. Phase 4 — Intelligent Recommendations

Potential future capabilities:

- personalized recommendations;
- price alerts;
- event alerts;
- trend detection;
- category-based discovery;
- purchase-timing recommendations.

These features should use reliable data and preserve El Puente's editorial judgment.

---

## 65. Phase 4 Exit Criteria

Phase 4 is successful when:

- customers can complete supported transactions digitally;
- payment and pricing behavior is reliable;
- operational systems remain synchronized;
- transaction errors can be handled safely;
- automation reduces friction without reducing trust.

---

# PART VIII — BACKLOG

## 66. Current Priority Backlog

### Priority 0 — Foundation Completion

- [ ] Place all final `.md` files in the repository.
- [ ] Correct any outdated language references in `README.md`.
- [ ] Remove obsolete documentation.
- [ ] Commit documentation changes.
- [ ] Verify Antigravity reads `AGENTS.md`.
- [ ] Confirm project runs locally.

### Priority 1 — Technical Foundation

- [ ] Initialize/verify Next.js scaffold.
- [ ] Configure TypeScript.
- [ ] Configure Tailwind.
- [ ] Configure linting.
- [ ] Define base folders.
- [ ] Define `.env.example`.
- [ ] Implement base metadata.
- [ ] Implement base design tokens.

### Priority 2 — UX Foundation

- [ ] Create mobile homepage wireframe.
- [ ] Validate homepage hierarchy.
- [ ] Create desktop interpretation.
- [ ] Define header.
- [ ] Define footer.
- [ ] Define quote form.
- [ ] Define store/opportunity card patterns.

### Priority 3 — Core MVP

- [ ] Homepage.
- [ ] Request Product.
- [ ] Quote endpoint.
- [ ] How It Works.
- [ ] Shipping Boxes.
- [ ] About.
- [ ] FAQ.
- [ ] Policies.
- [ ] Privacy.

### Priority 4 — Discovery

- [ ] Explore.
- [ ] Featured stores.
- [ ] Opportunities.
- [ ] Initial store pages.
- [ ] Initial educational content.

### Priority 5 — Launch

- [ ] Analytics.
- [ ] SEO.
- [ ] Accessibility QA.
- [ ] Performance QA.
- [ ] Production deployment.
- [ ] Domain.
- [ ] Real-device testing.

---

## 67. Future Backlog

Do not implement these during the MVP unless the roadmap is explicitly changed.

- [ ] Customer accounts.
- [ ] Saved quotes.
- [ ] Orders.
- [ ] Tracking.
- [ ] Favorites.
- [ ] Customer notifications.
- [ ] Database-backed operations.
- [ ] Internal dashboard.
- [ ] CRM integration.
- [ ] Checkout.
- [ ] Payments.
- [ ] Automated import calculation.
- [ ] Retailer feed integration.
- [ ] Price monitoring.
- [ ] Personalized recommendations.
- [ ] Automated product alerts.

---

# PART IX — OPEN DECISIONS

## 68. Business Decisions Required Before Launch

- [ ] Official production domain.
- [ ] Official brand colors.
- [ ] Final logo assets.
- [ ] Launch stores.
- [ ] Launch categories.
- [ ] Official WhatsApp/contact channels.
- [ ] Quote response expectations.
- [ ] Quote validity rules.
- [ ] Accepted payment process.
- [ ] Delivery methods.
- [ ] Delivery locations.
- [ ] Restricted products.
- [ ] Return/cancellation rules.
- [ ] Customer privacy requirements.
- [ ] Trust evidence available for publication.

---

## 69. Technical Decisions Still Open

- [ ] Hosting provider.
- [ ] Analytics provider.
- [ ] Quote notification provider.
- [ ] Spam-protection mechanism.
- [ ] Validation library.
- [ ] Test stack.
- [ ] Formatter.
- [ ] Icon library.
- [ ] Guide-content format.
- [ ] Image upload in MVP.
- [ ] CI configuration.
- [ ] CMS necessity.

These should be resolved when implementation reaches the relevant requirement.

---

## 70. Design Decisions Still Open

- [ ] Final brand palette.
- [ ] Exact font weights.
- [ ] Font hosting strategy.
- [ ] Iconography system.
- [ ] Homepage wireframe.
- [ ] Homepage final composition.
- [ ] Button dimensions.
- [ ] Input dimensions.
- [ ] Core component visuals.
- [ ] Official imagery direction.

---

# PART X — RISKS

## 71. Risk: Documentation Without Implementation

### Risk

The project can remain in planning mode too long.

### Mitigation

After core documentation is committed, move directly into:

```text
Scaffold
→ Wireframe
→ Components
→ Homepage
→ Quote Flow
```

Do not continue creating documentation unless a real implementation decision requires it.

---

## 72. Risk: Scope Creep

### Risk

The MVP expands into:

- ecommerce;
- accounts;
- tracking;
- payments;
- automation.

### Mitigation

Use the phase boundaries in this roadmap.

A future feature remains future until intentionally promoted into the active phase.

---

## 73. Risk: Generic Marketplace Experience

### Risk

The website becomes a product grid with no strategic differentiation.

### Mitigation

Require:

- context;
- editorial judgment;
- education;
- clear recommendation reasons.

---

## 74. Risk: Outdated Content

### Risk

Prices, sales, box dates, or events become stale.

### Mitigation

Use:

- structured records;
- verification dates;
- status;
- expiration;
- clear ownership.

---

## 75. Risk: Operational Disconnect

### Risk

The website promises experiences the business cannot support.

### Mitigation

Validate:

- quote flow;
- response process;
- delivery;
- shipping deadlines;
- payment;
- policies;

against real operations before publishing.

---

## 76. Risk: Over-Automation

### Risk

Automation introduces unreliable retailer data or excessive maintenance.

### Mitigation

Start manually.

Automate only stable, repetitive workflows.

---

## 77. Risk: Design Overdevelopment

### Risk

Visual exploration delays launch.

### Mitigation

Validate hierarchy and conversion before polishing secondary pages.

Prioritize:

```text
Homepage
Quote
Trust
Core Navigation
```

---

## 78. Risk: AI Scope Drift

### Risk

Antigravity introduces architecture or features outside the approved phase.

### Mitigation

Use:

- `AGENTS.md`;
- this roadmap;
- explicit acceptance criteria;
- focused tasks;
- diff review.

---

# PART XI — DEFINITION OF DONE

## 79. Task Definition of Done

A development task is complete when applicable criteria are met:

- [ ] requested behavior works;
- [ ] implementation matches source-of-truth documentation;
- [ ] mobile behavior reviewed;
- [ ] accessibility considered;
- [ ] errors handled;
- [ ] TypeScript remains valid;
- [ ] lint passes;
- [ ] relevant tests pass;
- [ ] build passes when appropriate;
- [ ] no unrelated changes introduced;
- [ ] no secrets added;
- [ ] documentation updated if a documented decision changed.

---

## 80. Feature Definition of Done

A feature is complete when:

- user goal is satisfied;
- primary states are implemented;
- loading/error/success states exist where applicable;
- responsive behavior is correct;
- accessibility baseline is met;
- analytics exist when required;
- content is real or clearly controlled;
- implementation is maintainable.

---

## 81. Milestone Definition of Done

A milestone is complete when:

1. its acceptance criteria are met;
2. critical issues are resolved;
3. incomplete items are explicitly moved elsewhere;
4. documentation reflects the actual system;
5. the next milestone can begin without relying on hidden assumptions.

---

# PART XII — EXECUTION PROCESS

## 82. Working With Antigravity

For every significant task:

```text
1. Identify current milestone
2. Read AGENTS.md
3. Read owning source-of-truth document
4. Inspect existing code
5. Define smallest correct implementation
6. Implement
7. Validate
8. Review diff
9. Update docs if needed
10. Commit
```

Antigravity should not independently redefine roadmap priorities.

---

## 83. Task Sizing

Prefer tasks small enough to:

- understand;
- review;
- test;
- commit independently.

Example:

Good:

```text
Implement homepage hero
```

Less useful:

```text
Build the entire website
```

Large milestones should be decomposed into focused implementation steps.

---

## 84. Commit Strategy

Prefer focused commits.

Examples:

```text
docs: finalize product documentation
feat: add homepage hero
feat: add quote request form
fix: preserve form input after submission error
refactor: centralize shipping box data
```

Do not combine unrelated architecture, content, and UI changes without reason.

---

## 85. Review Strategy

Before moving on from a major feature, review it against:

```text
PRODUCT.md
WEBSITE.md
DESIGN.md
ARCHITECTURE.md
ROADMAP.md
```

Not every document will apply equally to every change.

Use the document that owns the relevant decision.

---

# PART XIII — IMMEDIATE NEXT STEPS

## 86. Next Actions After Documentation

Once this file is added, the immediate sequence should be:

### Step 1 — Repository Cleanup

- [ ] Put the six final Markdown documents in their intended locations.
- [ ] Confirm file names and paths.
- [ ] Remove obsolete duplicate documentation.
- [ ] Correct old language references.
- [ ] Commit.

### Step 2 — Antigravity Validation

- [ ] Open the repository in Antigravity.
- [ ] Confirm root `AGENTS.md` is recognized.
- [ ] Ask Antigravity to summarize the project from the documentation.
- [ ] Verify the summary does not contradict the source documents.

### Step 3 — Technical Scaffold

- [ ] Verify Next.js baseline.
- [ ] Verify TypeScript.
- [ ] Verify Tailwind.
- [ ] Run dev/lint/build.
- [ ] Establish base folders.

### Step 4 — Design Inputs

- [ ] Add official colors.
- [ ] Add logo.
- [ ] Add approved imagery.
- [ ] Implement design tokens.

### Step 5 — Homepage Wireframe

- [ ] Mobile first.
- [ ] Validate hierarchy.
- [ ] Validate CTA.
- [ ] Validate quote entry.

### Step 6 — First Production Components

Recommended first implementation order:

```text
Container
Button
Typography
Header
Hero
Quick Request
Footer
```

### Step 7 — Quote Flow

```text
Form
→ Validation
→ Server Endpoint
→ Operational Destination
→ Confirmation
```

This is the highest-value functional flow in the MVP.

---

# PART XIV — ROADMAP MAINTENANCE

## 87. Updating This Roadmap

Update this document when:

- a milestone changes;
- a feature moves between phases;
- a major task is completed;
- a major new dependency emerges;
- a business decision changes implementation order;
- evidence changes the product direction.

Do not update the roadmap for trivial implementation details.

---

## 88. Status Convention

Use:

```text
[ ] Not started
[x] Complete
```

For complex tracking, additional status labels may be introduced later.

Avoid creating a project-management system inside Markdown if a dedicated task tool becomes more useful.

---

## 89. Phase Promotion Rule

A future capability should move into the active phase only when:

1. there is a clear user or operational need;
2. current-phase fundamentals are stable enough;
3. the business can support the capability;
4. architecture implications are understood;
5. the roadmap is updated intentionally.

---

## 90. De-Scope Rule

Features may be removed from a phase when they:

- do not materially support the milestone objective;
- introduce disproportionate complexity;
- depend on unresolved business processes;
- cannot be maintained reliably.

De-scoping is preferable to launching unstable functionality.

---

# PART XV — DECISION LOG

## 91. Roadmap Decision Log

| Date | Decision | Reason | Status |
| --- | --- | --- | --- |
| 2026-09-15 | Build a conversion-oriented landing experience before ecommerce. | Validate demand and quote conversion before transactional complexity. | Approved |
| 2026-09-15 | Organize product evolution around Discovery → Education → Transaction. | Creates value before the customer already has a product link. | Approved |
| 2026-09-15 | Use curated content before real-time retailer synchronization. | Reduces technical risk and strengthens editorial differentiation. | Approved |
| 2026-09-15 | Use quote requests as the primary MVP conversion. | Matches the current business model without requiring checkout. | Approved |
| 2026-09-25 | Use Google Antigravity as the primary AI-assisted development environment. | Aligns project development around an agent-aware workflow. | Approved |
| 2026-09-25 | Standardize the repository and project documentation in English. | Keeps code, documentation, and agent instructions consistent. | Approved |
| 2026-09-25 | Use seven core project documents only: README, AGENTS, PRODUCT, WEBSITE, DESIGN, ARCHITECTURE, and ROADMAP. | Avoids unnecessary documentation fragmentation and duplication. | Approved |
| 2026-09-25 | Complete documentation before beginning structured MVP implementation. | Gives Antigravity clear sources of truth and reduces architectural drift. | Approved |

---

## 92. Guiding Roadmap Statement

> **Build only what the current phase needs, but build it cleanly enough that the next phase can grow from it.**

The execution order should remain:

```text
FOUNDATION
    ↓
CONVERSION
    ↓
DISCOVERY
    ↓
OPERATIONS
    ↓
CUSTOMER PLATFORM
    ↓
TRANSACTIONS
```

The project should not measure progress by how many features exist.

It should measure progress by whether each phase creates a stronger, more reliable connection between:

```text
CUSTOMER INTEREST
        ↓
BETTER PURCHASE DECISIONS
        ↓
QUALIFIED DEMAND
        ↓
EL PUENTE OPERATIONS
```

That is the roadmap.
