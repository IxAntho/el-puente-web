# El Puente Web — Roadmap

> Single source of truth for project execution.

**Current product milestone:** Conversion MVP  
**Current build stage:** Build Stage 3 — Frontend  
**Current task:** 3.1 Application Shell & Design Tokens  
**Foundation documentation:** Complete  

---

## 1. Execution Model

Two planning levels exist:

### Product Milestones
Long-term capability evolution.

### Build Stages
Practical delivery sequence for the current product milestone.

Do not create a competing roadmap.

---

## 2. Product Milestones

| Milestone | Goal | Status |
| --- | --- | --- |
| Foundation | Define product, UX, design, architecture, execution | ✅ Complete |
| Conversion MVP | Generate qualified quote requests | 🟡 Active |
| Content & Discovery Hub | Expand useful discovery/education | ⬜ Future |
| Connected Operations | Connect operational systems/data | ⬜ Future |
| Customer Platform | Accounts, quotes, orders, tracking | ⬜ Future |
| Digital Transactions | Online transactional capabilities | ⬜ Future |

---

## 3. Build Stages

| Stage | Objective | Status |
| --- | --- | --- |
| 0. Environment | Git/GitHub/dev environment | ✅ Complete |
| 1. Specification | Product + website definition | ✅ Complete |
| 2. UX/UI Foundation | Implementation-ready responsive design specification | ✅ Complete |
| 3. Frontend | Build interface and routes | 🟡 Active |
| 4. Content Integration | Populate real curated content | ⬜ Pending |
| 5. Backend & Forms | Activate quote submission and operational delivery | ⬜ Pending |
| 6. Deploy & Optimization | Production launch, analytics, performance, QA | ⬜ Pending |

---

## 4. Stage 0 — Environment

Complete:

- Git repository;
- GitHub remote;
- Antigravity workflow;
- base project environment.

Status:

> ✅ Complete

---

## 5. Stage 1 — Specification

Complete:

- `README.md`;
- `AGENTS.md`;
- `PRODUCT.md`;
- `WEBSITE.md`;
- `DESIGN.md`;
- `ARCHITECTURE.md`;
- `ROADMAP.md`;
- documentation ownership boundaries;
- MVP/non-goal definition;
- sitemap and core flows.

Status:

> ✅ Complete

---

## 6. Stage 2 — UX/UI Foundation

Goal:

> Give Antigravity enough approved UX and visual direction to implement without inventing hierarchy, CTA priorities, component patterns, or responsive behavior.

### 2.1 Design Readiness
✅ Complete

### 2.2 Homepage UX Architecture & Conversion Hierarchy
✅ Complete

Stored in `WEBSITE.md`.

### 2.3 Mobile Low-Fidelity Structure
✅ Complete

Stored in `DESIGN.md`.

### 2.4 Mobile UX Validation
✅ Complete

Locked outcomes:

- short high-intent path;
- one-input Quick Request;
- controlled homepage preview counts;
- no essential horizontal swipe;
- simple mobile navigation;
- mobile-first accessibility baseline.

### 2.5 Desktop Adaptation
✅ Complete

Desktop expands the same hierarchy through editorial composition.

### 2.6 Visual Direction
✅ Complete

Locked:

- minimalist;
- premium;
- editorial;
- Montserrat;
- official palette with Coral as a prominent editorial surface;
- purposeful imagery;
- restrained motion;
- no marketplace/SaaS visual language.

The official palette is defined in `DESIGN.md`. Final logo variants and homepage imagery remain launch inputs.

### 2.7 Core Component Patterns
✅ Complete

Defined in `DESIGN.md` and `ARCHITECTURE.md`.

### 2.8 High-Fidelity Stitch Design
➖ Optional / Deferred

Decision:

> **Stitch is no longer a mandatory implementation gate.**

The project will use code-first visual refinement in Antigravity.

Stitch may still be used for optional exploration.

### 2.9 Responsive + Accessibility Specification
✅ Complete

Implementation review will occur continuously during Stage 3 and again before launch.

### 2.10 Design Baseline Approval
✅ Complete

The documentation set is approved as the implementation baseline.

### 2.11 Antigravity Handoff
✅ Complete

Handoff consists of:

- `WEBSITE.md`;
- `DESIGN.md`;
- `ARCHITECTURE.md`;
- asset folders;
- this execution roadmap.

Stage 2 status:

> ✅ Complete

---

## 7. Stage 3 — Frontend

**Status:** 🟡 Active

Objective:

> Implement the approved Conversion MVP interface mobile-first.

### 3.1 Application Shell & Design Tokens
🟡 Next

Implement:

- global layout;
- Montserrat;
- semantic color variables;
- spacing/radius tokens;
- container;
- global base styles;
- Lucide;
- route skeletons.

Exit:

- app runs;
- global styles load;
- tokens are reusable;
- no major visual values are scattered arbitrarily.

### 3.2 Header, Navigation & Footer
⬜ Pending

Implement:

- desktop header;
- mobile menu;
- primary CTA;
- footer groups;
- keyboard/focus behavior.

### 3.3 Homepage — Mobile
⬜ Pending

Implement the approved mobile hierarchy in order.

Use development-safe neutral assets where final brand assets are unavailable.

### 3.4 Homepage — Responsive/Desktop
⬜ Pending

Expand mobile composition according to `DESIGN.md`.

