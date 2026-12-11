# El Puente Web — Design System

> Source of truth for visual language, responsive composition, reusable interface patterns, interaction, and accessibility.

**Status:** Implementation-ready design baseline  
**Approach:** Code-first visual refinement in Antigravity  
**Primary design:** Mobile-first  
**Accessibility target:** WCAG 2.2 AA  

---

## 1. Design Direction

El Puente Web should feel:

- youthful and expressive;
- premium and approachable;
- editorial;
- clear and purposeful;
- clear;
- trustworthy;
- approachable.

It should not resemble:

- a crowded marketplace;
- a dropshipping store;
- a generic SaaS template;
- a discount warehouse;
- an AI-generated trend template.

Design exists to improve:

```text
CLARITY + CURATION + TRUST + ACTION
```

---

## 2. Principles

1. **Content before decoration.**
2. **Editorial before marketplace.**
3. **Mobile first.**
4. **Whitespace is structural.**
5. **Hierarchy before density.**
6. **One strong action at a time.**
7. **Real information over decorative urgency.**
8. **Motion with purpose.**
9. **Consistency without monotony.**

Do not use a card simply because content needs a container.

---

## 3. Typography

**Montserrat** carries the interface and most headings. Use ExtraLight (200) for the large desktop hero on a high-contrast surface, Light (300) for display headings, Regular (400) for reading, and Medium (500) for controls, navigation, and labels. Use Semibold (600) for amounts and important feedback. Reserve Bold (700) for strong brand and footer labels.

**Lora** adds a warmer editorial voice. Use Regular Italic (400) in selected hero, chapter, service, and policy phrases. Use upright Medium (500) for the seasonal guidance headlines. Body copy and controls use Montserrat.

### Type Scale

| Role | Approximate size at the default root size | Line height |
| --- | ---: | ---: |
| Homepage display | 38–86 px | 1.08 |
| Homepage chapter heading | 38–74 px | 1.08 |
| Homepage editorial emphasis | 1.02–1.05× its heading size | Inherits the heading rhythm |
| Page title | 36–60 px | 1.08 |
| Section heading | 29–38 px | 1.18 |
| Panel and compact heading | 21–30 px | 1.18 |
| Editorial panel heading | 29–54 px | 1.08–1.18 |
| Subheading | 19 px | 1.3 |
| Body and lead | 16 px and 17–19 px | 1.65 |
| Supporting labels and captions | 13–14 px | 1.45–1.65 |

Define type families, weights, fluid sizes, line heights, and tracking in `src/app/globals.css`. Keep display tracking at approximately `-.03em` and give editorial text more space at `-.012em`. Let headings wrap naturally across screen sizes.

Serve local Latin WOFF2 files with `next/font/local` and `display: swap`, using metric-adjusted fallbacks. Preload the Montserrat variable file for the shared shell. Lora upright and italic load where the corresponding style is used. All three files include precomposed and combining Spanish accents, ñ, ü, and opening question and exclamation marks.

The Montserrat subset comes from the supplied variable source in `public/brand/fonts/Montserrat` and is limited to weights 200–700. Lora uses the publisher's v37 Latin WOFF2 files for variable upright weights 400–500 and static italic 400. Both families use their bundled SIL Open Font Licenses. [Lora publisher files](https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400..500;1,400&display=swap)

---

## 4. Color

| Official color | Hex | CSS token | Website use |
| --- | --- | --- | --- |
| Cream | `#FCF1E5` | `--color-cream` | Discovery, calendar, form surfaces and supporting text on Navy Blue |
| Navy Blue | `#1D2E48` | `--color-navy-blue` | Primary text, primary buttons, buying advice chapter and footer |
| Peach | `#EE9879` | `--color-peach` | Lead discovery card, opportunity panel and shipping photo frame |
| Slate Blue | `#4C6A92` | `--color-slate-blue` | Secondary text, interactive borders, focus rings on light surfaces and primary button hover |
| White | `#FFFFFF` | `--color-white` | Navigation, cards, form surfaces and primary text on Navy Blue |
| Coral | `#E87966` | `--color-coral` | Hero photo stage, full-bleed closing and the base for the darker validation tone |
| Light Pink | `#F2C9D7` | `--color-light-pink` | Quick Request, beauty card and purchase process chapter |
| Dusty Pink | `#E8A6B8` | `--color-dusty-pink` | Optional warm accent for future supporting surfaces |
| Burnt Orange | `#D2691E` | `--color-burnt-orange` | Quote form notice border |

