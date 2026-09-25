# El Puente Web

> El Puente's digital platform for discovering what to buy in the United States, understanding when and why a purchase may be worthwhile, and turning that interest into quote requests managed by El Puente.

**Status:** In development  
**Current phase:** Foundation / initial definition and implementation  
**Current focus:** Conversion-oriented MVP  
**Primary language:** Spanish  
**Initial market:** Guatemala

---

## 1. About the Project

**El Puente** is an import business that connects customers in Guatemala with the U.S. market.

The web platform is intended to extend the service beyond simply receiving product links. Its purpose is to help users:

1. **Discover** products, stores, trends, and opportunities in the United States.
2. **Understand** what may be worth buying, when to buy it, and which factors should be reviewed.
3. **Request** a quote so El Puente can manage the purchase and import process.

The core product idea is:

> **Buy better. Buy in the United States.**

El Puente is not intended to operate as a traditional ecommerce store or as a catalog of owned inventory.

The platform acts as an interface between Guatemalan consumers and the U.S. market.

---

## 2. MVP Objective

The first version should convert visitors interested in buying products from the United States into **qualified quote requests**.

The MVP prioritizes:

- a clear value proposition;
- a mobile-first experience;
- product and store discovery;
- opportunities curated by El Puente;
- information about upcoming shipping boxes;
- a clear explanation of the buying process;
- educational content;
- trust-building information;
- product and quote requests;
- contact through El Puente's official channels.

The MVP does **not yet aim to**:

- operate as a full ecommerce platform;
- process payments;
- maintain customer accounts;
- provide checkout;
- manage orders through a customer portal;
- replicate complete catalogs from U.S. retailers;
- automatically synchronize inventory from multiple stores;
- provide automated order tracking.

These capabilities may be introduced progressively in later phases.

---

## 3. Product Principles

All significant project decisions should respect the following principles:

1. **Discovery → Education → Transaction.**
2. The value proposition comes before the logistics explanation.
3. The website should create purchase intent, not only receive it.
4. Selection and judgment are more valuable than displaying large quantities of products.
5. Every page should lead toward a useful action.
6. Trust depends on clarity, transparency, and realistic expectations.
7. El Puente may recommend a purchase, but it should also explain when a purchase does not make sense.
8. The primary experience should be designed for mobile devices first.
9. The MVP should remain simple without blocking future expansion.
10. Complex features should not be introduced without a validated business need.

The complete product definition lives in [`docs/PRODUCT.md`](./docs/PRODUCT.md).

---

## 4. Technology Stack

The definitive technical architecture is documented in [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md).

Planned technology baseline:

- **Framework:** Next.js
- **Language:** TypeScript
- **UI / Styling:** Tailwind CSS
- **Architecture:** React + Next.js App Router
- **Initial content:** structured data and editable content
- **Version control:** Git
- **Remote repository:** GitHub
- **Primary development environment:** Google Antigravity

The stack may evolve when there is a documented technical or business reason to change it.

---

## 5. Installation

### Requirements

Before running the project locally, install:

- Node.js
- npm
- Git

Verify the installations:

```bash
node --version
npm --version
git --version
```

### Clone the Repository

```bash
git clone https://github.com/IxAntho/el-puente-web.git
cd el-puente-web
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

When the project requires environment variables:

```bash
cp .env.example .env.local
```

Add only the values required by the local environment.

> Never commit secrets, credentials, tokens, or private keys to the repository.

### Start the Development Environment

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 6. Main Scripts

Available scripts depend on the current `package.json` configuration.

The primary scripts are expected to be:

```bash
npm run dev
```

Starts the local development environment.

```bash
npm run build
```

Creates a production build.

```bash
npm run start
```

Runs the production build.

```bash
npm run lint
```

Runs the configured linting and code-quality checks.

Additional scripts may be introduced when testing, automation, or other tooling is added.

---

## 7. Repository Structure

Simplified view:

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

The complete technical hierarchy and the responsibility of each directory are documented in:

[`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md)

Directories should not be created only to anticipate future needs. The repository structure should grow when real code or project requirements justify it.

---

## 8. Project Documentation

Documentation is separated by responsibility to reduce duplication and contradictions.

### `README.md`

**Repository entry point.**

Explains:

- what the project is;
- its overall objective;
- installation;
- the general stack;
- the basic repository structure;
- the documentation map.

This file should not become the full product specification.

---

### `AGENTS.md`

**Persistent instructions for AI agents.**

Defines:

- working rules;
- which documents must be consulted for different tasks;
- technical constraints;
- general conventions;
- quality criteria;
- expected behavior when modifying the project.

---

### `docs/PRODUCT.md`

**Source of truth for the product.**

Answers:

> What are we building, for whom, and why?

Includes:

- business context;
- problem definition;
- vision;
- value proposition;
- positioning;
- users;
- user needs;
- objectives;
- product principles;
- MVP scope;
- exclusions;
- product metrics.

---

### `docs/WEBSITE.md`

**Source of truth for the web experience.**

Answers:

> How does the website turn the product strategy into a user experience?

Includes:

- information architecture;
- sitemap;
- navigation;
- homepage structure;
- pages;
- sections;
- calls to action;
- forms;
- critical user flows;
- experience behavior;
- functional UX requirements.

---

### `docs/DESIGN.md`

**Source of truth for visual design and interaction.**

Answers:

> How should El Puente Web look and feel?

Includes:

- visual principles;
- typography;
- color system;
- spacing;
- layout;
- components;
- imagery;
- responsive behavior;
- interaction;
- visual accessibility;
- allowed and discouraged patterns.

---

### `docs/ARCHITECTURE.md`

**Source of truth for technical implementation.**

Answers:

> How is the system built?

Includes:

- stack;
- architecture;
- full repository structure;
- code conventions;
- component organization;
- data models;
- APIs;
- forms;
- validation;
- security;
- environment variables;
- analytics;
- technical SEO;
- testing;
- deployment;
- technical decisions.

---

### `docs/ROADMAP.md`

**Source of truth for execution.**

Answers:

> What are we building now, and what comes next?

Includes:

- current state;
- development phases;
- active milestone;
- priorities;
- backlog;
- pending decisions;
- risks;
- acceptance criteria;
- evolution from MVP to platform.

---

## 9. Documentation Hierarchy

Each document has a specific responsibility:

```text
README.md
│
├── Project entry point
├── Installation
└── Documentation map
│
├── AGENTS.md
│   └── AI agent rules
│
└── docs/
    │
    ├── PRODUCT.md
    │   └── WHAT + WHY
    │
    ├── WEBSITE.md
    │   └── WEB EXPERIENCE
    │
    ├── DESIGN.md
    │   └── APPEARANCE + INTERACTION
    │
    ├── ARCHITECTURE.md
    │   └── TECHNICAL IMPLEMENTATION
    │
    └── ROADMAP.md
        └── EXECUTION + PRIORITIES
```

Conceptually:

```text
PRODUCT
   ↓
WEBSITE
   ↓
DESIGN + ARCHITECTURE
   ↓
IMPLEMENTATION
   ↓
ROADMAP
```

Documents should not duplicate information unnecessarily.

When a decision clearly belongs to another source of truth, the relevant document should be linked rather than copied.

---

## 10. Workflow with Antigravity

Google Antigravity is the primary AI-assisted development environment for this project.

Before making significant changes, the agent should consult the relevant context defined in `AGENTS.md`.

Conceptual example:

```text
Product requirement
        ↓
PRODUCT.md

Page or user-flow change
        ↓
WEBSITE.md

Visual change
        ↓
DESIGN.md

Technical change
        ↓
ARCHITECTURE.md

New task or priority
        ↓
ROADMAP.md
```

`AGENTS.md` is responsible for defining these relationships for the agent.

---

## 11. General Conventions

During development:

- keep TypeScript properly typed;
- prefer reusable components when real reuse exists;
- avoid premature abstraction;
- avoid unnecessary dependencies;
- maintain a mobile-first design approach;
- validate user input;
- never expose secrets;
- respect baseline accessibility requirements;
- maintain good performance;
- document significant architectural decisions;
- update documentation whenever the actual behavior of the system changes.

Implementation should favor clarity and maintainability over unnecessary complexity.

---

## 12. Git and GitHub

Repository:

```text
IxAntho/el-puente-web
```

Basic workflow:

```bash
git pull
```

Make changes.

```bash
git status
git add .
git commit -m "describe the change"
git push
```

Before significant work, synchronize the local branch with the remote repository.

Never commit:

- `.env.local`;
- credentials;
- API keys;
- tokens;
- secrets;
- private files;
- generated dependencies such as `node_modules`.

---

## 13. Current Status

The project is currently in the **foundation** stage.

Immediate objectives:

1. finalize the base documentation;
2. configure the project correctly in Antigravity;
3. establish the initial architecture;
4. prepare the visual system;
5. define the homepage experience;
6. build the MVP progressively.

The detailed project status and next tasks are maintained in:

[`docs/ROADMAP.md`](./docs/ROADMAP.md)

---

## 14. Guiding Principle

> **El Puente Web will be a platform for discovery, education, and access to the U.S. market for customers in Guatemala.**

The first version is not intended to sell thousands of products directly.

Its purpose is to help people discover what to buy, understand when and why a purchase may be worthwhile, and turn that interest into a quote request managed by El Puente.

Every future product, design, and architecture decision should remain consistent with this principle.
