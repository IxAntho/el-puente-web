# El Puente Web — Website

> Source of truth for information architecture, page responsibilities, navigation, user flows, CTAs, forms, and functional UX.

**Status:** Implementation-ready  
**Product focus:** Conversion MVP  
**Primary market:** Guatemala  
**Public experience:** Spanish  

---

## 1. Ownership

`WEBSITE.md` owns:

- sitemap/navigation;
- page responsibilities;
- homepage hierarchy;
- CTAs;
- forms/request behavior;
- critical user flows;
- trust/freshness UX;
- functional acceptance criteria.

| Topic | Owner |
| --- | --- |
| Product | `PRODUCT.md` |
| Visual / interaction design | `DESIGN.md` |
| Technical implementation | `ARCHITECTURE.md` |
| Execution | `ROADMAP.md` |

---

## 2. UX Objective

> **Help users understand El Puente quickly and move naturally toward a qualified quote request.**

```text
INTEREST → UNDERSTANDING → CONFIDENCE → QUOTE REQUEST
```

Support:

- users with a known product;
- users with a need but no product;
- discovery-driven users;
- event/promotion-driven users;
- trust-seeking users;
- users checking shipping timing.

A visitor should not need to understand the entire website before acting.

---

## 3. UX Principles

1. Value before logistics.
2. Mobile first.
3. Short path for high intent.
4. Discovery for uncertain users.
5. Context before conversion.
6. Trust through clarity.
7. Real urgency only.
8. No dead ends.
9. Preserve known context.
10. Curation over density.

---

## 4. Navigation

```text
Explore
Opportunities
Shopping Calendar
How It Works
Guides
Shipping Boxes
About
Request a Product
```

Primary conversion CTA:

> **Request a Product**

Mobile navigation remains single-level.

---

## 5. Sitemap

```text
/
├── explore/
│   └── [store]/
├── opportunities/
├── calendar/
│   └── [event]/
├── how-it-works/
├── guides/
│   └── [slug]/
├── shipping-boxes/
├── about/
├── request-product/
├── faq/
└── politicas/
```

Accounts, orders, tracking, favorites, and checkout are future-scope only.

---

## 6. Page Matrix

| Route | Responsibility | Primary Outcome |
| --- | --- | --- |
| `/` | Orient, build interest/trust, convert | Request Product / Quote |
| `/explore/` | Curated discovery | Explore / Request |
| `/explore/[store]/` | Retailer relevance + selected content | View / Request |
| `/opportunities/` | Current purchase opportunities | Request Quote |
| `/calendar/` | Relevant U.S. shopping periods | View Event |
| `/calendar/[event]/` | Event guidance and preparation | Request Product |
| `/how-it-works/` | Process clarity | Request Product |
| `/guides/` | Educational content index | Read Guide |
| `/guides/[slug]/` | Purchase-decision guidance | Contextual action |
| `/shipping-boxes/` | Shipping-cycle information | Request / Details |
| `/about/` | Positioning and trust | Learn / Request |
| `/request-product/` | Main conversion form | Request Quote |
| `/faq/` | Resolve friction | Relevant next action |
| `/politicas` | Commercial policies and consumer rights | Understand conditions before confirming a purchase |
| `/politicas#privacidad-seguridad-y-derechos` | Data handling, support, and consumer rights | Understand privacy and find help |

---

## 7. Homepage

### Questions Answered

1. Why should I care?
2. What can I buy?
3. Why buy in the U.S.?
4. What is worth considering now?
5. When should I buy?
6. How does El Puente work?
7. Can I trust it?
8. What should I do next?

The homepage is an orientation and conversion surface, not a full archive.

### Homepage Sequence

The chapter order follows Discovery → Education → Transaction. The hero and Quick Request give ready-to-buy visitors a direct path.

1. Hero and Quick Request
2. Service selection
3. Category and retailer discovery
4. Immediate-delivery discovery
5. Why buy in the U.S.
6. Opportunity guidance and shopping calendar
7. Assisted purchasing process, benefits and referrals
8. About El Puente and shipping information
9. Final quote action and footer

Existing section anchors remain navigable when their topics share a chapter.

### Architecture

