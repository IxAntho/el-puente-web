# El Puente Web — Design System

> Source of truth for the visual language, interface patterns, interaction behavior, responsive principles, and accessibility standards of El Puente Web.

**Status:** Active  
**Project phase:** Foundation / MVP definition  
**Working language:** English  
**Primary design approach:** Mobile-first  
**Accessibility target:** WCAG 2.2 AA

---

## 1. Purpose of This Document

This document defines **how El Puente Web should look, feel, and behave at the interface level**.

It should be consulted before making decisions that affect:

- typography;
- color;
- spacing;
- layout;
- component appearance;
- visual hierarchy;
- imagery;
- iconography;
- responsive behavior;
- interaction states;
- motion;
- accessibility;
- design consistency.

This document does **not** define:

- product strategy;
- product scope;
- sitemap;
- page responsibilities;
- user-flow logic;
- technical architecture;
- development priorities.

Those responsibilities belong to:

- `PRODUCT.md` → product strategy and scope;
- `WEBSITE.md` → information architecture and UX structure;
- `ARCHITECTURE.md` → technical implementation;
- `ROADMAP.md` → execution order and milestones.

---

## 2. Design Objective

El Puente Web should feel:

- **minimalist**;
- **premium**;
- **editorial**;
- **professional**;
- **clear**;
- **trustworthy**;
- **approachable**.

The interface should communicate access to the U.S. market with judgment and confidence.

It should not resemble:

- a crowded marketplace;
- a dropshipping store;
- a generic SaaS template;
- a discount warehouse;
- a visual catalog with no hierarchy;
- a trend-driven AI-generated interface.

The visual system should help users:

1. understand;
2. discover;
3. trust;
4. act.

Decoration is secondary to those goals.

---

## 3. Design Principles

### 3.1 Content Before Decoration

Every visual decision should improve at least one of the following:

- comprehension;
- discovery;
- trust;
- conversion;
- orientation;
- readability.

Avoid decorative elements that do not improve the user experience.

---

### 3.2 Editorial Before Marketplace

Prefer:

- strong typography;
- deliberate white space;
- large imagery;
- clear content hierarchy;
- curated collections;
- asymmetric editorial compositions when appropriate;
- sections with visual rhythm.

Avoid treating every piece of content as an identical card.

The site should feel curated rather than mechanically generated.

---

### 3.3 Mobile First

Design the smallest useful viewport first.

Primary actions must remain:

- visible;
- easy to reach;
- easy to tap;
- understandable without hover.

Desktop layouts should expand the mobile hierarchy rather than replace it.

---

### 3.4 White Space Is Structural

White space should be used to:

- separate ideas;
- establish hierarchy;
- reduce cognitive load;
- guide attention;
- reinforce the premium character of the brand.

Do not fill empty space merely because space is available.

---

### 3.5 Hierarchy Before Density

A user should quickly understand:

- what matters most;
- what belongs together;
- what action is expected;
- what information is secondary.

Avoid dense grids unless the amount of content truly requires them.

---

### 3.6 One Strong Action at a Time

Within a visual region, one CTA should usually have clear priority.

Secondary actions should remain available without competing visually.

---

### 3.7 Real Information Over Decorative Urgency

Use real:

- dates;
- status labels;
- verification context;
- promotion periods;
- shipping deadlines.

Do not use visual pressure tactics such as:

- fake countdowns;
- flashing urgency;
- exaggerated scarcity;
- aggressive red banners without a real warning condition.

---

### 3.8 Movement With Purpose

Motion should clarify:

- state changes;
- navigation;
- feedback;
- hierarchy;
- continuity.

Avoid motion whose only purpose is spectacle.

---

### 3.9 Consistency Without Monotony

Components should feel related without forcing every section into the same structure.

Consistency should come from:

- tokens;
- typography;
- spacing;
- control styles;
- interaction patterns;
- visual principles.

Not from repeating the same card everywhere.

---

## 4. Brand Expression in the Interface

The website should express El Puente as:

- knowledgeable but not distant;
- premium but not exclusive;
- modern but not trendy for its own sake;
- aspirational but not exaggerated;
- useful before promotional;
- transparent rather than aggressive.

The visual language should reinforce the positioning:

> El Puente provides access to another market with context and judgment.

The design should therefore balance:

```text
ASPIRATION
    +
CLARITY
    +
UTILITY
    +
TRUST
```

---

## 5. Visual Hierarchy

The default visual hierarchy should generally follow:

```text
1. Primary message
2. Primary action
3. Supporting context
4. Secondary action
5. Supporting metadata
```

Avoid giving equal visual weight to:

- heading;
- body copy;
- labels;
- metadata;
- buttons;
- badges.

If everything is emphasized, nothing is emphasized.

---

## 6. Typography

### 6.1 Primary Typeface

The primary type family is:

> **Montserrat**

Use Montserrat consistently unless a later documented decision introduces a secondary typeface.

<link
  href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800&display=swap"
  rel="stylesheet"
/>

the secondary type family is:

**Inter**

<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>

the third type of family is:

**Manrope**

<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700&display=swap" rel="stylesheet"/>

---

### 6.2 Weight Guidance

Recommended working weights:

```text
300 — Thin
400 — Regular
500 — Medium
600 — SemiBold
700 — Bold
800 — Extra Bold
```

Avoid extremely thin weights for:

- body copy;
- buttons;
- navigation;
- labels;
- mobile text.

Thin weights may be used selectively in large display typography if readability remains strong.

---

### 6.3 Type Scale

Recommended responsive scale:

```text
Display XL
Desktop: 64–72 px
Mobile: 42–48 px

Display L
Desktop: 48–56 px
Mobile: 36–42 px

H1
Desktop: 40–48 px
Mobile: 32–38 px

H2
Desktop: 32–36 px
Mobile: 26–30 px

H3
Desktop: 24–28 px
Mobile: 22–24 px

H4
Desktop: 20–22 px
Mobile: 18–20 px

Body Large
18–20 px

Body
16–18 px

Small
14 px

Label
12–14 px
```

Exact implementation values should be normalized into tokens rather than scattered across components.

---

### 6.4 Line Height

Recommended guidance:

```text
Display: 1.0–1.1
Heading: 1.1–1.25
Body Large: 1.45–1.6
Body: 1.5–1.7
Small: 1.4–1.6
```

Long-form editorial content should prioritize comfortable reading over compactness.

---

### 6.5 Line Length

For long body text:

