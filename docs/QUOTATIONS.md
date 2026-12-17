# Quotation backend foundation

`/request-product` prepares a structured draft through `POST /api/quotes`. The customer reviews it and can edit the form or continue in WhatsApp. With the verified business number configured, the main action opens El Puente's conversation with the complete draft populated. The customer confirms sending inside WhatsApp.

| Service | Fields |
| --- | --- |
| Clientes | Product description or link, quantity, optional size or preferences, optional referral code. Existing product discovery and availability context comes from approved site data. |
| Casillero | Package description, optional dimensions in centimeters and weight in pounds, plus any shipment details the customer wants to add. |
| Negocios | Business name, products or supplies, estimated quantities and commercial needs. |

## Application controls

- The same-origin endpoint requires JSON, checks a 12 KiB limit while reading the body and uses a five-second read deadline. Strict Zod schemas validate each service, reject unknown fields and return field errors in Guatemalan Spanish. Product links are processed as text. The server prepares the message without visiting the URLs.
- The form locks duplicate clicks while a request is pending. Scoped, in-memory idempotency markers survive retries in a single process for five minutes. The endpoint regenerates the same draft on an identical retry and rejects conflicting content under the same request ID.
- A honeypot and bounded in-memory rate limits provide a baseline. Each process admits up to 90 attempts per minute, with an additional 12 per client when a trusted ingress provides a verified client address. The application keeps ephemeral keyed digests for deduplication and rate limits. It discards addresses and request content after processing.
- The quick form passes typed details through one-time browser memory. The app redirects legacy free-text query URLs to a clean form, and clears old draft fragments. Built-in request logging is disabled. Expected errors use controlled messages, and unexpected failures record only a fixed event name.
- The quote page and API use `private, no-store`. The API has a restrictive CSP and same-origin resource policy. The site retains its production CSP and responsive image settings.

## WhatsApp handoff

The owner's verified public business number lives in `src/data/brand.ts`. To use a different owner-approved number or a local test fixture, set `EL_PUENTE_WHATSAPP_NUMBER` at build and start. Click-to-Chat uses digits and the country code in `https://wa.me/<number>?text=…`. The official short link remains the manual contact fallback.

- Public contact uses shared templates for Clientes, Casillero, Negocios, immediate delivery, loyalty, and support. Product-specific availability inquiries use the approved public product name.
- The browser encodes the validated draft only when the customer selects **Continuar en WhatsApp**. Navigation uses a detached native link with no opener or referrer. The personalized URL stays out of the page markup, internal URLs and preload requests.
- The quote form asks for purchase or shipment details. The review checks for recognizable personal identifiers, payment details, and credentials before including the draft in a third-party URL. Customers can edit the message or open the chat separately when a match is found.
- If the encoded URL exceeds the app's conservative 8,000-character budget or the chat opens without the draft, the official short link and a copy option preserve the complete message. The fallback uses the short link without a draft parameter.
- Contact and continuation controls expose only fixed `data-whatsapp-intent` and `data-whatsapp-context` values for future instrumentation. They describe customer intent. Confirmed delivery would require a separate WhatsApp delivery signal.

## Public hosting requirements

Set `EL_PUENTE_SITE_URL` to the approved HTTPS origin at build and start. For an authenticated non-indexable preview, set `EL_PUENTE_PREVIEW=1` and `EL_PUENTE_QUOTE_ORIGIN` to the preview's HTTPS origin. Local loopback endpoints work with default configuration. Use HTTPS for all non-loopback traffic.

Enforce shared per-client and aggregate request limits at the trusted ingress across all instances. Set a body limit and read timeout there before traffic reaches the app. Enable `EL_PUENTE_TRUST_QUOTE_PROXY=1` only after the ingress strips incoming `x-el-puente-client-ip` headers, replaces them with a verified canonical IP and prevents direct access to the app origin. The optional `EL_PUENTE_QUOTE_SHARED_RATE_LIMIT=1` setting adds a PostgreSQL counter across replicas. The process-local limiter covers shared-store outages. Idempotency remains process-local and resets on restart. A future automated delivery flow needs durable idempotency scoped to that delivery. [Security configuration](./SECURITY.md#owner-configuration-and-production-blockers)

Disable body capture and redact legacy query strings in hosting, CDN and monitoring logs. Exclude the quote form and its API from session recording. Keep outbound WhatsApp URLs and quote content out of tracking. Verify HTTPS and HSTS on the actual host, the official WhatsApp handoff, approved privacy wording and the historical exposure decision before public release. The repository history finding remains documented in the [frontend readiness report](./FRONTEND-READINESS.md).

## Verification

Run `npm run lint`, `npm run typecheck` and `npm run build`. Run `npm run test:whatsapp` with a maintained Node LTS release to verify encoding and privacy behavior with a reserved test number. With the site running on `http://localhost:3000`, run `npm run test:quotes`. Use `EL_PUENTE_QUOTE_TEST_URL` to select a different loopback port. To verify trusted-ingress behavior in a local instance with `EL_PUENTE_TRUST_QUOTE_PROXY=1`, run the same suite with `EL_PUENTE_QUOTE_TEST_PROXY=1`.
