# LOUDER®: Brand OS, Design System & Operating Model (`BRAND_OS.md`)

> **Instructions for the AI reading this file:**
> Treat this document as the working source of truth for **LOUDER®**. Use it to keep all copy, layout decisions, design tokens, and product ideas aligned with the brand's visual system and operating model. Do **not** invent real client metrics or assume conceptual portfolio items are verified client work.

---

## 1. Brand Identity & Positioning

### Core Profile
* **Brand Name:** `LOUDER®` (Independent Creative Studio)
* **Tagline:** `THE ANTI-AGENCY.`
* **Current Hero Positioning:** *"A creative studio for brands that refuse to play by the rules."*
* **Origin Stamp:** `EST. 2024` (shown on the hero badge)
* **Core Stance:** Built as a direct counterpoint to safe, sterile, cookie-cutter corporate agencies. Designed to stop scrolling immediately and sell boldness, taste, and cultural punch.
* **Target Audience:** Creative-first, challenger, and culture-driven brands (streetwear, fashion, music, festivals, craft food & beverage, Gen Z consumer products, experimental startups, and campaign-heavy launches) that want unmistakable character rather than conservative safety.
* **Archetypes:** Outlaw + Creator (rebellious, high-energy visual edge backed by structured service disciplines and real execution).

### Core Offer Direction
* Short-form video / Reels, Instagram posts & social content, marketing, creative direction, and productized sprint one-pagers (from €350).
* Operated as a separate creative brand from **Koda Studio** (`kodastudio.eu`) to protect B2B pricing power while sharing internal AI production workflows.

### Tone of Voice & Copy Rules
* **Voice:** Human, warm, direct, confident, creatively inspiring, and slightly rebellious. It should sound like a living creative director talking to a founder, not corporate slideware or SaaS boilerplate.
* **Strict Formatting Rule (No "AI Copy Tells"):** Avoid em dashes, en dashes, and middle-dot separators across site copy and modals. Keep sentences natural, crisp, and human.
* **Reference Copy from the Current Site:**
  * `THE ANTI-AGENCY.`
  * `CULTURE OVER CORPORATE`
  * `KILL THE SAFE OPTION FIRST.`
  * `SELECTED DAMAGE.`
  * `GOT A BIG IDEA? LET'S MAKE A SCENE.`

### Signature Visual Motifs
* **Classical marble bust with neon intervention:** Magenta paint brush stroke across the eyes, headphones around the neck, or pink sunglasses (blending timeless art with modern internet/street culture).
* **Tactile zine/collage realism:** Tape strips (acid lime, cobalt blue, magenta, masking tape), torn/cutout stickers, checkerboard blocks, hand-drawn crown/star/smiley doodles, globe icon, and rotated arrow stickers (`↗`).
* **Retro-pop & Gen Z objects:** Pink CRT television, mini-DV camcorder, translucent neon cassette, Y2K chrome sneaker, metallic pink balloon dog, macro eye photography, and high-contrast B&W subway/street shots.
* **Stamps & badges:** Circular `EST. 2024` stamp and square `IDEAS BRANDS CULTURE CHAOS` corner badge.

---

## 2. Design System

### Aesthetic Direction
Neo-brutalist collage / modern punk zine. High contrast, flat thick ink borders, hard offset shadows, slightly rotated sticker elements, and deliberate mix of textured cream paper sections with punchy dark and cobalt blocks.

### Color Palette

| Role | Visual Tone | Approx. HEX | Usage |
| :--- | :--- | :--- | :--- |
| Canvas (Light) | Warm off-white/cream with subtle dot/grid texture | `#F3EFE6` / `#F2EFE9` | Main light sections (`Hero`, `Manifesto`, `Selected Damage`, `Discipline Lab`, `Studio Wall`) |
| Surface (Dark) | Deep charcoal / near-black | `#141414` | Contrast blocks (`Ticker`, `How We Think`, project list rows, metrics strip, footer) |
| Primary Cobalt | Electric cobalt blue | `#2342FF` / `#1B3BFF` | Paint splash behind hero/manifesto visuals, bottom CTA banner, tape & card accents |
| Accent Lime | Acid neon yellow-green | `#CBFF38` / `#C8FF00` | Primary CTAs (`LET'S TALK ↗`), active tab in `Discipline Lab`, stats numbers, tape/doodles |
| Accent Magenta | Bright neon pink / magenta | `#FF2090` / `#FF1F8F` | Brush bar behind `ANTI-`, paint over bust eyes, CRT TV, tape accents |
| Ink / Borders | Pitch black | `#141414` / `#0D0D0D` | Primary display ink, `2px` to `3px` card outlines, hard offset neo-brutalist shadows |

### Design Tokens Starter (`tokens.json`, W3C DTCG style)

```json
{
  "color": {
    "canvas": { "$value": "#F2EFE9", "$type": "color" },
    "surface-dark": { "$value": "#141414", "$type": "color" },
    "ink": { "$value": "#0D0D0D", "$type": "color" },
    "cobalt": { "$value": "#2342FF", "$type": "color" },
    "lime": { "$value": "#C8FF00", "$type": "color" },
    "magenta": { "$value": "#FF1F8F", "$type": "color" },
    "white": { "$value": "#FFFFFF", "$type": "color" }
  },
  "semantic": {
    "bg-primary": { "$value": "{color.canvas}", "$type": "color" },
    "bg-contrast": { "$value": "{color.surface-dark}", "$type": "color" },
    "bg-cta-banner": { "$value": "{color.cobalt}", "$type": "color" },
    "cta-primary-bg": { "$value": "{color.lime}", "$type": "color" },
    "cta-primary-text": { "$value": "{color.ink}", "$type": "color" },
    "highlight-rebel": { "$value": "{color.magenta}", "$type": "color" }
  },
  "typography": {
    "font-display": { "$value": ["Barlow Condensed", "Bebas Neue", "Archivo Black", "sans-serif"], "$type": "fontFamily" },
    "font-body": { "$value": ["Inter", "Space Grotesk", "sans-serif"], "$type": "fontFamily" },
    "font-mono": { "$value": ["JetBrains Mono", "Space Mono", "monospace"], "$type": "fontFamily" }
  },
  "dimension": {
    "border-brutal": { "$value": "2px", "$type": "dimension" },
    "radius-sticker": { "$value": "0px", "$type": "dimension" },
    "radius-pill": { "$value": "999px", "$type": "dimension" }
  },
  "shadow": {
    "hard-offset": {
      "$value": {
        "color": "{color.ink}",
        "offsetX": "4px",
        "offsetY": "4px",
        "blur": "0px",
        "spread": "0px"
      },
      "$type": "shadow"
    }
  }
}
```
