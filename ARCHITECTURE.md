# El Puente Web — Technical Architecture

> Source of truth for the technical structure, repository organization, implementation conventions, data models, application boundaries, security requirements, testing strategy, analytics, and deployment approach of El Puente Web.

**Status:** Active  
**Project phase:** Foundation / MVP definition  
**Working language:** English  
**Architecture principle:** Build the simplest maintainable system that supports the current product phase without blocking future growth.

---

## 1. Purpose of This Document

This document defines **how El Puente Web is built**.

It should be consulted before making decisions that affect:

- technology choices;
- repository structure;
- directory ownership;
- component organization;
- data modeling;
- API design;
- form handling;
- validation;
- environment variables;
- security;
- analytics;
- SEO implementation;
- testing;
- deployment;
- third-party integrations;
- persistence;
- architectural conventions.

This document does **not** define:

- product positioning;
- target users;
- business scope;
- page hierarchy;
- visual design;
- roadmap priorities.

Those responsibilities belong to:

- `PRODUCT.md` → product strategy and scope;
- `WEBSITE.md` → information architecture and UX;
- `DESIGN.md` → visual and interaction system;
- `ROADMAP.md` → milestones and execution order.

---

## 2. Architecture Goals

The architecture should optimize for:

1. **clarity**;
2. **maintainability**;
3. **mobile performance**;
4. **simple content updates**;
5. **safe form handling**;
6. **SEO readiness**;
7. **incremental growth**;
8. **low operational complexity during the MVP**.

The system should remain easy to understand for a small team.

The architecture should not attempt to solve future platform problems before the business requires them.

---

## 3. Core Architecture Principles

### 3.1 Prefer Simplicity

Use the simplest implementation that correctly satisfies the current requirement.

Do not introduce:

- a database;
- authentication;
- microservices;
- event queues;
- complex state management;
- custom infrastructure;
- retailer synchronization;
- headless CMS platforms;

unless a validated product or operational need justifies them.

---

### 3.2 Server by Default

Prefer server-rendered or server-executed behavior where it improves:

- performance;
- security;
- SEO;
- data integrity.

Use client-side components only when the interface requires browser interactivity.

Do not mark components as client components without a reason.

---

### 3.3 Explicit Boundaries

Keep clear boundaries between:

```text
Route / Page
    ↓
Feature or Section Component
    ↓
Shared UI Component
    ↓
Data / Service Layer
    ↓
External System
```

Avoid mixing:

- presentation;
- data access;
- business rules;
- third-party calls;

inside the same component when separation materially improves maintainability.

---

### 3.4 Structured Content Before Complex Infrastructure

The first version should prefer:

- typed local data;
- structured content files;
- simple configuration;

before introducing a database or CMS.

The architecture should make migration possible later without forcing that migration now.

---

### 3.5 Security at System Boundaries

Treat all external and user-provided data as untrusted.

Validate:

- form submissions;
- URL parameters;
- external API responses where relevant;
- environment configuration.

Never rely only on client-side validation.

---

### 3.6 Documentation Must Match Reality

If implementation changes an established architectural decision, update this document in the same body of work.

Do not allow the codebase and architecture documentation to diverge silently.

---

## 4. Technology Baseline

The initial technical baseline is:

```text
Framework        Next.js
Language         TypeScript
UI Runtime       React
Routing          Next.js App Router
Styling          Tailwind CSS
Version Control  Git
Remote Hosting   GitHub repository
Development IDE  Google Antigravity
Package Manager  npm
```

Exact dependency versions belong in `package.json` and lockfiles.

This document should not duplicate version numbers unless a version itself is an architectural requirement.

---

## 5. Application Model

El Puente Web begins as a primarily content-driven and conversion-oriented web application.

Initial system model:

```text
Browser
   ↓
Next.js Application
   ├── Server-rendered pages
   ├── Interactive client components where needed
   ├── Structured local content/data
   └── Quote request endpoint
            ↓
       Validation
            ↓
       Spam protection
            ↓
       Notification / operational destination
```

A persistent database is not required for the earliest MVP unless the quote workflow or content management process proves that it is necessary.

---

## 6. Repository Root

Canonical top-level structure:

```text
el-puente-web/
│
├── README.md
├── AGENTS.md
│
├── docs/
│   ├── PRODUCT.md
│   ├── WEBSITE.md
│   ├── DESIGN.md
│   ├── ARCHITECTURE.md
│   └── ROADMAP.md
│
├── public/
├── src/
│
├── .env.example
├── .gitignore
│
├── package.json
├── package-lock.json
├── tsconfig.json
├── next.config.ts
├── eslint.config.mjs
└── postcss.config.mjs
```

Additional files may be introduced when the implementation genuinely requires them.

Do not create empty top-level directories for hypothetical future architecture.

---

## 7. Documentation Directory

```text
docs/
├── PRODUCT.md
├── WEBSITE.md
├── DESIGN.md
├── ARCHITECTURE.md
└── ROADMAP.md
```

Responsibilities:

```text
PRODUCT.md       Product truth
WEBSITE.md       UX and site-structure truth
DESIGN.md        Visual and interaction truth
ARCHITECTURE.md  Technical truth
ROADMAP.md       Execution truth
```

Documentation should remain part of the repository and evolve with the implementation.

---

## 8. Public Assets

Initial structure:

```text
public/
├── images/
│   ├── brand/
│   ├── products/
│   ├── stores/
│   ├── campaigns/
│   └── editorial/
│
├── icons/
│
└── fonts/
```

Create these directories only when corresponding assets exist.

### Asset Responsibilities

`brand/`

- logo;
- marks;
- approved brand graphics.

`products/`

- locally stored product imagery when appropriate.

`stores/`

- approved retailer marks or store-specific assets.

`campaigns/`

- campaign-specific static assets.

`editorial/`

- guide and article imagery.

`icons/`

- local icon assets if the chosen icon system requires them.

`fonts/`

- self-hosted font files only if the final font-delivery strategy uses them.

---

## 9. Source Directory

Recommended initial source structure:

```text
src/
├── app/
├── components/
├── content/
├── data/
├── lib/
├── types/
└── styles/
```

