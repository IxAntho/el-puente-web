# El Puente Web — Roadmap

> Single source of truth for project execution, delivery order, active work, milestones, priorities, dependencies, risks, and progression from the current MVP toward the broader El Puente platform.

**Status:** Active  
**Last updated:** September 25, 2026  
**Working language:** English  
**Primary market:** Guatemala  
**Current product milestone:** Conversion MVP  
**Current build stage:** Build Stage 2 — UX/UI Design  
**Current task:** 2.2 Homepage UX Architecture & Conversion Hierarchy  
**Current task status:** In progress

---

## 1. Purpose of This Document

This document answers:

> **What are we building now, what comes next, and in what order should the work happen?**

`ROADMAP.md` is the canonical execution source for El Puente Web.

Use it to determine:

- the current product milestone;
- the current build stage;
- the active task;
- the next approved task;
- phase boundaries;
- dependencies;
- pending business decisions;
- backlog priority;
- delivery risks;
- milestone acceptance criteria;
- progression from MVP to future platform capabilities.

If another project document contains an outdated execution status, phase label, or task order, this roadmap takes precedence for **execution status and sequencing**.

This document does **not** replace the responsibility of:

- `PRODUCT.md` → product strategy, scope, users, value proposition, and product principles;
- `WEBSITE.md` → information architecture, page structure, UX flows, CTAs, and forms;
- `DESIGN.md` → visual language, interface rules, responsive behavior, interaction, and accessibility;
- `ARCHITECTURE.md` → technical implementation, code architecture, data, APIs, security, testing, and deployment;
- `AGENTS.md` → persistent working rules for AI agents.

The roadmap should link to those sources of truth rather than duplicate their detailed specifications.

---

## 2. Execution Model

El Puente Web uses **two planning levels**.

### 2.1 Product Milestones

Product milestones describe how the platform evolves over time.

They answer:

> **What level of product capability are we trying to achieve?**

### 2.2 Build Stages

Build stages describe how the current product milestone is delivered.

They answer:

> **What kind of work are we doing right now?**

This distinction prevents ambiguous labels such as "Phase 2" from meaning both a design activity and a future operational product phase.

The project should use these terms consistently:

```text
PRODUCT MILESTONE
= level of product capability

BUILD STAGE
= delivery discipline / implementation step

TASK
= concrete unit of work inside a build stage
```

Example:

```text
Product Milestone
└── Conversion MVP

Build Stage
└── Stage 2 — UX/UI Design

Current Task
└── 2.2 Homepage UX Architecture & Conversion Hierarchy
```

---

## 3. Current Project State

### 3.1 Current Position

```text
Product Milestone: Conversion MVP
Build Stage: 2 — UX/UI Design
Current Task: 2.2 Homepage UX Architecture & Conversion Hierarchy
Status: In progress
```

### 3.2 Completed Work

The following build stages are considered complete enough to allow design work to proceed:

- [x] Build Stage 0 — Environment
- [x] Build Stage 1 — Specification

Completed foundation work includes:

- Git and GitHub repository configured;
- Antigravity development environment prepared;
- repository documentation architecture established;
- `README.md` established as repository entry point;
- `AGENTS.md` established for persistent agent instructions;
- `PRODUCT.md` established as product source of truth;
- `WEBSITE.md` established as web-experience source of truth;
- `DESIGN.md` established as design-system source of truth;
- `ARCHITECTURE.md` established as technical source of truth;
- `ROADMAP.md` established as execution source of truth;
- core MVP direction defined;
- Discovery → Education → Transaction approved;
- quote requests approved as the primary MVP conversion;
- mobile-first experience approved;
- curated discovery approved over complete retailer catalogs;
- initial homepage information hierarchy defined;
- visual direction established as minimalist, premium, editorial, professional, clear, trustworthy, and approachable.

### 3.3 Foundation Dependencies Still Open

Completion of Build Stages 0 and 1 does **not** mean every business or brand dependency is resolved.

The following may remain open while UX architecture and low-fidelity design proceed:

- official El Puente color values;
- final logo assets for web;
- final Montserrat delivery method and weights;
- launch stores;
- launch product categories;
- current shipping-box information;
- operationally confirmed quote fields;
- official WhatsApp and contact information;
- delivery methods;
- delivery locations;
- customer policies;
- privacy wording;
- FAQ answers;
- trust evidence;
- approved homepage imagery.

These items become blocking only when the active task requires them.

---

# PART I — PRODUCT ROADMAP

## 4. Product Roadmap Overview

The product roadmap describes the progressive evolution of El Puente Web.

```text
Foundation
    ↓
Conversion MVP
    ↓
Content & Discovery Hub
    ↓
Connected Operations
    ↓
Customer Platform
    ↓
Digital Transactions
```

The project should not implement capabilities from a later milestone merely because they are technically possible.

Every future capability should be justified by:

1. validated customer need;
2. operational readiness;
3. maintainability;
4. measurable value;
5. compatibility with the El Puente product strategy.

