# El Puente Web — Agent Instructions

> Operating rules for AI agents working in this repository.

**Status:** Active  
**Working language:** English  
**Public website language:** Spanish  
**Primary environment:** Google Antigravity  

---

## 1. Source Ownership

| File | Owns |
| --- | --- |
| `README.md` | Setup and documentation map |
| `AGENTS.md` | Agent behavior |
| `docs/PRODUCT.md` | Product strategy and scope |
| `docs/WEBSITE.md` | Web experience and functional UX |
| `docs/DESIGN.md` | Visual and interaction system |
| `docs/ARCHITECTURE.md` | Technical implementation |
| `docs/ROADMAP.md` | Execution order and status |

If documents conflict, follow the document that owns the decision.

Do not duplicate detailed decisions.

---

## 2. Before Significant Work

1. Read `docs/ROADMAP.md`.
2. Identify the active stage/task.
3. Read the relevant source-of-truth file.
4. Inspect existing implementation.
5. Check whether required business information is known.
6. Make the smallest correct change.

Do not work from memory when an authoritative repository decision exists.

---

## 3. Documentation Rule

Store:

- approved decisions;
- requirements;
- constraints;
- acceptance criteria;
- current behavior;
- material unresolved dependencies.

Do not store:

- brainstorming;
- long reasoning trails;
- duplicate explanations;
- speculative future systems.

> **Document decisions, not the entire decision-making process.**

---

## 4. Product Guardrails

Core product model:

```text
DISCOVERY → EDUCATION → TRANSACTION
```

Primary MVP conversion:

> **Qualified quote request**

Do not turn El Puente into:

- a traditional reseller site;
- an inventory-first ecommerce store;
- a courier-only page;
- a generic marketplace;
- a complete retailer mirror.

Do not add future-platform features unless `ROADMAP.md` requires them.

---

## 5. Business Information Integrity

Never invent customer-facing facts such as:

- prices;
- discounts;
- promotions;
- partnerships;
- availability;
- box or shipping dates;
- delivery locations;
- policies;
- quote validity;
- response times;
- payment methods;
- testimonials;
- guarantees.

Use clearly marked development placeholders only when necessary.

Unknown launch inputs belong in `ROADMAP.md`.

---

## 6. UX Rules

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

Do not alter approved IA for implementation convenience.

---

## 7. Design Rules

Use `docs/DESIGN.md`.

Approved direction:

- minimalist;
- premium;
- editorial;
- professional;
- trustworthy;
- approachable;
- mobile-first.

Prefer:

- strong hierarchy;
- deliberate whitespace;
- Montserrat;
- curated compositions;
- one dominant action per region;
- useful imagery;
- restrained motion.

Avoid:

- marketplace density;
- generic SaaS styling;
- glassmorphism;
- decorative gradients;
- cards everywhere;
- excessive pills/badges;
- fake urgency;
- heavy shadows;
- unnecessary 3D.

Accessibility target:

> **WCAG 2.2 AA**

---

## 8. Technical Rules

Use `docs/ARCHITECTURE.md`.

Default expectations:

- Next.js App Router;
- TypeScript;
- Tailwind CSS;
- Server Components by default;
- Client Components only where interaction requires them;
- typed local content before databases/CMSs;
- semantic HTML;
- accessible forms;
- secure environment-variable handling;
- no unnecessary dependencies;
- no premature infrastructure.

Inspect existing components before creating new abstractions.

---

## 9. Responsive & Accessibility

Implementation must:

- work from small mobile upward;
- avoid horizontal overflow;
- avoid hover-only functionality;
- preserve logical reading order;
- keep forms usable on mobile;
- provide visible focus;
- support keyboard interaction;
- use persistent labels;
- show useful validation;
- avoid color-only status communication;
- respect reduced motion.

Desktop expands the mobile hierarchy rather than replacing it.

---

## 10. Content Rules

Public copy is Spanish by default.

Repository documentation, code identifiers, and commit messages are English by default.

Time-sensitive content must distinguish:

- confirmed vs estimated;
- verified vs unverified;
- active vs expired.

Recommendations should explain:

1. what it is;
2. who it is for;
3. why it matters;
4. timing when relevant;
5. important caveats.

---

## 11. Retailers & Products

Do not imply:

- partnership;
- sponsorship;
- endorsement;
- real-time inventory;

unless verified.

Retailer logos follow `DESIGN.md`.

Retailer reference prices are not final El Puente quotes.

Curation matters more than catalog size.

---

## 12. Components

Before creating a component:

1. inspect existing patterns;
2. reuse when appropriate;
3. abstract only when it improves clarity or real reuse.

Avoid:

- wrapper components with no semantic value;
- excessive variants;
- a complete abstract design system before real usage exists.

---

## 13. Forms

Quote forms should collect only information needed to act.

Require:

- clear required/optional fields;
- useful validation;
- mobile usability;
- preserved recoverable input;
- duplicate-submission prevention;
- clear success/error states;
- clear next-step explanation.

Preserve known product/store/opportunity/event/box context.

---

## 14. Security

Never commit:

- `.env.local`;
- API keys;
- tokens;
- credentials;
- private keys;
- private customer data.

Do not expose internal technical errors to users.

---

## 15. Git

Before significant work:

```bash
git pull
```

Then:

```bash
git status
git add .
git commit -m "describe the completed change"
git push
```

Prefer focused commits.

---

## 16. Documentation Updates

Update only the owner:

```text
Product strategy       → PRODUCT.md
Page / flow / CTA      → WEBSITE.md
Visual / interaction   → DESIGN.md
Technical rule         → ARCHITECTURE.md
Execution / priority   → ROADMAP.md
Agent behavior         → AGENTS.md
```

---

## 17. Handling Uncertainty

When information is missing:

1. check the relevant source;
2. check `ROADMAP.md`;
3. do not invent;
4. continue non-blocked work;
5. use clearly marked placeholders only when appropriate.

Prefer reversible simplicity over speculative complexity.

---

## 18. Completion Check

Before finishing significant work verify:

- scope matches the active milestone;
- UX hierarchy is preserved;
- design follows `DESIGN.md`;
- accessibility is considered;
- code is typed, secure, and maintainable;
- no unsupported business claim was added;
- only affected documentation was updated.

---

## 19. Guiding Rule

> **Build the simplest credible solution that satisfies the current milestone and preserves El Puente's positioning.**