```text
Ideal: approximately 55–75 characters per line
```

Do not allow editorial paragraphs to stretch across the full desktop viewport.

---

### 6.6 Letter Spacing

Use letter spacing conservatively.

Recommended principles:

- display headings → neutral or slightly tight;
- body → neutral;
- uppercase labels → slightly expanded;
- buttons → neutral or slightly expanded only when necessary.

Do not use wide tracking as a decorative default.

---

### 6.7 Text Alignment

Default:

- left-align long-form content;
- center alignment may be used for concise hero or campaign messaging;
- avoid centered paragraphs with multiple lines of explanatory text.

---

## 7. Color System

### 7.1 Official Palette

The final interface must use the official El Puente brand colors:

- #fcf1e5
- #1d2e48
- #ee9879
- #4c6a92
- #ffffff
- #e87966
- #f2c9d7
- #e8a6b8
- #d2691e

- do not invent permanent brand hex values;
- use semantic design tokens;
- keep surfaces primarily neutral;
- use the brand color intentionally for emphasis.

---

### 7.2 Semantic Color Tokens

The system should support at least:

```css
--color-background;
--color-surface;
--color-surface-muted;

--color-text;
--color-text-muted;
--color-text-inverse;

--color-border;
--color-border-strong;

--color-brand;
--color-brand-hover;
--color-brand-active;
--color-brand-contrast;

--color-accent;
--color-accent-contrast;

--color-success;
--color-success-surface;

--color-warning;
--color-warning-surface;

--color-danger;
--color-danger-surface;

--color-info;
--color-info-surface;

--color-focus;
```

---

### 7.3 Color Usage

Brand color should primarily be used for:

- primary actions;
- key links;
- important active states;
- selected states;
- small moments of emphasis.

Neutral colors should carry most of the layout.

Status colors should communicate real semantic meaning.

Do not use warning or danger colors as decoration.

---

### 7.4 Contrast

Text and interactive controls should meet WCAG 2.2 AA contrast requirements.

Do not rely on:

- low-contrast gray text;
- thin light typography;
- color alone to communicate state.

---

## 8. Surface System

The interface should support a small number of meaningful surface levels.

Suggested structure:

```text
Background
Surface
Muted Surface
Elevated Surface
Inverse Surface
```

Use differences in:

- background;
- border;
- spacing;
- typography;

before relying on shadows.

---

## 9. Shadows

Shadows should be subtle and purposeful.

Use shadows primarily when they clarify:

- elevation;
- temporary overlays;
- dropdowns;
- floating elements;
- modal separation.

Avoid strong shadows on every card.

A premium editorial interface should not depend on heavy elevation effects.

---

## 10. Border Radius

Recommended radius scale:

```text
Small   6 px
Medium  10 px
Large   16 px
XL      24 px
Pill    999 px
```

Use consistently.

Do not apply oversized rounded corners to every container.

Large radii should signal a deliberate component style rather than a universal default.

---

## 11. Borders

Use borders to:

- define inputs;
- separate subtle surfaces;
- create structure;
- reinforce states.

Borders should generally remain understated.

Avoid excessive boxed layouts.

---

## 12. Spacing System

Use a consistent spacing scale.

Recommended base scale:

```text
4
8
12
16
24
32
40
48
64
80
96
128
```

Primary implementation values may be normalized into design tokens.

---

## 13. Section Spacing

Sections should have enough vertical space to feel editorial and intentional.

Recommended general guidance:

```text
Mobile section spacing:
48–80 px

Desktop section spacing:
80–128 px
```

Dense utility sections may use less.

Major narrative transitions may use more.

---

## 14. Content Width

Recommended maximum container width:

```text
1200–1280 px
```

Not every section must use the full container width.

Use narrower reading widths for:

- guides;
- explanations;
- FAQ content;
- policy content;
- long-form text.

---

## 15. Grid

### Desktop

Use a conceptual 12-column grid.

This supports:

- editorial asymmetry;
- mixed content/image layouts;
- predictable alignment.

### Tablet

Use a simplified multi-column structure based on available width.

### Mobile

Use one primary content column.

Multi-column arrangements should only remain on mobile when content remains clearly readable.

---

## 16. Breakpoint Philosophy

Do not design strictly around device names.

Use breakpoints when the content or component needs them.

Conceptual ranges may include:

```text
Small mobile
Large mobile
Tablet
Laptop
Desktop
Wide desktop
```

Exact technical breakpoint values belong in `ARCHITECTURE.md`.

---

## 17. Page Composition

### 17.1 Homepage Mobile Low-Fidelity Wireframe

The homepage must be designed mobile-first using one primary content column.

This wireframe defines:

- section order;
- relative hierarchy;
- content grouping;
- CTA placement;
- basic interaction structure;
- expected scroll progression.

It does **not** define:

- final colors;
- final typography sizes;
- final imagery;
- decorative treatment;
- animation;
- exact spacing values;
- final component styling.

---

#### Mobile Page Structure

