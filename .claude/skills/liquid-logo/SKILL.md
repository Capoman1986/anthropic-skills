---
name: liquid-logo
description: Turns a logo, icon or shape into animated liquid chrome / liquid metal, either as a one-off export from Paper's liquid.paper.design tool or live in code with the LiquidMetal shader from Paper Shaders (@paper-design/shaders-react). Use for a chrome logo in a hero, a metallic brand mark, a liquid-metal badge or button, or a shiny 404 / loading mark.
---

# Liquid logo (liquid chrome)

Two routes, both from Paper (the team behind Paper Shaders):

| Route | When | Licence |
|---|---|---|
| **A. liquid.paper.design** | One logo, quick: upload an SVG/PNG, tune it, export or share | Use the tool; the site's own repo (`paper-design/liquid-logo`) is PolyForm Shield, see below |
| **B. `LiquidMetal` from `@paper-design/shaders-react`** | Live in a React site, with your props, presets and responsive sizing | Apache-2.0: fine for commercial work |

Default to route B for anything that ships in a product.

## Route A: the web tool

1. Go to https://liquid.paper.design, upload the logo (SVG or PNG with a transparent background, one solid shape works best).
2. Tune: `refraction` (0–0.06, default 0.015), `edge` (0–1, 0.4), `patternBlur` (0–0.05, 0.005), `liquid` (0–1, 0.07), `speed` (0–1, 0.3), `patternScale` (1–10, 2).
3. Export a still/video, or share the link.

How it works under the hood (for reference only): `references/paper-liquid-logo/` holds the tool's fragment shader (`liquid-frag.ts`), the logo-to-distance-field step (`parse-logo-image.ts`), the parameters and the WebGL canvas. That code is PolyForm Shield 1.0.0: you may read and use it, but not in a product that competes with Paper. Don't copy it into client projects; use route B.

## Route B: LiquidMetal in React

```bash
npm i @paper-design/shaders-react
```

```tsx
import { LiquidMetal } from '@paper-design/shaders-react';

export function ChromeLogo() {
  return (
    <LiquidMetal
      image="/brand/logo.svg"     // transparent background required; omit to use `shape`
      colorBack="#00000000"       // transparent background around the logo
      colorTint="#ffffff"
      repetition={2}
      softness={0.1}
      shiftRed={0.3}
      shiftBlue={0.3}
      distortion={0.07}
      contour={0.4}
      angle={70}
      speed={1}
      scale={0.6}
      style={{ width: 480, height: 480 }}
    />
  );
}
```

Props (from `references/liquid-metal-params.ts`):

- `image` (URL or `HTMLImageElement`, needs transparency) or `shape`: `none | circle | daisy | diamond | metaballs`
- `colorBack` (background), `colorTint` (overlay with colour-burn blending)
- `repetition` (stripe density, 1–10), `softness` (0 hard edge … 1 smooth), `distortion` (noise over stripes), `contour` (distortion strength at the shape edges)
- `angle` (direction of the flow), `shiftRed` / `shiftBlue` (chromatic dispersion, -1…1)
- Shared sizing and animation props: `speed`, `frame`, `scale`, `rotation`, `offsetX/Y`, `fit`, `width/height`, `worldWidth/Height`, `originX/Y`
- Presets exported as `liquidMetalPresets` (Default, Noir, Backdrop, …): spread `liquidMetalPresets[i].params` and override

Source of the component and the preset values: `references/liquid-metal.tsx`.

## Tips

- Prepare the logo as a single filled shape (outline text, merge paths); thin strokes look broken when refracted.
- Use `suspendWhenProcessingImage` with React Suspense if the image prop changes at runtime.
- Give it a still fallback (an exported PNG of one frame) for `prefers-reduced-motion` and for no-WebGL cases.
- Only chrome the logo of a brand you own or have permission to use.

Sources: https://github.com/paper-design/liquid-logo (PolyForm Shield 1.0.0), https://github.com/paper-design/shaders (Apache-2.0).
