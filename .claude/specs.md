# Project Specs — Obsidian

## Purpose

A pixel-perfect marketing landing page replicating the AuthKit website (by WorkOS), rebranded as **Obsidian**. The goal is to demonstrate a polished dark-theme SaaS product landing page with an authentication-focused design.

---

## User Requirements

- Replicate the original reference design at pixel level (~2–3px tolerance)
- Use React (Vite) + Tailwind CSS v3
- All content is static — no backend, no real auth, no routing
- Single-page layout with multiple themed sections
- Dark theme only; no light mode toggle behavior (UI element is decorative)

---

## File Structure

```
Obsidian/
├── index.html                  # Entry HTML; loads Inter font via Google Fonts
├── package.json                # name: "obsidian", scripts: dev/build/preview/lint
├── vite.config.js
├── tailwind.config.js          # Extends with custom color tokens
├── postcss.config.js
├── screenshot.mjs              # Puppeteer full-page screenshot utility
├── src/
│   ├── main.jsx                # React root, mounts <App />
│   ├── index.css               # Tailwind directives + global resets + utility classes
│   ├── App.jsx                 # Root layout: stacks all sections vertically
│   └── components/
│       ├── Navbar.jsx          # Fixed top bar
│       ├── Hero.jsx            # Hero section with overlapping login card cluster
│       ├── LoginCard.jsx       # Reusable login card (center variant used in Hero)
│       ├── ModeToggle.jsx      # Decorative light/dark pill
│       ├── FeatureGrid.jsx     # 3×2 icon grid of auth features
│       ├── FlexibilitySection.jsx  # Architecture diagram section
│       └── BrandSection.jsx    # Brand customization preview section
└── .claude/
    ├── CLAUDE.md
    ├── specs.md                # This file
    ├── rules/
    │   └── website-design-replication.md
    └── agents/
        └── evaluator.md
```

---

## Design Philosophy

| Token | Value |
|---|---|
| Background | `#080B12` |
| Surface (cards) | `#0F1117` |
| Card dark | `#0D1019` / `#13161E` |
| Border subtle | `rgba(255,255,255,0.07–0.1)` |
| Purple accent | `#7C3AED` / gradient `#4f46e5→#7c3aed` |
| Text primary | `#ffffff` |
| Text muted | `rgba(255,255,255,0.35–0.55)` |
| Font | Inter (Google Fonts), weights 300–900 |
| Radius | `rounded-xl` (12px) / `rounded-2xl` (16px) |

Global glow effects are radial gradients applied via CSS utility classes (`.hero-glow`, `.arch-glow`, `.glow-purple`, `.card-glow`) defined in `index.css`.

---

## Feature Overview & Implementation Logic

### Navbar (`Navbar.jsx`)
- Fixed, full-width, `z-50`
- Glassmorphism background: `rgba(8,11,18,0.85)` + `backdropFilter: blur(12px)`
- Three elements: brand name left, code `</>` icon center, "Get started" button right
- No navigation behavior; all elements are static

### Hero (`Hero.jsx`)
- Three overlapping login card mockups (left, center, right)
- Center card: absolute-positioned, `translateX(-50%)`, `zIndex: 10`
- Left/right cards: `rotate(±5deg)`, `opacity: 0.7`, `zIndex: 1`, fixed pixel positions
- Purple radial gradient glow behind the title via inline `style`
- `LoginCard` component reused for center card with `variant="center"`

### LoginCard (`LoginCard.jsx`)
Props:
```ts
{
  title: string        // default: 'Sign in to SuperApp'
  variant: 'center'    // controls width (320px) and shadow strength
}
```
- Email input is `readOnly` — purely decorative
- Renders: logo avatar, email field, Continue button, OR divider, Google + Microsoft OAuth buttons, Sign up link
- Google SVG icon uses official brand path data with correct fill colors
- Microsoft icon is a 2×2 grid SVG

### ModeToggle (`ModeToggle.jsx`)
- Decorative only — no state, no click handler
- Sun icon highlighted (active state simulated), moon icon dimmed
- Pill container: `#0F1117` background, `border: 1px solid rgba(255,255,255,0.1)`

### FeatureGrid (`FeatureGrid.jsx`)
- Data array of 6 features: `{ label: string, icon: JSX.Element }`
- Features: Single Sign-On, Password, Multi-Factor Auth, Social Login, RBAC, Magic Auth
- Rendered as `grid grid-cols-3 gap-3`, max-width 340px
- Each cell: dark card `#0F1117` + border + icon (SVG via stroke, `currentColor`) + label

### FlexibilitySection (`FlexibilitySection.jsx`)
- `ArchNode` subcomponent: `{ label, isCenter? }` — renders icon box + label
- Center node (WorkOS): purple gradient background + glow box-shadow
- Tree connector lines built from absolutely-positioned `div` elements (1px, `rgba(255,255,255,0.1)`)
- Layout (top-down):
  1. Top row: AuthKit + User Management (gap: 60px)
  2. T-connector: two vertical lines → horizontal bar (width: 152px)
  3. Vertical line down
  4. Center node (WorkOS)
  5. Vertical line down
  6. Inverted T-connector (width: 270px, three drops)
  7. Bottom row: Your Application + Your Database + Events API (gap: 40px)

### BrandSection (`BrandSection.jsx`)
- Outer browser chrome frame: dark `#0A0D14`, three dot window controls (`rgba(255,255,255,0.12)`)
- `CustomizableLoginPreview` inner component contains:
  - Left sidebar (width: 160px): "Styled" badge, 4 color swatches (red/orange/blue/green), mock Radius + Scaling sliders
  - Center: mini login form with purple Continue button (`#7C3AED`)
  - Right panel (width: 130px): logo image placeholder + "Login text" label
- Corner dots (decorative) at all four corners of the inner preview

---

## APIs Used

| API | Purpose |
|---|---|
| Google Fonts (CDN) | Loads Inter font in `index.html` |
| Tailwind CSS (npm) | Utility-class styling |
| Puppeteer (npm) | `screenshot.mjs` — takes full-page screenshots for design comparison |
| Vite (npm) | Dev server + bundler |

No external runtime APIs. No fetch calls. No authentication. Fully static.

---

## Data Types

```ts
// FeatureGrid
type Feature = {
  label: string
  icon: JSX.Element
}

// LoginCard props
type LoginCardProps = {
  title?: string
  variant?: 'center'
}

// ArchNode props
type ArchNodeProps = {
  label: string
  isCenter?: boolean
}

// BrandSection color swatches
type Swatch = string // hex color string, e.g. '#E74C3C'
```

---

## Dev Commands

```bash
npm run dev       # Start Vite dev server at http://localhost:5173
npm run build     # Production build → dist/
npm run preview   # Preview production build
node screenshot.mjs  # Take full-page Puppeteer screenshot → screenshot-full.png
```
