---
name: holo-cards-css
description: Builds holographic foil trading-card effects in pure CSS (tilt, glare, rainbow, glitter, cosmos, secret-rare foils) from simeydotme/pokemon-cards-css, driven by pointer position through CSS custom properties. Use for a shiny welcome card, discount or voucher card, membership or loyalty card, gift card, badge or any card that should catch the light on hover or device tilt. Includes a framework-free JS port.
---

# Holographic cards in CSS

Simon Goellner's collection of holofoil effects from Pokémon TCG (Sword and Shield era). Pure CSS: transforms, gradients, blend modes, filters and a few texture images. JavaScript only feeds the pointer position into CSS custom properties. Demo: https://poke-holo.simey.me/ Write-up: https://css-tricks.com/holographic-trading-card-effect/

## What's in this skill

```
source/css/cards/base.css      required: card structure, 3D transform, shine and glare layers
source/css/cards.css           required: shared variables (texture urls, clip areas, colours)
source/css/cards/*.css         one file per foil type (load only the ones you use)
source/img/                    textures the foils use (grain, glitter, illusion, cosmos, ...)
source/vanilla/holo-card.js    framework-free port of the pointer logic (hover + tilt)
source/vanilla/example.html    two finished cards with a custom image (welcome-card.svg)
source/svelte/Card.svelte      the original component (adds click-to-zoom and device tilt)
```

## Markup

```html
<div class="card interactive" data-rarity="rare rainbow" data-supertype="pokémon" data-subtypes="basic">
  <div class="card__translater">
    <button class="card__rotator" aria-label="Welcome card">
      <div class="card__front">
        <img src="/cards/welcome.png" alt="Welcome card: 15% off" width="660" height="921">
        <div class="card__shine"></div>
        <div class="card__glare"></div>
      </div>
    </button>
  </div>
</div>
<script type="module">
  import { initHoloCard } from './holo-card.js';
  document.querySelectorAll('.card').forEach((c) => initHoloCard(c));
</script>
```

Give `.card` a width; the height follows `--card-aspect: 0.718` (660×921 artwork). For another ratio, override `--card-aspect` and `--card-radius`.

## Pick a foil (`data-rarity`)

| Value | Effect | Covers |
|---|---|---|
| `rare rainbow` | Rainbow foil with glitter | Whole card: best default for custom cards |
| `rare secret` | Gold/rainbow secret-rare shimmer | Whole card |
| `rare holo vmax` / `rare rainbow alt` | Textured VMAX / alt-art rainbow | Whole card |
| `rare holo v`, `rare ultra`, `rare holo vstar` | V / full art / VSTAR foils | Whole card |
| `rare shiny v`, `rare shiny vmax` | Shiny vault foils | Whole card |
| `rare holo`, `rare holo cosmos`, `amazing rare`, `radiant rare`, `rare shiny` | Classic holo, cosmos, amazing, radiant | Only the **picture window** of a Pokémon card (`--clip`) |

The last group clips the foil to where the art sits on a real Pokémon card. For your own design either use a full-card foil, or redefine `--clip` on your card to the area that should shine (for example `--clip: inset(8% 8% 40% 8%)`).

## How it works (for porting to React/Vue)

`holo-card.js` listens to `pointermove` on `.card__rotator`, converts the pointer to percentages and eases these properties on `.card` with a small spring: `--pointer-x/y`, `--pointer-from-center/top/left`, `--background-x/y`, `--rotate-x/y`, `--card-opacity`. Every foil reads only those variables. In React, run the same function in a `useEffect` with a ref and return its cleanup.

## Integration notes

- The stylesheets load textures from root-relative URLs (`/img/grain.webp`, `/img/glitter.png`, ...). Copy `source/img/` to `/img/` on your site, or override `--grain`, `--glitter` and the per-foil `url()`s.
- Keep the artwork at 660×921 or the same ratio; text on the card should be part of the image or absolutely positioned inside `.card__front`.
- Respect reduced motion: `holo-card.js` keeps the foil but drops the tilt when `prefers-reduced-motion` is set.
- Don't ship Pokémon artwork, card backs or logos: they are trademarked. Use your own card designs.

## Licence: GPL-3.0

The CSS and component code are GPL-3.0 (copyleft). If you ship this code in a product you distribute, that code has to be offered under GPL too. For a closed commercial site or app, either treat this as a reference and write your own foils, or use the author's separately licensed component https://github.com/simeydotme/hover-tilt (check its licence first). `source/img` includes third-party textures (galaxy holo by aschefield101, Vecteezy backgrounds): check them before commercial use.

Source: https://github.com/simeydotme/pokemon-cards-css. See `LICENSE`.