---

## 5. Milestone 0 — Foundation

### Objective

Establish the product definition, documentation system, development environment, technical direction, design principles, and business inputs required to build the MVP deliberately.

### Core Outcomes

- repository and version control;
- development environment;
- product strategy;
- website architecture;
- design direction;
- technical architecture;
- roadmap;
- MVP scope;
- business dependencies identified;
- launch requirements identified.

### Completion Standard

Foundation is sufficiently complete when the team can proceed into design and implementation without needing to redefine the product from zero.

Some unresolved brand or operational inputs may remain open if they do not block the next task.

### Status

**Substantially complete.**

Remaining dependencies are tracked in this roadmap and resolved when they become necessary.

---

## 6. Milestone 1 — Conversion MVP

### Objective

Launch a credible, mobile-first website that helps people discover the value of buying from the U.S. market through El Puente and converts qualified intent into structured quote requests.

### Primary Conversion

> **Qualified quote request**

### Required Product Outcomes

The MVP should provide:

- clear value proposition;
- mobile-first homepage;
- fast path for users who already know what they want;
- discovery path for users who do not yet know what to buy;
- curated store and product discovery;
- selected current opportunities;
- shopping-calendar context;
- current or next shipping-box information;
- clear How It Works explanation;
- educational content entry points;
- trust-building information;
- About surface;
- FAQ;
- Policies;
- Privacy;
- structured product / quote request;
- official contact paths;
- basic conversion measurement.

### Required Core Pages

- Homepage;
- How It Works;
- Request Product;
- About;
- Shipping Boxes;
- FAQ;
- Policies;
- Privacy.

Supporting discovery surfaces may begin in simplified form when necessary for the MVP:

- Explore;
- Opportunities;
- Shopping Calendar;
- Guides;
- selected Store pages.

### Non-Goals

The Conversion MVP does not require:

- ecommerce checkout;
- online payments;
- customer accounts;
- dashboards;
- saved favorites;
- automated order tracking;
- complete retailer catalog replication;
- real-time inventory synchronization;
- dynamic pricing engines;
- complex personalization;
- complex faceted search.

### Status

**Active product milestone.**

Delivery is managed through Build Stages 2–6 below.

---

## 7. Milestone 1.5 — Content & Discovery Hub

### Objective

Expand El Puente from a conversion-focused MVP into a stronger discovery and educational platform.

### Candidate Capabilities

- deeper editorial guides;
- annual shopping calendar;
- individual event pages;
- richer store pages;
- category discovery;
- curated product collections;
- basic useful filters when content volume justifies them;
- improved internal linking;
- stronger technical SEO;
- structured content-management workflow;
- reusable social-to-web campaign landing experiences.

### Entry Condition

Do not begin this milestone as a separate expansion effort until the Conversion MVP is functioning and the team can maintain the required content.

---

## 8. Milestone 2 — Connected Operations

### Objective

Connect the public website with internal operational workflows so quote requests, content, and customer intent can be managed more systematically.

### Candidate Capabilities

- internal request-management interface;
- quote history and statuses;
- operational notifications;
- lead-source tracking;
- lead-quality tracking;
- operational data integration;
- semiautomated selected-product updates;
- structured internal management of boxes and opportunities.

### Entry Condition

Begin only when manual MVP operations create enough volume or friction to justify internal tooling.

---

## 9. Milestone 3 — Customer Platform

### Objective

Give customers persistent access to their relationship with El Puente.

### Candidate Capabilities

- customer accounts;
- saved quotes;
- orders;
- tracking;
- favorites;
- box alerts;
- event alerts;
- personalized recommendations.

### Entry Condition

Customer accounts should be introduced only when persistent customer state creates clear business and user value.

---

## 10. Milestone 4 — Digital Transactions

### Objective

Introduce direct digital transaction capabilities when El Puente's pricing, operational, financial, and customer-service processes are mature enough to support them reliably.

### Candidate Capabilities

- checkout;
- payments;
- reliable import-cost calculation;
- automated confirmation;
- category-specific rules;
- retailer-specific rules;
- product-type rules.

### Entry Condition

Do not introduce checkout merely to resemble ecommerce.

Digital transactions require operational confidence, pricing reliability, appropriate policies, security, and maintainable business rules.

---

# PART II — MVP DELIVERY PLAN

## 11. Build Stage Overview

The active Conversion MVP is delivered through the following build stages:

| Build Stage                   | Objective                                                | Main Tools                         | Primary Output             | Status      |
| ----------------------------- | -------------------------------------------------------- | ---------------------------------- | -------------------------- | ----------- |
| **0 — Environment**           | Configure the development ecosystem                      | Antigravity + GitHub               | Project ready              | ✅ Complete |
| **1 — Specification**         | Define product, UX, design, architecture, and execution  | Markdown + Antigravity             | Core documentation         | ✅ Complete |
| **2 — UX/UI Design**          | Define and validate the interface before coding it       | Stitch + project docs              | Approved responsive design | 🟡 Active   |
| **3 — Frontend**              | Convert the approved experience into the application     | Stitch → Antigravity               | Functional frontend        | ⬜ Pending  |
| **4 — Content Integration**   | Replace placeholders with real business content          | Antigravity                        | Credible real-content MVP  | ⬜ Pending  |
| **5 — Backend & Forms**       | Connect quote requests and required operational behavior | Antigravity + backend/API services | Functional conversion flow | ⬜ Pending  |
| **6 — Deploy & Optimization** | Publish, validate, measure, and improve                  | Hosting + analytics + QA           | Production MVP             | ⬜ Pending  |

Build stages define delivery order. They do not replace the longer-term product milestones.

---

## 12. Build Stage 0 — Environment

### Objective

Configure the working ecosystem so development can proceed safely and consistently.

### Required Work

- [x] local development environment established;
- [x] Git installed and configured;
- [x] GitHub repository created;
- [x] remote repository connected;
- [x] push/pull workflow validated;
- [x] Antigravity project environment established;
- [x] repository security basics reviewed;
- [x] secrets excluded from version control.

### Exit Criteria

Stage 0 is complete when the repository can be worked on locally, synchronized with GitHub, and used safely from Antigravity.

### Status

**Complete.**

---

## 13. Build Stage 1 — Specification

### Objective

Create a durable project specification before major design or implementation work.

### Required Work

- [x] repository documentation architecture defined;
- [x] product source of truth created;
- [x] web-experience source of truth created;
- [x] design source of truth created;
- [x] technical source of truth created;
- [x] agent instructions created;
- [x] execution roadmap established;
- [x] MVP product direction defined;
- [x] website role defined;
- [x] critical user flows defined;
- [x] homepage structure defined;
- [x] visual design principles defined;
- [x] major technical direction defined.

### Exit Criteria

Stage 1 is complete when the project can enter UX/UI design without reopening fundamental questions about what El Puente Web is supposed to be.

### Status

**Complete.**

---

## 14. Build Stage 2 — UX/UI Design

### Objective

Translate the approved product and website strategy into a validated responsive interface before frontend implementation.

### Governing Sources

Consult:

- `WEBSITE.md` for page purpose, information architecture, user flows, forms, and CTA hierarchy;
- `DESIGN.md` for layout, visual hierarchy, typography, imagery, component behavior, responsiveness, interaction, and accessibility.

### Design Rule

Do not use Stitch as a substitute for product or UX decisions.

Stitch is used **after** the necessary hierarchy and UX logic are understood.

### Stage 2 Workflow

```text
Design Readiness
    ↓
Homepage UX Architecture
    ↓
Mobile Low-Fidelity Wireframe
    ↓
Mobile UX Validation
    ↓
Desktop Adaptation
    ↓
Visual Direction
    ↓
Core Component Patterns
    ↓
High-Fidelity Stitch Design
    ↓
Responsive + Accessibility Review
    ↓
Final Design Approval
    ↓
Stitch → Antigravity Handoff
```

### 2.1 Design Readiness

**Status:** ✅ Complete

Purpose:

- [x] confirm that the product and website strategy are sufficiently defined to begin design;
- [x] separate design decisions from business and implementation decisions;
- [x] identify missing assets and operational inputs;
- [x] prevent premature high-fidelity work.

Completed conclusions:

- [x] product positioning is sufficiently defined;
- [x] the primary conversion is sufficiently defined;
- [x] homepage structure is sufficiently defined;
- [x] mobile-first direction is approved;
- [x] visual direction is approved;
- [x] unresolved brand assets do not block low-fidelity UX work;
- [x] high-fidelity design must wait for the assets that materially affect it.

---

### 2.2 Homepage UX Architecture & Conversion Hierarchy

**Status:** ✅ Complete

Purpose:

Define the role of each homepage region before visual composition.

The homepage sequence currently defined in `WEBSITE.md` is:

```text
Hero
↓
Quick Product Request
↓
Explore the U.S. Market
↓
Why Buy in the United States
↓
Current Opportunities
↓
Shopping Calendar
↓
Current / Next Shipping Box
↓
How It Works
↓
Learn to Buy Better
↓
About El Puente
↓
Final Quote Request
```

Homepage UX Architecture & Conversion Hierarchy is complete when:

- [x] every homepage section has a defined user question;
- [x] every homepage section has a defined UX purpose;
- [x] information priority is defined;
- [x] primary CTA behavior is defined;
- [x] secondary actions are limited and justified;
- [x] mobile priorities are established;
- [x] Discovery / Education / Transaction responsibilities are clear;
- [x] trust responsibilities are distributed intentionally;
- [x] quote-context preservation is defined;
- [x] high-intent and discovery user paths are both supported;
- [x] CTA competition has been addressed;
- [x] unnecessary form duplication has been avoided;
- [x] homepage scroll weight is controlled through curated previews;
- [x] the architecture can now be translated into a mobile low-fidelity wireframe.