Define palette values in `src/app/globals.css`. Map them to semantic tokens for recurring roles such as backgrounds, text, borders, buttons, focus and validation. Tints and interaction states can blend official colors.

Let Cream and White provide breathing room between colored chapters. Use roughly 60% Cream, 30% Navy Blue, and 10% Coral as a guide for future section compositions. The shared accent, on-accent ink, inverse text, and notice border tokens use the approved palette. Pair Navy Blue text and focus indicators with Coral. Use Slate Blue for supporting text on Cream or White.

Target WCAG 2.2 AA. Use at least 4.5:1 for normal text and 3:1 for large text and essential control boundaries. Use White focus indicators on Navy Blue surfaces. Give success, warning, danger and info states semantic roles and pair status colors with visible labels or messages.

---

## 5. Layout Tokens

### Container

```text
max-width: 1280px
```

Suggested horizontal gutters:

```text
small mobile: 16px
large mobile / tablet: 24px
desktop: 32px
```

### Spacing Scale

```text
4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 64 / 80 / 96 / 128
```

Section spacing:

```text
below 40rem: 64px
from 40rem: 80px
from 60rem: 96px
```

### Grid

- Mobile: one primary column.
- Tablet: selective two-column compositions.
- Desktop: conceptual 12-column grid.
- Wide desktop: keep max-width; do not stretch indefinitely.

Implementation breakpoints use the project defaults defined in `ARCHITECTURE.md`.

---

## 6. Surfaces, Borders & Radius

Prefer separation through:

- whitespace;
- typography;
- subtle background differences;
- borders.

Use shadows only when elevation needs explanation.

Radius scale:

```text
sm 6px
md 10px
lg 16px
xl 24px
pill 999px
```

Do not use oversized rounded containers everywhere.

---

## 7. Responsive Homepage Composition

The editorial homepage pairs a centered, white introduction with an overlapping photographic stage and a direct quote action. The published Outcrowd reference still informed the headline proportions, whitespace and use of layered color panels. The remaining chapter compositions are specific to El Puente.

| Chapter | Composition |
| --- | --- |
| Introduction | Centered headline, a short service explanation, two actions, and a Coral collage showing style, self-care, and everyday use through real purchase photos |
| Quick Request | Light Pink panel with one field and a continuation action |
| Services | Full-width Coral panel for assisted purchases, with Cream and Navy Blue treatments for independent shopping and commercial sourcing. Let each photograph keep its original proportions and use native disclosures for the steps. |
| Discovery | One lead photo card, two supporting cards and a strip of retailer links for browsing |
| Immediate delivery | Coral introduction and a product carousel with a Cream editorial panel and warm photo frames. Keep the availability notice above the selection and preserve the product-only crops from campaign art. Use thumbnail links, previous and next buttons, and native swipe and scroll snapping. Smooth adjacent movement follows the reduced-motion preference. |
| Buying advice | Full-width Navy Blue chapter with a headline and a ruled list |
| Opportunities and calendar | One asymmetric seasonal spread with a selectable local photograph and a buying tip. Technology guidance and the quote action follow the spread. |
| Process and benefits | Light Pink process rail, a White confidence panel with authentic order photography and a link to the policies, and a Coral referral panel with both rewards visible. Native disclosure keeps the qualifying terms within reach. |
| About and shipping | A brand story beside two full-frame worktable and packing photos, followed by labeled social channels and shipping status. The tablet in `worktable.webp` shows an empty sheet. |
| Closing and footer | Full-bleed Coral quote action followed by a shared Navy Blue footer with grouped navigation, contact and copyright |

