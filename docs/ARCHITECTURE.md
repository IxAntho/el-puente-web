# El Puente Web — Architecture

> Source of truth for technical implementation, repository structure, data contracts, frontend conventions, forms, security, testing, and deployment readiness.

**Status:** Implementation-ready baseline  
**Current target:** Conversion MVP  
**Architecture style:** Next.js App Router + TypeScript  

---

## 1. Technical Goals

The architecture should optimize for:

1. clarity;
2. maintainability;
3. mobile performance;
4. accessibility;
5. simple content updates;
6. secure form handling;
7. progressive evolution without premature infrastructure.

Avoid building platform complexity before the MVP needs it.

---

## 2. Stack

Core stack:

- Next.js App Router;
- React;
- TypeScript;
- Tailwind CSS;
- Lucide React;
- Montserrat through Next.js font handling;
- Git + GitHub.

Do not pin dependency versions in documentation. `package.json` is authoritative for installed versions.

### Rendering Rule

Use:

> **Server Components by default.**

Use Client Components only for real client-side interaction such as:

- mobile navigation;
- interactive form state;
- accordions/dialogs when needed;
- client-only browser APIs.

Do not add `"use client"` to entire page trees unnecessarily.

---

## 3. Initial Repository Structure

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── explore/
│   │   ├── page.tsx
│   │   └── [store]/
│   │       └── page.tsx
│   ├── opportunities/
│   │   └── page.tsx
│   ├── calendar/
│   │   ├── page.tsx
│   │   └── [event]/
│   │       └── page.tsx
│   ├── how-it-works/
│   │   └── page.tsx
│   ├── guides/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── shipping-boxes/
│   │   └── page.tsx
│   ├── about/
│   │   └── page.tsx
│   ├── request-product/
│   │   └── page.tsx
│   ├── faq/
│   │   └── page.tsx
│   └── politicas/
│       └── page.tsx
│
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── ui/
│   ├── forms/
│   └── content/
│
├── data/
│   ├── stores.ts
│   ├── opportunities.ts
│   ├── shopping-events.ts
│   ├── shipping-boxes.ts
│   └── guides.ts
│
├── lib/
│   ├── cn.ts
│   ├── format.ts
│   ├── validation/
│   └── analytics/
│
└── types/
    ├── content.ts
    └── forms.ts
```

Create folders only when they contain real code.

---

## 4. Public Assets

```text
public/
├── brand/
│   ├── logos/
│   └── favicon/
├── retailers/
│   └── logos/
├── icons/
│   └── custom/
└── images/
    ├── homepage/
    ├── products/
    ├── opportunities/
    ├── guides/
    └── el-puente/
```

Use `next/image` for raster images where appropriate.

Use SVG for approved logos when practical.

---

## 5. Routing

Routes must follow `WEBSITE.md`.

Dynamic routes:

```text
/explore/[store]/
/calendar/[event]/
/guides/[slug]/
```

Use readable URL slugs.

Do not introduce future routes for accounts, orders, checkout, tracking, or favorites during the Conversion MVP.

---

## 6. Component Architecture

### Layout
- `SiteHeader`
- `MobileNav`
- `SiteFooter`
- `Container`
- `Section`

### UI
- `Button`
- `LinkAction`
- `Badge`
- `IconButton`
- `Field`
- `Textarea`
- `Select`
- `Checkbox`
- `RadioGroup`
- `Status`

### Content
- `StorePreview`
- `ProductPreview`
- `OpportunityFeature`
- `EventPreview`
- `ShippingBoxPanel`
- `GuidePreview`
- `ProcessSteps`
- `InfoCallout`

### Forms
- `QuickRequest`
- `QuoteRequestForm`
- form-state components as needed.

Do not create one component per wrapper.

Prefer composition over large variant matrices.

---

## 7. Styling Architecture

Use Tailwind CSS for component styling.

Use CSS custom properties for semantic design tokens.

Suggested token groups:

```text
color
type
space
radius
shadow
container
motion
z-index
```

Define the official palette from `DESIGN.md` in `src/app/globals.css` and use semantic tokens for recurring color roles.

Avoid arbitrary values when an existing token/utility communicates the same design intent.

---

## 8. Responsive Baseline

Implementation defaults:

```text
sm   640px
md   768px
lg   1024px
xl   1280px
2xl  1536px
```

These are implementation breakpoints, not device definitions.

Use them only when content needs a layout transition.

Rules:

- mobile first;
- one column by default;
- selective two-column layouts from tablet/laptop where useful;
- desktop uses editorial multi-column composition;
- content container max-width: 1280px;
- no horizontal overflow.

---

## 9. Fonts

Use `next/font/local` to serve the WOFF2 subsets with `display: swap`. Preload Montserrat for the shared site shell. Load Lora upright and italic where the corresponding text styles are used. [Typography system](./DESIGN.md#3-typography)

---

## 10. Icons

Install/use:

```text
lucide-react
```

Import icons directly by name.

Do not dynamically import the complete icon catalog.

Do not store Lucide SVGs in `public/`.

Custom brand icons belong in:

```text
public/icons/custom/
```

---

## 11. Content Architecture

The initial MVP uses typed local data.

Reason:

- simple;
- version controlled;
- fast to implement;
- no CMS/database dependency;
- sufficient for early curated content.

The content management iteration adds an owner-managed Supabase catalog behind an authenticated panel. Discovery cards, recommendations and seasonal guidance read published snapshots when the project is configured. The bundled collection remains available during unconfigured local development. See [Content management](./CONTENT-MANAGEMENT.md).

### Content Types

Suggested TypeScript contracts:

```ts
type ContentStatus = "draft" | "active" | "expired" | "archived";