#### Exit Criteria

2.2 is complete when the homepage has an approved content and conversion architecture that can be represented as a low-fidelity mobile wireframe without making new strategic decisions during layout work.

---

### 2.3 Mobile Low-Fidelity Wireframe

**Status:** ✅ Complete

Purpose:

Translate the approved homepage architecture into the smallest useful viewport first.

Focus on:

- section order;
- content grouping;
- CTA placement;
- navigation;
- form entry points;
- image/content balance;
- spacing rhythm;
- hierarchy;
- scroll behavior.

Do **not** focus on:

- final brand colors;
- polished imagery;
- detailed motion;
- decorative effects;
- final component styling.

#### Exit Criteria

A complete mobile homepage wireframe exists and every major section has a clear purpose, hierarchy, and next action.

### Mobile Wireframe Validation Criteria

The mobile low-fidelity wireframe is approved when:

- [x] the value proposition appears before logistics;
- [x] the primary quote path is visible immediately;
- [x] high-intent users have a short conversion path;
- [x] users without a defined product have clear discovery options;
- [x] the Quick Product Request remains lighter than the full form;
- [x] sections follow the approved homepage architecture;
- [x] one primary content column is preserved;
- [x] no major section requires hover;
- [x] CTA hierarchy remains clear;
- [x] opportunities are curated rather than presented as a dense grid;
- [x] shopping-calendar content is previewed rather than fully reproduced;
- [x] the shipping box communicates timing clearly;
- [x] How It Works remains understandable without excessive copy;
- [x] educational content is intentionally limited on the homepage;
- [x] About reinforces trust without becoming a full company page;
- [x] the complete quote form is not duplicated at the bottom of the homepage;
- [x] the footer provides useful secondary navigation without reproducing every possible route;
- [x] the structure is ready for mobile UX validation before desktop adaptation.

---

### 2.4 Mobile UX Validation

**Status:** ✅ Complete

Validate the mobile wireframe against:

- primary user flows;
- quote-path visibility;
- readability;
- tap accessibility;
- form discoverability;
- content comprehension;
- section length;
- navigation usability;
- trust clarity;
- absence of dead ends.

#### Exit Criteria

The mobile hierarchy can be approved without relying on desktop layout to solve usability problems.

### Stage 2.4 Completion Criteria

Mobile UX Validation is complete when:

- [x] high-intent user flow has been validated;
- [x] discovery user flow has been validated;
- [x] trust-seeking user flow has been validated;
- [x] CTA density has been reviewed;
- [x] homepage scroll weight has been reviewed;
- [x] preview-content limits have been established;
- [x] Quick Product Request behavior has been clarified;
- [x] navigation behavior has been validated;
- [x] small-screen constraints have been defined;
- [x] accessibility expectations have been confirmed;
- [x] no homepage section requires reordering;
- [x] the mobile hierarchy is ready to expand to desktop.

---

### 2.5 Desktop Adaptation

**Status:** 🟡 In progress
**Current task:** Yes

Purpose:

Expand the validated mobile hierarchy for larger viewports.

Desktop should use additional space to improve:

- editorial rhythm;
- grouping;
- imagery;
- whitespace;
- multi-column composition;
- comparison;
- visual pacing.

Desktop should not simply stretch mobile cards across the viewport.

#### Exit Criteria

A desktop composition exists that preserves the same information hierarchy and user priorities as the approved mobile experience.

---

### 2.6 Visual Direction

**Status:** ⬜ Pending

Purpose:

Apply the approved El Puente visual language.

Required direction:

- minimalist;
- premium;
- editorial;
- professional;
- clear;
- trustworthy;
- approachable;
- Montserrat;
- deliberate whitespace;
- strong hierarchy;
- high-quality imagery;
- restrained motion;
- neutral-first treatment until official brand colors are confirmed.

Avoid:

- generic SaaS appearance;
- marketplace density;
- glassmorphism;
- decorative gradients;
- excessive pills;
- card-everywhere layouts;
- fake urgency;
- heavy shadows;
- unnecessary 3D;
- visual clutter.

#### Dependencies Before Final Lock

- official brand colors;
- official logo assets;
- approved retailer-logo handling;
- final font delivery method;
- icon library;
- representative homepage imagery.

---

### 2.7 Core Component Patterns

**Status:** ⬜ Pending

Define only patterns justified by real page requirements.

Likely core patterns include:

- header / navigation;
- buttons;
- text links;
- product request entry;
- form controls;
- store discovery pattern;
- product / opportunity pattern;
- shopping-event pattern;
- shipping-box pattern;
- guide preview;
- trust / information callout;
- footer;
- loading, success, error, and empty states where required.

Do not build a large abstract UI kit before real reuse exists.

#### Exit Criteria

The homepage and immediate MVP pages can reuse a coherent set of approved patterns without forcing unrelated content into identical cards.

---

### 2.8 High-Fidelity Design in Stitch

