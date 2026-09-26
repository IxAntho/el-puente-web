# El Puente Web — Website

> Source of truth for the information architecture, page structure, navigation, user flows, calls to action, forms, and functional web experience of El Puente Web.

**Status:** Active  
**Project phase:** Foundation / MVP definition  
**Primary market:** Guatemala  
**Working language:** English

---

## 1. Purpose of This Document

This document defines **how the product strategy becomes a website experience**.

It should be consulted before making decisions that affect:

- sitemap;
- navigation;
- page hierarchy;
- homepage structure;
- page responsibilities;
- user flows;
- calls to action;
- forms;
- trust and policy surfaces;
- content discovery;
- interaction priorities;
- UX behavior;
- functional page requirements.

This document does **not** define:

- product positioning or product scope;
- visual styling details;
- code architecture;
- implementation technologies;
- development sequencing.

Those responsibilities belong to:

- `PRODUCT.md` → product strategy and scope;
- `DESIGN.md` → visual and interaction system;
- `ARCHITECTURE.md` → technical implementation;
- `ROADMAP.md` → execution order and milestones.

---

## 2. Website Role

El Puente Web should function as the main digital entry point for customers who want to buy from the U.S. market through El Puente.

The site should help users move through three core layers:

```text
DISCOVERY
    ↓
EDUCATION
    ↓
TRANSACTION
```

The website should support users who:

- already know what they want;
- know what they need but not which product to choose;
- want to discover U.S. products and trends;
- want to take advantage of U.S. sales events;
- need confidence before importing;
- need to understand the next available shipping cycle.

The website should not feel like:

- a generic corporate brochure;
- a marketplace with thousands of undifferentiated products;
- a courier landing page focused only on logistics;
- a catalog without editorial context.

---

## 3. Primary UX Objective

The primary UX objective is:

> Help users understand El Puente quickly and move naturally toward a qualified quote request.

The experience should minimize unnecessary friction between:

```text
INTEREST
   ↓
UNDERSTANDING
   ↓
CONFIDENCE
   ↓
QUOTE REQUEST
```

A visitor should never need to understand the entire website before taking action.

---

## 4. UX Principles

### 4.1 Value First

Users should understand why El Puente matters before being asked to understand operational details.

### 4.2 Mobile First

The primary experience must work exceptionally well on mobile.

Assume many users arrive from:

- Instagram;
- WhatsApp;
- social media;
- shared links;
- mobile search.

### 4.3 Short Paths to Action

Users with clear intent should be able to request a quote quickly.

Do not force them through educational content first.

### 4.4 Discovery for Users Without a Product

Users who do not yet know what to buy should be given useful entry points into:

- stores;
- categories;
- opportunities;
- guides;
- shopping events.

### 4.5 Context Before Conversion

Recommendations should provide enough context for the user to understand why they are relevant.

### 4.6 Trust Through Clarity

The site should explain:

- what happens next;
- what information is required;
- what is estimated;
- what is verified;
- what is not guaranteed.

### 4.7 Real Urgency Only

Deadlines and urgency should come from:

- actual box deadlines;
- verified promotions;
- real launch dates;
- real availability constraints.

### 4.8 No Dead Ends

Every meaningful page should provide a next step.

---

## 5. Primary Navigation

The initial primary navigation should prioritize the main user intents.

Recommended top-level navigation:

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

The primary conversion CTA should be:

> **Request a Product**

Depending on viewport and layout, this CTA may be visually distinct from the rest of the navigation.

On mobile, the quote/request path must remain easy to access.

---

## 6. Initial Sitemap

Recommended MVP / early-content sitemap:

```text
/
├── explore/
│   ├── page
│   └── [store]/
│       └── page
│
├── opportunities/
│   └── page
│
├── calendar/
│   ├── page
│   └── [event]/
│       └── page
│
├── how-it-works/
│   └── page
│
├── guides/
│   ├── page
│   └── [slug]/
│       └── page
│
├── shipping-boxes/
│   └── page
│
├── about/
│   └── page
│
├── request-product/
│   └── page
│
├── faq/
│   └── page
│
├── policies/
│   └── page
│
└── privacy/
    └── page
```

Future routes may include:

```text
/account/
/quotes/
/orders/
/tracking/
/favorites/
/checkout/
```

Future routes must not be introduced before the product roadmap requires them.

---

## 7. Homepage Purpose

The homepage should answer the following questions in order:

1. Why should I care?
2. What can I buy through El Puente?
3. Why buy from the United States?
4. What is worth looking at now?
5. When should I buy?
6. How does El Puente work?
7. Can I trust the process?
8. What should I do next?

The homepage is not a complete archive of all site content.

It is an orientation and conversion surface.

---

## 8. Homepage Structure

## 8.1 Homepage UX Architecture & Conversion Hierarchy

The homepage should support two primary visitor states without forcing either through an unnecessary journey:

```text
USER WITH CLEAR PURCHASE INTENT
Hero / Quick Product Request
        ↓
Request Flow
        ↓
Quote Request
```

```text
USER WITHOUT A DEFINED PRODUCT
Hero
    ↓
Explore
    ↓
Understand Value
    ↓
Discover Opportunities
    ↓
Understand Timing
    ↓
Build Confidence
    ↓
Quote Request
```

