# El Puente Web

> Digital platform for discovering what to buy in the United States, understanding when and why a purchase may be worthwhile, and turning that interest into qualified requests managed by El Puente.

**Status:** Approved frontend and quotation backend foundation

**Current product focus:** Conversion MVP  
**Public website language:** Spanish  
**Repository documentation:** English  
**Initial market:** Guatemala  

---

## 1. Project Overview

El Puente is an import business connecting customers in Guatemala with the U.S. market.

The website extends the service beyond receiving product links. It helps users:

1. **Discover** products, stores, trends, and opportunities.
2. **Understand** what may be worth buying and when.
3. **Request** a quote so El Puente can manage the purchase and import process.

Core model:

```text
DISCOVERY → EDUCATION → TRANSACTION
```

Primary MVP conversion:

> **Qualified quote request**

El Puente Web is not a traditional ecommerce store, inventory catalog, retailer mirror, or courier-only landing page.

---

## 2. Technology Baseline

- **Framework:** Next.js
- **Architecture:** App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Font:** Montserrat
- **Version control:** Git + GitHub
- **Development environment:** Google Antigravity
- **Initial content model:** typed local content
- **Primary design approach:** mobile-first

See [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) for implementation rules.

---

## 3. Getting Started

### Requirements

- Node.js
- npm
- Git

### Clone

```bash
git clone https://github.com/IxAntho/el-puente-web.git
cd el-puente-web
```

### Install

```bash
npm install
```

### Run

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

For a local production build, run `npm run build` followed by `npm run start`.
Copy the environment template when configuring an approved public domain:

```bash
cp .env.example .env.local
```

Never commit secrets or `.env.local`.

Set `EL_PUENTE_SITE_URL` to the approved HTTPS origin before building and starting an indexable release. Leave it empty for local and staging builds. For the Cloud preview, use `EL_PUENTE_PREVIEW=1` and set `EL_PUENTE_QUOTE_ORIGIN` to the preview's HTTPS origin.

Run `npm run test:quotes` against the locally running site. The quote flow validates drafts and lets customers share them manually through WhatsApp. See the [quotation backend notes](./docs/QUOTATIONS.md).

---

## 4. Core Repository Structure

```text
el-puente-web/
├── README.md
├── AGENTS.md
├── docs/
│   ├── PRODUCT.md
│   ├── WEBSITE.md
│   ├── DESIGN.md
│   ├── ARCHITECTURE.md
│   └── ROADMAP.md
├── public/
│   ├── brand/
│   ├── retailers/
│   ├── icons/
│   └── images/
└── src/
    ├── app/
    ├── components/
    ├── data/
    ├── lib/
    └── types/
```

Only create additional structure when implementation requires it.

---

## 5. Documentation Map

| File | Responsibility |
| --- | --- |
| `README.md` | Repository entry point and setup |
| `AGENTS.md` | Persistent instructions for AI-assisted work |
| `docs/PRODUCT.md` | Product strategy, users, scope, value, metrics |
| `docs/WEBSITE.md` | IA, pages, flows, CTAs, forms, functional UX |
| `docs/DESIGN.md` | Visual system, responsive composition, components, accessibility |
| `docs/ARCHITECTURE.md` | Technical architecture and implementation conventions |
| `docs/ROADMAP.md` | Execution status, build order, priorities, launch dependencies |
| `docs/FRONTEND-READINESS.md` | Frontend audit results, launch gates and backend handoff |

Documentation rule:

> **Store decisions, not the full reasoning process.**

Do not duplicate detailed decisions across files.

---

## 6. Development Workflow

Before significant work:

1. `git pull`
2. read `AGENTS.md`;
3. check `docs/ROADMAP.md`;
4. read the relevant source-of-truth document;
5. inspect existing code;
6. implement the smallest correct change;
7. validate locally;
8. update documentation only when an approved decision changes;
9. commit and push.

Basic Git flow:

```bash
git status
git add .
git commit -m "describe the completed change"
git push
```

---

## 7. Current Build State

The documentation foundation and implementation specification are complete.

The active build stage is:

> **Build Stage 3 — Frontend**

Start with the mobile-first shell and homepage defined in `WEBSITE.md` and `DESIGN.md`.

Detailed execution order lives in [`docs/ROADMAP.md`](./docs/ROADMAP.md).

---

## 8. Guiding Principle

> **El Puente Web should help customers in Guatemala discover worthwhile opportunities in the U.S. market, understand them, and turn qualified interest into an actionable request through El Puente.**

Build the simplest credible version first. Expand only when business evidence and operations justify additional complexity.