**Status:** ⬜ Pending

Purpose:

Use Stitch to explore and refine the approved visual execution.

Required approach:

1. begin from approved UX hierarchy;
2. start with the mobile concept;
3. preserve content priorities;
4. apply approved visual system;
5. explore desktop composition;
6. refine reusable component patterns;
7. reject proposals that conflict with `DESIGN.md`;
8. avoid allowing Stitch output to silently redefine the product.

#### Exit Criteria

A high-fidelity mobile and desktop design is approved for implementation.

---

### 2.9 Responsive + Accessibility Review

**Status:** ⬜ Pending

Validate:

- small-mobile behavior;
- tablet behavior;
- desktop behavior;
- no horizontal overflow;
- readable typography;
- visible primary actions;
- approximately 44 × 44 px interactive targets where applicable;
- WCAG 2.2 AA contrast target;
- keyboard expectations;
- focus-state requirements;
- form labels;
- error-state clarity;
- reduced-motion considerations;
- status information not dependent on color alone.

#### Exit Criteria

No major design issue prevents accessible implementation.

---

### 2.10 Final Design Approval

**Status:** ⬜ Pending

Approve:

- homepage mobile composition;
- homepage desktop composition;
- core component visual direction;
- form patterns and states;
- responsive behavior;
- imagery direction;
- final design decisions required for implementation.

Record approved system-level decisions in `DESIGN.md`.

---

### 2.11 Stitch → Antigravity Handoff

**Status:** ⬜ Pending

Prepare implementation context:

- approved screens;
- responsive intent;
- component patterns;
- interaction notes;
- form-state expectations;
- required assets;
- unresolved items clearly labeled;
- references to `WEBSITE.md` and `DESIGN.md`.

#### Stage 2 Exit Criteria

Build Stage 2 is complete when Antigravity can implement the approved experience without having to invent page hierarchy, CTA priorities, major visual rules, or core interaction behavior.

---

## 15. Build Stage 3 — Frontend

### Objective

Convert the approved UX/UI into a functional, responsive application.

### Main Work

- implement approved page shell;
- implement header and navigation;
- implement homepage;
- implement reusable components justified by the design;
- implement MVP routes;
- implement responsive behavior;
- implement accessible interaction states;
- implement structured content interfaces;
- preserve semantic HTML;
- preserve design hierarchy;
- optimize image behavior;
- maintain typed code;
- maintain performance discipline.

### Governing Rule

Implementation convenience must not silently redefine approved UX or design decisions.

If implementation reveals a real design problem:

1. identify the conflict;
2. resolve it against `WEBSITE.md` / `DESIGN.md`;
3. update the relevant source of truth if the decision changes;
4. continue implementation.

### Stage 3 Exit Criteria

The frontend:

- matches the approved design closely;
- functions across target viewport ranges;
- contains the required MVP routes;
- supports keyboard interaction where applicable;
- has no critical responsive defects;
- is ready for real content and backend integration.

### Status

**Pending.**

---

## 16. Build Stage 4 — Content Integration

### Objective

Replace design and development placeholders with real El Puente business content.

This stage is called **Content Integration**, not "Dynamic Content," because MVP content may initially use structured static data or lightweight editable content without requiring a database or complex CMS.

### Required Content

As applicable to the approved MVP:

- official brand assets;
- launch stores;
- launch categories;
- selected products;
- current opportunities;
- shopping-calendar events;
- current / next shipping box;
- How It Works content;
- About content;
- initial guides;
- FAQ;
- customer policies;
- privacy content;
- delivery information;
- official contact information;
- trust evidence;
- real or approved imagery.

### Content Integrity Requirements

Do not invent:

- retailer partnerships;
- prices;
- discounts;
- shipping dates;
- box dates;
- delivery locations;
- policies;
- testimonials;
- availability;
- guarantees;
- response times.

Time-sensitive content should include appropriate verification context.

### Stage 4 Exit Criteria

The MVP can be reviewed as a real customer experience rather than a prototype populated with placeholder information.

### Status

**Pending.**

---

## 17. Build Stage 5 — Backend & Forms

### Objective

Connect the conversion experience to reliable operational behavior.

### Required Work

Depending on confirmed architecture and business process:

- quote-request submission;
- server-side validation;
- client-side validation;
- spam / abuse protection;
- secure handling of environment variables;
- request delivery to the approved operational channel;
- preservation of useful context from entry surfaces;
- success state;
- recoverable error state;
- duplicate-submission protection;
- basic event tracking;
- operational notification;
- privacy-consistent data handling.

### Quote Request Principle

Collect enough information for El Puente to act.

Do not collect information merely because it may be useful someday.

### Stage 5 Exit Criteria

A user can complete the quote-request flow from a real device and El Puente reliably receives enough information to continue the operational process.

### Status

**Pending.**

---

## 18. Build Stage 6 — Deploy & Optimization

### Objective

Publish the Conversion MVP, validate it in production, measure behavior, and correct launch-critical issues.