The homepage should therefore provide an immediate conversion path while also supporting discovery, education, and trust for users who need more context before acting.

The intended experience remains:

```text
DISCOVERY
    ↓
EDUCATION
    ↓
TRANSACTION
```

However, users with clear intent must be able to enter the transaction layer immediately.

---

### Homepage Section Architecture

| Section                          | User Question                                        | UX Purpose                                                                                            | Information Priority                                                                                                              | Primary CTA                                                    | Secondary CTA                                      | Destination / Behavior                                                                                              | Mobile Priority | Product Layer           | Trust Role                                                                                                                             | Context Preservation                                                                                                      |
| -------------------------------- | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | --------------- | ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **Hero**                         | Why should I care about El Puente?                   | Communicate the central value proposition immediately and expose the primary conversion path.         | 1. Main promise 2. Short supporting context 3. Primary action 4. Secondary learning path                                          | **Request a Product**                                          | **See How It Works**                               | Primary → `/request-product/` Secondary → `/how-it-works/`                                                          | **High**        | Education → Transaction | Establishes clarity about what El Puente provides before introducing logistics.                                                        | Preserve campaign or referral context when available.                                                                     |
| **Quick Product Request**        | I already know what I want. What do I do?            | Capture high-intent visitors with minimal friction.                                                   | 1. Lightweight product input 2. Clear action 3. Simple examples or helper text                                                    | **Send Request**                                               | None                                               | Capture initial product intent and continue into the complete request flow when additional information is required. | **High**        | Transaction             | Reduces uncertainty by making the first step simple and obvious.                                                                       | Preserve the product description, link, or initial request so the user does not need to enter it again.                   |
| **Explore the U.S. Market**      | What can I buy through El Puente?                    | Give users without a product in mind a useful discovery entry point.                                  | 1. Curated stores/products/categories 2. Why they are relevant 3. Exploration path                                                | **Explore Products**                                           | **Request a Product** when contextually useful     | Primary → `/explore/` Store/product interactions → relevant discovery surface                                       | **High**        | Discovery               | Demonstrates breadth without implying that El Puente mirrors complete retailer catalogs or owns the inventory.                         | Preserve selected store, category, or product context if the user later enters the request flow.                          |
| **Why Buy in the United States** | Why should I consider buying from the U.S. market?   | Explain the structural value of accessing another market.                                             | 1. Greater variety 2. Promotional seasons 3. Earlier launches 4. Exclusive products 5. Potential savings with appropriate caveats | No dominant CTA required                                       | Optional low-emphasis link to **Explore Products** | Continue the homepage narrative or enter `/explore/` through a tertiary action.                                     | **Medium**      | Education               | Builds credibility by explaining benefits without claiming that importing is always cheaper or better.                                 | No special quote context required.                                                                                        |
| **Current Opportunities**        | What is worth considering right now?                 | Turn timely market information into qualified purchase intent.                                        | 1. Opportunity 2. Why it matters 3. Timing / validity 4. Verified reference information 5. Next action                            | **Request a Quote**                                            | **View Opportunities**                             | Primary → request flow with opportunity context Secondary → `/opportunities/`                                       | **High**        | Discovery → Transaction | Uses verification dates, real validity, caveats, and editorial explanation rather than artificial urgency.                             | Preserve retailer, product/campaign, opportunity identifier, and other useful context in the request flow.                |
| **Shopping Calendar**            | When should I consider buying?                       | Help users anticipate relevant U.S. shopping periods instead of reacting only after promotions begin. | 1. Event 2. Timing/status 3. Why it matters 4. Relevant stores/categories 5. Related shipping cycle when applicable               | **View Shopping Calendar**                                     | Contextual **View Event** actions                  | Main CTA → `/calendar/` Event → `/calendar/[event]/`                                                                | **Medium**      | Discovery → Education   | Clearly distinguishes estimated and confirmed dates and prevents historical patterns from appearing guaranteed.                        | Preserve event context if the user later requests a related product.                                                      |
| **Current / Next Shipping Box**  | When can El Puente bring my purchase?                | Make operational timing visible after purchase intent has already been established.                   | 1. Status 2. Order deadline 3. Shipping date 4. Relevant note 5. Action                                                           | State-dependent: **Request a Product** or **View Box Details** | None unless required                               | Open/appropriate cycle → request flow Other states → `/shipping-boxes/`                                             | **High**        | Education → Transaction | Uses real dates and explicit status instead of artificial countdowns or urgency.                                                       | When entering the request flow from an active box, preserve the relevant shipping-cycle context.                          |
| **How It Works**                 | What happens after I request something?              | Explain the buying journey and reduce uncertainty about the process.                                  | 1. Find Something 2. Get a Quote 3. Confirm Purchase 4. El Puente Imports It 5. Receive It                                        | **Request a Product**                                          | **See Full Process**                               | Primary → `/request-product/` Secondary → `/how-it-works/`                                                          | **Medium–High** | Education → Transaction | One of the primary trust surfaces. Makes responsibilities and process understandable without exposing unnecessary internal complexity. | Preserve existing request context if the user has already interacted with a product, opportunity, event, or shipping box. |
| **Learn to Buy Better**          | What should I know before making a purchase?         | Introduce El Puente's educational value and support better buying decisions.                          | 1. Relevant decision problem 2. Useful guidance 3. Related topic or opportunity                                                   | **View Guides**                                                | Contextual **Read Guide**                          | Main CTA → `/guides/` Guide → `/guides/[slug]/`                                                                     | **Medium**      | Education               | Builds authority through useful guidance, including situations where importing may not be worthwhile.                                  | Preserve guide/topic context when a relevant quote action is used.                                                        |
| **About El Puente**              | Who is El Puente and why should I trust the service? | Reinforce positioning, legitimacy, and differentiation from a traditional reseller.                   | 1. What El Puente is 2. What problem it solves 3. How it helps 4. Why the model is different                                      | **Learn About El Puente**                                      | None                                               | → `/about/`                                                                                                         | **Medium**      | Education / Trust       | Reinforces identity, business purpose, and credibility without generic corporate language.                                             | No special quote context required.                                                                                        |
| **Final Quote Request**          | I understand the service. What should I do next?     | Provide a strong final conversion opportunity after the visitor has received enough context.          | 1. Concise action summary 2. What happens next 3. Primary CTA 4. Alternative official contact channel when appropriate            | **Request a Quote**                                            | Alternative official contact only when appropriate | Primary → `/request-product/` or continue an existing request context                                               | **High**        | Transaction             | Sets expectations for the next step and prevents uncertainty after conversion.                                                         | Preserve any useful product, store, opportunity, guide, event, or shipping-box context accumulated during the journey.    |