| Section | Purpose | Main Action | Priority |
| --- | --- | --- | --- |
| Hero | Immediate value | Request a Product | High |
| Quick Request | Capture high intent | Continue Request | High |
| Services | Help visitors choose who makes the purchase and what El Puente handles | Start a product quote or a service inquiry | High |
| Explore | Create discovery | Explore Products | High |
| Immediate Delivery | Introduce products that visitors can ask about for delivery in Guatemala | Prepare an availability inquiry | Medium–High |
| Why U.S. | Explain value | No dominant CTA | Medium |
| Opportunities | Convert timely relevance | Request a Quote | High |
| Calendar | Anticipate timing | View Calendar | Medium |
| Shipping Box | Show operational timing | State-dependent | High |
| How It Works | Reduce uncertainty | Request a Product | Medium–High |
| Benefits | Explain quote review, ordering support, delivery coordination and referral rewards | View referral terms | Medium |
| About | Reinforce trust | Learn About El Puente | Medium |
| Final Quote | Close the journey | Request a Quote | High |

### Homepage Limits

- Explore: 3–4 featured entries.
- Opportunities: 1 featured + up to 2 secondary.
- Calendar: 1 primary + up to 2 upcoming.
- Guides: 1 featured + up to 2 secondary.
- Never reproduce complete destination collections on the homepage.

---

## 8. Homepage Section Contract

### Hero

Must contain:

- value proposition;
- short supporting copy;
- `Request a Product`;
- `See How It Works`;
- relevant visual.

Lead with what visitors could wear, use, or give. Follow with a plain explanation of finding, quoting, and bringing U.S. purchases to Guatemala.

### Services

Keep assisted purchasing as the primary action. Explain each service with four short steps and label which party places the order. Link locker and commercial inquiries to the official WhatsApp conversation. Offer a service-specific draft for shipping and commercial quotes through `/request-product`.

### Quick Product Request

```text
Product link or short description
→ Continue Request
→ Full request flow if needed
```

Rules:

- one initial input;
- accepts link, product name, or short description;
- initial value persists into full request flow;
- no full customer form on homepage;
- use `Continue Request`, not `Send Request`, while more data is required.

### Explore

Curated retailers/categories/products/collections.

Do not imply:

- complete retailer catalogs;
- partnership;
- real-time inventory unless verified.

### Why Buy in the U.S.

Topics:

- greater variety;
- promotional periods;
- earlier launches;
- exclusive products;
- potential savings.

Never claim importing is always cheaper.

### Opportunities

When relevant show:

- retailer;
- product/campaign;
- why it matters;
- verified reference price;
- verification date;
- validity/deadline;
- caveats;
- quote action.

Expired information must not look active.

### Immediate Delivery

Use the campaign photos as product references. Omit historic pricing, quantities and deadlines from the selection. Label availability as pending until the team confirms local stock and delivery options. Use the shared request route to prepare a draft with the selected product and an availability question.

### Shopping Calendar

```text
U.S. EVENT → PURCHASE OPPORTUNITY → EL PUENTE SHIPPING CONTEXT
```

Clearly distinguish estimated and confirmed dates.

### Shipping Box

Show:

- name/number;
- status;
- order deadline;
- estimated shipping date;
- public note;
- next action.

Status model:

```text
Upcoming | Open | Closed | In Transit | Delivered
```

### How It Works

```text
Find Something
→ Get a Quote
→ Confirm Purchase
→ El Puente Imports It
→ Receive It
```

### Benefits

Show what customers can review before confirming a purchase and what El Puente coordinates after confirmation. Display both retail referral rewards up front and place qualification and redemption terms in a native disclosure.

### About

Explain why a team in Guatemala helps visitors explore the U.S. market and make purchase decisions with confidence. Show the work behind the service and give visitors a way to discover more or get in touch.

### Final Quote

Show:

- concise closing context;
- what happens next;
- `Request a Quote`;
- optional official contact.

Do not duplicate the complete form.

---

## 9. Quote Request

Route:

```text
/request-product/
```

Purpose:

> **Collect only enough information for El Puente to evaluate and continue a purchase request.**

### Field Contract

| Group | Fields |
| --- | --- |
| Clientes | Product link or description, quantity, optional variant and referral code |
| Casillero | Package description, optional estimated dimensions, weight and shipment details |
| Negocios | Business name, products or supplies, estimated quantities and commercial needs |

Exact fields may be adjusted only to match real operations.

Primary CTA:

> **Request a Quote**

After server validation:

- show the prepared draft and an edit action;
- open the official WhatsApp conversation with the reviewed draft on explicit customer action, with manual copying available as a fallback;
- confirm receipt only when delivery to El Puente is verifiable.

