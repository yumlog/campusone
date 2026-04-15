# Design System Inspired by JINRO Soju

## 1. Visual Theme & Atmosphere

The JINRO Soju design system is defined by a bold, high-contrast aesthetic rooted in Korean premium spirit culture — a collision of deep darkness and electric vibrancy. The dominant canvas is near-black (`#121212`), evoking the refined nocturnal atmosphere of Korean nightlife and soju bars, while sudden bursts of golden mustard yellow (`#C8A800` inferred from the background tone), acid green (`#99ED47`), and clean white create moments of visual drama and energy. The system switches fluidly between a warm golden-background editorial mode (seen in the age-gate overlay for product pages) and a sleek all-dark mode, giving the brand two distinct but harmonious expressions. Typography is aggressive and condensed — massive 128px headlines at weight 900 shout with confidence, while pill-shaped buttons with fully rounded borders and generously padded containers communicate approachability within a premium package. The overall mood is urban, youthful, and celebratory, referencing both the global streetwear aesthetic and the precision of Korean design sensibility.

**Key Characteristics:**
- **Dark-first palette** with near-black backgrounds dominating the primary digital experience
- **High-contrast white text** on dark surfaces as the default readable state
- **Dual-mode theming** — rich golden-yellow editorial overlay and all-dark immersive mode
- **Massive display typography** at extreme weights (900) for maximum visual impact
- **Pill-shaped and fully circular buttons** with `border-radius: 50%` or `200px` for soft premium feel
- **Bold card containers** with `32px` radius and generous `40px` internal padding
- **Sparse use of color accents** — lime green and coral-red punctuate an otherwise monochromatic layout
- **Clean, structured layout** with a clear typographic hierarchy and ample whitespace

---

## 2. Color Palette & Roles

### Primary
- **JINRO Black** (`#121212`): Primary background, card backgrounds, navbar, overlays, modal surfaces — the dominant canvas color used across all major UI surfaces
- **JINRO White** (`#FFFFFF`): Primary text on dark surfaces, fill for solid pill buttons (YES/CTA variant), icon fills

### Accent Colors
- **Acid Lime** (`#99ED47`): High-energy accent for highlights, active states, promo tags, and featured section markers; used sparingly for maximum visual pop
- **Coral Red** (`#FF6A6F`): Product-category cards (fruity/strawberry tones), featured product highlights, error-adjacent emotional states
- **Hot Pink** (`#E01770`): Deep accent for vibrant product family cards (e.g. berry/plum), secondary CTAs in promotional contexts
- **Soft Pink** (`#F082B2`): Lighter product accent, used for peach/strawberry flavor categorization in cards
- **Sky Blue** (`#28ADE3`): Cool accent for product family variants (e.g. Fresh/original); informational highlights
- **Royal Blue** (`#007FDD`): Secondary informational color, product variant badges, link decoration in light contexts

### Interactive
- **Default Link Blue** (`#0000EE`): Default hyperlink color in body copy and icon-adjacent navigation links; used 82 times — represents the browser-default unvisited link state preserved intentionally
- **CTA White Fill** (`#FFFFFF`): Background for primary YES/confirm pill button
- **CTA Dark Fill** (`#121212`): Background for secondary/outlined pill button (NO variant), bordered with white

### Neutral Scale
- **Dark Charcoal** (`#222222`): Slightly elevated surface above pure black; card hover states, dark dividers
- **Mid Charcoal** (`#2C2C2C`): Subtle card variants, secondary surface backgrounds, dark tooltip fills
- **Medium Grey** (`#7A7A7A`): Placeholder text, disabled states, meta text, secondary captions
- **Light Grey** (`#C2C2C2`): Card background in neutral/default state, border strokes, inactive tab indicators
- **Pale Grey** (`#DDDDDD`): Navigation bar background, bottom rule dividers, very light surface separators
- **Off-White Cream** (`#FEFFF0`): Warm tinted background for editorial/age-gate overlay contexts; conveys warmth without full white