---

## 8.2 Homepage Conversion Strategy

The homepage should contain several opportunities to enter the quote flow, but they must serve different user states rather than repeat the same CTA without purpose.

### Early Conversion

The Hero and Quick Product Request serve visitors who already have purchase intent.

These users should not be required to:

- explore stores;
- read educational content;
- review the shopping calendar;
- understand the complete logistics process;

before submitting a request.

The Quick Product Request should remain intentionally lighter than the complete request form.

It should capture enough initial intent to continue the request without creating the visual or cognitive weight of the full form on the homepage.

---

### Contextual Conversion

Discovery sections may create purchase intent.

Relevant sections such as:

- Explore;
- Current Opportunities;
- Shopping Calendar;
- Shipping Boxes;
- Guides;

should carry useful context into the request experience whenever possible.

Example:

```text
Current Opportunity
        ↓
Request a Quote
        ↓
Request form already knows:
- opportunity;
- retailer;
- product or campaign;
- relevant context.
```

Users should not be required to re-enter information the website already knows.

---

### Final Conversion

The final quote section exists for users who needed additional understanding before taking action.

It should not duplicate the complete request form unnecessarily.

Its role is to provide:

- a concise summary;
- a clear primary action;
- an explanation of what happens next;
- an alternative official contact method when appropriate.

The full request experience remains centered on `/request-product/`.

---

## 8.3 CTA Hierarchy

The homepage should avoid presenting every interaction as a high-emphasis button.

### Primary Conversion Actions

Use high visual emphasis for actions such as:

- **Request a Product**
- **Request a Quote**
- **Send Request**

These actions should appear when the user's next logical step is transactional.

### Secondary Actions

Use supporting visual emphasis for actions such as:

- **See How It Works**
- **Explore Products**
- **View Opportunities**
- **View Shopping Calendar**
- **View Guides**
- **Learn About El Puente**
- **View Box Details**

### Contextual / Tertiary Actions

Use lower-emphasis links for actions such as:

- View Store;
- View Event;
- Read Guide;
- View Details.

A section should generally have one visually dominant action.

Repeated conversion CTAs are acceptable only when they serve a different point in the user's journey.

---

## 8.4 Mobile Information Priority

The mobile experience must preserve the following priority:

```text
1. Value proposition
2. Immediate quote path
3. Product discovery
4. Current purchase opportunities
5. Relevant operational timing
6. Process clarity
7. Education
8. Brand / trust reinforcement
9. Final conversion
```

The homepage should remain comprehensive without requiring every section to become a large content archive.

Discovery and educational sections should function as **curated previews** that lead to dedicated pages.

Avoid allowing:

- large product grids;
- long guide lists;
- complete calendars;
- full store catalogs;
- excessive operational detail;

to make the homepage unnecessarily long or marketplace-like.

---

## 8.5 Trust Distribution

Trust should not be isolated in the About section.

It should be reinforced throughout the homepage.

### Hero

Trust through a clear and understandable value proposition.

### Explore

Trust through curation and accurate representation of retailer relationships.

### Opportunities

Trust through verification dates, conditions, and editorial reasoning.

### Shopping Calendar

Trust through clear confirmed / estimated date states.

### Shipping Boxes

Trust through real operational dates and transparent status.

### How It Works

Trust through process clarity.

### Learn to Buy Better

Trust through useful, balanced buying guidance.

### About El Puente

Trust through business identity and positioning.

### Final Quote Request

Trust through clear expectations about what happens after submission.

---

## 8.6 Primary Homepage User Paths

### Path A — User Already Knows the Product

```text
Homepage
↓
Hero / Quick Product Request
↓
Request Flow
↓
Quote Request
↓
Confirmation
```

This path should be short and should not require exploration.

---

### Path B — User Knows the Need but Not the Product

```text
Homepage
↓
Explore
↓
Store / Category / Recommendation
↓
Relevant Product or Opportunity
↓
Request Quote
```

This path converts discovery into qualified purchase intent.