At narrow widths, keep the chapters in a single reading column. Desktop gives the discovery grid asymmetric proportions and uses a horizontal step rail. Keep typography and focus readable at every breakpoint.

On `/politicas`, use a Coral introduction with a visible contact action. Give readers a jump list of categories and native disclosure controls for each policy. On wider screens the category list sits alongside the policy text.

---

## 8. Mobile UX Constraints

Homepage preview limits:

```text
Explore: 3–4
Opportunities: 1 featured + max 2 secondary
Calendar: 1 primary + max 2 upcoming
Guides: 1 featured + max 2 secondary
```

Quick Request:

```text
Question
→ one input
→ helper text
→ Continue Request
```

The input accepts a link or short description.

Sticky header is optional; do not make it a dependency.

---

## 9. Header & Navigation

Use a centered floating island in translucent Cream and White, with a thin border, shallow shadow, and blur where supported. Preserve the original mark, Montserrat labels, and Navy Blue quotation action. The island retains its place in the page flow while its surface retracts on sustained downward scrolling and returns on upward scrolling. Keyboard focus and an open mobile disclosure keep the island visible. Reserve clearance above anchor and focus targets, and apply scroll state changes instantly for reduced motion.

### Mobile

```text
[Logo / wordmark]                [Menu]
```

Menu:

- single-level;
- easy to dismiss;
- keyboard accessible;
- primary request action visually distinct.

At tablet widths, show the quotation action alongside the menu. Highlight the current section or page with a Cream pill and the bridge underline.

### Desktop

```text
Logo + navigation + Request a Product
```

The desktop header includes Services and the main discovery and trust waypoints. Additional landing anchors are available in the single-level mobile menu and the grouped footer.

---

## 10. Buttons & Links

### Button Hierarchy

```text
Primary   → transactional / strongest next action
Secondary → supporting action
Tertiary  → text/link action
```

Default button minimum height:

```text
48px
```

Minimum interactive target:

```text
44 × 44px
```

Buttons require:

- default;
- hover where applicable;
- focus-visible;
- active;
- disabled;
- loading when relevant.

Do not use pill buttons universally.

---

## 11. Form Controls

Default minimum control height:

```text
48px
```

Inputs must provide:

- visible label;
- optional/required clarity;
- helper text when useful;
- error association;
- focus state;
- disabled state;
- autofill-safe readability.

Textarea grows vertically.

Do not use placeholder text as the only label.

### Validation

Errors must:

- explain what is wrong;
- appear near the field;
- use text plus visual state;
- preserve user input.

### Submission

Loading:
- prevent duplicates;
- preserve data;
- communicate progress.

Success:
- confirm receipt;
- explain next step.

Failure:
- preserve recoverable data;
- offer retry or official contact.

---

## 12. Component Patterns

Approved implementation patterns:

1. Header / mobile navigation
2. Footer
3. Button
4. Text link
5. Section heading
6. Quick request entry
7. Input / textarea / select / checkbox / radio
8. Store discovery item
9. Product/recommendation item
10. Opportunity feature
11. Shopping-event item
12. Shipping-box panel
13. Process step
14. Guide preview
15. Status badge
16. Information/trust callout
17. Empty/loading/error/success state

Create new patterns only when real content cannot be expressed cleanly with these.

---

## 13. Card Usage

Cards are appropriate when a content object benefits from a clear boundary.

Use selectively for:

- shipping boxes;
- opportunities;
- products;
- stores;
- guides.

Do not wrap plain editorial text in cards by default.

Avoid equal-card grids when one item should have editorial priority.

---

## 14. Opportunity Pattern

Hierarchy:

```text
Visual
Retailer/context
Title
Why it matters
Reference price / timing if relevant
Verification context
Primary action
```

