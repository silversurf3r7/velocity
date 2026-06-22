---
name: velocity-design
description: Use this skill to generate well-branded interfaces and assets for Velocity Chat Bot — an Anthropic-inspired conversational AI product. Contains essential design guidelines, colors, type tokens, font references, brand assets, and UI kit components for prototyping or production work.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. Link `styles.css` (or copy its token contents inline) so all CSS custom properties resolve correctly.

If working on production code, read the token files in `tokens/` and the component implementations in `components/core/` to understand the design language and prop APIs.

**Key design facts to always apply:**
- Primary brand color: `#D97757` (copper-orange) — token `--color-brand-500`
- Backgrounds: `#FAF9F6` main, `#EDE8DF` sidebar/elevated — warm stone palette
- Fonts: Lora (display/serif), DM Sans (UI/body), JetBrains Mono (code) — load from Google Fonts
- Buttons are always full-pill (`border-radius: 9999px`)
- Composer / chat input uses `border-radius: 28px`
- Shadows use warm tint (`rgba(28, 24, 21, …)`), never pure black
- Hover = slightly darker bg; press = `scale(0.97)` with spring easing
- Icons: Lucide-style, stroke-only, `strokeWidth="2"`, `strokeLinecap="round"`
- No emoji in UI chrome. Sentence case everywhere. First-person AI, second-person UI.

If the user invokes this skill without other guidance, ask them what they want to build or design, ask a few clarifying questions (output format, fidelity, which screen or component, whether they want variations), and act as an expert designer who outputs HTML artifacts or production code depending on the need.