---

### Path C — User Is Opportunity Driven

```text
Homepage
↓
Current Opportunities
↓
Understand Why It Matters
↓
Request Quote
```

Time-sensitive information must remain verified and contextual.

---

### Path D — User Is Timing Driven

```text
Homepage
↓
Shopping Calendar
↓
Relevant Event
↓
Related Shipping Cycle
↓
Request Product
```

This path connects U.S. shopping timing with El Puente's operational timing.

---

### Path E — User Needs Trust Before Acting

```text
Homepage
↓
How It Works
↓
Learn / About / FAQ / Policies
↓
Understand Expectations
↓
Request Product
```

The user should be able to build confidence without encountering unnecessary operational complexity.

---

## 8.7 Architecture Review Conclusions

The homepage architecture is considered valid when the following principles are preserved:

1. **High-intent users receive an immediate conversion path.**
2. **Discovery users receive meaningful alternatives to submitting a product link.**
3. **The website communicates value before logistics.**
4. **The Quick Product Request does not duplicate the full quote form.**
5. **The final quote section does not unnecessarily repeat the complete form.**
6. **Discovery sections remain curated previews rather than full catalogs.**
7. **Trust is distributed throughout the experience rather than isolated in one section.**
8. **Operational information appears when it becomes relevant to the purchase decision.**
9. **Real dates, verification context, and status replace artificial urgency.**
10. **Only one CTA should normally dominate each visual region.**
11. **Useful context should follow the user into the quote-request flow.**
12. **Users should never need to consume the complete homepage before taking action.**
13. **Mobile hierarchy must remain understandable without relying on desktop composition.**
14. **Every meaningful interaction should provide a useful next step.**
15. **The homepage should remain an orientation and conversion surface, not an archive of all website content.**

The exact visual composition is defined in `DESIGN.md`.

The order above defines the intended information hierarchy.

---

## 9. Homepage — Hero

### Purpose

Communicate the central promise within a few seconds.

### Core Message

Suggested headline:

> **Buy better. Buy in the United States.**

Suggested supporting copy:

> Discover products, trends, and opportunities from leading U.S. stores. El Puente helps you bring them to Guatemala.

### Primary CTA

> **Request a Product**

### Secondary CTA

> **See How It Works**

### UX Requirements

The hero should:

- communicate value before logistics;
- avoid excessive copy;
- make the primary action obvious;
- remain understandable without scrolling;
- work clearly on mobile.

The hero should not begin with:

- freight rates;
- warehouse details;
- box dimensions;
- long shipping explanations;
- highly technical operational language.

---

## 10. Homepage — Quick Product Request

### Purpose

Capture high-intent users early.

### Suggested Heading

> **What are you looking for in the United States?**

### Suggested Prompt

Examples may include:

- New Balance 530;
- Sephora skincare;
- a laptop;
- a gift;
- a specific Amazon product.

### Primary Action

> **Send Request**

### UX Requirement

This should feel lighter than the complete quote form.

Its purpose is to:

- capture initial intent;
- reduce friction;
- lead the user into the complete request flow if additional information is needed.

---

## 11. Homepage — Explore the U.S. Market

### Purpose

Help users who do not already have a product link.

Suggested section title:

> **The best of the U.S. market, in one place.**

Initial stores may include examples such as:

- Amazon;
- Sephora;
- Nike;
- Apple;
- Target;
- Walmart;
- Ulta Beauty;
- Best Buy;
- Zara;
- Adidas.

The website should not imply that it mirrors each retailer's entire catalog.

Store surfaces should present selected content under useful editorial labels such as:

- Trending;
- Best Seller;
- Worth Considering;
- Current Offer;
- Recommended by El Puente.

### Primary Actions

Possible actions:

- View Store;
- Explore Products;
- Request a Product.

---

## 12. Homepage — Why Buy in the United States

### Purpose

Explain the structural value of accessing the U.S. market.

Relevant benefits include:

### Greater Variety

Access to:

- more models;
- more colors;
- more sizes;
- retailer exclusives;
- regional collections.

### Better Promotional Seasons

Access to major U.S. sales periods and retailer events.

### Earlier Launches

Some products may become available earlier in the U.S. market.

### Exclusive Products

Some sets, editions, or products may only be available in specific markets.

### Potential Savings

Some products may be worth importing even after logistics are considered.

Use careful language.

Do not state that importing is always cheaper.

---

## 13. Homepage — Current Opportunities

### Purpose

Show purchase opportunities that El Puente currently considers relevant.

Suggested section title:

> **Worth considering right now.**

Each opportunity should communicate:

- store;
- product, campaign, or event;
- current reference price when verified;
- promotion or relevant condition;
- validity when applicable;
- reason El Puente considers it relevant;
- clear next step.

### Primary CTA

> **Request a Quote**

The editorial explanation is essential.

Do not publish a discount percentage without context and consider that sufficient.

---

## 14. Homepage — Shopping Calendar

### Purpose

Help users understand when important U.S. shopping periods happen.

Suggested title:

> **The Shopping Calendar**

Potential annual events may include:

- New Year sales;
- Valentine's collections;
- Spring promotions;
- Prime Day;
- Back-to-school;
- major technology launches;
- Black Friday;
- Cyber Monday;
- holiday promotions.

The calendar should help connect:

```text
U.S. EVENT
    ↓
PURCHASE OPPORTUNITY
    ↓
EL PUENTE SHIPPING DEADLINE
```

Each event may eventually have its own detail page.

---

## 15. Homepage — Current or Next Shipping Box

### Purpose

Make operational timing visible without allowing logistics to dominate the entire experience.

The box surface should include:

- name or number;
- status;
- opening date;
- order deadline;
- estimated shipping date;
- relevant notes;
- primary action.

Possible statuses:

```text
Upcoming
Open
Closed
In Transit
Delivered
```

### Primary CTA

Examples:

- Buy in This Box;
- Request a Product;
- View Box Details.

Urgency must be based on real dates.

---

## 16. Homepage — How It Works

### Purpose

Make the purchase journey understandable.

Suggested structure:

### 1. Find Something

Share a product or ask El Puente to help you find one.

### 2. Get a Quote

El Puente reviews the product, retailer, price, and logistics.

### 3. Confirm the Purchase

The customer confirms and completes the required payment process.

### 4. El Puente Imports It

The purchase is handled through the corresponding shipping cycle.

### 5. Receive It

The customer receives the product through the available delivery method.

### CTA

> **Request a Product**

The detailed process may live on `/how-it-works/`.

---

## 17. Homepage — Learn to Buy Better

### Purpose

Introduce the educational layer of the platform.

Suggested content topics include:

- How to take advantage of Black Friday from Guatemala;
- What may be worth buying during Prime Day;
- How to choose the right size from U.S. stores;
- What El Puente checks before recommending a purchase;
- When importing a product may not be worth it;
- How to identify a real discount;
- What to review before buying electronics in the United States.

### Primary Action

> **View Guides**

The goal is not to create a generic blog.

Content should support real purchase decisions.

---

## 18. Homepage — About El Puente

### Purpose

Reinforce positioning and trust.

Suggested core message:

> El Puente connects Guatemala with the U.S. market. We help customers discover products, evaluate purchase opportunities, manage orders, and import purchases through organized shipping cycles.

Suggested closing line:

> **We do not simply sell products. We provide access to another market.**

### Primary Action

> **Learn About El Puente**

---

## 19. Homepage — Final Quote Request

### Purpose

Provide a clear conversion opportunity after the user has learned about the service.

The final section should present:

- a concise summary of what happens;
- a clear request form or entry point;
- expected next step;
- alternative contact channel if appropriate.

### Primary CTA

> **Request a Quote**

---

## 20. Explore Page

Route:

```text
/explore/
```

### Purpose

Provide a structured entry point for product and store discovery.

The page may include:

- featured stores;
- featured categories;
- current recommendations;
- trending products;
- selected opportunities.

### Key Question

> What can I discover through El Puente?

### Primary Actions

- View Store;
- View Product;
- Request a Product.

The page should prioritize curation over catalog size.

---

## 21. Store Pages

Route pattern:

```text
/explore/[store]/
```

Examples:

```text
/explore/sephora/
/explore/amazon/
/explore/nike/
```

### Purpose

Help users understand:

- what the store is useful for;
- which categories are relevant;
- which products El Puente is currently highlighting;
- what opportunities may exist;
- how to request something from that store.

### Recommended Structure

```text
Store Introduction
↓
Why Shop Here
↓
Featured Categories
↓
Selected Products
↓
Current Opportunities
↓
Related Guides
↓
Request a Product
```

### Requirements

Store pages should not:

- pretend to be retailer mirrors;
- imply real-time inventory unless verified;
- display stale promotions without context.

---

## 22. Opportunities Page

Route:

```text
/opportunities/
```

### Purpose

Collect relevant short-term purchase opportunities.

Opportunities may include:

- verified retailer promotions;
- seasonal events;
- limited product launches;
- strong value situations;
- strategically timed recommendations.

### Recommended Information Per Opportunity

- retailer;
- product or campaign;
- why it matters;
- relevant price information;
- verification date;
- validity or deadline;
- caveats;
- quote CTA.

### Primary CTA

> **Request a Quote**

Expired opportunities should not appear as active.

---

## 23. Shopping Calendar Page

Route:

```text
/calendar/
```

### Purpose

Provide an annual view of major U.S. shopping periods.

### Recommended Content

Each event preview should show:

- event name;
- approximate or confirmed date;
- confirmation status;
- relevant stores;
- relevant categories;
- short explanation;
- linked shipping cycle when applicable.

### Date Clarity

If a date is estimated, label it as estimated.

If confirmed, label it as confirmed.

Do not present recurring historical dates as guaranteed future dates.

---

## 24. Shopping Event Pages

Route pattern:

```text
/calendar/[event]/
```

Examples:

```text
/calendar/prime-day/
/calendar/black-friday/
```

### Purpose

Educate users about a specific shopping event.

### Recommended Structure

```text
Event Overview
↓
Dates
↓
What Usually Happens
↓
Relevant Stores
↓
Categories to Watch
↓
What El Puente Recommends
↓
Related Shipping Box
↓
Related Guides
↓
Request a Product
```

### UX Requirement

An event page should help the user make a better decision, not simply describe the event.

---

## 25. How It Works Page

Route:

```text
/how-it-works/
```

### Purpose

Explain the El Puente process in greater detail.

### Recommended Sections

