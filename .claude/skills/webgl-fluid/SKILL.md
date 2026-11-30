---
name: webgl-fluid
description: Adds Pavel Dobryakov's WebGL fluid simulation (neon ink that swirls behind the cursor, with bloom and sunrays) to a page as a full-screen or section background, using the embeddable build in this skill (source/fluid.js) that follows the cursor without clicking and has no popups, analytics or debug panel. Use for an interactive ink/smoke/fluid hero background in plain HTML, React, Vue or any framework.
---

# WebGL fluid simulation

GPU Navier–Stokes fluid (based on GPU Gems ch. 38) by Pavel Dobryakov, MIT. Original demo: https://paveldogreat.github.io/WebGL-Fluid-Simulation/

`source/fluid.js` is the original `script.js` with these changes, tested in Chrome:

- removed: the mobile app promo popup, Google Analytics calls, the dat.GUI panel
- added: settings from `window.FLUID_CONFIG`, behaviour from `window.FLUID_OPTIONS`, canvas from `window.FLUID_CANVAS` or `<canvas data-fluid>`
- added: `PALETTE` for brand colours
- added: **hover mode** (default): ink follows the cursor without pressing; it listens on `window`, so the canvas can sit behind content with `pointer-events: none` and touch scrolling still works
- the checkerboard the demo draws behind `TRANSPARENT` mode is off unless `CHECKERBOARD: true`

## Drop-in background

Copy `source/fluid.js` and `source/LDR_LLL1_0.png` (dithering texture) into your static folder, for example `/fluid/`.

```html
<canvas data-fluid style="position:fixed; inset:0; width:100vw; height:100vh; z-index:-1; pointer-events:none"></canvas>

<script>
  window.FLUID_OPTIONS = { ASSET_BASE: '/fluid/', HOVER: true, INITIAL_SPLATS: true };
  window.FLUID_CONFIG  = {
    TRANSPARENT: true,          // let the page background show through
    BACK_COLOR: { r: 0, g: 0, b: 0 },
    DENSITY_DISSIPATION: 1.5,   // higher = ink fades faster
    VELOCITY_DISSIPATION: 0.3,
    SPLAT_RADIUS: 0.2,
    CURL: 25,
    BLOOM: true,
    SUNRAYS: false
  };
</script>
<script src="/fluid/fluid.js"></script>
```

Set the canvas size with CSS: it resizes its buffer to `clientWidth/clientHeight × devicePixelRatio`. The script starts as soon as it runs and controls one canvas per page.

## Options

`FLUID_OPTIONS`: `HOVER` (true; false = original drag-to-paint), `INITIAL_SPLATS` (true), `KEYBOARD` (false; P = pause, Space = burst), `CHECKERBOARD` (false), `ASSET_BASE` (''), `PALETTE` (null = random hues, or an array of hex colours such as `['#c9a27e', '#7d5a50', '#e8b4b8']` for brand colours).

`FLUID_CONFIG` (original names and defaults): `SIM_RESOLUTION` 128, `DYE_RESOLUTION` 1024, `DENSITY_DISSIPATION` 1, `VELOCITY_DISSIPATION` 0.2, `PRESSURE` 0.8, `PRESSURE_ITERATIONS` 20, `CURL` 30, `SPLAT_RADIUS` 0.25, `SPLAT_FORCE` 6000, `SHADING` true, `COLORFUL` true, `COLOR_UPDATE_SPEED` 10, `PAUSED` false, `BACK_COLOR` {r,g,b 0–255}, `TRANSPARENT` false, `BLOOM` true (+ `BLOOM_ITERATIONS`, `BLOOM_RESOLUTION`, `BLOOM_INTENSITY`, `BLOOM_THRESHOLD`, `BLOOM_SOFT_KNEE`), `SUNRAYS` true (+ `SUNRAYS_RESOLUTION`, `SUNRAYS_WEIGHT`).

Colours cycle through random hues (`COLORFUL`) unless you pass `PALETTE`. On a light page, pastel brand colours come out faint; use deeper shades or a dark `BACK_COLOR` without `TRANSPARENT` for stronger ink.

## In React / Next.js

Load it once on the client after the canvas exists:

```tsx
'use client'
import Script from 'next/script'

export function FluidBackground() {
  return (
    <>
      <canvas data-fluid className="fixed inset-0 h-screen w-screen -z-10 pointer-events-none" />
      <Script id="fluid-config" strategy="afterInteractive">{`
        window.FLUID_OPTIONS = { ASSET_BASE: '/fluid/' };
        window.FLUID_CONFIG = { TRANSPARENT: true, SUNRAYS: false };
      `}</Script>
      <Script src="/fluid/fluid.js" strategy="afterInteractive" />
    </>
  )
}
```

The script has no teardown: mount it on a page-level layout, not in a component that mounts and unmounts often.

## Tips

- On a white page, `TRANSPARENT: true` with `BLOOM: false` and `SUNRAYS: false` reads as watercolour ink; on a dark page keep bloom on for neon.
- Phones automatically drop to `DYE_RESOLUTION` 512. Lower `SIM_RESOLUTION` / turn off `SUNRAYS` if it stutters.
- With `prefers-reduced-motion`, skip loading the script and show a still image instead.

Source: https://github.com/PavelDoGreat/WebGL-Fluid-Simulation (MIT). The modified `fluid.js` keeps the original MIT header. See `LICENSE`.