### Surface & Borders
- **Modal Surface** (`#121212`): Age-gate dialog background, `border-radius: 40px`
- **Card Neutral** (`#C2C2C2`): Default light card background variant
- **Nav Background** (`#DDDDDD`): Top navigation bar background in light mode contexts
- **Transparent** (`#FFF0`): Used for ghost/invisible overlays and transparent button backgrounds

### Semantic / Status
- **Success Green** (`#12DF49`): Success confirmations, positive status indicators, active state fills
- **Warning Amber** (`#FFD935`): Warning banners, advisory notices, age-gate adjacent cautionary text
- **Warning Amber Alt** (`#FFD633`): Near-identical warning companion, used for gradient or fallback warning states
- **Error Red** (`#F23045`): Form validation errors, destructive action warnings, critical alert states

### Shadow Colors
- **Button Halo** (`rgba(0, 0, 0, 0.15)`): Applied as `0px 0px 0px 16px` ring shadow on the large circular CTA button, creating a glowing halo effect

---

## 3. Typography Rules

### Font Family
- **Primary:** `'Poppins', sans-serif` — used for all display text, headings, CTA buttons, and branded copy. Loaded via Google Fonts.
- **Secondary / Fallback:** `'Arial', Helvetica, sans-serif` — used in utility buttons and navigation elements where Poppins is not explicitly applied; system-safe fallback.
- **Full Stack:** `'Poppins', 'Arial', Helvetica, sans-serif`

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|---|---|---|---|---|---|---|
| **Display / Hero** | Poppins | 128px | 900 | 110px (86%) | `-2px` | All-caps hero headlines; `text-transform: uppercase` |
| **H1 / Section Title** | Poppins | 72px | 800 | 76px | `-1px` | Major section openers; still uppercase |
| **H2 / Sub-Section** | Poppins | 56px | 800 | 60px | `-0.5px` | Product category headers |
| **H3 / Card Title** | Poppins | 40px | 800 | 38px (96%) | `0px` | Card headlines; matches extracted h6 role |
| **H4 / Feature Label** | Poppins | 28px | 700 | 32px | `0px` | Feature callouts, nav labels |
| **Body / Primary** | Poppins | 20px | 500 | 28px (140%) | `0px` | Main body copy, modal supporting text |
| **Button / CTA** | Poppins | 18px | 700 | 20px | `0.5px` | Pill button labels; `text-transform: uppercase` |
| **Large Circular CTA** | Poppins | 24px | 700 | 24px | `0px` | Large 140px circular button variant |
| **Link / Nav Item** | Poppins | 18px | 700 | 20px | `0px` | Navigation pill links |
| **Caption / Label** | Poppins | 14px | 600 | 17px | `0.2px` | Badges, metadata, span labels |
| **Utility / Small** | Arial | 14px | 400 | 20px | `0px` | Utility buttons, footer fine print |
| **Code / Mono** | `'Courier New', monospace` | 14px | 400 | 20px | `0px` | Code snippets if applicable |

### Principles
- **Uppercase first:** All major headings and button labels use `text-transform: uppercase` to maintain JINRO's bold brand voice
- **Extreme weight contrast:** Move from 900 (display) to 500 (body) to create clear visual hierarchy without relying on color alone
- **Tight leading at large sizes:** Line height drops below 100% for display sizes (128px type at 110px line height) — this is intentional and brand-defining
- **Poppins everywhere it counts:** Only use Arial as a system fallback; Poppins must be loaded for all branded UI surfaces
- **No italic usage:** The system maintains upright roman type only; italics are not part of the JINRO voice
- **Generous body spacing:** Body text at 140% line height ensures readability at 20px in content-rich sections

---

## 4. Component Stylings

### Buttons

