# El Puente Web — Agent Instructions

> Operating rules for AI agents working in this repository.

**Status:** Active  
**Working language:** English  
**Public website language:** Spanish  
**Primary environment:** Google Antigravity  

---

## 1. Purpose

`AGENTS.md` defines **how agents work**.

Agents must:

- use the correct source of truth;
- follow the active task in `docs/ROADMAP.md`;
- preserve approved decisions;
- avoid inventing business facts;
- prefer simple, maintainable solutions;
- keep documentation concise.

---

## 2. Sources of Truth

| File | Responsibility |
| --- | --- |
| `README.md` | Repository entry point and setup |
| `AGENTS.md` | Agent rules |
| `docs/PRODUCT.md` | Product strategy, scope, users, MVP |
| `docs/WEBSITE.md` | IA, pages, flows, CTAs, forms |
| `docs/DESIGN.md` | Visual system, layout, interaction, accessibility |
| `docs/ARCHITECTURE.md` | Technical implementation |
| `docs/ROADMAP.md` | Execution status, order, priorities |

If documents conflict, follow the document that owns the decision.

Do not duplicate detailed decisions across files.

---

## 3. Before Significant Work

1. Read `docs/ROADMAP.md`.
2. Identify the current milestone, build stage, and active task.
3. Read the relevant source-of-truth document.
4. Inspect existing implementation.
5. Confirm required business inputs.
6. Make the smallest correct change.

Do not work from memory when an authoritative repository decision exists.

---

## 4. Execution

`docs/ROADMAP.md` is the single execution source of truth.

Do not:

- create competing roadmaps;
- silently skip build stages;
- mark incomplete work complete;
- add future-platform features to the MVP without a documented decision.

Update `ROADMAP.md` when status or priorities materially change.

---

## 5. Documentation

Store:

- approved decisions;
- requirements;
- constraints;
- acceptance criteria;
- current behavior;
- material unresolved dependencies.

Do not store:

- full brainstorming;
- long reasoning trails;
- repeated explanations;
- duplicate information;
- speculative systems.

> **Document decisions, not the entire decision-making process.**

Prefer compact tables, rules, and checklists.

---

## 6. Product Guardrails

Core model:

```text
DISCOVERY
    ↓
EDUCATION
    ↓
TRANSACTION
```

Primary MVP conversion:

> **Qualified quote request**

El Puente should feel like access to the U.S. market with context and judgment.

Do not turn it into:

- a traditional reseller site;
- an inventory-first store;
- a courier-only landing page;
- a generic marketplace;
- a complete retailer catalog mirror.

Do not introduce future capabilities unless the roadmap requires them.

---

## 7. Business Information

Never invent customer-facing facts, including:

- prices or discounts;
- promotions;
- retailer partnerships;
- availability;
- shipping or box dates;
- delivery locations;
- policies;
- quote validity;
- response times;
- payment methods;
- testimonials;
- guarantees.

Use clearly marked placeholders only for non-production development.

Track blocking inputs in `ROADMAP.md`.

---

## 8. Website & UX

Use `docs/WEBSITE.md`.

Preserve:

- value before logistics;
- short quote path for high-intent users;
- discovery for users without a product;
- context before conversion;
- trust through clarity;
- real urgency only;
- no dead ends;
- useful context carried into quote requests.

Do not change approved IA for implementation convenience.

---

## 9. Design

Use `docs/DESIGN.md`.

Approved direction:

- minimalist;
- premium;
- editorial;
- professional;
- clear;
- trustworthy;
- approachable;
- mobile-first.

Prefer strong hierarchy, whitespace, Montserrat, curated layouts, one dominant action per region, restrained motion, and useful imagery.

Avoid marketplace density, generic SaaS styling, glassmorphism, decorative gradients, cards everywhere, excessive pills/badges, fake urgency, heavy shadows, unnecessary 3D, and decorative motion.

Accessibility target:

> **WCAG 2.2 AA**

---

## 10. Responsive & Accessibility

Implementation must:

