# El Puente Web — Product

> Source of truth for the product strategy, positioning, target users, value proposition, MVP scope, product principles, and product-level success criteria for El Puente Web.

**Status:** Active  
**Project phase:** Foundation / MVP definition  
**Primary market:** Guatemala  
**Working language:** English

---

## 1. Purpose of This Document

This document defines **what El Puente Web is, who it serves, why it exists, and what the MVP must accomplish**.

It should be consulted before making decisions that affect:

- product scope;
- positioning;
- target users;
- user needs;
- value proposition;
- MVP boundaries;
- product priorities;
- product-level metrics;
- major product tradeoffs.

This document does **not** define:

- page structure or navigation;
- visual design;
- technical architecture;
- implementation details;
- development sequencing.

Those responsibilities belong to the other project documents:

- `WEBSITE.md` → web experience and UX structure;
- `DESIGN.md` → visual and interaction system;
- `ARCHITECTURE.md` → technical implementation;
- `ROADMAP.md` → execution order and milestones.

---

## 2. Business Context

El Puente is an import business that connects customers in Guatemala with the U.S. market.

Its value is broader than transportation.

El Puente helps customers:

- discover products available in the United States;
- evaluate purchase opportunities;
- understand commercial seasons and promotions;
- request quotes;
- purchase from U.S. retailers;
- consolidate purchases;
- import products to Guatemala;
- receive products through available delivery methods.

The operating model uses shipping cycles or **boxes**, each with defined purchase deadlines and shipping dates.

Customers may:

- arrive with a specific product already identified;
- ask El Puente to help find a product;
- discover a product through El Puente;
- wait for a major U.S. sales period;
- purchase during an active shipping cycle.

The website should support this business model without becoming a conventional inventory-based ecommerce store.

---

## 3. Product Positioning

El Puente should not present itself as a traditional reseller.

It should not look like a business that simply buys products and resells them at a markup.

The product position to protect is:

> **El Puente is the interface between Guatemalan consumers and the U.S. market.**

El Puente provides access, context, purchasing support, and import execution.

The product should communicate that the customer is gaining access to:

- more products;
- more retailers;
- more purchase opportunities;
- U.S. commercial seasons;
- curated recommendations;
- practical buying guidance.

El Puente does not only sell access to logistics.

It helps customers make better purchase decisions within another market.

---

## 4. Product Vision

Build the reference platform in Guatemala for discovering what to buy in the United States, understanding when and why a purchase may be worthwhile, and bringing those products to Guatemala through El Puente.

The long-term vision is not limited to a landing page.

El Puente Web should progressively become a digital layer around the full customer journey:

```text
DISCOVERY
    ↓
EDUCATION
    ↓
QUOTE
    ↓
PURCHASE
    ↓
IMPORT
    ↓
DELIVERY
    ↓
FUTURE CUSTOMER PLATFORM
```

The MVP focuses primarily on the first three layers:

```text
DISCOVERY
    ↓
EDUCATION
    ↓
TRANSACTION INTENT
```

---

## 5. Core Product Thesis

Many import services begin when the customer already has a product link.

El Puente should begin earlier.

The website should help create and develop purchase intent by helping customers answer:

- What can I buy in the United States?
- What products are worth considering?
- What is trending?
- What is difficult to find locally?
- When are the best U.S. shopping periods?
- Is this specific purchase actually worth importing?
- How do I buy it through El Puente?

This leads to the core product model:

> **Discovery → Education → Transaction**

Every significant page, feature, and content type should strengthen at least one of these three layers.

---

## 6. Core Value Proposition

### Primary Promise

> **Buy better. Buy in the United States.**

El Puente helps customers discover products, trends, stores, and purchase opportunities in the U.S. market, then provides a clear path to quote and import those products to Guatemala.

### Functional Value

The platform helps users:

- access products not easily available locally;
- find greater variety;
- identify relevant U.S. retailers;
- discover trends and launches;
- understand seasonal buying opportunities;
- evaluate whether a product is worth importing;
- request a quote without needing to understand the logistics;
- purchase through a trusted local operator.