```text
┌──────────────────────────────┐
│ HEADER                       │
│                              │
│ [El Puente Logo]       [☰]   │
└──────────────────────────────┘

              ↓

┌──────────────────────────────┐
│ HERO                         │
│                              │
│ Optional eyebrow             │
│                              │
│ MAIN HEADLINE                │
│ Main El Puente promise       │
│                              │
│ Short supporting text        │
│                              │
│ [ Request a Product ]        │
│                              │
│ See How It Works →           │
│                              │
│ [ Hero image placeholder ]   │
└──────────────────────────────┘

              ↓

┌──────────────────────────────┐
│ QUICK PRODUCT REQUEST        │
│                              │
│ What are you looking for     │
│ in the United States?        │
│                              │
│ [ Product / link input     ] │
│                              │
│ Short helper examples        │
│                              │
│ [ Send Request ]             │
└──────────────────────────────┘

              ↓

┌──────────────────────────────┐
│ EXPLORE THE U.S. MARKET      │
│                              │
│ Section heading              │
│ Short discovery context      │
│                              │
│ ───────────────────────────  │
│ [Logo] Store / Collection  → │
│        Short context         │
│ ───────────────────────────  │
│ [Logo] Store / Collection  → │
│        Short context         │
│ ───────────────────────────  │
│ [Logo] Store / Collection  → │
│        Short context         │
│ ───────────────────────────  │
│                              │
│ [ Explore Products ]         │
└──────────────────────────────┘

              ↓

┌──────────────────────────────┐
│ WHY BUY IN THE U.S.?         │
│                              │
│ Short introductory copy      │
│                              │
│ 01  Greater variety          │
│     Short explanation        │
│                              │
│ 02  Better sale periods      │
│     Short explanation        │
│                              │
│ 03  Earlier launches         │
│     Short explanation        │
│                              │
│ 04  Exclusive products       │
│     Short explanation        │
│                              │
│ 05  Potential savings        │
│     Short explanation        │
└──────────────────────────────┘

              ↓

┌──────────────────────────────┐
│ CURRENT OPPORTUNITIES        │
│                              │
│ Worth considering right now │
│                              │
│ [ Image placeholder ]        │
│                              │
│ Retailer / context           │
│ Opportunity title            │
│ Why it matters               │
│ Verification / validity      │
│                              │
│ [ Request a Quote ]          │
│                              │
│ ───────────────────────────  │
│ Secondary opportunity        │
│ Why it matters            →  │
│ ───────────────────────────  │
│                              │
│ View Opportunities →         │
└──────────────────────────────┘

              ↓

┌──────────────────────────────┐
│ SHOPPING CALENDAR            │
│                              │
│ Upcoming buying periods      │
│                              │
│ ● NEXT EVENT                 │
│   Event name                 │
│   Date / status              │
│   Why it matters             │
│                              │
│ ○ Upcoming event             │
│   Date                       │
│                              │
│ ○ Upcoming event             │
│   Date                       │
│                              │
│ [ View Shopping Calendar ]   │
└──────────────────────────────┘

              ↓

┌──────────────────────────────┐
│ CURRENT / NEXT SHIPPING BOX  │
│                              │
│ [ STATUS ]                   │
│                              │
│ Box name / number            │
│                              │
│ Order deadline               │
│ DD Month YYYY                │
│                              │
│ Estimated shipping           │
│ DD Month YYYY                │
│                              │
│ Relevant note                │
│                              │
│ [ Request a Product ]        │
│                              │
│ View Box Details →           │
└──────────────────────────────┘

              ↓

┌──────────────────────────────┐
│ HOW IT WORKS                 │
│                              │
│ 01                           │
│ Find Something              │
│ Short explanation            │
│ │                            │
│ 02                           │
│ Get a Quote                  │
│ Short explanation            │
│ │                            │
│ 03                           │
│ Confirm Purchase             │
│ Short explanation            │
│ │                            │
│ 04                           │
│ El Puente Imports It         │
│ Short explanation            │
│ │                            │
│ 05                           │
│ Receive It                   │
│ Short explanation            │
│                              │
│ [ Request a Product ]        │
│                              │
│ See Full Process →           │
└──────────────────────────────┘

              ↓

┌──────────────────────────────┐
│ LEARN TO BUY BETTER          │
│                              │
│ [ Guide image placeholder ]  │
│                              │
│ Featured guide               │
│ Guide title                  │
│ Short summary                │
│                              │
│ Read Guide →                 │
│                              │
│ ───────────────────────────  │
│ Guide title               →  │
│ ───────────────────────────  │
│ Guide title               →  │
│ ───────────────────────────  │
│                              │
│ [ View Guides ]              │
└──────────────────────────────┘

              ↓

┌──────────────────────────────┐
│ ABOUT EL PUENTE              │
│                              │
│ [ Real image placeholder ]   │
│                              │
│ Short positioning statement  │
│                              │
│ Short trust / business copy  │
│                              │
│ Learn About El Puente →      │
└──────────────────────────────┘

              ↓

┌──────────────────────────────┐
│ FINAL QUOTE REQUEST          │
│                              │
│ Ready to request something?  │
│                              │
│ Short explanation of what    │
│ happens next.                │
│                              │
│ [ Request a Quote ]          │
│                              │
│ Alternative official         │
│ contact when appropriate     │
└──────────────────────────────┘

              ↓

┌──────────────────────────────┐
│ FOOTER                       │
│                              │
│ El Puente                    │
│ Short brand statement        │
│                              │
│ Explore                      │
│ Opportunities                │
│ Shopping Calendar            │
│ Guides                       │
│                              │
│ How It Works                 │
│ Shipping Boxes               │
│ About                        │
│ FAQ                          │
│                              │
│ Policies                     │
│ Privacy                      │
│ Contact                      │
│                              │
│ Request a Product            │
└──────────────────────────────┘
```

---

### Header Behavior

The mobile header should remain visually compact.

Default structure:

```text
[Logo]                         [Menu]
```

The opened mobile navigation should expose:

- Explore;
- Opportunities;
- Shopping Calendar;
- How It Works;
- Guides;
- Shipping Boxes;
- About;
- Request a Product.

`Request a Product` must remain visually distinguishable as the primary conversion action.

Whether the header becomes sticky should be evaluated during mobile UX validation rather than assumed at wireframe stage.

---

### Hero Composition

The mobile Hero should prioritize:

```text
Headline
↓
Supporting context
↓
Primary CTA
↓
Secondary action
↓
Visual
```

The user should understand the main value proposition and primary action before needing to scroll.

Avoid placing operational information in the Hero.

---

### Quick Product Request Composition

The Quick Product Request should behave as a lightweight intent-capture surface.

Low-fidelity structure:

```text
Question
↓
Single initial input
↓
Helper / examples
↓
Send Request
```

It should not reproduce the complete `/request-product/` form.

If additional information is necessary, the user's initial input should be carried into the complete request flow.

---

### Discovery Composition

The Explore section should avoid becoming a dense retailer-logo grid.

Use a small curated set of discovery entries with enough context to explain why each entry matters.

Preferred low-fidelity pattern:

```text
Retailer / collection identity
+
Short editorial context
+
Clear navigation action
```

The number of homepage entries should remain intentionally limited.

The complete discovery experience belongs on `/explore/`.

---

### Opportunity Composition

Current Opportunities should prioritize one strong opportunity before secondary items.

Preferred hierarchy:

```text
Primary Opportunity
↓
Why It Matters
↓
Timing / Verification
↓
Request Quote

Secondary Opportunities
↓
View All
```

This creates editorial hierarchy and avoids a marketplace-style product grid.

---

### Calendar Composition

The homepage should not display the complete annual calendar.

Show:

1. the nearest relevant event;
2. a limited number of upcoming events;
3. a link to the complete Shopping Calendar.

A vertical timeline is preferred at low fidelity because it communicates sequence clearly on narrow screens.

---

### Shipping Box Composition

A shipping-box surface may use a contained card because the information represents one coherent operational object.