#### Primary CTA — Pill (YES / Confirm / White Fill)
- `background-color: #FFFFFF`
- `color: #121212`
- `font-family: 'Poppins', sans-serif`
- `font-size: 18px`
- `font-weight: 700`
- `line-height: 20px`
- `text-transform: uppercase`
- `letter-spacing: 0.5px`
- `padding: 0px 32px`
- `height: 56px`
- `border-radius: 200px`
- `border: none`
- `cursor: pointer`
- Hover: `background-color: #DDDDDD`, `color: #121212`, `transition: background-color 0.2s ease`

#### Secondary CTA — Pill (NO / Outlined / Dark Fill)
- `background-color: #121212`
- `color: #FFFFFF`
- `font-family: 'Poppins', sans-serif`
- `font-size: 18px`
- `font-weight: 700`
- `line-height: 20px`
- `text-transform: uppercase`
- `letter-spacing: 0.5px`
- `padding: 0px 32px`
- `height: 56px`
- `border-radius: 200px`
- `border: 1px solid #FFFFFF`
- `cursor: pointer`
- Hover: `background-color: #2C2C2C`, `border-color: #C2C2C2`, `transition: background-color 0.2s ease`

#### Ghost / Circular Hero CTA
- `background-color: #121212`
- `color: #FFFFFF`
- `font-family: 'Poppins', sans-serif`
- `font-size: 24px`
- `font-weight: 700`
- `line-height: 24px`
- `text-transform: uppercase`
- `height: 140px`
- `width: 140px`
- `border-radius: 50%`
- `border: none`
- `box-shadow: rgba(0, 0, 0, 0.15) 0px 0px 0px 16px`
- `cursor: pointer`
- Hover: `background-color: #222222`, `box-shadow: rgba(0, 0, 0, 0.25) 0px 0px 0px 20px`, `transition: all 0.25s ease`

#### Utility / Icon Button (Transparent)
- `background-color: transparent`
- `color: #FFFFFF`
- `font-family: 'Arial', sans-serif`
- `font-size: 14px`
- `font-weight: 400`
- `line-height: 20px`
- `height: 56px`
- `width: 56px`
- `border-radius: 0px`
- `border: none`
- `box-shadow: none`
- `padding: 0`
- `cursor: pointer`
- Hover: `color: #99ED47`, `transition: color 0.2s ease`

### Cards & Containers

#### Card — Dark (Primary)
- `background-color: #121212`
- `color: #FFFFFF`
- `font-family: 'Arial', sans-serif`
- `font-size: 14px`
- `font-weight: 400`
- `line-height: 20px`
- `padding: 40px`
- `border-radius: 32px`
- `border: none`
- `box-shadow: none`
- `width: 650px`
- `min-height: 382px`
- Hover: `background-color: #222222`, `transition: background-color 0.25s ease`

#### Card — Neutral Grey
- `background-color: #C2C2C2`
- `color: #FFFFFF`
- `padding: 40px`
- `border-radius: 32px`
- `border: none`
- `box-shadow: none`
- `width: 650px`
- `min-height: 382px`
- Hover: `background-color: #DDDDDD`

#### Card — Accent Coral (Product/Flavor)
- `background-color: #FF6A6F`
- `color: #FFFFFF`
- `padding: 40px`
- `border-radius: 32px`
- `border: none`
- `box-shadow: none`
- `width: 650px`
- `min-height: 382px`
- Hover: `filter: brightness(1.08)`, `transition: filter 0.2s ease`

#### Modal / Age-Gate Overlay Container
- `background-color: #121212`
- `color: #FFFFFF`
- `border-radius: 40px`
- `padding: 52px 56px`
- `max-width: 580px`
- `width: 100%`
- `text-align: center`
- `box-shadow: 0px 24px 80px rgba(0, 0, 0, 0.6)`
- `display: flex`
- `flex-direction: column`
- `align-items: center`
- `gap: 24px`