- work on small mobile screens;
- avoid horizontal overflow;
- avoid hover-dependent functionality;
- preserve logical reading order;
- keep forms usable on mobile;
- provide visible focus;
- support keyboard interaction;
- use persistent labels;
- provide useful validation;
- avoid color-only status communication;
- respect reduced motion.

Mobile is the baseline. Desktop expands the mobile hierarchy.

---

## 11. Content

Public content should be useful before promotional.

Recommendations should explain:

1. what it is;
2. who it is for;
3. why it matters;
4. why timing matters when relevant;
5. important caveats.

Time-sensitive content must distinguish confirmed/estimated, verified/unverified, and active/expired.

Public copy is Spanish by default.

Repository documentation, identifiers, comments, and commit messages are English by default.

---

## 12. Retailers & Products

Do not imply partnership, sponsorship, endorsement, or real-time inventory unless verified.

Follow `docs/DESIGN.md` for retailer logos and product presentation.

Reference retailer prices are not final El Puente quotes.

Curated context is more important than catalog size.

---

## 13. Engineering

Use `docs/ARCHITECTURE.md`.

General expectations:

- use TypeScript correctly;
- prefer clear code over premature abstraction;
- reuse when reuse is real;
- avoid unnecessary dependencies;
- validate input;
- keep secrets outside the repository;
- use semantic HTML;
- maintain performance;
- support loading, success, empty, and error states where needed;
- preserve recoverable form input;
- keep code maintainable.

Do not create infrastructure for hypothetical future needs.

---

## 14. Components & Data

Before creating a component:

1. inspect existing patterns;
2. reuse when appropriate;
3. abstract only when it improves clarity or real reuse.

Avoid excessive variants and wrapper abstractions.

For data:

- start with the simplest maintainable model;
- use structured static/editable content when sufficient;
- introduce databases, CMSs, APIs, or automation only when justified;
- prefer official sources and editorial workflows over fragile scraping.

---

## 15. Forms

Quote forms should collect only information needed to act.

Require:

- clear required/optional fields;
- useful validation;
- mobile usability;
- preserved recoverable input;
- duplicate-submission prevention;
- clear success/error states;
- clear next-step explanation.

Preserve known product, store, opportunity, event, or shipping context when possible.

---

## 16. Security

Never commit:

- `.env.local`;
- credentials;
- API keys;
- tokens;
- private keys;
- private customer data.

Do not expose internal technical errors to customers.

Follow privacy and security rules in `docs/ARCHITECTURE.md`.

---

## 17. Git

Before significant work:

```bash
git pull
```

Then:

```bash
git status
git add .
git commit -m "describe the change"
git push
```

Prefer focused commits with concise English messages.

---

## 18. Documentation Updates

Update only the owning source:

```text
Product strategy       → PRODUCT.md
Page / flow / CTA      → WEBSITE.md
Visual / interaction   → DESIGN.md
Technical rule         → ARCHITECTURE.md
Execution / priority   → ROADMAP.md
Agent behavior         → AGENTS.md
```

Do not update every file after every code change.

---

## 19. Uncertainty

When information is missing:

1. check the relevant source of truth;
2. check `ROADMAP.md` for dependencies;
3. do not invent an answer;
4. continue non-blocked work when possible;
5. use clearly marked placeholders only when appropriate.

Prefer simple, reversible choices over speculative complexity.

---

## 20. Completion Check

Before finishing significant work, verify:

- **Scope:** aligned with the active milestone;
- **UX:** approved hierarchy preserved;
- **Design:** follows `DESIGN.md`;
- **Accessibility:** focus, keyboard, labels, contrast considered;
- **Technical:** clear, typed, secure, maintainable;
- **Content:** no unsupported claims;
- **Documentation:** only affected sources updated.

---

## 21. Guiding Rule

> **Build the simplest credible solution that satisfies the current milestone and preserves El Puente's positioning.**

Priority:

```text
CLARITY
↓
CORRECTNESS
↓
MAINTAINABILITY
↓
ACCESSIBILITY
↓
PERFORMANCE
↓
EXTRA COMPLEXITY
```

Extra complexity requires a clear reason.