### Emotional Value

The experience should reduce:

- uncertainty;
- friction;
- confusion;
- distrust;
- fear of buying from another market.

The platform should increase:

- confidence;
- curiosity;
- purchase clarity;
- access;
- perceived control.

---

## 7. Problem Definition

The product addresses several related problems.

### 7.1 Limited Awareness

Many customers do not know what is available in the U.S. market beyond the brands or products they already follow.

**Product opportunity:** expose relevant products, stores, categories, trends, and buying moments.

### 7.2 Too Much Choice

The U.S. market contains an overwhelming number of products and retailers.

Users may not know:

- what is worth considering;
- which products are reputable;
- which promotions are meaningful;
- which products fit their needs.

**Product opportunity:** provide curation and context rather than a massive catalog.

### 7.3 Purchase Timing Is Unclear

Customers may know about Black Friday or Prime Day but not understand:

- when they happen;
- what categories are usually discounted;
- which promotions are actually useful;
- how those dates relate to El Puente's shipping cycles.

**Product opportunity:** connect U.S. commercial timing with El Puente's operational calendar.

### 7.4 Cross-Border Buying Feels Complicated

Customers may be uncertain about:

- whether a retailer is reliable;
- shipping;
- payments;
- consolidation;
- delivery;
- timelines;
- quote validity;
- product restrictions.

**Product opportunity:** make the process understandable and reduce operational friction.

### 7.5 Import Services Often Start Too Late

A typical import service may only become useful after the customer has already found a product.

**Product opportunity:** create value before the quote request through discovery and education.

---

## 8. Target Users

The product is not designed around a single customer profile.

It should support several high-value user intents.

### 8.1 User With a Specific Product

The user already has:

- a product link;
- a product name;
- a screenshot;
- a model number;
- a specific variant.

**Primary need:** get a quote quickly.

**Expected behavior:**

```text
Arrive
→ Submit product
→ Provide required details
→ Receive confirmation
→ Continue with El Puente
```

**Primary conversion:** completed quote request.

---

### 8.2 User With a Need but No Product

The user wants something but has not chosen the exact item.

Examples:

- skincare;
- sneakers;
- electronics;
- gifts;
- home products;
- fashion.

**Primary need:** discover reliable options.

**Expected behavior:**

```text
Arrive
→ Explore category / store / recommendation
→ Understand why an option is relevant
→ Select a product
→ Request quote
```

**Primary conversion:** discovery-assisted quote request.

---

### 8.3 Trend-Oriented User

The user wants:

- viral products;
- launches;
- limited editions;
- best sellers;
- popular U.S. products.

**Primary need:** relevant discovery.

**Expected behavior:**

```text
Arrive
→ Explore trends or selected products
→ Open recommendation
→ Understand relevance
→ Request quote
```

**Primary conversion:** product interest converted into a quote request.

---

### 8.4 Savings-Oriented User

The user is interested in:

- Black Friday;
- Prime Day;
- Cyber Monday;
- seasonal sales;
- retailer events;
- clearance periods.

**Primary need:** know when to buy and what may be worth buying.

**Expected behavior:**

```text
Arrive
→ Explore calendar / event
→ Understand opportunity
→ Review related products or stores
→ Request quote or return at the right time
```

**Primary conversion:** event-assisted purchase intent.

---

### 8.5 Trust-Seeking User

The user has never imported before or does not fully understand the process.

**Primary need:** clarity and confidence.

**Expected behavior:**

```text
Arrive
→ Learn how El Puente works
→ Review expectations and policies
→ Understand delivery and timing
→ Request quote
```

**Primary conversion:** first-time quote request.

---

## 9. Jobs to Be Done

Users should be able to use El Puente Web to accomplish jobs such as:

> When I already know what I want to buy, help me request a quote quickly so I do not have to understand the full import process.

> When I know what I need but not which product to choose, help me discover strong options so I can make a better purchase decision.

> When I see a product trending in the United States, help me understand whether I can buy it through El Puente.