#### Modal Backdrop
- `background-color: rgba(196, 168, 0, 0.85)` — golden-tinted semi-transparent overlay (matches the mustard yellow page background visible behind the modal)
- `backdrop-filter: blur(8px)`

### Inputs & Forms

#### Text Input — Default
- `background-color: #2C2C2C`
- `color: #FFFFFF`
- `font-family: 'Poppins', sans-serif`
- `font-size: 16px`
- `font-weight: 500`
- `line-height: 24px`
- `padding: 16px 20px`
- `height: 56px`
- `border-radius: 12px`
- `border: 1px solid #7A7A7A`
- `outline: none`
- `width: 100%`
- Focus: `border-color: #FFFFFF`, `box-shadow: 0 0 0 2px rgba(255,255,255,0.15)`
- Placeholder: `color: #7A7A7A`

#### Text Input — Error
- `border-color: #F23045`
- Focus: `box-shadow: 0 0 0 2px rgba(242, 48, 69, 0.25)`

#### Text Input — Success
- `border-color: #12DF49`
- Focus: `box-shadow: 0 0 0 2px rgba(18, 223, 73, 0.2)`

#### Label
- `font-family: 'Poppins', sans-serif`
- `font-size: 14px`
- `font-weight: 600`
- `line-height: 17px`
- `color: #C2C2C2`
- `letter-spacing: 0.2px`
- `margin-bottom: 8px`
- `text-transform: uppercase`

#### Helper / Error Text
- `font-size: 14px`
- `font-weight: 500`
- `color: #F23045` (error) / `#12DF49` (success) / `#7A7A7A` (hint)
- `margin-top: 4px`
- `line-height: 20px`

### Navigation

#### Top Navigation Bar
- `background-color: #DDDDDD`
- `color: #121212`
- `font-family: 'Arial', sans-serif`
- `font-size: 14px`
- `font-weight: 400`
- `line-height: 20px`
- `height: 56px`
- `padding: 0 40px`
- `display: flex`
- `align-items: center`
- `justify-content: space-between`
- `border-radius: 0`
- `border-bottom: 1px solid #C2C2C2`

#### Nav Link — Default
- `color: #121212`
- `font-family: 'Poppins', sans-serif`
- `font-size: 14px`
- `font-weight: 600`
- `text-decoration: none`
- `padding: 0 12px`
- Hover: `color: #121212`, `text-decoration: underline`

#### Nav Link — Dark Mode
- `color: #FFFFFF`
- Hover: `color: #99ED47`

#### Nav CTA Pill (Shop / Order Now)
- Inherits **Primary CTA Pill** styles
- `height: 40px`
- `font-size: 14px`
- `padding: 0 20px`

### Badges

#### Standard Badge
- `background-color: #99ED47`
- `color: #121212`
- `font-family: 'Poppins', sans-serif`
- `font-size: 12px`
- `font-weight: 700`
- `line-height: 16px`
- `letter-spacing: 0.5px`
- `text-transform: uppercase`
- `padding: 4px 12px`
- `border-radius: 12px`
- `display: inline-flex`
- `align-items: center`

#### Dark Badge
- `background-color: #2C2C2C`
- `color: #FFFFFF`
- Same size/padding as Standard Badge

---

## 5. Layout Principles

### Spacing System
Base unit: **4px**

| Token | Value | Usage Context |
|---|---|---|
| `space-1` | `4px` | Micro gaps, icon margins, tight inline spacing |
| `space-2` | `8px` | Badge internal padding, form element gaps |
| `space-3` | `12px` | Nav link horizontal padding, badge radius reference |
| `space-4` | `16px` | Standard internal padding, input horizontal padding |
| `space-5` | `20px` | Navigation padding, form field spacing |
| `space-6` | `24px` | Card gap between elements, modal child spacing |
| `space-8` | `32px` | Button horizontal padding, section sub-gaps |
| `space-10` | `40px` | Card internal padding, major component padding |
| `space-12` | `48px` | Section top/bottom padding on mobile |
| `space-13` | `52px` | Modal vertical padding |
| `space-14` | `56px` | Modal/button height, section divider spacing |
| `space-20` | `80px` | Major section vertical padding on desktop |