type Store = {
  slug: string;
  name: string;
  description: string;
  logo?: string;
  featured?: boolean;
};

type Opportunity = {
  slug: string;
  title: string;
  retailer?: string;
  summary: string;
  whyItMatters: string;
  referencePrice?: string;
  verifiedAt?: string;
  validUntil?: string;
  status: ContentStatus;
};

type ShoppingEvent = {
  slug: string;
  name: string;
  dateLabel: string;
  dateStatus: "estimated" | "confirmed";
  summary: string;
  status: ContentStatus;
};

type ShippingBox = {
  id: string;
  name: string;
  status: "upcoming" | "open" | "closed" | "in-transit" | "delivered";
  orderDeadline?: string;
  estimatedShippingDate?: string;
  note?: string;
};

type Guide = {
  slug: string;
  title: string;
  summary: string;
  category?: string;
  status: ContentStatus;
};
```

Use ISO date values internally when actual dates are available; format for display separately.

---

## 12. Content Freshness

Time-sensitive content must include enough metadata to determine whether it should still appear active.

Do not rely on visual copy alone for state.

Where possible, model:

- status;
- verification date;
- validity;
- estimated/confirmed date state.

Expired content should be filtered from active homepage surfaces.

---

## 13. Quote Request Frontend Contract

The frontend form should support:

```ts
type QuoteRequestDraft = {
  productDescription: string;
  productUrl?: string;
  referenceImage?: File | string;
  variant?: string;
  quantity: number;
  budget?: string;
  preferredRetailer?: string;
  notes?: string;
  customerName: string;
  whatsapp: string;
  deliveryPreference?: string;
  consent: boolean;
  sourceContext?: {
    type?: "home" | "store" | "product" | "opportunity" | "guide" | "event" | "box" | "campaign";
    slug?: string;
    retailer?: string;
  };
};
```

Exact business-required fields may be reduced or adjusted before backend activation.

The app keeps service definitions and the stable IDs `clientes`, `casillero`, and `negocios` in `src/data/services.ts`. The shared `/request-product` route accepts the optional `service` parameter and prepares validated drafts through the quotation endpoint. Immediate-delivery inquiries retain their product context. See the [quotation backend notes](./QUOTATIONS.md).

---

## 14. Quick Request Contract

Homepage Quick Request captures:

```ts
type QuickRequestDraft = {
  query: string;
};
```

`query` may contain:

- product URL;
- product name;
- short description.

On continue, carry `query` into `/request-product/`.

Do not clear the user's value during navigation.

Implementation may use URL state, session state, or another simple mechanism; choose the least fragile option when coding.

---

## 15. Form Validation

Use shared validation at the server boundary.

Recommended dependency when backend work begins:

> **Zod**

Client-side validation may improve feedback but must not replace server validation.

Rules:

- sanitize/validate external URLs;
- validate required fields;
- validate consent;
- normalize phone input where appropriate;
- reject unexpected payloads;
- never trust client-only validation.

Avoid adding a heavy form library unless form complexity actually benefits from it.

---

## 16. Form Submission Architecture

Backend delivery mechanism is intentionally abstracted until the business confirms where requests should go.

Use an application-level contract such as:

```ts
submitQuoteRequest(payload)
```

The UI should not know whether submission eventually sends to:

- email;
- database;
- CRM;
- webhook;
- internal API.

This allows the integration to change without redesigning the form.

Until Stage 5, build the frontend form and states without inventing the production destination.

---

## 17. Server Boundary

When backend submission is enabled:

- validate on the server;
- rate-limit or apply anti-spam protection;
- log operational failures safely;
- return user-safe error messages;
- never expose credentials;
- avoid leaking stack traces.

Use Next.js server-side capabilities rather than creating a separate backend service unless justified.

---

## 18. State Management

Do not add a global state library for the MVP by default.

Use:

- Server Components for server-rendered content;
- URL parameters/search params for shareable state;
- local React state for isolated interactions;
- context only when multiple related descendants genuinely need shared state.

Add a state library only after a concrete need exists.

---

## 19. Data Fetching

Initial curated content should be imported locally in Server Components.

If external data is introduced later:

- fetch server-side by default;
- define caching/freshness intentionally;
- handle loading/error states;
- avoid exposing private API credentials to the browser.

Do not build real-time retailer feeds for the MVP.

---

## 20. Accessibility Implementation

Use semantic HTML first.

Requirements:

- landmarks;
- logical heading levels;
- actual buttons for actions;
- actual links for navigation;
- labels associated with controls;
- `aria-*` only when native semantics are insufficient;
- focus-visible states;
- keyboard operability;
- alt text decisions;
- reduced-motion support.

Interactive targets should generally reach approximately 44×44px.

---

## 21. SEO

Use Next.js metadata features.

Each indexable page should provide:

- title;
- description;
- canonical intent where appropriate;
- Open Graph metadata where useful.

Provide:

- `sitemap`;
- `robots`;
- descriptive route slugs.

Structured data may be added only when it truthfully represents the page/business.

Do not generate SEO pages with thin or duplicate content.

---

## 22. Images & Performance

Use responsive images and appropriate sizing.

Rules:

- avoid shipping oversized images;
- use width/height or stable aspect ratio to reduce layout shift;
- prefer modern optimized formats for raster assets;
- lazy-load below-the-fold imagery;
- keep hero imagery intentional;
- avoid unnecessary client JavaScript.

Performance priority:

```text
usable mobile experience
→ stable layout
→ fast primary content
→ progressive enhancement
```

---

## 23. Error Handling

Users should receive calm, actionable errors.

Implementation must:

- preserve recoverable form data;
- avoid exposing stack traces;
- log technical detail separately when monitoring is introduced;
- provide retry or alternate contact when appropriate.

Use route-level error boundaries only where they improve recovery.

---

## 24. Analytics Contract

Components use a provider-independent catalog of public events. The implementation prepares a Vercel Web Analytics adapter with collection off by default. See [Analytics](./ANALYTICS.md) for event coverage, privacy, and production activation.

---

## 25. Security

Never expose secrets in client bundles.

Use environment variables for:

- form provider credentials;
- analytics secrets where applicable;
- external APIs;
- anti-spam keys;
- monitoring credentials.

Commit:

```text
.env.example
```

Do not commit:

```text
.env.local
```

Validate/sanitize all server-received user input.

Apply upload restrictions if reference-image uploads become active.

---

## 26. Privacy

Collect only information needed for the service.

Reflect tracking or integrations in the privacy section of `/politicas` where required.

Avoid storing customer data before the business has a defined operational need and handling process.

---

## 27. Testing Strategy

During frontend implementation require:

```text
npm run lint
npm run build
```

Also validate:

- mobile navigation;
- route navigation;
- request form states;
- context preservation;
- responsive layouts;
- keyboard navigation;
- no obvious overflow.

Add unit/e2e tooling when application behavior justifies it.

Before launch, critical quote-request flow should receive browser-level end-to-end validation.

---

## 28. Deployment

Production hosting/provider remains a deployment-stage decision.

The architecture must remain compatible with standard Next.js hosting.

Before production:

- configure domain;
- configure environment variables;
- enable HTTPS through the hosting platform;
- verify metadata/sitemap/robots;
- validate forms;
- validate analytics;
- test mobile performance;
- validate privacy/policy content;
- test production error behavior.

---

## 29. Content Management Evolution

The administrative content module separates drafts from public snapshots and records publication changes in PostgreSQL. Supabase Auth and database policies enforce authorized administrator access with TOTP. The authenticated editing session and anonymous public reader use different clients and permissions. Importation cycles and inventory remain future modules.

---

## 30. Architecture Decision Summary

| Decision | Status |
| --- | --- |
| Next.js App Router | Approved |
| TypeScript | Approved |
| Tailwind CSS | Approved |
| Server Components by default | Approved |
| Client Components only when needed | Approved |
| Montserrat via framework font handling | Approved |
| Lucide React | Approved |
| Typed local content first | Approved |
| No global state library initially | Approved |
| Supabase content management with an optional development connection | Implemented |
| Quote delivery abstracted behind submission contract | Approved |
| Zod planned for server validation | Approved |
| Vercel Web Analytics adapter available after production verification | Prepared |
| Hosting provider deferred to deploy stage | Approved |
| Mobile-first responsive baseline | Approved |

---

## 31. Guiding Technical Rule

> **Use the simplest architecture that reliably supports the current Conversion MVP, while keeping boundaries clean enough to evolve later.**
