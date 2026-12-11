# Analytics and Commercial Intelligence

The analytics catalog follows Discovery → Education → Confidence → Quotation → Contact. It measures engagement and conversion intent. The site has no signal for WhatsApp message delivery, purchases, or revenue.

## Architecture

`src/lib/analytics/contract.ts` defines the event vocabulary and validates properties against the public catalog and fixed choices. Server-rendered controls use declarative event attributes. The carousel and quote flow also record actions from their existing client handlers. A client observer adds page views and routes events to a provider. The Vercel adapter is the only part that knows the destination or wire format; replacing it does not change the event producers.

The Vercel adapter sends small, asynchronous, same-origin requests to the provider's provisioned Web Analytics routes. It composes its own payload because the Vercel browser script can attach the full incoming referrer independently of its URL-scrubbing hook. The adapter uses the request shape observed in Vercel's browser script. That shape is provider-managed, so verify it on the intended project before activation and after intake changes. The implementation adds no external script, cookies, storage, dependency, database, or Content Security Policy exception.

## Events

| Event | Trigger | Public properties |
| --- | --- | --- |
| `service_selected` | Service waypoint, service-card action, or quotation service switch | `service`, `placement` |
| `product_interest` | Select a recommended product category | `category`, `placement` |
| `immediate_delivery_interest` | Select a product using the carousel arrows, keyboard, or thumbnails, or open its availability inquiry | `product`, `placement` |
| `seasonal_interest` | Change the season selected in the calendar | `season`, `placement` |
| `quote_started` | First field edit or submission in the full quotation form | `service`, optional `category` and `product`, `placement` |
| `quote_validated` | The browser receives the backend's successful response with a validated draft | Same public quotation context |
| `quote_validation_failed` | The browser receives a backend field-validation error | Same context and `outcome=invalid` |
| `quote_edited` | Return to the form from the validated draft | Same public quotation context |
| `whatsapp_opened` | Explicit action launches the official contact or quotation link | `placement`, `handoff` and known public service, category, or product where applicable |
| `referral_interest` | Open the referral terms, select the referral policy, or open the referral contact link | `placement` |
| `policies_viewed` | Open the commercial policies route | None |
| `social_link_clicked` | Click an official social channel | `platform`, `placement` |

`service` is `clientes`, `casillero`, or `negocios`. `category` and `product` come from the website's public discovery and delivery selections. `season` is `fall`, `winter`, or `summer`. `platform` is `instagram`, `facebook`, or `whatsapp`. `placement` identifies a fixed site area. WhatsApp handoffs are `draft` for the populated draft, `manual` for an unpopulated chat opened from draft review, and `contact` for general or contextual contact. A too-long draft initially shows instructions only. The event fires when the visitor subsequently opens the chat.

The first carousel slide displayed by default, passive swipes, and calendar impressions are excluded. The current immediate-delivery selection consists of recommendations with availability to confirm. An interaction provides no stock evidence. Loading a form alone and typing in the homepage shortcut do not count as quotation starts. Quotation events describe the browser flow and exclude direct API requests, timeouts, and rate-limit errors from field-validation counts.

Only the three public page paths produce page views. Moving between sections or changing a quotation's query parameters does not create another view. Repeated events with the same public properties are counted once per route visit in memory. Identical events can count again after a reload or a new visit to the route. A fallback opened from the draft review after an initial handoff with the same public context is deduplicated. One intentional action can represent two signals, such as a social WhatsApp click and a contact opening.

## Conversion reporting

Use the same period and filters across provider reports. Prefer deduplicated visitor counts for each event when the plan exposes them. Use the base visitors metric for visibility and use custom events for service mix, catalog interest, and referral engagement.

| Question | Comparison |
| --- | --- |
| Visitor to quotation start | Visitors who started a quote ÷ site visitors |
| Start to validation | Visitors with a validated quote ÷ visitors who started one |
| Validation to WhatsApp | Visitors who opened WhatsApp from draft review ÷ visitors with a validated quote |
| Visitor to WhatsApp | Visitors who opened WhatsApp from any tracked placement ÷ site visitors |

These ratios require compatible unique visitor counts within the chosen period. Without a provider-supported ordered funnel, counts do not verify that the same visitors completed each step in sequence. If only event totals are available, label quotients as **event-volume ratios** or report counts alone. Opt-outs, browser blocking, intake errors, repeat visits, and cross-device use can change the measured coverage. Do not add social click totals to WhatsApp opening totals.

Acquisition uses known referrer origins on the first page view, reduced to fixed values for Google, Bing, Facebook, Instagram, WhatsApp, TikTok, and YouTube. Unrecognized sources have no referrer value and cannot be reliably separated from direct traffic. The adapter excludes URL parameters, so campaign-level UTM attribution is outside this implementation.

## Privacy safeguards

The adapter builds the page URL from the approved origin and a fixed path. It neither reads nor forwards page query strings or fragments. The browser uses `no-referrer` and omits credentials on analytics requests. All event properties are checked against fixed values. Raw URLs, contact details, input values, drafts, personal referral codes, request IDs, recipient numbers, and WhatsApp links are excluded. No analytics records are kept by El Puente in this implementation. Vercel can process normal request metadata to report aggregate visitors. Review its data handling and retention terms before activation. [Vercel Web Analytics privacy documentation](https://vercel.com/docs/analytics/privacy-policy)

## Configuration and activation

- Leave `EL_PUENTE_ANALYTICS=off` for local work, Cloud previews, and unapproved environments. Collection requires a production build, Vercel's `VERCEL_ENV=production`, an approved HTTPS `EL_PUENTE_SITE_URL`, and a browser origin that exactly matches it. The existing preview flag disables collection.
- On the approved Vercel project, enable Web Analytics and select `EL_PUENTE_ANALYTICS=views` for traffic reporting. Use `full` only if custom events are available on the current plan. Vercel currently documents custom events for Pro and Enterprise. Basic visibility can use a plan with page views alone. [Provider setup](https://vercel.com/docs/analytics/quickstart) · [Custom events](https://vercel.com/docs/analytics/custom-events)
- The adapter defaults to `/_vercel/insights`. If the site's provider-issued path differs, set `EL_PUENTE_VERCEL_ANALYTICS_PATH` to the verified same-origin prefix with a single alphanumeric, underscore, or hyphen segment. Verify the `/view` and, for `full`, `/event` responses and dashboard reporting. The app discards failed requests and does not retry.
- Obtain owner approval for an updated privacy notice before enabling collection. The current notice describes quote and order handling. Add the aggregate measurement purpose, collected fields, Vercel's role and handling, retention or applicable consent and choices, and the contact channel. Confirm any required consent mechanism and provider terms for the intended markets before setting either mode.

No production analytics has been enabled or verified by this change.