Homepage:

```text
Featured opportunity
+
up to 2 secondary opportunities
```

Avoid marketplace-style equal grids.

---

## 15. Shipping Box Pattern

Priority:

```text
Status
Deadline
Estimated Shipping Date
Relevant Note
Action
```

Use a contained surface because these values belong to one operational object.

No fake countdowns.

---

## 16. Process Pattern

How It Works:

```text
01 Find Something
02 Get a Quote
03 Confirm Purchase
04 El Puente Imports It
05 Receive It
```

Mobile: connected vertical sequence.  
Desktop: horizontal sequence when space allows.

Keep copy concise.

---

## 17. Imagery

Priority:

1. official product imagery when appropriate;
2. real El Puente imagery;
3. relevant editorial photography;
4. high-quality supporting imagery.

Avoid generic stock imagery when real/product imagery communicates better.

Use consistent crops within repeated content.

Do not apply misleading product edits.

The landing uses the supplied open box, full box and personal care photos as editorial evidence. Reuse local product and seasonal images, publish sized WebP derivatives, and keep their originals in the asset library. Keep captions outside the photos so the products and text stay legible.

### Text Over Images

Avoid placing essential text over busy imagery.

If text overlays are used:

- ensure strong contrast;
- keep copy short;
- use a stable readable area.

---

## 18. Retailer Logos

Retailer logos are third-party brand identifiers, not UI icons.

Rules:

- use official assets where practical;
- prefer SVG;
- preserve proportions and clear space;
- never stretch, redraw, distort, or arbitrarily recolor;
- use approved official variants for dark/light backgrounds;
- do not create unofficial monochrome variants;
- normalize visual weight through container sizing, not logo editing;
- do not imply partnership or endorsement;
- fallback to retailer name in text if no suitable asset exists.

Suggested assets:

```text
public/retailers/logos/
├── amazon.svg
├── sephora.svg
├── nike.svg
└── ...
```

---

## 19. Iconography

Primary UI icon library:

> **Lucide**

Use Lucide for standard UI actions such as:

- menu;
- search;
- arrow/chevron;
- external link;
- calendar;
- package;
- truck;
- clock;
- check;
- alert/info;
- close;
- upload.

Rules:

- use one general-purpose icon system;
- preserve consistent stroke style;
- icons support labels when meaning could be unclear;
- icon-only controls require accessible names;
- decorative icons should be hidden from assistive technology;
- do not mix random SVG icon sets;
- retailer logos are not UI icons.

Do not store Lucide icons manually in `public/`.

Custom brand-specific icons, if truly needed:

```text
public/icons/custom/
```

---

## 20. Motion

| Pattern | Behavior |
| --- | --- |
| Links | Draw a low coral arch from left to right in 240 ms on navigation, footer and secondary actions. Keep editorial links underlined at rest. Nudge directional icons toward their destination and use a darker stroke on Peach. Keyboard focus displays the same cue alongside an independent focus outline. |
| Controls | Give primary buttons 150 ms feedback with a 1 px lift and press. Open the native mobile disclosure over the page in 240 ms and rotate the menu icon into its new state. The referral chevron turns as the native disclosure opens. |
| Entrances | Settle the italic hero line and photographs over 420 ms. Lead with the center photo and use 50 ms offsets for its neighbors. A shared Intersection Observer starts selected chapter entrances near the viewport edge. Discovery cards and process steps stagger where they share a row. The process rail draws in the reading direction. |
| Photography | Settle the shipping photos in sequence. Zoom discovery photos to 104% inside their frame on pointer hover or keyboard focus. Give a newly selected seasonal photo a small settle inside its fixed frame. |

Define durations, distances and easing in `src/app/globals.css`. Use a quick settling curve for arrivals and a softer curve for state changes. Keep text legible throughout and move frames, icons and strokes within their existing layout. Animations play once per scroll target. Touch users can access all controls and content directly.