Not every directory must exist on day one.

The codebase should grow into this structure as real implementation needs appear.

---

## 10. App Router Structure

Recommended route organization:

```text
src/app/
│
├── layout.tsx
├── page.tsx
├── globals.css
├── favicon.ico
│
├── explore/
│   ├── page.tsx
│   └── [store]/
│       └── page.tsx
│
├── opportunities/
│   └── page.tsx
│
├── calendar/
│   ├── page.tsx
│   └── [event]/
│       └── page.tsx
│
├── how-it-works/
│   └── page.tsx
│
├── guides/
│   ├── page.tsx
│   └── [slug]/
│       └── page.tsx
│
├── shipping-boxes/
│   └── page.tsx
│
├── about/
│   └── page.tsx
│
├── request-product/
│   └── page.tsx
│
├── faq/
│   └── page.tsx
│
├── policies/
│   └── page.tsx
│
├── privacy/
│   └── page.tsx
│
└── api/
    └── quote/
        └── route.ts
```

The exact route set must stay aligned with `WEBSITE.md`.

Do not create routes merely because they may be useful later.

---

## 11. Route Ownership

Route files should primarily coordinate:

- metadata;
- route parameters;
- content loading;
- composition;
- page-level error handling.

Avoid placing large reusable UI implementations directly inside route files.

Prefer:

```text
page.tsx
    ↓
page/feature components
    ↓
shared UI
```

---

## 12. Layout

`src/app/layout.tsx` should own application-wide concerns such as:

- HTML document structure;
- global metadata defaults;
- fonts;
- global providers if introduced;
- site header;
- site footer;
- global analytics integration;
- accessibility primitives where appropriate.

Do not overload the root layout with feature-specific logic.

---

## 13. Components Directory

Recommended structure:

```text
src/components/
│
├── ui/
├── layout/
├── home/
├── forms/
├── stores/
├── opportunities/
├── calendar/
├── guides/
└── shipping-boxes/
```

Only create feature directories when they contain real components.

---

## 14. Shared UI Components

`src/components/ui/`

Contains reusable interface primitives.

Potential examples:

```text
Button.tsx
Input.tsx
Textarea.tsx
Select.tsx
Checkbox.tsx
Badge.tsx
Container.tsx
Section.tsx
Card.tsx
LinkButton.tsx
```

A component belongs in `ui/` when it is:

- broadly reusable;
- not tied to one business feature;
- part of the design system.

Do not put business-specific behavior into generic UI primitives.

---

## 15. Layout Components

`src/components/layout/`

Potential examples:

```text
Header.tsx
Footer.tsx
MobileNav.tsx
MainNavigation.tsx
```

Layout components define persistent site structure.

They should not contain page-specific business logic.

---

## 16. Homepage Components

Potential structure:

```text
src/components/home/
├── Hero.tsx
├── QuickRequest.tsx
├── StoreDiscovery.tsx
├── WhyBuyUS.tsx
├── OpportunitiesPreview.tsx
├── CalendarPreview.tsx
├── CurrentBox.tsx
├── HowItWorks.tsx
├── GuidesPreview.tsx
├── AboutPreview.tsx
└── FinalQuoteCTA.tsx
```

Component boundaries should follow meaningful content sections, not arbitrary line counts.

---

## 17. Forms Directory

Potential structure:

```text
src/components/forms/
├── QuoteRequestForm.tsx
├── ProductSearchInput.tsx
└── fields/
```

Form components should handle:

- presentation;
- client interaction;
- accessible field behavior;
- submission state.

Server validation and secure processing should live outside presentation components.

---

## 18. Content Directory

`src/content/` may be used for editorial content when local content files are the current source.

Potential structure:

```text
src/content/
├── guides/
├── products/
├── stores/
├── events/
└── boxes/
```

Possible formats may include:

- TypeScript;
- JSON;
- Markdown;
- MDX;

depending on the final content implementation.

Do not introduce multiple content formats without a clear reason.

---

## 19. Data Directory

`src/data/` should contain structured application data or local repositories when data is not editorial long-form content.

Potential examples:

```text
src/data/
├── stores.ts
├── products.ts
├── opportunities.ts
├── events.ts
└── boxes.ts
```

Use typed exports.

Example:

```ts
export const stores: Store[] = [...]
```

Do not use untyped arbitrary objects for domain data.

---

## 20. Content vs Data

Use `content/` for material that behaves like publishable content.

Examples:

- guides;
- long-form store descriptions;
- editorial articles.

Use `data/` for structured records.

Examples:

- store metadata;
- shipping box dates;
- product records;
- event status;
- opportunity metadata.

Do not duplicate the same source across both directories.

---

## 21. Library Directory

`src/lib/` contains shared non-UI logic.

Potential structure:

```text
src/lib/
├── utils.ts
├── validation.ts
├── analytics.ts
├── constants.ts
├── metadata.ts
└── formatters.ts
```

Feature-specific service modules may be introduced when necessary.

Avoid turning `lib/` into a miscellaneous dumping ground.

---

## 22. Types Directory

`src/types/` contains domain type definitions when they are shared broadly.

Potential structure:

```text
src/types/
├── product.ts
├── store.ts
├── opportunity.ts
├── event.ts
├── box.ts
├── guide.ts
└── quote.ts
```

Types used only by one component may remain colocated with that component.

Do not centralize every local interface.

---

## 23. Styles Directory

A separate `src/styles/` directory may be used for cross-application design tokens or style definitions not appropriately placed in `globals.css`.

Potential example:

```text
src/styles/
└── tokens.css
```

If Tailwind configuration already expresses the necessary tokens cleanly, avoid duplicating them in additional style files.

---

## 24. Naming Conventions

### Components

Use PascalCase:

```text
QuoteRequestForm.tsx
StoreCard.tsx
ShippingBoxStatus.tsx
```

### Utility Modules

Use lower-case or kebab-case consistently:

```text
validation.ts
formatters.ts
quote-service.ts
```

### Route Segments

Use lowercase kebab-case:

```text
how-it-works
request-product
shipping-boxes
```

### Types

Use PascalCase:

```ts
Product
Store
QuoteRequest
ShippingBox
```