### Required Work

- production hosting;
- production domain;
- environment configuration;
- production build validation;
- metadata;
- sitemap;
- indexing configuration;
- analytics;
- conversion events;
- performance testing;
- responsive QA;
- accessibility QA;
- critical user-flow QA;
- real-device mobile testing;
- broken-link checks;
- form-delivery checks;
- content freshness checks;
- launch monitoring;
- post-launch prioritization.

### Minimum Events

Where technically and legally appropriate:

```text
view_home
click_primary_cta
start_quote_request
submit_quote_request
click_whatsapp
view_store
view_product
view_guide
view_calendar_event
view_box
```

### Stage 6 Exit Criteria

The MVP is live, measurable, operationally usable, and free of launch-blocking defects.

### Status

**Pending.**

---

# PART III — CONVERSION MVP COMPLETION

## 19. Conversion MVP Acceptance Criteria

The Conversion MVP is considered ready when:

### Value & Positioning

- [ ] the value proposition is understandable within a few seconds;
- [ ] the site does not present El Puente as a traditional reseller or inventory-based marketplace;
- [ ] Discovery → Education → Transaction is reflected in the experience.

### Conversion

- [ ] the primary quote path is immediately discoverable;
- [ ] users can provide a product link or description;
- [ ] required and optional fields are clear;
- [ ] relevant variants can be entered;
- [ ] validation is understandable;
- [ ] recoverable input is preserved after errors;
- [ ] successful submission is clearly confirmed;
- [ ] users understand what happens next;
- [ ] El Puente receives the information required to act.

### Discovery

- [ ] users without a product link can discover useful stores, products, opportunities, or guidance;
- [ ] recommendations include context rather than acting as an undifferentiated catalog;
- [ ] stale opportunities are not presented as current.

### Operational Information

- [ ] current or next shipping-box information can be understood;
- [ ] estimated and confirmed dates are clearly distinguished;
- [ ] operational urgency is based on real dates;
- [ ] contact information is accurate.

### Trust

- [ ] How It Works is clear;
- [ ] About information is available;
- [ ] FAQ reflects real operations;
- [ ] policies reflect real business practice;
- [ ] privacy information is published;
- [ ] unsupported claims, fake testimonials, and fabricated review counts are absent.

### Responsive & Accessibility

- [ ] critical flows work on mobile and desktop;
- [ ] mobile navigation is usable;
- [ ] forms are easy to complete on mobile;
- [ ] no critical horizontal overflow exists;
- [ ] primary actions remain visible and understandable;
- [ ] visible focus states are supported;
- [ ] interaction does not depend on hover;
- [ ] critical information does not depend on color alone;
- [ ] accessibility review targets WCAG 2.2 AA.

### Technical & Launch

- [ ] production build succeeds;
- [ ] critical routes work;
- [ ] images are appropriately optimized;
- [ ] metadata is present;
- [ ] sitemap / indexing basics are configured;
- [ ] sensitive values are not exposed in the repository;
- [ ] critical analytics events are recorded;
- [ ] quote delivery works in production;
- [ ] critical flows have been tested on real mobile devices.

---

## 20. Current Priorities

### Priority 1 — Complete Build Stage 2

Current order:

- [x] 2.1 Design Readiness
- [ ] 2.2 Homepage UX Architecture & Conversion Hierarchy
- [ ] 2.3 Mobile Low-Fidelity Wireframe
- [ ] 2.4 Mobile UX Validation
- [ ] 2.5 Desktop Adaptation
- [ ] 2.6 Visual Direction
- [ ] 2.7 Core Component Patterns
- [ ] 2.8 High-Fidelity Design in Stitch
- [ ] 2.9 Responsive + Accessibility Review
- [ ] 2.10 Final Design Approval
- [ ] 2.11 Stitch → Antigravity Handoff

### Priority 2 — Resolve High-Impact Inputs Before They Become Blocking

- [ ] confirm official brand colors;
- [ ] confirm web-ready logo assets;
- [ ] confirm launch stores;
- [ ] confirm launch product categories;
- [ ] confirm quote-request fields with operations;
- [ ] confirm official contact channels;
- [ ] confirm current shipping-box data;
- [ ] confirm delivery methods and locations;
- [ ] confirm customer policies;
- [ ] confirm privacy requirements;
- [ ] collect trust evidence;
- [ ] collect homepage and content imagery.

### Priority 3 — Prepare for Frontend

Do not begin implementation before Stage 2 exit criteria are met.

Preparation may include:

- asset organization;
- content inventory;
- implementation notes;
- technical dependency review.

It should not include building unapproved production UI.

---

## 21. Pending Business Decisions

Resolve these before the task that depends on them:

1. What is the official production domain?
2. What are the final El Puente brand colors?
3. Which logo variants are approved for web?
4. Which stores are included at launch?
5. Which product categories are included at launch?
6. Which fields does the team actually require to produce a quote?
7. Which channel receives and manages quote requests?
8. Who responds to quote requests?
9. What response expectation may be communicated publicly?
10. What are the quote-validity rules?
11. What is the confirmed payment process?
12. Which delivery methods are active?
13. Which delivery locations are active?
14. Which products are restricted or unsupported?
15. What are the cancellation and return rules?
16. What privacy language is required?
17. What trust evidence can be published?
18. Who owns ongoing content maintenance after launch?

Do not invent answers to unresolved operational questions.

---

## 22. Pending Design Decisions

Tracked in `DESIGN.md`; listed here only because they may affect execution timing:

- [ ] official El Puente color values;
- [ ] final Montserrat weights and delivery method;
- [ ] official logo assets for web;
- [ ] approved retailer-logo handling;
- [ ] icon library;
- [ ] final spacing-token implementation;
- [ ] final breakpoint values;
- [ ] final button dimensions;
- [ ] final input dimensions;
- [ ] accessibility validation of official palette;
- [ ] homepage mobile wireframe;
- [ ] homepage desktop composition;
- [ ] core component visual approval;
- [ ] form-state visual approval.

Detailed visual decisions belong in `DESIGN.md`, not here.

---

## 23. Pending Technical Decisions

Detailed technical decisions belong in `ARCHITECTURE.md`.

Execution may eventually require decisions regarding:

- production hosting;
- production domain configuration;
- analytics provider;
- form-delivery mechanism;
- spam protection;
- persistence / database timing;
- content-management approach;
- operational integrations;
- error monitoring;
- image pipeline;
- testing strategy;
- deployment workflow.

Technical choices should be made when the relevant build stage requires them.

Avoid premature infrastructure.

---

## 24. Initial Backlog

### High Priority — Conversion MVP

- [ ] complete homepage UX architecture;
- [ ] create mobile homepage wireframe;
- [ ] validate mobile experience;
- [ ] create desktop adaptation;
- [ ] approve visual direction;
- [ ] approve core component patterns;
- [ ] complete high-fidelity homepage design;
- [ ] implement frontend;
- [ ] integrate real launch content;
- [ ] implement quote-request flow;
- [ ] publish current shipping-box information;
- [ ] publish FAQ, Policies, and Privacy;
- [ ] configure analytics;
- [ ] complete production QA;
- [ ] deploy MVP.

### Medium Priority — Supporting Discovery

- [ ] create initial store pages;
- [ ] publish selected opportunities;
- [ ] build useful shopping-calendar content;
- [ ] publish initial guides;
- [ ] strengthen internal linking;
- [ ] establish editorial update routine;
- [ ] prepare technical SEO and structured data where justified.

### Future Priority

- [ ] evaluate official feeds and APIs;
- [ ] introduce semiautomated selected-product updates;
- [ ] design internal operations panel;
- [ ] add quote history and statuses;
- [ ] add customer accounts;
- [ ] add orders;
- [ ] add tracking;
- [ ] add favorites;
- [ ] add customer alerts;
- [ ] evaluate personalized recommendations;
- [ ] evaluate payments;
- [ ] evaluate checkout.

Future items do not belong in the current MVP unless this roadmap is deliberately revised.

---

## 25. Main Risks

| Risk                                           | Impact                                          | Mitigation                                                                          |
| ---------------------------------------------- | ----------------------------------------------- | ----------------------------------------------------------------------------------- |
| Designing before hierarchy is validated        | Attractive interface with weak conversion logic | Complete UX architecture and mobile wireframe before high fidelity                  |
| Overdeveloping the design system               | Delayed MVP and unnecessary complexity          | Create patterns only when real reuse exists                                         |
| Integrating too many stores too early          | Delays, maintenance burden, unreliable data     | Curate manually first; automate only justified sources                              |
| Turning the site into a generic catalog        | Loss of differentiation                         | Require editorial context and judgment                                              |
| Publishing stale prices or offers              | Loss of trust                                   | Use verification dates, validity, and editorial review                              |
| Incomplete quote requests                      | Increased operational effort                    | Keep the form focused, validated, and aligned with operations                       |
| Promising absolute savings or timing           | Incorrect expectations and customer disputes    | Use transparent language and visible conditions                                     |
| Depending exclusively on WhatsApp              | Fragmented data and weak measurement            | Capture structured website requests and use WhatsApp as follow-up where appropriate |
| Publishing content without ownership           | Rapidly outdated website                        | Establish clear update responsibilities                                             |
| Introducing databases/CMS complexity too early | Slower delivery and unnecessary maintenance     | Begin with the simplest maintainable content model                                  |
| Adding checkout too early                      | Financial and operational complexity            | Wait until quote and order operations are mature                                    |
| Allowing generated design to redefine strategy | Product drift                                   | Evaluate Stitch output against `WEBSITE.md` and `DESIGN.md`                         |
| Treating desktop as the primary design         | Weak experience for expected traffic sources    | Validate mobile first                                                               |
| Using placeholder operational facts as if real | Loss of trust                                   | Never invent dates, policies, prices, locations, or guarantees                      |

