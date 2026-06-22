# Velocity Design System

**Velocity Chat Bot** is an AI conversational assistant in the spirit of Anthropic's Claude — warm, thoughtful, capable. The product is a single-surface web application: a chat interface where users compose messages and receive streamed AI responses. The visual language draws directly from Claude.ai's public design, adapted as "Velocity" with matching tokens and a custom logomark.

---

## Sources

No external codebase or Figma files were provided. This design system was authored from visual knowledge of Claude.ai / Anthropic's public product design (as of mid-2026). Font files are substituted with Google Fonts (see Typography below).

---

## Content Fundamentals

**Voice & Tone**
Velocity speaks like a thoughtful person — direct, warm, intellectually engaged. No filler language. No corporate hedging. Sentences land on their point.

**Perspective**
- The AI speaks in first person: *"I can help with that."*
- The UI addresses the user in second person: *"How can I help you?"*
- Never passive voice in CTAs: *"Start chatting"* not *"A chat can be started."*

**Casing**
- UI labels: sentence case everywhere. *"New conversation"*, not *"New Conversation"*
- Error messages: sentence case, start with the problem, end with a solution cue
- No title case for navigation items, buttons, or tooltips

**Copy Patterns**
- Empty states: warm, inviting, zero jargon. *"How can I help you today?"*
- Errors: direct and actionable. *"Email already taken — try signing in instead."*
- Loading/streaming: no spinner text; the streaming cursor is sufficient
- Tooltips: noun phrases only, max 4 words. *"Copy to clipboard"*

**Emoji** — never used in UI chrome. Acceptable only if a user sends them in conversation content.

**Numerals** — always arabic numerals, even in prose ("3 messages", not "three messages").

---

## Visual Foundations

### Colors
The palette is built around a **warm, stone-toned neutral system** with a **copper-orange primary**. No blues, no purples — everything reads as warm and earthy.

- **Brand primary** `#D97757` — a copper-orange that reads confident but not aggressive. Used on primary buttons, the logo mark, active states, focus rings, and AI avatars.
- **Backgrounds** — layered warms: `#FAF9F6` (main), `#EDE8DF` (sidebar/elevated surfaces). The contrast between them creates depth without harsh shadow.
- **Text** — `#1C1815` near-black (warm, not blue-black); `#6B6259` secondary; `#8F867D` tertiary. Never pure `#000`.
- **Borders** — `#E4DDD5`, subtle and warm.
- **Dark mode** — true dark on `#1C1815` base; surfaces step up through `#232018`, `#352F2B`. Keeps the warmth at every level.

### Typography
Two substitutions (flag to client for licensed font files):

| Role | Token | Font Used | Should Be |
|------|-------|-----------|-----------|
| Display / Headings | `--font-display` | **Lora** (Google Fonts) | Tiempos Text or Copernicus |
| UI / Body | `--font-body` | **DM Sans** (Google Fonts) | Söhne |
| Code / Mono | `--font-mono` | **JetBrains Mono** (Google Fonts) | Söhne Mono |

Type scale is rem-based with a 15px base (`--text-base`). Display sizes use Lora with tight tracking (`-0.02em`). Body uses DM Sans at regular/medium weight only — bold weight is reserved for semantic emphasis inside AI responses.

### Spacing
4px base unit. All component padding and layout spacing are multiples of 4px via `--space-*` tokens. Layout-level constants (`--sidebar-width: 260px`, `--content-max-width: 720px`) are also tokenized.

### Shapes & Radii
Highly rounded. Buttons are full-pill (`--radius-full: 9999px`). Cards use `--radius-xl: 16px`. The composer is `--radius-3xl: 28px` — the most prominent shape in the UI. AI avatar uses `--radius-avatar-ai: 8px` (rounded square) to distinguish it from circular human avatars.