- overview;
- find or request a product;
- quote review;
- confirmation;
- purchase management;
- import process;
- delivery;
- expected timing;
- important limitations;
- FAQ entry points;
- quote CTA.

### Primary CTA

> **Request a Product**

This page should reduce uncertainty without overwhelming users with internal operations.

---

## 26. Guides Index

Route:

```text
/guides/
```

### Purpose

Provide organized access to educational content.

Possible categories:

- Shopping Events;
- Product Decisions;
- Store Guides;
- Technology;
- Beauty;
- Fashion;
- Buying Advice;
- Import Basics.

The exact taxonomy can evolve based on content volume.

Avoid creating empty categories.

---

## 27. Guide Pages

Route pattern:

```text
/guides/[slug]/
```

### Purpose

Help users make a concrete purchase decision.

### Recommended Structure

```text
Title
↓
Summary
↓
Main Guidance
↓
Practical Examples
↓
Relevant Risks / Caveats
↓
Related Products or Stores
↓
Related Event
↓
Quote CTA
```

### Conversion Principle

Educational content should lead naturally toward the next useful action.

Do not force a quote CTA where it is irrelevant.

---

## 28. Shipping Boxes Page

Route:

```text
/shipping-boxes/
```

### Purpose

Explain current and upcoming El Puente shipping cycles.

### Recommended Content

For each relevant box:

- name;
- status;
- opening date;
- order deadline;
- estimated shipping date;
- estimated delivery context when appropriate;
- public note;
- primary action.

### Status Model

```text
Upcoming
Open
Closed
In Transit
Delivered
```

Historical boxes may eventually be archived if useful.

---

## 29. About Page

Route:

```text
/about/
```

### Purpose

Explain who El Puente is and why the service exists.

The page should reinforce:

- the business model;
- the market-access positioning;
- purchasing support;
- import management;
- customer trust.

Avoid generic company-language filler.

The page should answer:

- What is El Puente?
- What problem does it solve?
- How is it different from a simple reseller?
- Why should customers trust the process?

---

## 30. Request Product Page

Route:

```text
/request-product/
```

### Purpose

Serve as the main conversion page.

The form should request only information necessary to evaluate the purchase.

### Recommended Fields

#### Product Information

- product description;
- product link, optional;
- reference image, optional;
- size / color / variant, when relevant;
- quantity.

#### Optional Purchase Context

- budget;
- preferred retailer if known;
- additional notes.

#### Customer Information

- name;
- WhatsApp number;
- preferred delivery method if already known;
- consent to be contacted.

### Primary CTA

> **Request a Quote**

### After Submission

The user should see:

- clear confirmation;
- what happens next;
- expected response context;
- direct contact option when appropriate.

Do not leave users on a blank success state.

---

## 31. Quote Request UX

The quote-request experience should minimize friction.

### Entry Points

Users may enter the request flow from:

- homepage;
- store page;
- product recommendation;
- opportunity;
- guide;
- shopping event;
- shipping box;
- direct navigation.

When possible, preserve useful context.

Example:

If the user requests a quote from a Sephora product page, the form should not make them re-enter the product unnecessarily.

### Required Principle

Collect enough information for El Puente to act.

Do not collect information simply because it may be useful someday.

---

## 32. FAQ Page

Route:

```text
/faq/
```

### Purpose

Answer high-friction questions that affect confidence or quote quality.

Potential topics:

- How does a quote work?
- How long is a quote valid?
- How long does importing take?
- How do shipping boxes work?
- What payment methods are accepted?
- Can every product be imported?
- What happens if a retailer cancels an order?
- How do returns work?
- How does delivery work?
- Are prices guaranteed?

FAQ content must reflect real business operations.

Do not invent answers to unresolved operational questions.

---

## 33. Policies Page

Route:

```text
/policies/
```

### Purpose

Provide clear business rules and customer expectations.

Potential policy areas:

- quote validity;
- payment;
- purchasing;
- cancellations;
- returns;
- retailer limitations;
- restricted products;
- delivery;
- shipping estimates;
- customer responsibilities.

Policy content must match actual business practice.

This page should prioritize clarity over legal-sounding language.

Formal legal review may be required for specific policy language.

---

## 34. Privacy Page

Route:

```text
/privacy/
```

### Purpose

Explain how customer information is handled.

At minimum, it should address:

- what information is collected;
- why it is collected;
- how it is used;
- how users may contact El Puente about their information;
- third-party services where relevant.

Technical tracking implementation belongs in `ARCHITECTURE.md`.

---

## 35. Footer

The footer should provide stable access to important secondary information.

Recommended footer groups:

### Explore

- Explore;
- Opportunities;
- Shopping Calendar;
- Guides.

### El Puente

- How It Works;
- Shipping Boxes;
- About;
- FAQ.

### Support / Legal

- Policies;
- Privacy;
- Contact.

### Primary Action

- Request a Product.

The footer should not become a duplicate of every link on the website.

---

## 36. Calls to Action

CTA language should be clear and action-oriented.

### Primary Conversion CTA

Preferred:

> **Request a Product**

or

> **Request a Quote**

Use the phrase that best matches the context.

### Secondary CTAs

Examples:

- Explore Products;
- View Store;
- See How It Works;
- View Opportunities;
- View Shopping Calendar;
- Read Guide;
- Learn More;
- View Shipping Box.