### Grid & Container
- **Max container width:** `1320px`
- **Gutter width:** `40px` on desktop, `20px` on tablet, `16px` on mobile
- **Column count:** 12 columns desktop, 8 columns tablet, 4 columns mobile
- **Card grid:** 2-column desktop (`650px` per card + gutter), 1-column mobile
- **Section pattern:** Full-width background color sections with inner max-width container centered with `margin: 0 auto`
- **Hero sections:** Full viewport height (`100vh`) with content centered vertically and horizontally
- **Age-gate modal:** Centered in viewport using `position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%)`

### Whitespace Philosophy
JINRO's layout breathes through bold negative space — large padding values (`80px` vertical on desktop sections) ensure content doesn't feel crowded despite the heavy typography. The dark canvas absorbs white space naturally, making generous gaps between sections feel intentional and luxurious rather than empty. Cards use consistent `40px` internal padding so content always has room to breathe against the rounded corners.

### Border Radius Scale
| Token | Value | Used On |
|---|---|---|
| `radius-sm` | `12px` | Badges, chips, form inputs, small tags |
| `radius-md` | `24px` | Image containers, media thumbnails |
| `radius-lg` | `32px` | Cards, content panels, container blocks |
| `radius-xl` | `40px` | Modals, dialog overlays, age-gate |
| `radius-pill` | `200px` | Navigation links, CTA buttons, pill buttons |
| `radius-circle` | `50%` | Large circular CTA buttons, avatar images |

---

## 6. Depth & Elevation

The JINRO system uses a restrained shadow language. On a near-black canvas, traditional drop shadows are largely invisible, so elevation is instead communicated through surface color differences (darker vs. slightly lighter neutrals) and a signature technique: the **halo ring shadow** — a large-radius `0px 0px 0px Xpx` box-shadow that creates a glowing ring effect around circular buttons, borrowing from neon signage culture. Only the foreground modal uses a deep ambient shadow against the golden background.

| Level | Treatment | Use |
|---|---|---|
| 0 — Flat | No shadow; `box-shadow: none` | Cards on dark background, base surfaces |
| 1 — Raised | `box-shadow: 0px 4px 16px rgba(0, 0, 0, 0.25)` | Slightly elevated UI cards in light sections |
| 2 — Overlay | `box-shadow: 0px 12px 40px rgba(0, 0, 0, 0.4)` | Dropdown menus, tooltips, floating panels |
| 3 — Modal | `box-shadow: 0px 24px 80px rgba(0, 0, 0, 0.6)` | Age-gate dialog, full modal overlays |
| Halo Ring | `box-shadow: rgba(0, 0, 0, 0.15) 0px 0px 0px 16px` | Large circular CTA button glow ring |
| Halo Ring Hover | `box-shadow: rgba(0, 0, 0, 0.25) 0px 0px 0px 20px` | Expanded ring on circular button hover |

---

## 7. Do's and Don'ts

### Do
- **Use `#121212` as the default page background** — never true `#000000`; the softer near-black preserves JINRO's warmth
- **Apply `text-transform: uppercase`** to all display headings and button labels to maintain the brand's authoritative voice
- **Use `border-radius: 200px` or `50%`** for all buttons — the pill and circle shape is non-negotiable for JINRO UI
- **Maintain minimum `40px` internal card padding** so content never butts up against rounded card edges
- **Load Poppins at weights 500, 700, and 800/900** — all three weights are essential for the typographic hierarchy
- **Use the halo ring shadow (`0px 0px 0px 16px rgba(0,0,0,0.15)`)** exclusively on large circular CTA buttons
- **Keep accent colors (`#99ED47`, `#FF6A6F`) as highlights** — they should appear on no more than 10–15% of any given screen
- **Use `#FEFFF0`** as the warm off-white background for editorial, age-gate, or overlay page backgrounds to evoke warmth
- **Apply `border: 1px solid #FFFFFF`** on the outlined pill button (NO variant) when placed on dark backgrounds for clear affordance
- **Use 24px gap between child elements** inside modal and card containers consistently