### Shadows
Warm-tinted, low-contrast. Shadow tint is `rgba(28, 24, 21, …)` (the brand's near-black), never pure black. Cards use `--shadow-sm`; modals use `--shadow-2xl`. No decorative shadows — shadows strictly indicate elevation.

### Animation
- **Default duration** `200ms`, **fast** `100ms` for micro-interactions (button hover, badge swap)
- **Easing** `--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)` — slight overshoot, gives the UI a physical, tactile feel
- **Press states** — buttons scale to `0.97` on mousedown; releases with the spring curve
- **No looping animations** in UI chrome. The streaming cursor blink (`vcb-blink`) is the only repeating animation visible during normal use
- AI responses stream in character-by-character with a blinking cursor; no "loading skeleton"

### Hover & Interactive States
- **Hover** — slightly darker background (color shift), never opacity-based
- **Focus** — `var(--ring-focus)`: `0 0 0 3px rgba(217, 119, 87, 0.25)` — the brand orange glow
- **Active/press** — `scale(0.97)` with spring easing
- **Disabled** — `opacity: 0.45`; `cursor: not-allowed`

### Cards & Surfaces
Minimal. Cards are white (`--color-surface`) on the warm off-white background, differentiated by subtle border (`1px solid var(--color-border)`) or `--shadow-sm`. No decorative left-border accents. No gradients. No background images.

### Code Blocks
Dark background `#2A2420` with warm-tinted text `#E8E0D8`. Rounded `var(--radius-code)`. Monospaced with syntax color accents in the brand palette (orange for keywords, blue-gray for function names, green for strings).

### Imagery
When imagery is used: warm/neutral color grading. No blue-tinted photography. No grain filters (not part of this brand). Prefer illustration placeholders rather than photography in UI surfaces.

---

## Iconography

Velocity does **not** ship a custom icon set. The recommended approach:

**Primary:** [Lucide Icons](https://lucide.dev/) — loaded from CDN or copied as individual SVGs.  
Stroke weight: `2px`, `strokeLinecap: "round"`, `strokeLinejoin: "round"`. These match the rounded, clean aesthetic of the UI.

**Usage rules:**
- Icons are always `color: currentColor` — inherit text color, never hardcoded
- Standard sizes: `14px` (inside buttons/badges), `16px` (standalone inline), `20px` (standalone), `24px` (header/nav)
- No filled icons in the main UI (stroke-only)
- No emoji as icons under any circumstances

**Logo mark:** A custom "V" chevron in a rounded-rectangle container, brand-orange fill. Lives in `assets/logo-mark.svg` and `assets/logo-wordmark.svg`.

---

## File Index

```
styles.css                  → Root stylesheet (imports only)
readme.md                   → This file

tokens/
  colors.css                → Brand, neutral, semantic, dark-mode aliases
  typography.css            → Google Fonts import + type scale tokens
  spacing.css               → 4px-grid spacing + layout constants
  radii.css                 → Border radius scale + semantic aliases
  shadows.css               → Elevation system + focus rings
  motion.css                → Durations, easing curves, keyframes

assets/
  logo-mark.svg             → Standalone V-mark (40×40)
  logo-wordmark.svg         → Mark + "Velocity" wordmark

guidelines/                 → Foundation specimen cards (Design System tab)
  colors-brand.card.html    → Brand orange scale
  colors-neutral.card.html  → Warm neutral scale
  colors-semantic.card.html → Semantic status colors
  colors-aliases.card.html  → Surface/text/border semantic aliases
  type-display.card.html    → Lora display specimens
  type-body.card.html       → DM Sans body/UI specimens
  type-mono.card.html       → JetBrains Mono code specimen
  type-scale.card.html      → Full size ramp
  spacing.card.html         → Spacing scale visualization
  radii.card.html           → Border radius specimens
  shadows.card.html         → Elevation specimens
  motion.card.html          → Animated duration + easing demos
  brand.card.html           → Logo mark, wordmark, brand color

components/core/            → Reusable UI primitives
  Button.jsx + .d.ts + .prompt.md
  Input.jsx  + .d.ts + .prompt.md
  Badge.jsx  + .d.ts + .prompt.md
  Avatar.jsx + .d.ts + .prompt.md
  Switch.jsx + .d.ts + .prompt.md
  core.card.html            → Component showcase card

ui_kits/chat/
  index.html                → Full interactive Claude-style chat UI kit
```

---

## Known Substitutions / Caveats

1. **Fonts** — Lora, DM Sans, JetBrains Mono are Google Fonts stand-ins. The actual Velocity/Anthropic product uses licensed typefaces (Tiempos Text, Söhne, Söhne Mono). Replace font imports and `@font-face` declarations in `tokens/typography.css` with licensed files when available.

2. **Icons** — No icon font or sprite is bundled. UI kit uses inline SVG (Lucide-style). If the product has a custom icon set, copy it into `assets/icons/` and reference it in place of inline SVGs in the UI kit.

3. **Source fidelity** — Built from visual knowledge of the public Claude.ai product; no Figma or source code was provided. Some token values may differ from production. Cross-reference against the live product for pixel-perfect accuracy.