### Constants

Use descriptive names.

Global immutable constants may use:

```ts
UPPER_SNAKE_CASE
```

when appropriate.

---

## 25. Import Conventions

Prefer configured absolute imports for application code when they improve readability.

Example:

```ts
import { Button } from "@/components/ui/Button";
```

Avoid deeply nested relative imports such as:

```ts
../../../../components/ui/Button
```

Do not introduce aliases beyond what is necessary.

---

## 26. TypeScript Standard

TypeScript should operate with strict type safety.

Principles:

- avoid `any`;
- prefer explicit domain types;
- narrow unknown values safely;
- avoid unsafe type assertions;
- type external data;
- keep server and client contracts aligned.

If `any` is unavoidable, document why.

---

## 27. React Component Principles

Components should:

- have a clear responsibility;
- receive explicit props;
- avoid hidden global dependencies;
- remain server components when browser behavior is unnecessary;
- minimize client-side state;
- avoid unnecessary effects.

Do not use `useEffect` for logic that can be handled during rendering or on the server.

---

## 28. Server Components

Prefer server components for:

- static content;
- store pages;
- guide pages;
- shopping calendar pages;
- shipping box displays;
- metadata-driven content;
- non-interactive page sections.

Benefits include:

- reduced client JavaScript;
- easier data access;
- improved initial performance.

---

## 29. Client Components

Use client components when the UI requires:

- local interaction state;
- browser APIs;
- interactive menus;
- dynamic form behavior;
- client-side transitions that require state.

Mark the smallest necessary component boundary as client-side.

Avoid converting entire pages to client components for one interactive control.

---

## 30. Data Model Principles

Domain models should be:

- explicit;
- typed;
- small enough to understand;
- aligned with the current product.

Avoid modeling every possible future field.

Fields may be added when a real use case requires them.

---

## 31. Product Model

Suggested initial shape:

```ts
type ProductStatus = "draft" | "published" | "archived";

type ProductLabel =
  | "trending"
  | "best-seller"
  | "offer"
  | "recommended";

interface Product {
  id: string;
  name: string;
  slug: string;
  storeId: string;
  category: string;
  shortDescription: string;
  image: string;
  officialUrl: string;
  referencePriceUsd?: number;
  priceVerifiedAt?: string;
  labels: ProductLabel[];
  recommendationReason: string;
  status: ProductStatus;
  featured: boolean;
}
```

Reference price is not the final El Puente quote.

---

## 32. Store Model

Suggested initial shape:

```ts
type StoreStatus = "active" | "hidden";

interface Store {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  description: string;
  officialUrl: string;
  featuredCategories: string[];
  status: StoreStatus;
}
```

Do not encode unverified partnership status.

---

## 33. Opportunity Model

Suggested initial shape:

```ts
type OpportunityStatus =
  | "upcoming"
  | "active"
  | "expired"
  | "archived";

interface Opportunity {
  id: string;
  slug: string;
  title: string;
  storeId?: string;
  productId?: string;
  summary: string;
  recommendationReason: string;
  referencePriceUsd?: number;
  verifiedAt?: string;
  startsAt?: string;
  endsAt?: string;
  status: OpportunityStatus;
}
```

Time-sensitive content should include verification context.

---

## 34. Shopping Event Model

Suggested initial shape:

```ts
type ShoppingEventStatus =
  | "upcoming"
  | "active"
  | "finished";

interface ShoppingEvent {
  id: string;
  name: string;
  slug: string;
  startsOn?: string;
  endsOn?: string;
  dateConfirmed: boolean;
  description: string;
  storeIds: string[];
  recommendedCategories: string[];
  relatedBoxId?: string;
  status: ShoppingEventStatus;
}
```

Estimated dates must not be presented as confirmed.

---

## 35. Shipping Box Model

Suggested initial shape:

```ts
type ShippingBoxStatus =
  | "upcoming"
  | "open"
  | "closed"
  | "in-transit"
  | "delivered";

interface ShippingBox {
  id: string;
  name: string;
  opensOn: string;
  closesOn: string;
  estimatedShippingOn?: string;
  estimatedDeliveryOn?: string;
  status: ShippingBoxStatus;
  publicNote?: string;
}
```

Dates should use a consistent machine-readable format internally.

---

## 36. Guide Model

Suggested initial shape:

```ts
type GuideStatus = "draft" | "published" | "archived";

interface Guide {
  id: string;
  title: string;
  slug: string;
  summary: string;
  coverImage?: string;
  author?: string;
  publishedAt?: string;
  updatedAt?: string;
  relatedEventId?: string;
  relatedProductIds: string[];
  status: GuideStatus;
}
```

Long-form guide content may live separately from metadata depending on the content format.

---

## 37. Quote Request Model

Suggested initial shape:

```ts
interface QuoteRequestInput {
  productDescription: string;
  productUrl?: string;
  referenceImageUrl?: string;
  variant?: string;
  quantity: number;
  budgetGtq?: number;
  customerName: string;
  whatsapp: string;
  preferredDelivery?: string;
  notes?: string;
  source?: string;
  contactConsent: boolean;
}
```

Internal operational status may later use:

```ts
type QuoteRequestStatus =
  | "new"
  | "reviewing"
  | "quoted"
  | "confirmed"
  | "discarded";
```

Do not add internal status infrastructure before there is a system that actually stores and manages requests.

---

## 38. IDs and Slugs

Use stable IDs for internal references.

Use slugs for public routes.

Example:

```text
id: "store_sephora"
slug: "sephora"
```

Do not use display names as relational keys.

---

## 39. Date Handling

Use machine-readable date formats internally.

Preferred date-only representation:

```text
YYYY-MM-DD
```

Use timezone-aware timestamps for events that depend on exact time.

Presentation formatting belongs in UI utilities.

Avoid storing ambiguous date strings.

---

## 40. Currency Handling

Use explicit currency context.

Initial common currencies:

```text
USD
GTQ
```

Do not infer currency from a number alone.

If calculations are introduced later, monetary values should avoid floating-point mistakes.

For the MVP, reference prices should be treated primarily as display information unless a calculation requirement is validated.

---