> When a major U.S. sales event is approaching, help me understand what is worth watching and when I should act.

> When I am unsure whether importing is worth it, help me understand the relevant tradeoffs before I spend money.

> When I have never imported before, show me a clear process so I can buy with confidence.

---

## 10. Product Goals

### 10.1 Primary MVP Goal

Convert visitors interested in buying from the United States into **qualified quote requests**.

A qualified request should contain enough information for El Puente to evaluate and respond efficiently.

### 10.2 Secondary Goals

The MVP should also:

- explain El Puente's value clearly;
- differentiate El Puente from simple resellers and courier-style services;
- create purchase intent through discovery;
- educate customers about U.S. shopping opportunities;
- communicate active or upcoming shipping cycles;
- strengthen trust;
- improve the quality of quote requests;
- create reusable educational content;
- provide a foundation for future account and order functionality;
- support organic discovery through useful web content.

---

## 11. Non-Goals for the MVP

The MVP should **not** attempt to:

- become a full ecommerce marketplace;
- hold inventory directly on the website;
- replicate complete retailer catalogs;
- mirror real-time inventory from many U.S. stores;
- scrape retailers at scale;
- provide customer accounts;
- process payments;
- provide checkout;
- provide automated order tracking;
- calculate every import cost automatically;
- automate the entire quote process;
- build a recommendation engine;
- personalize the experience using customer profiles;
- support every possible retailer at launch.

These may become future capabilities only when the business and operations justify them.

---

## 12. Product Principles

### 12.1 Value Before Logistics

The customer should first understand why El Puente is useful.

Do not lead the experience with:

- freight details;
- operational terminology;
- long process explanations;
- pricing mechanics.

Explain those after the value is clear.

---

### 12.2 Create Intent, Do Not Only Capture It

The platform should help customers discover products and purchase opportunities.

A successful site should generate requests from users who did **not** arrive with a product link.

---

### 12.3 Curation Over Volume

A smaller number of well-selected recommendations is more valuable than hundreds of products without context.

Recommendations should explain:

- what the product is;
- who it may be relevant for;
- why it is worth considering;
- why the timing may matter.

---

### 12.4 Context Is Part of the Product

Do not show a product only because it exists.

Whenever possible, provide meaningful context such as:

- trend;
- use case;
- value;
- sale;
- launch;
- exclusivity;
- availability;
- comparison;
- purchase timing.

---

### 12.5 Every Experience Should Have a Useful Next Step

Pages should help users move toward:

- exploration;
- learning;
- a specific product;
- a shipping cycle;
- a quote request;
- contact.

Avoid dead-end content.

---

### 12.6 Trust Through Clarity

The product must avoid misleading claims.

Be clear about:

- price verification;
- quote validity;
- timelines;
- restrictions;
- delivery conditions;
- potential savings;
- uncertainty.

Do not imply that every U.S. purchase is cheaper.

---

### 12.7 Judgment Is Part of the Service

El Puente should not recommend every possible purchase.

The product should be capable of communicating:

> This may not be worth importing.

This strengthens trust and differentiates El Puente from a purely transactional reseller.

---

### 12.8 Real Urgency Only

Urgency must come from real conditions such as:

- a verified promotion ending;
- a real shipping deadline;
- limited retailer availability;
- a confirmed launch date.

Do not use fake countdowns or artificial scarcity.

---

### 12.9 Mobile First

A large portion of users are expected to arrive from channels such as:

- Instagram;
- WhatsApp;
- shared links;
- mobile search.

The core journey must work exceptionally well on mobile devices.

---

### 12.10 Build for Growth Without Building the Future Too Early

The MVP should be structurally capable of evolving into a larger platform.

However:

> Future compatibility does not justify current complexity.

Build today's validated product cleanly.

---

## 13. Product Experience Layers

### Layer 1 — Discovery

Help users answer:

> What can I buy?

Examples:

- curated products;
- retailers;
- categories;
- trends;
- current opportunities;
- launches.

### Layer 2 — Education

Help users answer:

> Why, when, or how should I buy it?

Examples:

- seasonal buying guides;
- product selection guidance;
- retailer information;
- sale education;
- import considerations;
- purchase comparisons.

### Layer 3 — Transaction

Help users answer:

> How do I buy it through El Puente?

Examples:

- quote request;
- active shipping cycle;
- contact;
- required purchase details;
- next steps.

The MVP should create clear paths between these layers.

---

## 14. Core Product Capabilities for the MVP

The MVP should support the following product capabilities.

### 14.1 Direct Product Request

Users can submit a product they already want.

### 14.2 Guided Discovery

Users can discover products and purchase opportunities selected by El Puente.

### 14.3 Store Discovery

Users can understand which U.S. retailers are relevant and what they may be useful for.

### 14.4 Opportunity Discovery

El Puente can publish time-sensitive or strategically relevant purchase opportunities.

### 14.5 Shopping Calendar

Users can understand important U.S. shopping periods and how they relate to potential purchases.

### 14.6 Shipping Cycle Awareness

Users can understand the current or upcoming El Puente shipping cycle.

### 14.7 Process Education

Users can understand how buying through El Puente works.

### 14.8 Educational Guidance

Users can access practical content that helps them make better purchase decisions.

### 14.9 Trust and Policy Information

Users can understand:

- expectations;
- responsibilities;
- timing;
- delivery;
- quote conditions;
- business policies.

---

## 15. Content as a Product Capability

Content is not a secondary marketing layer.

It is part of the product.

The website should use content to:

- create discovery;
- explain opportunities;
- reduce uncertainty;
- improve purchase decisions;
- build trust;
- support search visibility;
- create reasons to return.

High-value content types include:

- product recommendations;
- shopping guides;
- sales-event guides;
- store guides;
- category guides;
- buying checklists;
- "when not to buy" guidance;
- opportunity analysis.

The detailed structure and presentation of this content belongs in `WEBSITE.md`.

---

## 16. Recommendation Standard

A product or opportunity should not be published merely because it exists or is popular.

A useful recommendation should answer:

1. **What is it?**
2. **Who is it relevant for?**
3. **Why is it worth considering?**
4. **Why might the timing matter?**
5. **What should the customer know before buying?**

If El Puente cannot provide useful context, the content may not add enough value to publish.

---

## 17. Trust Standard

Trust is a core product requirement.

The product must avoid:

- unsupported savings claims;
- hidden restrictions;
- misleading delivery promises;
- fake availability;
- outdated promotions presented as active;
- artificial scarcity;
- deceptive urgency;
- ambiguous quote conditions.

Where relevant, the product should make clear:

- when information was verified;
- whether a date is confirmed or estimated;
- whether a price is a reference rather than a final quote;
- whether a promotion may change;
- whether delivery timing is estimated.

---

## 18. Product Metrics

### 18.1 Primary Conversion

The principal MVP conversion is:

> **Completed quote request**

This is the most important initial product metric.

---

### 18.2 Funnel Metrics

Track:

- homepage visits;
- primary CTA clicks;
- quote-request starts;
- quote-request completions;
- WhatsApp contact clicks;
- product views;
- store views;
- opportunity views;
- shipping-cycle views;
- guide views;
- calendar-event views.

---

### 18.3 Discovery Metrics

Track signals such as:

- most viewed products;
- most viewed stores;
- most viewed categories;
- most viewed opportunities;
- quote requests originating from discovery content;
- searches or requests for products not currently covered.

---

### 18.4 Educational Metrics

Track:

- guide views;
- engagement with guides;
- clicks from guides to quote requests;
- repeat visits to calendar content;
- assisted conversions from educational content.

---

### 18.5 Operational Quality Metrics

Where operational data is available, monitor:

- average response time;
- percentage of requests that can be quoted;
- quote acceptance rate;
- percentage of incomplete requests;
- common reasons requests cannot proceed;
- quality of information submitted by users.

These metrics help determine whether the website improves the real business process rather than only generating traffic.

---

## 19. Product Success Criteria for the MVP