### 3.5 Core Reusable Patterns
⬜ Pending

Implement only required patterns:

- buttons/links;
- form controls;
- content previews;
- opportunity;
- event;
- shipping box;
- process steps;
- states.

### 3.6 Secondary Routes
⬜ Pending

Implement:

- Explore;
- Store;
- Opportunities;
- Calendar/Event;
- How It Works;
- Guides/Guide;
- Shipping Boxes;
- About;
- FAQ;
- Policies;
- Privacy.

Content may use safe development placeholders where real business text is pending.

### 3.7 Quote Request UI
⬜ Pending

Implement:

- Quick Request;
- full request form UI;
- validation presentation;
- success/error/loading states;
- source-context preservation.

Production submission is Stage 5.

### 3.8 Frontend QA
⬜ Pending

Validate:

- small mobile;
- tablet;
- desktop;
- navigation;
- overflow;
- keyboard;
- focus;
- semantic HTML;
- form usability;
- build/lint.

### Stage 3 Exit Criteria

- all MVP routes render;
- homepage matches approved hierarchy;
- responsive behavior works;
- accessibility baseline passes manual review;
- form UI complete;
- no production backend dependency required to browse the frontend.

---

## 8. Stage 4 — Content Integration

Objective:

> Replace development placeholders with maintainable real content.

Integrate:

- launch retailers;
- categories;
- opportunities;
- shopping events;
- shipping boxes;
- guides;
- About content;
- FAQ;
- policies/privacy;
- approved images/logos.

Rules:

- no invented business facts;
- time-sensitive content has freshness metadata;
- reference prices show verification context;
- expired content does not appear active.

Exit:

- customer-facing pages contain production-approved content.

---

## 9. Stage 5 — Backend & Forms

Objective:

> Turn the frontend request flow into a reliable operational intake system.

Required decisions before implementation:

- final quote form fields;
- request destination/channel;
- responsible team/person;
- production response expectations;
- anti-spam approach;
- whether persistence/database is needed.

Implement:

- server validation;
- submission adapter;
- anti-spam/rate protection;
- operational delivery;
- safe logging;
- user-safe errors;
- confirmation behavior.

Exit:

- production quote requests reliably reach the business;
- duplicate/spam handling exists;
- no secret is exposed;
- failure/retry behavior is tested.

---

## 10. Stage 6 — Deploy & Optimization

Objective:

> Launch a reliable, measurable production website.

Required:

- production hosting;
- domain;
- environment configuration;
- metadata;
- sitemap/robots;
- analytics;
- performance pass;
- accessibility pass;
- final content/policy review;
- production form test;
- mobile-device test;
- error monitoring decision;
- launch checklist.

Minimum analytics events:

```text
view_home
click_primary_cta
start_quote_request
submit_quote_request
click_whatsapp
view_store
view_product
view_opportunity
view_guide
view_calendar_event
view_box
```

---

## 11. External Inputs — Non-Blocking for Frontend

These are still needed but should **not** stop Stage 3:

### Brand
- final web logo variants;
- final homepage imagery.

### Content
- launch retailer list;
- launch categories;
- initial opportunities;
- first guides/events;
- current shipping-box data.

Use clearly identified development placeholders until supplied.

---

## 12. Inputs Required Before Backend/Launch

These cannot be invented:

- production domain;
- final quote fields;
- request-management channel;
- quote owner/responder;
- public response expectation;
- quote validity;
- payment process;
- active delivery methods/locations;
- restricted products;
- cancellation/return rules;
- privacy wording;
- publishable trust evidence;
- content-maintenance owner.

These are business/launch dependencies, not frontend-foundation blockers.

---

## 13. Conversion MVP Acceptance Criteria

### Positioning
- clearly communicates access to the U.S. market;
- does not look like a traditional reseller/courier/marketplace.

### Conversion
- quote path visible early;
- Quick Request preserves input;
- full form works on mobile/desktop;
- submission is eventually operational.

### Discovery
- useful stores/categories/opportunities;
- users can act without already having a link.

### Trust
- process understandable;
- real dates/status used;
- unsupported claims absent;
- policies/privacy published before launch.

### Responsive & Accessibility
- no critical overflow;
- keyboard usable;
- focus visible;
- form labels/errors clear;
- WCAG 2.2 AA targeted.

### Technical
- builds successfully;
- secrets protected;
- production metadata configured;
- critical analytics active;
- quote path tested.

---

## 14. Execution Rules

1. One active build stage.
2. Work mobile-first.
3. Complete exit criteria before advancing.
4. Resolve decisions only when material.
5. Do not silently expand scope.
6. Update the owning source of truth only.
7. Keep documentation concise.
8. Use real business information only.
9. Frontend work may use clearly marked placeholders.
10. Code-first visual refinement is the approved approach.

---

## 15. Current Next Action

Start:

> **3.1 Application Shell & Design Tokens**

Recommended first implementation sequence:

```text
1. inspect current project files/package.json
2. confirm Next.js App Router structure
3. configure Montserrat
4. configure semantic design tokens
5. install/use Lucide
6. create Container + Section primitives
7. create route skeletons
8. verify mobile baseline
9. commit
```

Suggested commit:

```text
feat: establish frontend foundation and design tokens
```

---

## 16. Guiding Execution Statement

> **Build the simplest credible Conversion MVP, validate it, then expand only when real business needs justify the next layer of complexity.**
