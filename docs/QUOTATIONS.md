# Quotation backend foundation

`/request-product` prepares a structured draft through `POST /api/quotes`. The customer reviews it, copies it, opens El Puente's official WhatsApp conversation and sends it there. The response describes a prepared draft. Customers can open WhatsApp directly when JavaScript or validation is unavailable.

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
- The quote page and API use `private, no-store`. The API has a restrictive CSP and same-origin resource policy. The site retains its production CSP and responsive image settings. The official WhatsApp link carries only the public contact destination.

## Public hosting requirements

Set `EL_PUENTE_SITE_URL` to the approved HTTPS origin at build and start. For an authenticated non-indexable preview, set `EL_PUENTE_PREVIEW=1` and `EL_PUENTE_QUOTE_ORIGIN` to the preview's HTTPS origin. Local loopback endpoints work with default configuration. Use HTTPS for all non-loopback traffic.

Enforce shared per-client and aggregate request limits at the trusted ingress across all instances. Set a body limit and read timeout there before traffic reaches the app. For defense in depth, enable `EL_PUENTE_TRUST_QUOTE_PROXY=1` only after the ingress strips incoming `x-el-puente-client-ip` headers, replaces them with a verified canonical IP and prevents direct access to the app origin. The process-local limit and idempotency windows reset on restart and do not coordinate across replicas. A future automated delivery flow needs durable idempotency scoped to that delivery.

Disable body capture and redact legacy query strings in hosting, CDN and monitoring logs. Exclude the quote form and its API from session recording. Verify HTTPS and HSTS on the actual host, the official WhatsApp handoff, approved privacy wording and the historical exposure decision before public release. The repository history finding remains documented in the [frontend readiness report](./FRONTEND-READINESS.md).

## Verification

Run `npm run lint`, `npm run typecheck` and `npm run build`. With the site running on `http://localhost:3000`, run `npm run test:quotes`. Use `EL_PUENTE_QUOTE_TEST_URL` to select a different loopback port. To verify trusted-ingress behavior in a local instance with `EL_PUENTE_TRUST_QUOTE_PROXY=1`, run the same suite with `EL_PUENTE_QUOTE_TEST_PROXY=1`.