Avoid vague CTAs such as:

- Click Here;
- Discover More;
- Start;
- Continue;

unless the context makes their meaning unambiguous.

---

## 37. CTA Hierarchy

Pages should generally have:

- one dominant primary action;
- supporting secondary actions;
- minimal competing high-emphasis actions.

Example:

```text
Primary: Request a Product
Secondary: See How It Works
Tertiary: Explore Stores
```

Do not style every link as a primary CTA.

---

## 38. Critical User Flows

### Flow A — User Already Has a Product

```text
Entry
↓
Request Product
↓
Provide product link / details
↓
Provide contact information
↓
Submit
↓
Confirmation
↓
El Puente follow-up
```

Goal:

> Complete quote request with minimal friction.

---

### Flow B — User Knows the Need but Not the Product

```text
Homepage
↓
Explore
↓
Store / category / recommendation
↓
Product or opportunity
↓
Request Quote
↓
Submit
```

Goal:

> Turn discovery into qualified purchase intent.

---

### Flow C — User Is Waiting for a Shopping Event

```text
Homepage / Calendar
↓
Event
↓
Understand timing and categories
↓
Review recommendations
↓
Review related shipping box
↓
Request Product or return later
```

Goal:

> Connect shopping timing to action.

---

### Flow D — User Needs Trust

```text
Homepage
↓
How It Works
↓
FAQ / Policies / About
↓
Understand expectations
↓
Request Product
```

Goal:

> Reduce uncertainty before conversion.

---

### Flow E — User Arrives From Social Media

```text
Campaign / Instagram / WhatsApp
↓
Relevant landing content
↓
Understand recommendation
↓
Request Product
```

Goal:

> Preserve campaign context and minimize unnecessary navigation.

---

## 39. Landing Pages

Campaign-specific landing pages may be introduced when justified.

Examples:

- Black Friday;
- Prime Day;
- Sephora sale;
- holiday gift guide;
- specific product campaigns.

A campaign landing page should:

- have a clear purpose;
- align with current product strategy;
- avoid duplicating an existing permanent page unnecessarily;
- provide a direct conversion path;
- remain maintainable.

Do not create a separate landing page for every social post.

---

## 40. Search

Search is not required for the earliest MVP unless content volume justifies it.

If introduced, search should help users find:

- products;
- stores;
- guides;
- events;
- opportunities.

Do not introduce complex search infrastructure before there is enough content to make it useful.

---

## 41. Filters

Filters should only be introduced where they reduce meaningful friction.

Potential future filter dimensions:

- store;
- category;
- status;
- event;
- product type.

Avoid adding filters to small collections.

A short curated list is often easier to use than a complex filter system.

---

## 42. Empty States

Every empty state should explain:

1. what is missing;
2. why that may be the case;
3. what the user can do next.

Example:

> No current opportunities are available in this category. You can still request any product from a U.S. store.

CTA:

> **Request a Product**

Do not show blank sections.

---

## 43. Loading States

When content requires loading:

- communicate progress;
- prevent duplicate submissions;
- preserve layout stability when possible;
- avoid indefinite spinners without context.

Loading behavior details may be refined in `DESIGN.md` and `ARCHITECTURE.md`.

---

## 44. Error States

Error messages should:

- explain what went wrong in user-friendly language;
- explain what the user can do;
- preserve recoverable form input;
- avoid exposing technical details.

Example:

> We could not submit your request. Your information is still here. Please try again or contact El Puente directly.

---

## 45. Success States

A successful action should clearly confirm:

- what was completed;
- what happens next;
- what the user should expect.

Example after a quote request:

```text
Request received
↓
El Puente will review the product
↓
The customer will be contacted through the provided channel
```

The exact operational response time should only be displayed when confirmed by the business.

---

## 46. Trust Surfaces

Trust should be distributed throughout the experience rather than isolated on one page.

Relevant trust elements may include:

- clear process explanations;
- transparent policies;
- verified dates;
- real business information;
- delivery information;
- realistic timing;
- clear quote conditions;
- real customer evidence when available.

Do not use fabricated testimonials or fake review counts.

---

## 47. Price Presentation

When reference prices are shown:

- identify the currency;
- indicate that the price may change;
- include verification context when relevant;
- avoid implying that a retailer price equals the final El Puente quote.

Possible label:

> Reference price — verified on [date]

Final wording can be refined based on operations.

---

## 48. Promotion Presentation

A promotion should include, when available:

- retailer;
- promotion;
- relevant product or category;
- start date;
- end date;
- verification context;
- restrictions;
- El Puente commentary.

Do not present historical or uncertain promotional information as active.

---

## 49. Date Presentation

Dates should be explicit and understandable.

Prefer:

> November 27, 2026

over ambiguous date formats when the audience may interpret formats differently.

When dates are estimates:

> Estimated date

When confirmed:

> Confirmed date

---

## 50. Content Freshness

Time-sensitive pages should make stale information difficult to misinterpret.

This applies especially to:

- opportunities;
- prices;
- promotions;
- shopping events;
- box dates.

Where relevant, expired content should be:

- archived;
- clearly marked as ended;
- removed from active surfaces.

---

## 51. SEO-Oriented Information Architecture

The site should support useful, human-first discoverability around topics such as:

### Shopping Events