Priority:

```text
Status
↓
Deadline
↓
Estimated Shipping Date
↓
Relevant Note
↓
Action
```

Do not use artificial countdowns.

---

### How It Works Composition

Use a vertical five-step sequence.

The visual relationship between steps should make the process feel continuous without requiring complex animation.

Each step should contain:

```text
Step number
+
Short title
+
Short explanation
```

Avoid long operational paragraphs on the homepage.

---

### Educational Content Composition

The Learn section should emphasize one featured guide and a small number of secondary links.

Avoid displaying a large article-card grid on mobile.

The homepage introduces educational content; `/guides/` contains the complete collection.

---

### About Composition

The About section should remain concise.

Use:

```text
Real El Puente visual
↓
Positioning statement
↓
Short trust context
↓
Learn About El Puente
```

The detailed company story belongs on `/about/`.

---

### Final Conversion Composition

Do not repeat the complete quote form.

Use:

```text
Short conversion headline
↓
What happens next
↓
Request a Quote
↓
Alternative official contact, when appropriate
```

The final section should feel like the natural end of the homepage journey rather than another promotional block.

---

### Mobile Scroll Control

To prevent excessive homepage length:

- use curated previews rather than complete collections;
- keep supporting copy concise;
- avoid repeated introductory paragraphs;
- do not display complete store catalogs;
- do not display the complete shopping calendar;
- do not display large guide grids;
- do not repeat the full request form;
- avoid unnecessary cards around simple text;
- allow major sections to have distinct visual rhythms.

Longer sections are justified only when they materially improve understanding, trust, discovery, or conversion.

---

### Mobile CTA Distribution

The expected high-level CTA rhythm is:

```text
Hero
→ Request a Product

Quick Request
→ Send Request

Explore
→ Explore Products

Why Buy in the U.S.
→ No dominant CTA

Current Opportunities
→ Request a Quote

Shopping Calendar
→ View Shopping Calendar

Shipping Box
→ Request a Product / View Box Details

How It Works
→ Request a Product

Learn
→ View Guides

About
→ Learn About El Puente

Final Conversion
→ Request a Quote
```

Not every CTA should receive identical visual emphasis.

Only the primary action within each region should dominate.

---

### 17.2 Homepage Mobile UX Validation

The mobile low-fidelity wireframe has been reviewed against the approved homepage architecture, critical user paths, mobile-first principles, CTA hierarchy, accessibility requirements, and expected scroll behavior.

The structure is approved with the constraints and refinements defined below.

---

#### Validation Outcome

```text
Homepage architecture      → Approved
Mobile section order        → Approved
Primary conversion path     → Approved
Discovery path              → Approved
Trust progression           → Approved
Single-column structure     → Approved
Overall scroll strategy     → Approved with content limits
CTA distribution            → Approved with hierarchy constraints
Quick Product Request       → Approved with behavior clarification
```

No structural section needs to be removed or reordered before desktop adaptation.

---

### High-Intent User Validation

A visitor who already knows what they want must be able to move through:

```text
Header
↓
Hero
↓
Request a Product
```

or:

```text
Hero
↓
Quick Product Request
↓
Complete Request Flow
```

This journey must remain possible without requiring the user to interact with:

- Explore;
- Opportunities;
- Shopping Calendar;
- Shipping Boxes;
- How It Works;
- Guides;
- About.

**Result:** Approved.

The homepage provides a sufficiently short conversion path for high-intent users.

---

### Discovery User Validation

A visitor without a defined product should be able to move through:

```text
Hero
↓
Explore the U.S. Market
↓
Relevant Store / Collection
↓
Product / Opportunity
↓
Request Quote
```

The homepage must expose enough curated content to create interest without behaving like a complete product catalog.

**Result:** Approved.

---

### Trust-Seeking User Validation

A visitor who needs confidence before submitting a request can move through:

```text
Hero
↓
Why Buy in the U.S.
↓
Shipping Context
↓
How It Works
↓
Learn / About
↓
Final Quote Request
```

Trust is distributed throughout the page rather than depending on a single About section.

**Result:** Approved.

---

### Quick Product Request Validation

The Quick Product Request must remain lighter than the complete quote form.

Recommended mobile structure:

```text
What are you looking for?
↓
[ Paste a product link or describe it ]
↓
Short helper text
↓
[ Continue Request ]
```

The initial field should accept either:

- a product link;
- a product name;
- a short product description.

The entered value must persist into the complete request flow.

The Quick Product Request should **not** ask for:

- full customer information;
- delivery preferences;
- detailed notes;
- budget;
- every product variant;

unless one of those fields later becomes operationally necessary at this stage.

The CTA should not imply that a complete quote request has already been submitted when additional information is still required.

For that reason, the preferred action label is:

> **Continue Request**

rather than:

> **Send Request**

unless the business later decides that the lightweight interaction itself creates a valid operational request.

---

### CTA Density Validation

The homepage contains several conversion opportunities, which is intentional.

However, they must not all receive identical visual emphasis.

Use the following hierarchy:

```text
HIGH EMPHASIS
Hero → Request a Product
Quick Request → Continue Request
Current Opportunity → Request a Quote
Final Conversion → Request a Quote
```

```text
MEDIUM EMPHASIS
Explore → Explore Products
Shopping Calendar → View Shopping Calendar
Shipping Box → state-dependent action
How It Works → Request a Product
Learn → View Guides
```

```text
LOW EMPHASIS / TEXT ACTION
See How It Works
View Store
View Event
Read Guide
View Box Details
Learn About El Puente
See Full Process
```

Repeated transactional CTAs are acceptable because they appear at different stages of user intent.

They should not visually make every section feel like a sales banner.

---

### Mobile Scroll Validation

The homepage is intentionally comprehensive.

To keep its length manageable, the following maximum preview guidance should apply:

#### Explore

Show approximately:

```text
3–4 featured discovery entries
```

before the full Explore action.

#### Current Opportunities

Show:

```text
1 primary opportunity
+
up to 2 secondary opportunities
```

#### Shopping Calendar

Show:

```text
1 next / primary event
+
up to 2 upcoming events
```

#### Learn to Buy Better

Show:

```text
1 featured guide
+
up to 2 secondary guides
```

The homepage must not attempt to reproduce the complete content of its destination pages.

---

### Why Buy in the U.S. Validation

The five value points may remain on mobile, but they should use a compact editorial treatment.

Preferred structure:

```text
01  Greater Variety
    Short explanation

02  Better Promotional Seasons
    Short explanation

03  Earlier Launches
    Short explanation

04  Exclusive Products
    Short explanation

05  Potential Savings
    Short explanation
```

Do not place every benefit inside a separate large card.

This section should remain easy to scan and relatively compact.

---

### Opportunities Validation

The first opportunity should receive stronger hierarchy than the remaining items.

Avoid:

```text
Opportunity
Opportunity
Opportunity
Opportunity
```

with identical visual weight.

Prefer:

```text
FEATURED OPPORTUNITY
Large visual
Strong context
Request Quote

↓

Secondary opportunity
Secondary opportunity

↓

View Opportunities
```

This preserves El Puente's editorial positioning.

---

### Shopping Calendar Validation

A vertical timeline remains the preferred mobile pattern.

Do not require horizontal swiping to understand upcoming events.

The nearest relevant event should receive the greatest emphasis.

Estimated and confirmed dates must remain visually distinguishable.

---

### Shipping Box Validation

The shipping-box section should remain a contained information surface because:

- the data belongs to one operational object;
- dates need clear grouping;
- status needs strong visibility.

The section should prioritize:

```text
Status
↓
Order Deadline
↓
Estimated Shipping Date
↓
Relevant Note
↓
Action
```

Avoid:

- artificial countdown timers;
- exaggerated urgency;
- excessive operational detail.

---

### How It Works Validation

All five steps may remain visible on the homepage.

Each step should remain concise.

Recommended maximum structure:

```text
Number
Title
1–2 short lines
```

The section should explain the process rather than document internal operations.

A long five-card stack should be avoided.

Prefer a visually connected vertical sequence.

---

### Navigation Validation

The mobile navigation should expose all primary destinations without nested navigation.

When opened as an overlay or drawer, it must:

- allow easy dismissal;
- prevent accidental interaction with background content;
- preserve keyboard navigation;
- expose the primary conversion action;
- maintain comfortable tap targets.

The MVP should not introduce multi-level mobile menus.

---

### Sticky Header Decision

A sticky header is **not required** for the MVP.

The homepage already exposes conversion paths near the top through:

- the Hero;
- the Quick Product Request.

Sticky behavior may be introduced later if testing shows that returning to navigation or conversion becomes unnecessarily difficult.

If used, the sticky header must remain compact and must not consume excessive vertical space.

---

### Interaction Validation

The mobile homepage must not depend on:

- hover states;
- hidden hover content;
- horizontal swipe for essential information;
- uncontrolled auto-advancing carousels;
- precise gestures;
- animation to explain functionality.

Every primary interaction must remain understandable through visible text and interface hierarchy.

---

### Accessibility Validation

Before high-fidelity approval, mobile components must support:

- comfortable touch targets around 44 × 44 px where applicable;
- visible focus states;
- persistent form labels;
- clear required / optional distinction;
- understandable validation messages;
- semantic heading hierarchy;
- keyboard-compatible navigation;
- adequate contrast;
- status information that does not depend on color alone;
- reduced-motion preferences;
- readable text at small viewport widths.

Forms must remain single-column on small mobile screens.

---

### Small-Screen Stress Test

The design must remain functional at narrow mobile widths.

Avoid:

- fixed-width content;
- horizontal overflow;
- oversized headings that create repeated one-word lines;
- multiple buttons forced onto one row;
- wide tables;
- tightly packed tap targets;
- retailer logos that force horizontal layout expansion.

When space becomes constrained, elements should stack vertically rather than shrink below usable sizes.

---

### Approved Mobile Hierarchy

After validation, the mobile homepage remains:

```text
Header
↓
Hero
↓
Quick Product Request
↓
Explore the U.S. Market
↓
Why Buy in the United States
↓
Current Opportunities
↓
Shopping Calendar
↓
Current / Next Shipping Box
↓
How It Works
↓
Learn to Buy Better
↓
About El Puente
↓
Final Quote Request
↓
Footer
```

No section reorder is required.

---

### Mobile UX Validation Conclusions

The wireframe is approved under the following conditions:

1. homepage preview content remains intentionally limited;
2. Quick Product Request remains lightweight;
3. Quick Request input persists into the full request flow;
4. CTA emphasis varies according to user intent;
5. not every section becomes a card;
6. no essential interaction depends on horizontal swiping;
7. five-point value and five-step process sections remain visually compact;
8. opportunities retain editorial hierarchy;
9. real operational information is clearly labeled;
10. mobile navigation remains simple and accessible;
11. sticky navigation remains optional rather than mandatory;
12. the full quote form is not duplicated on the homepage;
13. small-screen usability is preserved before decorative refinement.

---

## 18. Hero Design

The homepage hero should communicate the product promise within a few seconds.

Recommended content hierarchy:

```text
Eyebrow / context, optional
↓
Primary headline
↓
Short supporting text
↓
Primary CTA
↓
Secondary CTA
↓
Relevant visual
```

The hero should not be overloaded with:

- multiple badges;
- statistics without context;
- long logistics copy;
- abstract gradients;
- decorative blobs;
- excessive floating cards;
- multiple competing buttons.

---

## 19. Buttons

### 19.1 Button Hierarchy

Support at least:

```text
Primary
Secondary
Tertiary / Text
Destructive, only when required
```

---

### 19.2 Primary Button

Use for the most important action in a region.

Examples:

- Request a Product;
- Request a Quote;
- Send Request.

Characteristics:

- high contrast;
- strong visual priority;
- clear label.

---

### 19.3 Secondary Button

Use for meaningful supporting actions.

Examples:

- See How It Works;
- View Store;
- View Calendar.

It should remain visible without competing with the primary CTA.

---

### 19.4 Tertiary Action

Use for lower-emphasis navigation or contextual actions.

Examples:

- Read Guide;
- Learn More;
- View Details.

---

### 19.5 Button Requirements

Buttons must support:

```text
Default
Hover
Focus
Active
Disabled
Loading
```

Minimum touch target:

```text
Approximately 44 × 44 px
```

Avoid vague button labels such as:

- Click Here;
- Submit;
- Continue;

when a clearer action phrase is available.

---

## 20. Links

Links should remain visually identifiable.

Inline links should not depend exclusively on color when surrounding text makes them difficult to distinguish.

Use clear focus states.

External retailer links may use an external-link indicator when useful.

---

## 21. Navigation

Navigation behavior and items are defined in `WEBSITE.md`.

Visual navigation principles:

- clear current location;
- limited top-level choices;
- strong mobile usability;
- visible primary CTA;
- restrained visual treatment;
- predictable interaction.

The navigation should not dominate the page visually.

---

## 22. Header

The header should provide:

- brand identification;
- primary navigation;
- primary conversion action.

Potential behavior:

- static or sticky depending on implementation;
- compact enough to preserve content space;
- accessible mobile menu.

If sticky behavior is used, it should not consume excessive vertical space.

---

## 23. Mobile Navigation

Mobile navigation must:

- open predictably;
- expose primary destinations;
- preserve the primary conversion action;
- support keyboard navigation;
- allow easy dismissal;
- prevent background interaction when presented as an overlay.

Avoid overly complex nested navigation in the MVP.

---

## 24. Footer

The footer should feel deliberate, not like a list of every available route.

Use:

- grouped links;
- strong spacing;
- clear hierarchy;
- restrained typography;
- secondary brand expression.

Legal and support links should remain easy to find.

---

## 25. Cards

Cards are a tool, not the default layout pattern.

Use cards when content genuinely benefits from:

- grouping;
- repeated comparison;
- clear boundaries;
- repeated interactive behavior.

Avoid converting:

- every section;
- every paragraph;
- every statistic;
- every CTA;

into a card.

---

## 26. Product Cards

A product card may include:

- product image;
- product name;
- retailer;
- editorial label;
- reference price when verified;
- short context;
- primary action.

The card should not imply local inventory unless the business actually holds it.

Visual priority should generally be:

```text
Image
↓
Product name
↓
Why it matters
↓
Relevant metadata
↓
Action
```

---

## 27. Opportunity Cards

An opportunity card should help the user understand:

- what the opportunity is;
- why it matters;
- when it matters;
- what to do next.

Possible content:

- store;
- campaign or product;
- promotion;
- verification date;
- expiration date;
- editorial recommendation;
- CTA.

Do not visually overemphasize the discount at the expense of context.

---

## 28. Store Cards

Store cards should function as discovery gateways.

They may include:

- retailer logo or visual identity;
- short description;
- relevant categories;
- current editorial signal.

Do not visually imply:

- partnership;
- sponsorship;
- official affiliation;

unless it is verified.

---

## 29. Shipping Box Components

Shipping box components should prioritize:

```text
Status
Deadline
Shipping date
Relevant note
Primary action
```

Status should be understandable without color alone.

Do not use artificial countdown visuals.

---

## 30. Badges and Labels

Use badges sparingly.

Appropriate examples:

- Trending;
- Best Seller;
- Verified Offer;
- Upcoming;
- Open;
- Closed;
- In Transit;
- Estimated;
- Confirmed.

Badges should communicate real information.

Avoid badge overload.

---

## 31. Forms

Forms should feel simple and trustworthy.

Principles:

- persistent labels;
- clear grouping;
- clear required/optional distinction;
- generous tap targets;
- strong focus styles;
- useful helper text;
- specific validation messages;
- visible success state.

---

## 32. Inputs

Inputs should support:

```text
Default
Hover
Focus
Filled
Error
Disabled
Read-only, when required
```

Do not use placeholder text as the only label.

Input height should support comfortable touch interaction.

---

## 33. Text Areas

Use for:

- product descriptions;
- notes;
- additional context.

Do not make text areas unnecessarily large by default.

Provide reasonable expansion behavior where appropriate.

---

## 34. Selects and Option Controls

Use native or accessible custom patterns.

Prefer:

- radio controls when the number of options is small;
- select menus when space is limited;
- checkboxes for independent options.

Avoid custom controls that reduce accessibility merely for visual novelty.

---

## 35. Form Validation

Error presentation should include:

- clear message;
- visible association with the relevant field;
- semantic error state;
- color plus another indicator.

Example:

```text
Please enter a valid WhatsApp number.
```

Avoid generic messages such as:

```text
Invalid input.
```

when a specific explanation is possible.

---

## 36. Form Submission

Loading state should:

- prevent duplicate submission;
- preserve the form;
- indicate progress.

Success should clearly explain:

- request received;
- next step;
- expected contact process when known.

Failure should preserve recoverable user input.

---

## 37. Search Interface

If search is introduced:

- make the input prominent enough to be useful;
- support clear empty results;
- distinguish product, store, guide, and event results where appropriate.

Do not introduce complex filtering UI before content volume requires it.

---

## 38. Filters

Filters should be visually secondary to the content itself.

On mobile:

- prioritize compact patterns;
- avoid permanently consuming large vertical space;
- provide clear applied-filter states;
- provide a clear reset action.

---

## 39. Empty States

Empty states should contain:

1. clear explanation;
2. useful next action;
3. restrained visual treatment.

Avoid decorative illustrations that consume more attention than the message.

---

## 40. Loading States

Use skeletons only where they improve perceived continuity.

Avoid skeletons for extremely fast interactions where they create visual noise.

Use spinners primarily for localized actions.

---

## 41. Error States

Error surfaces should feel calm and actionable.

Use danger styling proportionally.

Do not turn recoverable errors into visually alarming full-page states unless the situation warrants it.

---

## 42. Success States

Success styling should communicate completion clearly without excessive celebration.

Use:

- clear heading;
- concise confirmation;
- next step;
- optional supporting icon.

Avoid unnecessary confetti or celebration animations for routine form submissions.

---

## 43. Modal and Dialog Usage

Use dialogs only when interruption is justified.

Appropriate examples:

- important confirmation;
- focused form step;
- required user choice.

Avoid using modals for:

- routine marketing;
- newsletter pressure;
- generic promotions;
- content that deserves a page or inline section.

Dialogs must support:

- keyboard navigation;
- focus trapping;
- escape behavior where appropriate;
- accessible labeling.

---

## 44. Tooltips

Use tooltips for short supplementary clarification.

Do not hide essential information behind hover-only interactions.

Tooltips must be accessible by keyboard and touch when used.

---

## 45. Imagery

### 45.1 Image Priorities

Prefer:

1. official product imagery when legally and operationally appropriate;
2. real El Puente business imagery;
3. clean editorial photography;
4. high-quality supporting imagery with clear relevance.

---

### 45.2 Product Photography

Product images should:

- remain visually clean;
- preserve product accuracy;
- avoid misleading edits;
- use consistent crops where repeated in grids;
- retain enough whitespace for premium presentation.

---

### 45.3 Editorial Photography

Photography should support:

- aspiration;
- context;
- category storytelling;
- market discovery.

Avoid cliché stock imagery where a product or real contextual image would communicate better.

---

### 45.4 Image Treatment

Prefer natural image treatment.

Avoid:

- heavy filters;
- excessive saturation;
- artificial glow;
- unnecessary overlays;
- busy text-on-image layouts.

---

## 46. Text Over Images

Text over photography should only be used when readability is reliable.

Use:

- controlled image selection;
- adequate contrast;
- overlays only when necessary;
- short copy.

Do not place long body copy over complex images.

---

## 47. Logos and Retailer Marks

Retailer logos should be used carefully.

They should not visually imply:

- official partnership;
- endorsement;
- affiliation;

unless confirmed.

Maintain appropriate clear space and avoid altering logos unnecessarily.
Logo container: fixed area
Logo itself: object-fit / contain
Maximum height: consistent
Background: neutral

---

## 48. Iconography

### 48.1 Icon Library

The primary UI icon library for El Puente Web is:

> **Lucide**

Use Lucide for standard interface actions and utility symbols, including:

- navigation;
- search;
- arrows and chevrons;
- external links;
- calendar and date actions;
- package and shipping-related actions;
- status and informational indicators;
- upload and close actions;
- form-related controls.

Rules:

- use Lucide as the default icon system across the interface;
- do not mix multiple general-purpose icon libraries;
- preserve a consistent visual stroke style;
- icons should support labels rather than replace them when meaning may be unclear;
- icon-only buttons must include accessible labels;
- decorative icons should be avoided unless they communicate useful information;
- custom SVG icons should only be introduced when Lucide cannot represent a required El Puente-specific concept appropriately.

Lucide icons should be imported through the application library during implementation rather than stored individually as SVG files in `public/`.

Custom brand-specific icons, if required later, may be stored under:

public/favicon

---

## 49. Icon Buttons

Icon-only buttons require accessible labels.

Use icon-only controls only when the action is familiar and space justifies it.

Examples may include:

- close;
- menu;
- search;
- previous / next.

---

## 50. Motion

### 50.1 Motion Purpose

Motion may communicate:

- entry;
- transition;
- feedback;
- state change;
- navigation continuity.

---

### 50.2 Duration

Prefer short transitions.

General guidance:

```text
Fast feedback: 100–180 ms
Standard transitions: 180–300 ms
Large contextual transitions: 300–450 ms
```

Avoid slow animations that delay interaction.

---

### 50.3 Easing

Use a small consistent set of easing curves.

Do not create unique animation behavior for each component.

---

### 50.4 Reduced Motion

Respect:

```css
prefers-reduced-motion
```

Reduced-motion users should retain all information and functionality.

---

### 50.5 Motion Anti-Patterns

Avoid:

- constant floating;
- looping decorative animations;
- aggressive parallax;
- cursor-following effects;
- animation on every scroll section;
- auto-advancing content that cannot be controlled.

---

## 51. Carousels

Carousels should not be the default solution for horizontal content.

Use them only when:

- horizontal exploration adds real value;
- users can control movement;
- mobile interaction remains clear.

Avoid hiding important information behind multiple slides.

---

## 52. Tables

Use tables for genuinely comparative or structured data.

On mobile:

- preserve readability;
- allow controlled horizontal scrolling when necessary;
- consider stacked alternatives for small datasets.

Do not use a table when a simple list communicates better.

---

## 53. Editorial Content

Guides should feel more like editorial articles than product-description pages.

Use:

- strong opening hierarchy;
- readable text width;
- clear sections;
- callouts;
- useful images;
- related content.

Avoid:

- overly dense sidebars;
- excessive card grids inside articles;
- intrusive CTAs after every paragraph.

---

## 54. Long-Form Reading

Long-form pages should prioritize:

- readable line length;
- comfortable spacing;
- strong heading hierarchy;
- clear list formatting;
- meaningful visual breaks.

Sticky conversion elements should not interfere with reading.

---

## 55. Status Design

Statuses must combine:

- text;
- visual treatment;
- semantic color where appropriate.

Example:

```text
Open
Upcoming
Closed
In Transit
Delivered
```

Never communicate status through color alone.

---

## 56. Price Design

Price should not automatically be the dominant element.

For curated recommendations, the decision hierarchy may be:

```text
Product
Why it matters
Reference price
Verification context
Action
```

Reference prices should visually distinguish themselves from final El Puente quotes.

---

## 57. Date Design

Important dates should be easy to scan.

For shipping boxes and events:

- use explicit date labels;
- distinguish confirmed vs estimated;
- emphasize deadlines appropriately;
- avoid ambiguous numeric-only date formats.

---

## 58. Responsive Design Principles

### Mobile

Prioritize:

```text
1. Main message
2. Main value
3. Main action
4. Essential context
5. Supporting detail
```

### Tablet

Use extra width to improve grouping, not merely scale elements larger.

### Desktop

Use:

- whitespace;
- multi-column compositions;
- larger imagery;
- editorial asymmetry;
- stronger section rhythm.

Do not simply stretch mobile cards across a larger screen.

---

## 59. Small Mobile Requirements

For small mobile widths:

- avoid horizontal overflow;
- avoid fixed-width components;
- avoid oversized headings that create one-word lines;
- keep forms single-column;
- keep tap targets comfortable;
- preserve CTA readability.

---

## 60. Desktop Requirements

Desktop layouts may use:

- 2-column editorial sections;
- 3- or 4-column curated grids;
- wider visual compositions;
- asymmetrical content/image balance.

Avoid excessively wide text blocks.

---

## 61. Accessibility Standard

Practical target:

> **WCAG 2.2 AA**

Accessibility is a design requirement, not a post-launch enhancement.

---

## 62. Accessibility Checklist

Review:

- color contrast;
- visible focus;
- keyboard navigation;
- heading hierarchy;
- semantic landmarks;
- labels;
- error associations;
- alt text requirements;
- accessible names;
- touch target sizing;
- motion preferences;
- information not dependent on color alone.

---

## 63. Focus States

Interactive components must have visible focus.

Do not remove browser focus indicators without replacing them with an equally visible accessible alternative.

---

## 64. Touch Targets

Aim for minimum interactive target size around:

```text
44 × 44 px
```

This includes:

- buttons;
- menu controls;
- icon buttons;
- checkboxes;
- mobile navigation controls.

---

## 65. Content Contrast

Muted text should still remain readable.

Do not use light gray text merely to create visual sophistication.