The MVP should be considered successful when it can demonstrate that:

- users understand El Puente's value proposition quickly;
- users can submit product requests easily from mobile devices;
- the business receives enough information to evaluate requests;
- users can discover products without already having a link;
- educational content can lead users toward quote requests;
- active shipping-cycle information is clear;
- the experience builds trust rather than confusion;
- the product can be updated without major redevelopment;
- the business can identify which content and sources generate useful purchase intent.

The MVP does not need advanced automation to prove product value.

---

## 20. Product Risks

### Risk: Becoming a Generic Catalog

**Impact:** El Puente loses differentiation.

**Mitigation:** require context and editorial judgment for recommendations.

---

### Risk: Overbuilding the MVP

**Impact:** slower launch, higher maintenance, and unvalidated complexity.

**Mitigation:** keep accounts, checkout, advanced integrations, and automation outside the MVP.

---

### Risk: Outdated Commercial Information

**Impact:** loss of trust.

**Mitigation:** use verification dates, expiration context, and editorial review.

---

### Risk: Low-Quality Quote Requests

**Impact:** operational inefficiency.

**Mitigation:** collect the minimum information required to evaluate a request correctly.

---

### Risk: Overpromising Savings

**Impact:** customer dissatisfaction and damaged trust.

**Mitigation:** communicate potential value rather than guaranteed savings.

---

### Risk: Overdependence on Existing Purchase Intent

**Impact:** the website becomes only another quote form.

**Mitigation:** invest in discovery, education, and relevant content.

---

## 21. Future Product Direction

The product may evolve progressively beyond the MVP.

Potential future layers include:

### Connected Operations

- internal quote management;
- quote status;
- automated notifications;
- operational integrations;
- better lead tracking.

### Customer Platform

- accounts;
- saved quotes;
- orders;
- tracking;
- favorites;
- alerts;
- personalized recommendations.

### Digital Transactions

- checkout;
- payments;
- automated confirmation;
- validated import-cost calculation;
- category-specific purchasing rules.

### Intelligent Discovery

- price monitoring;
- verified retailer feeds;
- personalized alerts;
- product recommendations;
- retailer-specific automation.

Future capabilities must be validated against real business needs before becoming implementation requirements.

---

## 22. Product Decision Framework

When evaluating a new product idea, ask:

1. Does it strengthen Discovery, Education, or Transaction?
2. Does it solve a real user or operational problem?
3. Does it improve quote quality or conversion?
4. Is it required for the current phase?
5. Can the problem be solved more simply?
6. Does it reinforce El Puente's positioning?
7. Can the business realistically maintain it?
8. Does it introduce new operational complexity?
9. Does it create a dependency on unreliable external data?
10. What evidence would justify building it?

A feature should not be added simply because it is technically possible.

---

## 23. Product Decision Log

Use this section for significant product decisions.

| Date | Decision | Reason | Status |
| --- | --- | --- | --- |
| 2026-09-15 | Build a discovery, education, and conversion experience before a full ecommerce platform. | Validate customer value and conversion before adding transactional complexity. | Approved |
| 2026-09-15 | Use Discovery → Education → Transaction as the core product model. | Differentiate El Puente from import services that only receive product links. | Approved |
| 2026-09-15 | Use quote requests as the primary MVP conversion. | Capture purchase intent without requiring accounts, inventory, or checkout. | Approved |
| 2026-09-15 | Begin with curated retailer and product content rather than full real-time retailer synchronization. | Preserve editorial quality and reduce technical risk. | Approved |
| 2026-09-25 | Use English as the working language for the project repository and documentation. | Maintain a consistent technical and documentation environment. | Approved |

---

## 24. Guiding Product Statement

> **El Puente Web is a discovery, education, and access platform for customers in Guatemala who want to buy from the U.S. market.**

The first version is not designed to sell thousands of products directly.

It is designed to help users discover what to buy, understand when and why a purchase may be worthwhile, and turn that interest into a qualified quote request managed by El Puente.

This principle should guide future product decisions.