### Don't
- **Don't use Poppins at weight 400** for branded UI — weights below 500 undermine JINRO's bold visual identity
- **Don't use box shadows for card elevation** on dark backgrounds — they're invisible; use surface color steps instead
- **Don't apply rounded corners to navigation bars** — nav is always flush/full-width with `border-radius: 0`
- **Don't place `#99ED47` text on `#FFFFFF` backgrounds** — insufficient contrast; use it only on dark surfaces
- **Don't shrink the modal border radius** below `40px` — smaller radii lose the premium softness of the age-gate design
- **Don't use italic type** anywhere in the system — JINRO's typography is exclusively upright
- **Don't mix Arial and Poppins** in the same visible text block — use Poppins for all user-facing copy; Arial is strictly a system fallback
- **Don't use the golden background (`#C8A800` region)** outside of the editorial/age-gate context — it belongs to overlay experiences, not primary UI
- **Don't reduce button height below 56px** — interactive targets must remain large enough for touch and accessibility
- **Don't place colored accent cards** (coral, pink) without sufficient surrounding dark space — they need breathing room against `#121212`

---

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| **Mobile S** | `320px` | Single column, `padding: 0 16px`, modal full-width with `16px` side margin |
| **Mobile L** | `480px` | Single column, `padding: 0 20px`, buttons full-width |
| **Tablet** | `768px` | 2-column grid for cards becomes 1-column, nav collapses to hamburger, `padding: 0 32px` |
| **Desktop S** | `1024px` | 2-column card grid resumes, nav fully expanded, `padding: 0 40px` |
| **Desktop M** | `1280px` | Full layout active, max-width container at `1320px`, `padding: 0 40px` |
| **Desktop L** | `1440px+` | Container centered, side margins auto, no layout changes beyond centering |

### Touch Targets
- **Minimum touch target size:** `56px × 56px` — matches the extracted button height throughout the system
- **Circular CTA button:** `140px × 140px` — well above minimum for prominent hero interactions
- **Nav links:** Minimum `44px` height with appropriate horizontal padding
- **Icon buttons:** `56px × 56px` minimum bounding box even if the visible icon is smaller
- **Pill buttons in modal:** Full clickable area must span the full `56px` height — no reducing for mobile

### Collapsing Strategy
- **Navigation:** Collapses at `768px` — hide horizontal nav links behind a hamburger icon button; logo stays left-aligned; CTA pill button (`Order Now`) may persist as a top-right icon on mobile
- **Card Grid:** Two-column `650px` cards stack to single-column at `768px`; cards expand to full container width on mobile with `border-radius: 24px` (slightly reduced for tighter mobile feel)
- **Hero Typography:** Display size scales down — 128px → 64px on tablet → 40px on mobile; `font-weight: 900` is preserved across all breakpoints; `line-height` remains proportionally tight
- **Modal / Age-Gate:** Full-screen on mobile (`border-radius: 24px`, `margin: 16px`, width `calc(100% - 32px)`); centered at `580px` max-width on desktop
- **Padding reduction:** Section vertical padding reduces from `80px` (desktop) → `48px` (tablet) → `32px` (mobile)
- **Button width:** Full-width (`100%`) on mobile for primary CTAs; retain natural pill width on tablet and above

---

## 9. Agent Prompt Guide

### Quick Color Reference
- **Primary CTA (YES / Confirm):** JINRO White (`#FFFFFF`) background, `#121212` text
- **Secondary CTA (NO / Outlined):** `#121