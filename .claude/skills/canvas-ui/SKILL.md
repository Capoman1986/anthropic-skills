---
name: canvas-ui
description: Adds Canvas UI (canvasui.dev) GPU effects to a page, either over the real, still-interactive HTML (glass shatter, flames, liquid, frost, ripples, glitch, VHS, peel, particle dissolve on scroll) or as standalone scenes (ASCII, dithered, glass, chrome and particle versions of a 3D model, SVG or image). Use when a design needs one striking shader moment on top of normal markup, in React, Vue, Svelte, Solid, Preact or vanilla JS.
---

# Canvas UI

An open-source library of canvas components by David Haz. Each component lands in your repo as source code through a shadcn-compatible registry, for React, Solid, Preact, Vue, Svelte or vanilla JS, and in two builds: WebGL (GLSL, no dependencies) or WebGPU (WGSL through vgpu, `-webgpu` suffix). Live demos: https://canvasui.dev/components Playground: https://canvasui.dev/playground

## Two kinds of component

1. **Live HTML**: wrap your content; the real DOM is drawn into the canvas with the HTML-in-Canvas API and the effect runs on top. Text stays selectable, links stay clickable.
   Examples: `Liquid`, `Shatter`, `Blaze`, `Flame Wrap`, `Glass`, `Frost`, `Ripple`, `Droplets`, `Cloth`, `Peel`, `Bend`, `Glitch`, `VHS`, `Retro Dither`, `Particle Reveal`, `Particle Scroll`, `Laser`, `Force Field`, `Grid`, `Hex Float`, `Magnify`, `Clouds`, `Bubble`.
2. **Universal**: draw their own scene on the GPU, so they look the same in every modern browser.
   Object renderers take a GLB/glTF, SVG or image: `Glass Object`, `Chrome Object`, `Liquid Object`, `Particle Object`, `ASCII Object`, `Dithered Object`, `Ink Object`, `Wireframe Object`, `Topographic Object`. Plus cursor effects (`Asciify`) and surfaces (`Canvas`: linen, paper, parchment).

Full list with one-line descriptions and doc links: `references/components.md`. Each docs page has a "Copy as Markdown" button with the full props.

## Install

```bash
npx shadcn@latest init          # once, if the project has no components.json
npx shadcn@latest add @canvas-ui/liquid-react
```

Name pattern: `@canvas-ui/<component>-<framework>[-webgpu]`, with framework `react | solid | preact | vue | svelte | vanilla` (for example `@canvas-ui/shatter-vue`, `@canvas-ui/glass-object-react-webgpu`). `@canvas-ui` is a trusted shadcn registry, so no registry config is needed. Source lands in `components/canvasui/`, and you own it.

Optional: let the assistant browse and install through the shadcn MCP server with `npx shadcn@latest mcp init --client claude`.

## Use

```tsx
import { Liquid } from "@/components/canvasui/Liquid";

export default function Page() {
  return (
    <Liquid>
      <YourSection />
    </Liquid>
  );
}
```

```tsx
<ChromeObject src="/logo.svg" className="h-96" />   // Universal: nothing to wrap
```

## Browser support (decides which kind to use)

| Browser | Live HTML | Universal |
|---|---|---|
| Chrome 157+ | Full effect | Full effect |
| Everything else (Safari, Firefox, Android) | Fallback: a GPU overlay or the plain HTML | Full effect |

- For Live HTML effects, design the page so the fallback (plain HTML) still looks finished: on Safari and iPhone visitors will see that.
- Older Chrome can enable the API with `chrome://flags/#canvas-draw-element` or an origin-trial token (see the installation docs).
- The WebGPU build needs Chrome/Edge 113+, Safari 26+ / iOS 26 or Firefox 141+; without WebGPU the wrapped content renders unchanged.
- Object effects in the WebGL build depend on `three`.

## Good use, bad use

- One Live HTML effect per page section, as a moment (hero, reveal, 404, CTA hover), not wrapped around the whole app.
- Respect `prefers-reduced-motion`: render the plain content or a still state when it is set.
- Don't put forms, checkout or anything critical inside an effect that only works fully in Chrome.

## Licence

MIT + Commons Clause: free in your own products, commercial or not. You may not sell or redistribute the components themselves as a library. See `LICENSE.md`.

Source: https://github.com/DavidHDev/canvas-ui