## 41. Content Freshness

Time-sensitive records should support freshness indicators.

Relevant fields may include:

```text
verifiedAt
updatedAt
startsAt
endsAt
status
```

Active experiences should avoid presenting expired content as current.

---

## 42. Quote Request Architecture

Initial quote flow:

```text
Client Form
    ↓
Client-side usability validation
    ↓
POST /api/quote
    ↓
Server validation
    ↓
Spam / abuse check
    ↓
Normalize data
    ↓
Send to operational destination
    ↓
Return safe success / error response
```

The operational destination may later be:

- email;
- CRM;
- database;
- automation service;
- another approved internal system.

The first implementation should choose the simplest reliable destination available.

---

## 43. Quote API

Initial route:

```text
POST /api/quote
```

Expected responsibilities:

- accept structured request data;
- reject unsupported methods;
- validate fields;
- normalize input;
- enforce size limits;
- perform anti-abuse checks;
- send or persist the request;
- return a safe response.

Do not place secret credentials in the client.

---

## 44. API Response Shape

Use predictable response shapes.

Example success:

```json
{
  "success": true
}
```

Example validation error:

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please review the highlighted fields."
  }
}
```

Do not expose:

- stack traces;
- provider credentials;
- internal service details;
- raw exception messages.

---

## 45. Validation

Use a consistent schema-validation approach.

Validation should occur at:

```text
Client
    ↓
for immediate UX feedback

Server
    ↓
for actual trust boundary enforcement
```

Server validation is authoritative.

Validate:

- required strings;
- URLs;
- quantity;
- budget when provided;
- WhatsApp/contact fields;
- consent;
- reasonable input lengths.

---

## 46. URL Validation

User-submitted retailer URLs should be treated as untrusted text.

Validation should confirm at minimum:

- syntactically valid URL;
- supported protocol;
- reasonable length.

Do not automatically fetch arbitrary user URLs from the server without appropriate security controls.

This avoids introducing SSRF-style risks.

---

## 47. File Uploads

Reference-image upload is optional and may be deferred.

If implemented:

- restrict file types;
- restrict file size;
- validate server-side;
- use a controlled storage provider;
- generate safe object names;
- never execute uploaded content;
- consider malware scanning if risk justifies it.

A simple image URL or external upload workflow may be preferable during the MVP if it reduces complexity.

---

## 48. Spam and Abuse Protection

Public forms should include an abuse-prevention strategy.

Possible measures:

- honeypot fields;
- rate limiting;
- bot-detection provider;
- request throttling;
- duplicate submission prevention.

Do not rely on only one weak client-side mechanism.

The chosen approach should minimize friction for legitimate customers.

---

## 49. Rate Limiting

If public server endpoints are exposed, rate limiting should be considered.

The implementation may depend on hosting infrastructure.

Do not build custom distributed rate-limiting infrastructure for the MVP unless necessary.

---

## 50. Environment Variables

Sensitive configuration must use environment variables.

Examples may include:

```text
QUOTE_NOTIFICATION_EMAIL
EMAIL_PROVIDER_API_KEY
ANALYTICS_ID
SPAM_PROTECTION_SECRET
```

Only variables explicitly intended for the browser may use the framework's public naming convention.

Do not expose server secrets through public environment variables.

---

## 51. `.env.example`

The repository should contain:

```text
.env.example
```

It should document required variable names without real secrets.

Example:

```env
QUOTE_NOTIFICATION_EMAIL=
EMAIL_PROVIDER_API_KEY=
```

Do not place real production values in examples.

---

## 52. `.gitignore`

At minimum, ignore:

```text
node_modules/
.next/
.env
.env.local
.env.*.local
```

Also ignore tool-specific generated files when they should not be versioned.

Do not ignore documentation or source assets that belong to the product.

---

## 53. Secret Management

Secrets should exist only in:

- local environment configuration;
- approved hosting secret stores;
- approved CI/CD secret stores.

Never place secrets in:

- Markdown;
- source code;
- public assets;
- Git history;
- examples;
- screenshots committed to the repository.

---

## 54. Security Headers

Production deployment should consider standard web security headers where compatible with the application.

Potential areas include:

- content type protection;
- framing restrictions;
- referrer policy;
- permissions policy;
- transport security.

A Content Security Policy may be added once third-party scripts and external resources are known.

Do not create a brittle CSP before integration requirements are understood.

---

## 55. External Links

External retailer links should:

- use valid URLs;
- avoid unsafe dynamic protocols;
- be clearly distinguishable where useful.

When opening new tabs, use safe relationship attributes.

Do not automatically redirect users to unvalidated user-provided URLs.

---

## 56. Customer Data

Collect only data required for the business workflow.

For the MVP, avoid collecting:

- sensitive identity documents;
- financial credentials;
- passwords;
- unnecessary personal profile data.

Quote requests should remain operationally minimal.

---

## 57. Data Retention

A formal retention policy must be defined when persistent customer data is introduced.

Until then:

- do not store customer information indefinitely by default;
- understand retention behavior of any email, CRM, analytics, or form provider used.

Privacy documentation must reflect the real implementation.

---

## 58. Authentication

Authentication is not required for the MVP.

Do not add:

- login;
- password handling;
- session infrastructure;
- customer accounts;

until required by the product roadmap.

When authentication becomes necessary, evaluate managed authentication before implementing custom credential storage.

---

## 59. Database Strategy

The default MVP position is:

> **No database until persistence requirements justify one.**

A database becomes justified when features require:

- quote history;
- internal quote management;
- customer accounts;
- saved products;
- orders;
- tracking;
- structured operational workflows.

If introduced, PostgreSQL through a managed provider is the preferred general direction unless a future requirement changes that decision.

---

## 60. Database Introduction Criteria

Before adding a database, document:

1. which data must persist;
2. who reads it;
3. who writes it;
4. required retention;
5. access-control requirements;
6. backup requirements;
7. migration strategy;
8. operational owner.

Do not introduce a database only to replace a small typed file.

---

## 61. CMS Strategy

The MVP may begin with local structured content.

A CMS becomes useful when:

- non-developers need frequent updates;
- content volume grows significantly;
- publishing workflow becomes operationally important;
- preview and editorial states are required.

CMS selection should be deferred until those needs are validated.

---

## 62. Content Source Abstraction

Avoid tightly coupling pages to one future content platform.

Where reasonable, pages should consume normalized domain objects rather than provider-specific raw records.

Conceptually:

```text
Content Source
    ↓