Premium design must not compromise legibility.

---

## 66. Design Tokens

The implementation should progressively consolidate repeated values into tokens.

Categories should include:

```text
Color
Typography
Spacing
Radius
Shadow
Container
Breakpoint
Motion
Z-index
```

Token naming should be semantic where possible.

Example:

```css
--space-section-md;
--radius-control;
--color-text-muted;
--duration-fast;
```

Avoid using arbitrary values throughout components when a reusable token exists.

---

## 67. Component Variants

Do not create a new component for every cosmetic variation.

Prefer controlled variants where the underlying interaction and semantics are the same.

Example:

```text
Button
├── primary
├── secondary
└── tertiary
```

Avoid variant systems with dozens of combinations that make the interface difficult to maintain.

---

## 68. Design System Governance

A new visual pattern should be added only when:

1. an existing pattern cannot solve the requirement cleanly;
2. the new pattern is likely to be reused or establishes an important convention;
3. it remains consistent with the design principles;
4. accessibility has been considered.

Do not expand the design system merely for completeness.

---

## 69. Component Documentation

Reusable components should eventually document:

- purpose;
- variants;
- states;
- responsive behavior;
- accessibility requirements;
- example use cases.

Documentation may live in code, Storybook, or another approved component environment if introduced later.

---

## 70. Design QA

Before considering a major UI implementation complete, review:

### Hierarchy

- Is the primary message obvious?
- Is the primary action obvious?
- Is secondary information appropriately secondary?

### Consistency

- Are typography and spacing consistent?
- Are component variants being reused correctly?
- Are new patterns justified?

### Responsive Behavior

- Does the interface work on small mobile?
- Does it improve appropriately on larger screens?
- Is there any overflow?

### Accessibility

- Are focus states visible?
- Is contrast sufficient?
- Are controls labeled?
- Does interaction work without a mouse?

### Content Integrity

- Are dates and statuses clear?
- Are reference prices labeled correctly?
- Does the design imply anything that is not operationally true?

---

## 71. Stitch Workflow

Stitch may be used for visual exploration and interface ideation.

Recommended workflow:

```text
DESIGN.md
    ↓
Mobile concept
    ↓
Hierarchy validation
    ↓
Desktop exploration
    ↓
Component refinement
    ↓
Visual approval
    ↓
Antigravity implementation
    ↓
Design QA
```

Stitch may propose visual ideas.

It does **not** automatically redefine the design system.

Any useful new pattern should be evaluated against this document before becoming part of the implementation.

---

## 72. Antigravity Design Workflow

When implementing UI in Antigravity:

1. consult `WEBSITE.md` for page purpose and structure;
2. consult `DESIGN.md` for visual and interaction rules;
3. inspect existing components before creating new ones;
4. reuse tokens and patterns where possible;
5. implement mobile first;
6. test responsive behavior;
7. validate accessibility;
8. compare the result against the intended design;
9. update `DESIGN.md` if an approved system-level decision changes.

Do not allow implementation convenience to silently redefine the visual system.

---

## 73. Design Anti-Patterns

Avoid:

- glassmorphism as a general visual language;
- neon gradients;
- decorative blobs;
- excessive blur;
- glowing buttons;
- unnecessary 3D effects;
- oversized pill containers everywhere;
- cards for every piece of content;
- dense marketplace grids;
- generic AI-startup aesthetics;
- excessive badges;
- excessive iconography;
- text over visually busy images;
- random font-size changes;
- inconsistent radii;
- excessive shadows;
- auto-playing visual distractions;
- fake urgency;
- dark patterns.

---

## 74. Marketplace Anti-Patterns

Do not let the interface become visually similar to a commodity marketplace through:

- endless product grids;
- price-first hierarchy on every card;
- excessive sale labels;
- competing promotional banners;
- crowded filter bars;
- dozens of category chips;
- visual noise.

El Puente's differentiation depends on curation and judgment.

---

## 75. Premium Design Without Overdesign

Premium does not mean:

- more effects;
- more animation;
- more decorative graphics;
- darker backgrounds;
- more empty luxury language.

For El Puente, premium means:

- strong hierarchy;
- high-quality imagery;
- controlled typography;
- deliberate spacing;
- clear interaction;
- restrained emphasis;
- trustworthy information.

---

## 76. Open Design Decisions

The following items must be confirmed before the design system is considered fully locked:

- [ ] official El Puente color values;
- [ ] final Montserrat weights and font delivery method;
- [ ] official logo assets for web;
- [ ] approved retailer-logo handling;
- [ ] icon library;
- [ ] final spacing token implementation;
- [ ] final breakpoint values;
- [ ] final button dimensions;
- [ ] final input dimensions;
- [ ] accessibility validation of the official palette;
- [ ] homepage mobile wireframe;
- [ ] homepage desktop composition;
- [ ] core component visual approval;
- [ ] form-state visual approval.

Do not invent permanent answers for unresolved brand assets.

---

## 77. Design Decision Log

Use this section for significant design-system decisions.

| Date       | Decision                                                                        | Reason                                                                          | Status   |
| ---------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | -------- |
| 2026-09-25 | Use Montserrat as the primary type family.                                      | Maintain continuity with the existing El Puente visual identity.                | Approved |
| 2026-09-25 | Use a minimalist, premium, editorial visual direction.                          | Differentiate El Puente from crowded marketplaces and generic reseller sites.   | Approved |
| 2026-09-25 | Design mobile-first.                                                            | Primary discovery channels are expected to generate substantial mobile traffic. | Approved |
| 2026-09-25 | Keep the interface primarily neutral until official brand colors are confirmed. | Avoid inventing brand values that may later conflict with the real identity.    | Approved |
| 2026-09-25 | Target WCAG 2.2 AA.                                                             | Establish accessibility as a baseline design requirement.                       | Approved |
| 2026-09-25 | Avoid using cards as the universal layout pattern.                              | Preserve editorial hierarchy and reduce marketplace-like visual density.        | Approved |
| 2026-09-25 | Use purposeful, restrained motion.                                              | Support clarity without creating visual distraction.                            | Approved |

---

## 78. Guiding Design Statement

> **El Puente Web should feel like a curated gateway to the U.S. market, not a crowded store.**

The interface should help users discover opportunities, understand them, trust the process, and take action.

Every visual decision should reinforce:

```text
CLARITY
+
CURATION
+
TRUST
+
ACCESS
```

If a visual pattern makes the site more impressive but less understandable, it should not be used.
