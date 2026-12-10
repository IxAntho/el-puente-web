# El Puente Web — Product

> Source of truth for product strategy, positioning, users, value proposition, MVP scope, and success criteria.

**Status:** Foundation locked for Conversion MVP  
**Primary market:** Guatemala  
**Working language:** English  
**Public experience:** Spanish  

---

## 1. Product Definition

El Puente is an import business connecting customers in Guatemala with the U.S. market.

Its value extends beyond transportation. El Puente helps customers:

- discover products and stores;
- evaluate opportunities;
- understand U.S. shopping periods;
- request quotes;
- manage purchases;
- import purchases to Guatemala.

Positioning:

> **Comprá mejor. Comprá en Estados Unidos.**

El Puente connects consumers, independent shoppers, and businesses in Guatemala with the U.S. market through three complementary services.

| Service | Customer outcome |
| --- | --- |
| Clientes · Compramos por vos | Choose a product and review a personalized quote. El Puente handles the purchase and import after confirmation. |
| Casillero · Tu casillero | Shop independently at U.S. retailers. El Puente provides instructions and handles receipt, consolidation, and import. |
| Negocios · El Puente para Negocios | Explore U.S. sourcing with a proposal tailored to the products and import needs of the business. |

Assisted purchasing remains the primary consumer conversion path. Immediate delivery is a purchasing opportunity, and referrals are a customer benefit.

El Puente is not a traditional reseller with a limited owned catalog.

---

## 2. Product Vision

Build a reference platform in Guatemala for understanding:

- what to buy in the United States;
- when a purchase may be worthwhile;
- why it may be relevant;
- how to bring it to Guatemala through El Puente.

The platform should begin before the customer already has a product link.

---

## 3. Product Model

```text
DISCOVERY
    ↓
EDUCATION
    ↓
TRANSACTION
```

### Discovery
What can I buy, and what is worth considering?

### Education
Why, where, and when might this purchase make sense?

### Transaction
How do I request and import it through El Puente?

Primary MVP transaction:

> **Qualified quote request**

---

## 4. MVP Objective

> **Convert visitors interested in the U.S. market into qualified quote requests.**

The website should improve both request volume and request quality.

---

## 5. Primary Users

| User | Main Need | Desired Outcome |
| --- | --- | --- |
| Product-ready | Fast quote path | Qualified request |
| Need-driven | Find the right option | Discovery → request |
| Trend-driven | Relevant launches/trends | Discover → request |
| Value-driven | Know when/what is worth buying | Return or request |
| Trust-seeking | Understand process and risk | Confidence → request |

---

## 6. Customer Problems

The product should address:

1. users who want U.S. products but do not know what to look for;
2. useful products and promotions scattered across many retailers;
3. difficulty judging whether an offer represents real value;
4. uncertainty around shopping-event timing;
5. importing feeling complicated or risky;
6. high-intent users needing a fast quote path;
7. discovery users needing context before conversion;
8. unclear expectations around timing and limitations.

---

## 7. Value Proposition

El Puente combines:

```text
ACCESS
+
DISCOVERY
+
JUDGMENT
+
IMPORT MANAGEMENT
```

Curation and context are more valuable than displaying the largest possible catalog.

---

## 8. Product Principles

1. **Value before logistics.**
2. **Create intent, not only capture it.**
3. **Curation before quantity.**
4. **Every experience needs a useful next step.**
5. **Trust comes from clarity.**
6. **Judgment is part of the service.**
7. **Use real urgency only.**
8. **Mobile first.**
9. **Keep the MVP simple.**
10. **Design for evolution without building the future early.**

---

## 9. MVP Capabilities

### Discover
- selected stores;
- selected categories/products;
- current opportunities;
- shopping events;
- educational content.

### Understand
- El Puente's value;
- why U.S. buying may be relevant;
- how the process works;
- shipping-cycle context;
- caveats and expectations.

### Convert
- request a product;
- request a quote;
- preserve known context in the request;
- provide a clear post-submission next step.

Detailed website behavior belongs in `WEBSITE.md`.

---

## 10. MVP Non-Goals

The Conversion MVP does not require:

- full ecommerce;
- large owned inventory;
- complete retailer catalog mirrors;
- multi-retailer real-time scraping;
- real-time retailer inventory;
- checkout or online payments;
- customer accounts;
- dashboards;
- automated order tracking;
- favorites;
- advanced personalization;
- guaranteed savings;
- infrastructure without current business value.

---

## 11. Editorial Product Strategy

Content is part of the product.

A useful recommendation should answer:

1. What is it?
2. Who is it relevant for?
3. Why is it worth considering?
4. Why does timing matter, if applicable?
5. What caveats matter?

If there is no clear reason to recommend something, it does not need to be published.

---

## 12. Trust & Transparency

Never imply unsupported:

- retailer partnerships;
- guaranteed savings;
- guaranteed delivery dates;
- guaranteed availability;
- permanent promotions;
- scarcity;
- guarantees the business does not provide.

Time-sensitive information must distinguish:

```text
confirmed / estimated
verified / unverified
active / expired
```

Policies must match real operations.

---

## 13. Primary Success Metric

> **Completed qualified quote requests**

Supporting measures:

### Conversion
- request starts;
- request completions;
- completion rate;
- official-contact clicks;
- quote acceptance when available.

### Discovery
- store/product/opportunity engagement;
- categories generating interest;
- discovery content assisting requests.

### Education
- guide/calendar engagement;
- content-assisted conversions;
- repeat visits.

### Request Quality
- requests that can be quoted;
- missing information;
- abandonment reasons;
- usefulness of preserved context.

Analytics implementation belongs in `ARCHITECTURE.md`.

---

## 14. Feature Decision Filter

Before adding a feature:

1. Which layer does it strengthen?
2. Which current problem does it solve?
3. Does the Conversion MVP need it?
4. Can the same result be achieved more simply?
5. Does it preserve positioning?
6. Can the business maintain it?
7. Does it improve trust, conversion, or purchase quality?

If justification is weak, defer it.

---

## 15. North Star

> **Help people in Guatemala discover worthwhile opportunities in the U.S. market, understand them, and confidently turn that interest into an actionable purchase request through El Puente.**