- Black Friday;
- Prime Day;
- Cyber Monday;
- seasonal sales.

### Stores

- Sephora;
- Amazon;
- Nike;
- Apple;
- other relevant U.S. retailers.

### Categories

- beauty;
- fashion;
- technology;
- home;
- gifts.

### Purchase Questions

- sizing;
- compatibility;
- warranties;
- real discounts;
- product comparisons.

### El Puente Process

- how to buy;
- quote requests;
- shipping cycles;
- delivery.

Technical SEO implementation belongs in `ARCHITECTURE.md`.

---

## 52. Internal Linking

Pages should link to related useful content.

Examples:

```text
Guide
→ Related Event
→ Related Store
→ Request Product
```

```text
Store
→ Selected Product
→ Related Guide
→ Quote Request
```

```text
Shopping Event
→ Relevant Categories
→ Relevant Stores
→ Shipping Box
```

Internal links should support the user journey, not exist only for SEO.

---

## 53. Social Traffic Experience

Users arriving from social channels should land on content that matches the promise of the social post.

Avoid:

```text
Instagram campaign
→ generic homepage
→ user must search again
```

Prefer:

```text
Instagram campaign
→ relevant product / guide / opportunity
→ direct quote path
```

The website should act as the stable source behind temporary social content.

---

## 54. WhatsApp Role

WhatsApp may remain an important customer communication channel.

However, the website should avoid making WhatsApp the only structured entry point.

Where possible:

```text
Website request
↓
Structured customer information
↓
Operational follow-up
↓
WhatsApp when appropriate
```

This improves:

- request quality;
- measurement;
- consistency;
- future scalability.

---

## 55. Accessibility Requirements

At a UX level, the website should support:

- keyboard navigation;
- visible focus;
- semantic navigation structure;
- descriptive links;
- clear labels;
- clear error messages;
- understandable heading hierarchy;
- adequate interaction targets.

Detailed visual accessibility belongs in `DESIGN.md`.

Detailed implementation belongs in `ARCHITECTURE.md`.

---

## 56. Responsive Requirements

The information hierarchy must remain coherent across:

- mobile;
- tablet;
- desktop.

Responsive design should not merely shrink the desktop layout.

On mobile:

- primary actions must remain prominent;
- navigation must remain understandable;
- forms must remain easy to complete;
- content cards must remain readable;
- important deadlines must remain visible.

---

## 57. Homepage Acceptance Criteria

The homepage is successful when:

- the value proposition is understandable within a few seconds;
- the primary quote path is immediately visible;
- users can discover products without already having a link;
- current opportunities can be highlighted;
- the current or next shipping box can be understood;
- the buying process is clear;
- educational content is discoverable;
- mobile navigation is usable;
- the final CTA is clear.

---

## 58. Quote Request Acceptance Criteria

The request experience is successful when:

- it works on mobile and desktop;
- required fields are obvious;
- optional fields are clearly optional;
- users can provide a link or product description;
- relevant variants can be entered;
- validation is understandable;
- useful input is not lost after recoverable errors;
- successful submission is clearly confirmed;
- users understand what happens next.

---

## 59. Content Page Acceptance Criteria

A product, opportunity, guide, store, or event page should:

- have a clear purpose;
- explain why the content matters;
- avoid unsupported claims;
- provide a useful next step;
- avoid stale information appearing current;
- work well on mobile;
- support relevant internal navigation.

---

## 60. Website Non-Goals for the MVP

The initial website should not require:

- complex personalization;
- user dashboards;
- checkout flows;
- saved favorites;
- real-time inventory across retailers;
- complex faceted search;
- dynamic pricing engines;
- automated order tracking;
- customer account authentication.

These belong to future product phases unless the roadmap changes.

---

## 61. Website Decision Framework

Before adding a new page or interaction, ask:

1. Which user need does it solve?
2. Which product layer does it support?
3. Does an existing page already solve the same problem?
4. Does it reduce friction?
5. Does it create a useful path toward action?
6. Can the content remain current?
7. Can the business maintain it?
8. Is it necessary in the current phase?

Do not create new pages merely because more pages make the site appear larger.

---

## 62. Website Decision Log

Use this section for significant web-experience decisions.

| Date       | Decision                                                                     | Reason                                                                         | Status   |
| ---------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | -------- |
| 2026-09-15 | Use quote requests as the primary website conversion.                        | Supports the business model without requiring ecommerce infrastructure.        | Approved |
| 2026-09-15 | Structure the experience around Discovery → Education → Transaction.         | Supports users before and after they identify a product.                       | Approved |
| 2026-09-15 | Use curated store and product surfaces instead of complete retailer mirrors. | Preserves context and keeps the MVP maintainable.                              | Approved |
| 2026-09-15 | Make mobile the primary UX baseline.                                         | A significant share of traffic is expected from social and messaging channels. | Approved |
| 2026-09-25 | Use English as the working language for repository documentation.            | Keeps project documentation consistent.                                        | Approved |

---

## 63. Guiding Website Statement

> **El Puente Web should make access to the U.S. market feel understandable, useful, and actionable.**

A user who already knows what they want should be able to request it quickly.

A user who does not know what to buy should be able to discover something relevant.

A user who is uncertain should be able to understand the process and build confidence.

Every meaningful website experience should help move the user from interest to a useful next step.