Honor `prefers-reduced-motion` with instant section navigation and state changes. Keep focus indicators, link decoration and selected states visible. If JavaScript or Intersection Observer is unavailable, keep all homepage content in its normal position. Native links, season selection and disclosures remain usable.

---

## 21. Status, Price & Date Design

### Status

Always combine text with visual treatment.

Examples:

```text
Open
Upcoming
Closed
In Transit
Delivered
```

### Price

Suggested hierarchy:

```text
Product
Why it matters
Reference price
Verification context
Action
```

Reference retailer price must not appear to be the final El Puente quote.

### Date

Use explicit labels and readable date formats.

Clearly distinguish:

```text
Estimated
Confirmed
```

Deadlines may receive stronger emphasis when real.

---

## 22. Accessibility

Target:

> **WCAG 2.2 AA**

Require:

- adequate contrast;
- visible focus;
- keyboard navigation;
- logical headings/landmarks;
- persistent labels;
- error associations;
- alt-text decisions;
- accessible names;
- minimum practical touch targets;
- reduced-motion support;
- no color-only meaning.

Premium styling must not reduce legibility.

---

## 23. Development Asset Structure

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

Source fonts and their OFL licenses live in `public/brand/fonts/`. The optimized subsets served by Next.js live in `src/app/fonts/`.

---

## 24. Brand Inputs Still Needed

These do **not** block frontend structure:

- final logo files/variants;
- final homepage imagery.

They **must** be resolved before final visual QA/launch.

---

## 25. Code-First Design Handoff

The project no longer requires Stitch as a mandatory gate.

Approved workflow:

```text
WEBSITE.md + DESIGN.md
→ Antigravity mobile implementation
→ responsive desktop expansion
→ visual refinement in code
→ accessibility/design QA
→ optional Stitch exploration only if useful
```

Stitch may still be used for inspiration or alternatives, but it must not silently redefine approved hierarchy or design rules.

---

## 26. Design QA

Before a UI task is complete, verify:

### Hierarchy
- primary message obvious;
- primary action obvious;
- metadata secondary.

### Consistency
- tokens reused;
- typography/spacing consistent;
- new patterns justified.

### Responsive
- small-mobile usable;
- no overflow;
- desktop improves composition rather than scaling blindly.

### Accessibility
- contrast;
- focus;
- keyboard;
- labels;
- touch targets;
- motion preferences.

### Content Integrity
- dates/status clear;
- reference prices correctly labeled;
- no unsupported implication.

---

## 27. Anti-Patterns

Avoid:

- glassmorphism;
- neon/decorative gradients;
- blobs;
- excessive blur/glow;
- unnecessary 3D;
- oversized pills everywhere;
- cards everywhere;
- dense marketplace grids;
- generic AI-startup aesthetics;
- excessive badges/icons;
- busy text-over-image;
- fake urgency;
- dark patterns;
- arbitrary spacing/radius/shadow values.

---

## 28. Design Decisions

| Decision | Status |
| --- | --- |
| Montserrat primary typeface | Approved |
| Montserrat weights 400/500/600/700 | Approved |
| Montserrat for the interface and Lora for editorial typography | Approved |
| Minimalist premium editorial direction | Approved |
| Mobile-first | Approved |
| WCAG 2.2 AA target | Approved |
| Official El Puente palette in section 4 | Approved |
| 1280px max container | Approved |
| Spacing scale defined above | Approved |
| Button/control sizing defined above | Approved |
| Lucide icon library | Approved |
| Retailer-logo handling defined above | Approved |
| Homepage mobile composition | Approved |
| Homepage desktop adaptation | Approved |
| Core component patterns | Approved |
| Form-state requirements | Approved |
| Code-first design refinement; Stitch optional | Approved |
| Final logo variants and homepage imagery | Required before final launch QA |

---

## 29. Guiding Statement

> **El Puente Web should feel like a curated gateway to the U.S. market, not a crowded store.**