Normalizer / Repository
    ↓
Domain Model
    ↓
Page
```

Do not create a large abstraction layer before a second content source exists.

---

## 63. Retailer Data Strategy

The MVP should use curated, manually verified retailer and product information.

Do not rely on large-scale scraping.

Future sources may include:

- official APIs;
- affiliate feeds;
- approved product feeds;
- retailer integrations.

Data sources should be evaluated individually.

---

## 64. Scraping Policy

Do not implement fragile scraping as the default data strategy.

Before scraping a retailer, evaluate:

- official APIs;
- affiliate programs;
- approved feeds;
- terms of service;
- technical reliability;
- maintenance cost;
- data quality.

Editorial curation may be more reliable than automation for the MVP.

---

## 65. Analytics Architecture

The MVP should support product analytics focused on meaningful behavior.

Core events may include:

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
view_shipping_box
```

Event names should remain stable once production reporting depends on them.

---

## 66. Analytics Event Shape

Events should include only useful non-sensitive properties.

Example:

```ts
{
  event: "view_store",
  store: "sephora"
}
```

Do not send unnecessary personal data to analytics providers.

Never send secrets or full form submissions into analytics.

---

## 67. Analytics Abstraction

Analytics calls should be centralized where practical.

Example:

```text
src/lib/analytics.ts
```

This makes it easier to:

- change providers;
- test behavior;
- prevent inconsistent event names.

Avoid calling provider-specific APIs throughout arbitrary UI components.

---

## 68. Privacy and Analytics

Analytics implementation must match:

- the privacy page;
- consent requirements;
- actual tracking behavior.

Do not describe the site as privacy-preserving while silently adding invasive tracking.

---

## 69. SEO Architecture

Technical SEO should include:

- semantic HTML;
- page metadata;
- canonical URLs where required;
- Open Graph metadata;
- sitemap;
- robots configuration;
- descriptive titles;
- descriptive metadata;
- stable readable URLs.

Content strategy belongs in `WEBSITE.md`.

---

## 70. Metadata

Use route-level metadata generation when pages require dynamic titles and descriptions.

Metadata should reflect the real page content.

Avoid identical titles across the site.

---

## 71. Structured Data

Structured data may be introduced where it clearly matches the content.

Potential areas:

- articles/guides;
- organization information;
- FAQ content;
- breadcrumb structures.

Do not add schema types that do not accurately describe the page.

---

## 72. Image Optimization

Use the framework's image capabilities where appropriate.

Images should:

- have dimensions;
- avoid unnecessary layout shifts;
- use responsive sizes;
- be compressed;
- use modern formats when practical;
- include meaningful alt text when informational.

Decorative images should use appropriate empty alt behavior.

---

## 73. Font Delivery

Montserrat is the primary typeface.

The implementation should prefer an efficient delivery method that:

- minimizes layout shift;
- avoids unnecessary font weights;
- supports caching;
- supports the approved design system.

The final delivery approach should be documented once chosen.

---

## 74. Performance Principles

Primary performance goals:

- fast mobile initial load;
- limited client JavaScript;
- optimized images;
- stable layout;
- efficient fonts;
- minimal third-party scripts.

Avoid performance regressions for purely decorative effects.

---

## 75. Third-Party Scripts

Every third-party script should have a documented reason.

Before adding one, evaluate:

- performance cost;
- privacy impact;
- security impact;
- maintenance;
- necessity.

Do not add multiple overlapping analytics or marketing tools without a business requirement.

---

## 76. Accessibility Architecture

Accessibility must be supported structurally through:

- semantic elements;
- valid heading hierarchy;
- form labels;
- keyboard interaction;
- focus management;
- accessible names;
- correct landmarks.

Visual accessibility details belong in `DESIGN.md`.

---

## 77. Error Handling

Error handling should distinguish:

```text
User-correctable errors
System errors
External-provider errors
Not-found states
```

Users should receive safe, understandable messages.

Technical details should be logged appropriately rather than exposed publicly.

---

## 78. Logging

The MVP should support useful server-side error logging.

Logs should help diagnose:

- failed quote submissions;
- external provider failures;
- unexpected server errors.

Do not log:

- secrets;
- full sensitive request payloads;
- unnecessary customer information.

---

## 79. Observability

Advanced observability platforms are not required at the start.

Introduce them when:

- traffic increases;
- production issues become difficult to diagnose;
- external integrations multiply;
- uptime becomes operationally critical.

Start with simple, actionable logging.

---

## 80. Not Found Behavior

Unknown routes should render a clear 404 experience.

The page should:

- explain that the page was not found;
- provide navigation back to useful content;
- offer a route to request a product.

Do not leave users at a framework-default dead end in production.

---

## 81. Global Error Behavior

A global error boundary should be introduced if needed by the framework implementation.

It should:

- protect the user experience;
- avoid exposing technical details;
- provide a useful recovery path.

---

## 82. Testing Strategy

Testing should grow with product risk.

The project should not pursue test coverage percentages for their own sake.

Prioritize tests where failure creates meaningful customer or operational cost.

---

## 83. Initial Test Priorities

High-value early tests include:

- quote validation;
- quote submission behavior;
- critical navigation;
- shipping box status formatting;
- date handling;
- core domain utilities;
- key conversion flows.

---

## 84. Unit Tests

Use unit tests for:

- pure utilities;
- validation;
- formatting;
- domain transformations;
- deterministic business logic.

Do not unit-test framework behavior already guaranteed by the framework.

---

## 85. Integration Tests

Use integration tests when multiple application layers interact.

Examples:

- form → validation → route;
- content record → page rendering;
- analytics helper → expected event shape.

---

## 86. End-to-End Tests

End-to-end tests become valuable for critical flows such as:

```text
Homepage
→ Request Product
→ Complete form
→ Submit
→ Confirmation
```