---

## 26. Execution Rules

### 26.1 One Active Build Stage

The project should normally have one primary active build stage.

Work from later stages may be prepared only when it does not bypass unresolved decisions in the active stage.

### 26.2 One Active Task

Within the active build stage, identify one current task whenever practical.

This prevents the project from becoming a collection of partially completed work.

### 26.3 Exit Criteria Before Advancement

Do not mark a build stage complete because work has started in the next stage.

A stage is complete when its exit criteria are satisfied.

### 26.4 Resolve Decisions When They Become Material

Not every open question must be answered immediately.

Resolve a dependency before it blocks the next approved task.

### 26.5 No Silent Scope Expansion

If new work appears during implementation:

1. identify whether it is required for the current milestone;
2. check whether an existing source of truth already covers it;
3. add it to the roadmap only if it changes execution;
4. defer future-platform features unless there is a documented reason to promote them.

### 26.6 Keep Sources of Truth Separate

Use:

```text
PRODUCT.md
→ What and why

WEBSITE.md
→ Web experience

DESIGN.md
→ Appearance and interaction

ARCHITECTURE.md
→ Technical implementation

ROADMAP.md
→ Execution, status, order, priorities
```

Do not copy detailed decisions between documents unnecessarily.

### 26.7 Update This File When Execution Changes

Update `ROADMAP.md` when:

- the active task changes;
- a build stage is completed;
- a product milestone changes;
- priority changes materially;
- a dependency becomes blocking;
- a backlog item is promoted;
- a new execution risk is identified;
- acceptance criteria change;
- the approved delivery sequence changes.

---

## 27. How to Resume Work

At the beginning of a new work session:

1. synchronize the Git branch;
2. read `AGENTS.md`;
3. check the status block at the top of `ROADMAP.md`;
4. consult the source-of-truth document relevant to the active task;
5. continue the current task;
6. update `ROADMAP.md` when task status changes;
7. commit meaningful completed work.

Current resume instruction:

```text
Product Milestone:
Conversion MVP

Build Stage:
2 — UX/UI Design

Current Task:
2.2 Homepage UX Architecture & Conversion Hierarchy

Next Task After Approval:
2.3 Mobile Low-Fidelity Wireframe
```

---

## 28. Decision Log

| Date       | Decision                                                                                    | Reason                                                                                                        | Status   |
| ---------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | -------- |
| 2026-09-15 | Build a conversion-oriented web experience before full ecommerce.                           | Validate intent and operational flow before adding transaction complexity.                                    | Approved |
| 2026-09-15 | Organize the experience around Discovery → Education → Transaction.                         | Support customers before and after they identify a product.                                                   | Approved |
| 2026-09-15 | Use curated store and product content before large automated catalogs.                      | Preserve editorial judgment and reduce technical risk.                                                        | Approved |
| 2026-09-15 | Use quote requests as the primary MVP conversion.                                           | Capture purchase intent without requiring inventory, accounts, or checkout.                                   | Approved |
| 2026-09-25 | Use seven core project documents with separated responsibilities.                           | Reduce duplication and contradictory project documentation.                                                   | Approved |
| 2026-09-25 | Treat `ROADMAP.md` as the single source of truth for project execution.                     | Eliminate competing roadmaps and ambiguous execution status.                                                  | Approved |
| 2026-09-25 | Separate Product Milestones from Build Stages.                                              | Prevent conflicts such as "Phase 2" meaning both design and connected operations.                             | Approved |
| 2026-09-25 | Use Build Stages 0–6 for delivery of the current MVP.                                       | Preserve the practical workflow used to build the project while keeping the long-term product roadmap intact. | Approved |
| 2026-09-25 | Rename the former "Dynamic Content" stage to "Content Integration."                         | Avoid implying that a database, CMS, or API is required before justified.                                     | Approved |
| 2026-09-25 | Make Build Stage 2 mobile-first and validate UX hierarchy before high-fidelity Stitch work. | Prevent visual exploration from replacing product and UX decisions.                                           | Approved |

---

## 29. Guiding Execution Statement

> **Build the simplest credible version of El Puente Web that helps users discover, understand, trust, and act — then expand only when evidence and operations justify the next level of complexity.**

For every roadmap decision, ask:

```text
Does this help us deliver the current milestone?
        ↓
Is it required now?
        ↓
Is the relevant source of truth already clear?
        ↓
Can we implement it without unnecessary complexity?
        ↓
Can the business maintain it?
```

If the answer is unclear, do not silently expand scope.

---

## 30. Current Next Action

The project should now continue with:

> **Build Stage 2.2 — Homepage UX Architecture & Conversion Hierarchy**

Do not begin high-fidelity Stitch design yet.

The immediate objective is to approve the homepage's complete UX and conversion hierarchy so the next task can be:

> **Build Stage 2.3 — Mobile Low-Fidelity Wireframe**
