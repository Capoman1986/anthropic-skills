---
name: shadergradient
description: Adds grainy, slowly moving 3D mesh gradients (plane, sphere or water plane) with ShaderGradient (@shadergradient/react, @shadergradient/vue), designed visually in the shadergradient.co editor and pasted in as a URL or props. Use for hero backgrounds, section backdrops, brand gradients or soft animated colour fields in React, Next.js, Vue, Nuxt, Framer or Figma.
---

# ShaderGradient

Customisable 3D gradients that move, rendered with three.js through React Three Fiber (or TresJS for Vue). Design one at https://www.shadergradient.co/customize, copy the URL, paste it into the component.

## Install (React)

```bash
npm i @shadergradient/react @react-three/fiber three three-stdlib camera-controls
npm i -D @types/three
```

Version pairing matters:

| Environment | React | @react-three/fiber | three |
|---|---|---|---|
| Next.js 15 App Router | ^19 | ^9 | >=0.158 |
| Next 14, Next 15 Pages, Vite, ... | ^18 or ^19 | matching 8.x / 9.x | >=0.158 |

R3F 8 does not work with the Next 15 App Router. No `transpilePackages` or aliases are needed on these combinations.

Vue / Nuxt: `@shadergradient/vue` with `ShaderGradientCanvas` + `ShaderGradient`, SSR-safe canvas. See `references/vue.md`. Framer: paste https://framer.com/m/ShaderGradient-oWuS.js on the canvas. Figma: the ShaderGradient plugin.

## Use

```tsx
'use client'
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react'

export function HeroGradient() {
  return (
    <ShaderGradientCanvas style={{ position: 'absolute', inset: 0, zIndex: -1 }} pixelDensity={1.5} fov={45}>
      <ShaderGradient
        control="query"
        urlString="https://www.shadergradient.co/customize?animate=on&cDistance=3.6&cPolarAngle=90&color1=%2352ff89&color2=%23dbba95&color3=%23d0bce1&lightType=3d&shader=defaults&type=plane&uFrequency=5.5&uSpeed=0.4&uStrength=4"
      />
    </ShaderGradientCanvas>
  )
}
```

Or drive it with props (`control="props"` is the default):

```tsx
<ShaderGradient type="waterPlane" color1="#ff5005" color2="#dbba95" color3="#d0bce1"
  uSpeed={0.2} uStrength={3} uDensity={1.3} grain="on" lightType="3d" brightness={1.2}
  cDistance={3.6} cPolarAngle={90} cAzimuthAngle={180} />
```

## Main props

- Shape: `type` (`plane` | `sphere` | `waterPlane`), `wireframe`, `positionX/Y/Z`, `rotationX/Y/Z`
- Motion: `animate` (`on`/`off`), `uSpeed`, `uStrength`, `uDensity`, `uFrequency`, `uAmplitude`, `uTime`, `loop` + `loopDuration`, `range` + `rangeStart/End`
- Colour and light: `color1`, `color2`, `color3`, `lightType` (`3d` | `env`), `envPreset` (`city` | `dawn` | `lobby`), `brightness`, `reflection`, `grain` + `grainBlending`
- Camera: `cDistance`, `cPolarAngle`, `cAzimuthAngle`, `cameraZoom`, `zoomOut`, `enableTransition`
- Canvas (`ShaderGradientCanvas`): `pixelDensity`, `fov`, `envBasePath`, `powerPreference`, `preserveDrawingBuffer`, lazy loading with `lazyLoad`, `threshold`, `rootMargin`

Full types and examples: `references/react.md`.

## Tips

- Use brand colours for `color1..3` and keep `uSpeed` low (0.1–0.4) for backgrounds; fast gradients read as a screensaver.
- Lower `pixelDensity` (1–1.5) on big full-screen canvases for mobile, and use `lazyLoad` for below-the-fold sections.
- With `prefers-reduced-motion`, pass `animate="off"`.
- Put text on top with enough contrast; the gradient changes under it as it moves.

Source: https://github.com/ruucm/shadergradient (MIT, ruucm and stone-skipper).