Do not promise a response time until confirmed by the business.

---

## 10. Context Preservation

Request entry points may include:

- homepage;
- store;
- recommendation;
- opportunity;
- guide;
- event;
- shipping box;
- campaign;
- direct route.

Known context should be carried into the request whenever possible.

```text
Opportunity → Request Quote → opportunity/store/product context preserved
Store Product → Request → retailer/product context preserved
```

---

## 11. Critical Flows

### Product-Ready

```text
Entry
→ Request / Quick Request
→ Product Details
→ Contact
→ Submit
→ Confirmation
```

### Need-Driven

```text
Homepage
→ Explore
→ Store / Category / Recommendation
→ Product / Opportunity
→ Request
```

### Opportunity-Driven

```text
Homepage / Opportunities
→ Opportunity
→ Relevance
→ Request
```

### Timing-Driven

```text
Calendar
→ Event
→ Categories / Stores
→ Shipping Context
→ Request or Return Later
```

### Trust-Seeking

```text
Homepage
→ How It Works
→ FAQ / Policies / About
→ Request
```

### Social Traffic

```text
Social Campaign
→ Matching Website Content
→ Relevant Recommendation
→ Direct Request Path
```

Specific campaigns should not default to the generic homepage when a better destination exists.

---

## 12. CTA System

### Primary
- `Request a Product`
- `Request a Quote`
- `Continue Request`

### Secondary
- `Explore Products`
- `See How It Works`
- `View Opportunities`
- `View Shopping Calendar`
- `View Guides`
- `View Box Details`
- `Learn About El Puente`

### Tertiary
- `View Store`
- `View Event`
- `Read Guide`

Rules:

- one dominant action per region;
- do not make every link a button;
- action text must describe what happens;
- repeated transactional CTAs are acceptable at different intent stages.

---

## 13. Discovery Content Rules

Store/discovery surfaces should explain:

- why the retailer/category matters;
- selected products;
- current opportunities;
- related guidance;
- how to request something.

Do not:

- mirror full catalogs;
- imply partnership unless verified;
- imply real-time inventory unless verified;
- display stale promotions as current.

---

## 14. Opportunities, Events, Guides & Boxes

### Opportunities

May include:

- verified promotions;
- seasonal events;
- limited launches;
- strong-value situations;
- strategically timed recommendations.

Editorial explanation is required.

### Calendar / Events

Show:

- event name;
- confirmed or estimated date;
- relevant retailers/categories;
- short explanation;
- related shipping context where relevant.

Historical recurring dates are not guaranteed future dates.

### Guides

```text
Title
→ Summary
→ Guidance
→ Examples
→ Risks / Caveats
→ Related Content
→ Useful Next Action
```

Do not force irrelevant quote CTAs.

### Shipping Boxes

May show:

- name;
- status;
- opening date;
- order deadline;
- estimated shipping date;
- delivery context where appropriate;
- public note;
- action.