A small number of stable high-value E2E tests is preferable to a large brittle suite.

---

## 87. Testing Tools

Specific test libraries should be chosen when testing is introduced.

Do not lock the architecture to a test stack before the actual implementation requires it.

Once selected, document the decision here.

---

## 88. Linting

Linting should enforce:

- code correctness;
- framework best practices;
- common maintainability issues.

Do not overload linting with stylistic rules that conflict with automated formatting.

---

## 89. Formatting

If an automated formatter is introduced, it should be the single source for formatting behavior.

Avoid manual style debates that a formatter can resolve consistently.

Document the formatter once selected.

---

## 90. Build Validation

Before considering meaningful implementation work complete, run available checks such as:

```bash
npm run lint
npm run build
```

Run tests when relevant.

Do not claim validation passed unless it actually ran successfully.

---

## 91. Continuous Integration

CI is recommended once active development requires shared validation.

Initial CI may run:

```text
Install
↓
Lint
↓
Test
↓
Build
```

Do not create an unnecessarily complex pipeline during solo early development.

---

## 92. Deployment Principles

The deployment platform should:

- support Next.js correctly;
- support environment variables;
- support secure HTTPS;
- support preview deployments if useful;
- support custom domain configuration;
- provide reliable build logs.

Do not choose a provider solely because it is popular.

Choose based on:

- compatibility;
- cost;
- maintainability;
- operational requirements.

---

## 93. Deployment Environments

A mature setup may eventually include:

```text
Local
Preview
Production
```

A separate staging environment is not required until it provides real operational value.

---

## 94. Production Environment

Production should use:

- production secrets;
- production domain;
- production analytics configuration;
- correct indexing settings;
- error logging;
- HTTPS.

Do not reuse development-only credentials in production.

---

## 95. Preview Deployments

Preview deployments are useful for:

- design review;
- stakeholder review;
- QA;
- testing pull requests.

If supported by the deployment platform, prefer previews over exposing local development environments.

---

## 96. Domain Strategy

The official production domain remains a product/business decision until confirmed.

Once chosen:

- configure canonical URLs;
- update metadata;
- update sitemap;
- update robots configuration;
- update external links;
- update environment configuration.

---

## 97. Branching Strategy

Keep Git workflow simple during early development.

A lightweight model is sufficient:

```text
main
↓
short-lived feature branches when useful
↓
merge after validation
```

If the project is being developed primarily by one person, avoid complex branch governance without need.

---

## 98. Commit Discipline

Commits should:

- be focused;
- describe the change;
- avoid unrelated generated files;
- avoid secrets;
- remain understandable later.

Agent-generated commit messages must be in English.

---

## 99. Dependency Management

Before adding a dependency, ask:

1. Is it required now?
2. Can the platform already solve the problem?
3. Is the package maintained?
4. Does it add significant client weight?
5. Does it introduce security or operational risk?
6. Is the dependency worth its long-term maintenance cost?

Remove unused dependencies.

---

## 100. Framework Upgrades

Do not upgrade major framework versions casually during feature work.

For major upgrades:

- review migration guidance;
- test build behavior;
- test critical routes;
- validate integrations;
- update architecture notes if behavior materially changes.

---

## 101. Backward Compatibility

During the MVP, backward compatibility requirements are limited because there is no public developer API.

However:

- public URLs should remain stable once indexed or shared;
- analytics event names should remain stable once reporting depends on them;
- stored domain data should be migrated deliberately if persistence is introduced.

---

## 102. Feature Flags

Feature flags are not required initially.

Introduce them only when needed for:

- staged rollout;
- risky production changes;
- experiments;
- parallel feature states.

Do not build feature-flag infrastructure for hypothetical use.

---

## 103. Internationalization

The project repository and technical implementation use English.

The initial customer-facing market is Guatemala.

Customer-facing language strategy may be defined separately when implementation begins.

Do not introduce a full internationalization framework until multiple interface languages are an actual requirement.

Keep user-facing strings organized enough that future localization remains possible.

---

## 104. Language Separation

Internal technical artifacts:

```text
English
```

Potential future customer interface language:

```text
Product decision
```

Do not mix internal implementation language and localization strategy.

---

## 105. Accessibility and Localization Interaction

Avoid embedding meaning solely in:

- text length assumptions;
- fixed-width buttons;
- images containing essential text.

This improves both accessibility and future localization readiness.

---

## 106. External Retailer Integration Boundary

If retailer integrations are introduced later, they should live behind a controlled service boundary.

Conceptually:

```text
Retailer Source
    ↓
Integration Adapter
    ↓
Normalized Product Data
    ↓
El Puente Domain
    ↓
Website
```

Do not allow retailer-specific schemas to leak throughout the UI.

---

## 107. Notification Boundary

Quote submission should not tightly couple UI code to a specific provider.

Preferred conceptual structure:

```text
Quote Route
    ↓
Quote Service
    ↓
Notification Adapter
    ↓
Email / CRM / Other Destination
```

Only introduce these layers when real provider integration exists.

Avoid speculative architecture.

---

## 108. Future Persistence Boundary

If persistence is introduced:

```text
UI / Route
    ↓
Application Service
    ↓
Repository
    ↓
Database
```

Pages should not contain raw database queries.

This boundary matters once a database actually exists.

---

## 109. Future Authentication Boundary

If customer accounts are introduced:

- authentication should be centralized;
- authorization must be server-enforced;
- route access must not depend only on client-side checks;
- customer data access must be scoped by identity.

This is future architecture, not MVP implementation.

---

## 110. Future Order Architecture

Potential future domain:

```text
Customer
Quote
Order
Payment
Shipment
Delivery
```

Do not implement these entities until operational workflows are defined.

The current architecture should not pretend these systems already exist.

---

## 111. Content Update Workflow

Initial content updates may occur through repository changes.

Example:

```text
Update structured content
↓
Review
↓
Commit
↓
Deploy
```

When content update frequency becomes too high for this workflow, evaluate a CMS.

---

## 112. Shipping Box Update Workflow

Shipping box data must be easy to update.

The implementation should avoid requiring changes to multiple components.

Preferred principle:

```text
One source record
↓
All relevant surfaces consume it
```

Do not duplicate shipping dates across pages.

---

## 113. Opportunity Update Workflow

Opportunities should have a single structured source.

A promotion should not require editing:

- homepage;
- opportunity page;
- store page;

independently.

Instead, shared records should drive multiple surfaces.

---

## 114. Store Update Workflow

Store metadata should live in one source.

Individual store pages should derive:

- name;
- slug;
- description;
- logo;
- categories;
- status;

from the shared store record where possible.

---

## 115. Domain Normalization

Use references between domain records instead of copying large related objects.

Example:

```text
Product.storeId
Opportunity.storeId
ShoppingEvent.storeIds
```

Resolve related data through application logic.

This avoids inconsistent duplicate retailer information.

---

## 116. Content Status

Content entities should support clear publishing status when useful.

Suggested values:

```text
draft
published
archived
```

Time-sensitive entities may use domain-specific states.

Do not rely solely on file location to indicate publication state if the system needs explicit control.

---

## 117. Draft Content

Draft content should not be publicly rendered.

Local development may expose drafts only through a deliberate preview mechanism if introduced later.

Do not accidentally index unfinished content.

---

## 118. Caching

Use framework defaults initially.

Introduce explicit caching strategies only when data sources or performance requirements justify them.

Avoid premature caching complexity.

Time-sensitive content such as opportunities must not be cached longer than its freshness guarantees allow.

---

## 119. Revalidation

If remote or CMS content is introduced, revalidation strategy should reflect:

- update frequency;
- freshness requirements;
- operational cost.

Shipping dates and active promotions may require more frequent refresh than evergreen guides.

---

## 120. Client State Management

Do not introduce a global client-state library unless application complexity requires it.

Use:

- URL state;
- server state;
- local component state;

where sufficient.

The MVP should not require complex global state.

---

## 121. URL State

Use URL parameters for state that benefits from:

- sharing;
- bookmarking;
- browser navigation.

Potential future examples:

- search;
- category filter;
- store filter.

Do not hide meaningful navigation state entirely in client memory.

---

## 122. Form State

Keep form state local to the form unless multiple distant components genuinely need it.

Do not introduce global state for one quote form.

---

## 123. Error Taxonomy

Application errors should be categorized where useful.

Example:

```text
VALIDATION_ERROR
RATE_LIMITED
SUBMISSION_FAILED
NOT_FOUND
INTERNAL_ERROR
```

Codes are for application logic.

User-facing messages should remain understandable.

---

## 124. Error Privacy

Never include:

- provider response bodies containing secrets;
- internal stack traces;
- raw database errors;
- environment values;

in public responses.

---

## 125. Content Security

If user-generated rich text is introduced later, sanitize output before rendering.

The MVP should avoid arbitrary HTML submission.

Editorial content should come from trusted sources.

---

## 126. HTML Rendering

Avoid `dangerouslySetInnerHTML` unless content has a trusted and sanitized source.

Prefer typed component rendering.

---

## 127. Image Domains

If remote images are used, configure allowed sources deliberately.

Do not permit arbitrary remote image origins without need.

This improves:

- security;
- predictability;
- performance.

---

## 128. Retailer Trademark Handling

Retailer names and logos should be represented accurately.

The technical implementation should not modify or imply relationships that do not exist.

Visual guidance belongs in `DESIGN.md`.

---

## 129. Accessibility Testing

Manual testing should include:

- keyboard navigation;
- focus order;
- form labels;
- error announcements;
- mobile zoom;
- reduced motion;
- screen-reader spot checks where possible.

Automated accessibility testing may be added later.

Automation does not replace manual review.

---

## 130. Performance Testing

Monitor:

- page load;
- image weight;
- client JavaScript;
- layout stability;
- slow third-party requests.

Do not optimize microseconds while ignoring large images or unnecessary client bundles.

---

## 131. Core Web Experience Priorities

Technical implementation should protect:

```text
Fast first view
Clear content
Stable layout
Responsive interaction
Reliable quote submission
```

These matter more than advanced visual effects.

---

## 132. Browser Support

Support modern evergreen browsers used by the target audience.

Do not add legacy-browser complexity without evidence that it is required.

Test at minimum across:

- Chromium-based browsers;
- Safari/WebKit where available;
- mobile browsers.

---

## 133. Device Testing

Critical flows should be tested on real or realistic mobile viewports.

Priority:

- quote request;
- mobile navigation;
- homepage;
- store discovery;
- shipping box information.

Desktop-only QA is insufficient.

---

## 134. Development Workflow in Antigravity

Before significant implementation:

1. read `AGENTS.md`;
2. identify the owning documentation file;
3. inspect existing code;
4. implement the smallest correct change;
5. run available checks;
6. review the diff;
7. update architecture documentation if an architectural decision changed.

Antigravity should not create new architecture without consulting this document.

---

## 135. Architecture Changes

An architecture change includes:

- new top-level directory;
- new persistence layer;
- new framework;
- new CMS;
- new authentication system;
- new external platform dependency;
- major state-management introduction;
- new deployment model;
- major route reorganization.

These changes should be documented here.

---

## 136. Architecture Decision Record Style

Major decisions may be recorded in the decision log below.

Each decision should capture:

- date;
- decision;
- reason;
- status.

Separate ADR files are not necessary until decision volume becomes large enough to justify them.

---

## 137. Avoided Architecture

The following should not be introduced during the MVP without explicit justification:

- microservices;
- Kubernetes;
- custom servers when platform primitives suffice;
- message queues;
- event buses;
- GraphQL solely for internal page data;
- Redux-like global state for basic UI;
- custom authentication;
- custom payment infrastructure;
- complex caching layers;
- multi-region infrastructure;
- large scraping systems.

These may be valid technologies in other contexts.

They are not justified by the current product phase.

---

## 138. Initial Architecture Acceptance Criteria

The initial architecture is ready when:

- the application runs locally;
- TypeScript is configured correctly;
- routing matches the documented website structure;
- shared UI has a clear home;
- structured domain data has a clear home;
- the quote form has a secure server boundary;
- environment variables are handled safely;
- linting runs successfully;
- production build succeeds;
- static assets are organized;
- metadata can be configured per route;
- the repository can grow without requiring a structural rewrite for normal MVP work.

