# El Puente Web

> El Puente's digital platform for discovering what to buy in the United States, understanding when and why a purchase may be worthwhile, and turning that interest into quote requests managed by El Puente.

**Status:** In development  
**Current product focus:** Conversion MVP  
**Public language:** Spanish  
**Repository documentation:** English  
**Initial market:** Guatemala  

---

## 1. Project Overview

**El Puente** is an import business that connects customers in Guatemala with the U.S. market.

The web platform extends the service beyond receiving product links. It helps users:

1. **Discover** products, stores, trends, and opportunities.
2. **Understand** what may be worth buying and when.
3. **Request** a quote so El Puente can manage the purchase and import process.

Core product model:

```text
DISCOVERY
    ↓
EDUCATION
    ↓
TRANSACTION
```

Primary MVP conversion:

> **Qualified quote request**

El Puente Web is not intended to operate as a traditional ecommerce store or as a catalog of owned inventory.

For the complete product definition, see [`docs/PRODUCT.md`](./docs/PRODUCT.md).

---

## 2. Technology Baseline

The current planned stack is:

- **Framework:** Next.js
- **Language:** TypeScript
- **UI / Styling:** Tailwind CSS
- **Architecture:** React + Next.js App Router
- **Initial content:** structured data and editable content
- **Version control:** Git + GitHub
- **Primary development environment:** Google Antigravity

The definitive technical architecture lives in [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md).

---

## 3. Getting Started

### Requirements

Install:

- Node.js
- npm
- Git

Verify:

```bash
node --version
npm --version
git --version
```

### Clone

```bash
git clone https://github.com/IxAntho/el-puente-web.git
cd el-puente-web
```

### Install Dependencies

```bash
npm install
```

### Environment Variables

When required:

```bash
cp .env.example .env.local
```

Never commit secrets, credentials, tokens, or private keys.

### Run Locally

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 4. Main Commands

```bash
npm run dev
npm run build
npm run start
npm run lint
```

Use the scripts currently defined in `package.json` as the authoritative command list.

---

## 5. Repository Structure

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
├── .gitignore
├── package.json
├── tsconfig.json
├── next.config.ts
├── eslint.config.mjs
└── postcss.config.mjs
```

The repository should grow only when real implementation needs justify new structure.

---

## 6. Documentation Map

Project documentation is separated by responsibility.

| File | Responsibility |
| --- | --- |
| `README.md` | Repository entry point, setup, and documentation map |
| `AGENTS.md` | Persistent rules for AI-assisted work |
| `docs/PRODUCT.md` | Product strategy, scope, users, value, and MVP definition |
| `docs/WEBSITE.md` | Information architecture, pages, flows, CTAs, and functional UX |
| `docs/DESIGN.md` | Visual system, layout, responsive behavior, interaction, and accessibility |
| `docs/ARCHITECTURE.md` | Technical architecture, implementation, data, security, testing, and deployment |
| `docs/ROADMAP.md` | Current execution status, build order, priorities, dependencies, and future milestones |

Use the relevant source of truth instead of duplicating information between files.

---

## 7. Documentation Hierarchy

```text
PRODUCT.md
    ↓
WEBSITE.md
    ↓
DESIGN.md + ARCHITECTURE.md
    ↓
IMPLEMENTATION

ROADMAP.md
→ execution status and priorities

AGENTS.md
→ working rules
```

When a decision belongs to another source of truth, link to that document rather than copying the full decision into this README.

---

## 8. Development Workflow

Before significant work:

1. synchronize the local branch;
2. read `AGENTS.md`;
3. check `docs/ROADMAP.md` for the active milestone, build stage, and task;
4. consult the source-of-truth document relevant to the work;
5. make and validate the change;
6. update documentation only when the underlying decision or behavior changes;
7. commit meaningful completed work.

Basic Git workflow:

```bash
git pull
git status
git add .
git commit -m "describe the change"
git push
```

Never commit:

- `.env.local`;
- credentials;
- API keys;
- tokens;
- secrets;
- private files;
- generated dependencies such as `node_modules`.

---

## 9. General Development Principles

During implementation:

- maintain a mobile-first approach;
- keep TypeScript properly typed;
- prefer reuse when real reuse exists;
- avoid premature abstraction;
- avoid unnecessary dependencies;
- validate user input;
- protect sensitive values;
- maintain accessibility;
- maintain performance;
- preserve clear loading, success, and error states;
- keep documentation synchronized with approved decisions.

Implementation should favor clarity and maintainability over unnecessary complexity.

---

## 10. Current Project Status

The project is actively building the **Conversion MVP**.

Do not use this README to track detailed execution progress.

For the current:

- product milestone;
- build stage;
- active task;
- next task;
- priorities;
- dependencies;
- backlog;

see [`docs/ROADMAP.md`](./docs/ROADMAP.md).

---

## 11. Guiding Principle

> **El Puente Web should help customers in Guatemala discover opportunities in the U.S. market, understand them, and turn qualified interest into an actionable request through El Puente.**

The MVP should remain simple, credible, useful, and maintainable before more complex platform capabilities are introduced.