All timing must reflect real operations. On the homepage, **Envíos a Guatemala** at `/#envios` shows the current or most recent published cycle and the next upcoming one. The final order day is inclusive in Guatemala. Shipping and arrival are estimates. With no published dates or a database outage, customers can still ask about timing when requesting a quotation. [Cycle workflow](./IMPORTATION-CYCLES.md#editorial-workflow)

---

## 15. FAQ, Policies & Privacy

### FAQ
Only answer real operational questions.

### Policies

Link to `/politicas` from the homepage confidence section, navigation, and global footer. Group the owner-supplied policies into anchored categories with native accordions. Keep official WhatsApp support and the DIACO resource visible. Quote confirmations, delivery terms, and remedies belong in the policy copy.

The page covers:

- quote validity;
- payment;
- purchasing;
- cancellation/returns;
- retailer limitations;
- restricted products;
- delivery;
- shipping estimates;
- customer responsibilities.

Policy language must match actual business practice.

### Privacy
Explain:

- what data is collected;
- why;
- how it is used;
- contact method for privacy questions;
- relevant third parties.

Before production, verify how the business and its providers use and share personal information, how staff handle corrections and promotional opt-outs, and how official channels safeguard credentials. Confirm current activation and eligibility for the referral program before making any active offer. Show an update date after formal approval.

Technical implementation belongs in `ARCHITECTURE.md`.

---

## 16. Trust, Price & Freshness

Trust is distributed throughout the site.

Use:

- transparent process;
- realistic dates/timing;
- verified information;
- real business information;
- clear quote conditions;
- real customer evidence when available.

Never use fabricated testimonials, fake review counts, fake partnerships, false scarcity, or unsupported guarantees.

### Reference Prices

When shown:

- identify currency;
- indicate prices may change;
- include verification context;
- distinguish retailer reference price from final El Puente quote.

Suggested pattern:

> **Reference price — verified on [date]**

### Freshness

Especially important for:

- opportunities;
- prices;
- promotions;
- events;
- shipping boxes.

Expired content must be removed, archived, or marked ended.

---

## 17. Search, Filters & Campaign Pages

**Search:** deferred until content volume justifies it.

**Filters:** use only when they materially reduce friction.

**Campaign pages:** create only when they match a real campaign, preserve context, avoid unnecessary duplication, and provide a direct path to action.

---

## 18. UX States

### Empty
Explain what is missing, why, and the next action.

### Loading
Communicate progress and prevent duplicate submissions.

### Error
Explain the problem, preserve recoverable input, provide recovery, hide technical details.

### Success
Confirm completion, next step, and expected follow-up.

---

## 19. Footer

| Group | Links |
| --- | --- |
| Explore | Explore, Immediate Delivery, Opportunities, Shopping Calendar |
| El Puente | Services, How It Works, Benefits, Shipping, About, Request a Product, Commercial Policies |
| Social and contact | Instagram, Facebook, WhatsApp |

Do not turn the footer into a complete sitemap.

---

## 20. Internal Linking

Useful patterns:

```text
Guide → Event → Store → Request
Store → Product → Guide → Request
Event → Categories → Stores → Shipping Box
```

Links should support user journeys, not exist only for SEO.

---

## 21. Social & WhatsApp

```text
Social Post
→ Matching Website Content
→ Qualified Request Path
```

WhatsApp remains an important follow-up channel but should not be the only structured intake path.

Show Instagram for discoveries, Facebook for brand updates, and WhatsApp for direct questions and quotes. The About section and global footer use the official destinations in `src/data/brand.ts`.

```text
Website Request
→ Structured Information
→ El Puente Follow-up
→ WhatsApp when appropriate
```

---

## 22. Responsive & Accessibility UX

Require:

- keyboard navigation;
- visible focus;
- semantic navigation;
- descriptive links;
- persistent labels;
- understandable errors;
- logical headings;
- usable targets;
- no essential hover dependency.

Across viewport sizes:

- preserve information hierarchy;
- keep primary actions clear;
- keep forms usable;
- keep deadlines/status understandable.

Detailed visual rules belong in `DESIGN.md`.

---

## 23. Acceptance Criteria

### Homepage
- value is understandable immediately;
- quote path appears early;
- high-intent users act quickly;
- discovery exists;
- opportunities/timing can be surfaced;
- process/trust are clear;
- previews remain curated;
- mobile navigation works;
- final CTA is clear.

### Quote Request
- mobile/desktop usable;
- required/optional fields clear;
- product link or description accepted;
- variants supported when relevant;
- known context preserved;
- validation understandable;
- recoverable data retained;
- success and next steps clear.

### Content Pages
- purpose obvious;
- relevance explained;
- no unsupported claims;
- freshness clear;
- useful next step;
- mobile usable;
- relevant internal links.

---

## 24. MVP Non-Goals

No requirement for:

- authentication;
- dashboards;
- checkout;
- favorites;
- real-time retailer inventory;
- complex faceted search;
- dynamic pricing engines;
- automated tracking;
- advanced personalization.

---

## 25. Approved UX Decisions

| Decision | Status |
| --- | --- |
| Quote request is primary conversion | Approved |
| Discovery → Education → Transaction | Approved |
| Mobile is UX baseline | Approved |
| Curated content replaces catalog mirroring | Approved |
| Homepage groups related topics into editorial chapters with existing anchors | Approved |
| Quick Request is one lightweight input | Approved |
| Quick Request uses `Continue Request` | Approved |
| Known context persists into request | Approved |
| Trust is distributed | Approved |
| Homepage previews are limited | Approved |
| One CTA normally dominates each region | Approved |
| Search/complex filters deferred | Approved |

---

## 26. Guiding Statement

> **El Puente Web should make access to the U.S. market feel understandable, useful, and actionable.**