---

## 139. Open Technical Decisions

The following decisions remain intentionally open until implementation requires them:

- [ ] exact hosting provider;
- [ ] exact analytics provider;
- [ ] exact quote notification provider;
- [ ] exact spam-protection method;
- [ ] exact form-schema library, if any;
- [ ] exact testing stack;
- [ ] exact automated formatter, if any;
- [ ] exact icon library;
- [ ] exact font-delivery strategy;
- [ ] exact content format for guides;
- [ ] whether a lightweight CMS is required for the MVP;
- [ ] whether image upload is required in the first quote form;
- [ ] whether CI is required before the first production deployment.

Do not invent permanent answers until the requirement is real.

---

## 140. Architecture Decision Log

| Date | Decision | Reason | Status |
| --- | --- | --- | --- |
| 2026-09-15 | Use Next.js with TypeScript as the initial application framework. | Supports server rendering, routing, SEO, and gradual platform growth in one codebase. | Approved |
| 2026-09-15 | Use a mobile-first responsive web architecture. | Primary traffic is expected to include social and messaging referrals on mobile devices. | Approved |
| 2026-09-15 | Begin with structured curated content instead of real-time retailer synchronization. | Reduces technical risk and preserves editorial quality during the MVP. | Approved |
| 2026-09-15 | Postpone the database until persistent operational workflows require it. | Avoid unnecessary infrastructure during early validation. | Approved |
| 2026-09-25 | Use Google Antigravity as the primary AI-assisted development environment. | Centralizes AI-assisted project implementation and repository workflows. | Approved |
| 2026-09-25 | Keep repository and technical documentation in English. | Maintains consistency across code, documentation, and AI development workflows. | Approved |
| 2026-09-25 | Keep the initial quote flow behind a server-side validation boundary. | Protects user input handling and future provider credentials. | Approved |
| 2026-09-25 | Avoid premature infrastructure such as authentication, databases, and global state management. | Keeps the MVP maintainable and aligned with validated requirements. | Approved |

---

## 141. Canonical Repository Map

The intended repository structure as the project grows is:

```text
el-puente-web/
│
├── README.md
├── AGENTS.md
│
├── docs/
│   ├── PRODUCT.md
│   ├── WEBSITE.md
│   ├── DESIGN.md
│   ├── ARCHITECTURE.md
│   └── ROADMAP.md
│
├── public/
│   ├── images/
│   │   ├── brand/
│   │   ├── products/
│   │   ├── stores/
│   │   ├── campaigns/
│   │   └── editorial/
│   ├── icons/
│   └── fonts/
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── favicon.ico
│   │   │
│   │   ├── explore/
│   │   │   ├── page.tsx
│   │   │   └── [store]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── opportunities/
│   │   │   └── page.tsx
│   │   │
│   │   ├── calendar/
│   │   │   ├── page.tsx
│   │   │   └── [event]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── how-it-works/
│   │   │   └── page.tsx
│   │   │
│   │   ├── guides/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   │
│   │   ├── shipping-boxes/
│   │   │   └── page.tsx
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx
│   │   │
│   │   ├── request-product/
│   │   │   └── page.tsx
│   │   │
│   │   ├── faq/
│   │   │   └── page.tsx
│   │   │
│   │   ├── policies/
│   │   │   └── page.tsx
│   │   │
│   │   ├── privacy/
│   │   │   └── page.tsx
│   │   │
│   │   └── api/
│   │       └── quote/
│   │           └── route.ts
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── home/
│   │   ├── forms/
│   │   ├── stores/
│   │   ├── opportunities/
│   │   ├── calendar/
│   │   ├── guides/
│   │   └── shipping-boxes/
│   │
│   ├── content/
│   │   ├── guides/
│   │   ├── products/
│   │   ├── stores/
│   │   ├── events/
│   │   └── boxes/
│   │
│   ├── data/
│   │   ├── stores.ts
│   │   ├── products.ts
│   │   ├── opportunities.ts
│   │   ├── events.ts
│   │   └── boxes.ts
│   │
│   ├── lib/
│   │   ├── utils.ts
│   │   ├── validation.ts
│   │   ├── analytics.ts
│   │   ├── constants.ts
│   │   ├── metadata.ts
│   │   └── formatters.ts
│   │
│   ├── types/
│   │   ├── product.ts
│   │   ├── store.ts
│   │   ├── opportunity.ts
│   │   ├── event.ts
│   │   ├── box.ts
│   │   ├── guide.ts
│   │   └── quote.ts
│   │
│   └── styles/
│       └── tokens.css
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── .agents/
│   └── rules/
│
├── .env.example
├── .gitignore
│
├── package.json
├── package-lock.json
├── tsconfig.json
├── next.config.ts
├── eslint.config.mjs
└── postcss.config.mjs
```

Important:

> This is the **target organizational map**, not a requirement to create every directory immediately.

Directories should be created when real implementation needs justify them.

---

## 142. Initial Minimal Repository Map

During the earliest implementation phase, the actual repository may remain much smaller:

```text
el-puente-web/
│
├── README.md
├── AGENTS.md
│
├── docs/
│   ├── PRODUCT.md
│   ├── WEBSITE.md
│   ├── DESIGN.md
│   ├── ARCHITECTURE.md
│   └── ROADMAP.md
│
├── public/
│
├── src/
│   ├── app/
│   ├── components/
│   ├── data/
│   ├── lib/
│   └── types/
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
├── next.config.ts
├── eslint.config.mjs
└── postcss.config.mjs
```

This is preferred over creating empty infrastructure prematurely.

---

## 143. Guiding Architecture Statement

> **El Puente Web should be technically simple enough to maintain today and structurally sound enough to grow tomorrow.**

The architecture should support:

```text
CLEAR CONTENT
+
FAST MOBILE EXPERIENCE
+
SAFE QUOTE REQUESTS
+
EASY UPDATES
+
CONTROLLED GROWTH
```

If an architectural decision adds significant complexity without solving a current validated problem, it should be deferred.
