---
name: react-bits
description: Adds React Bits (reactbits.dev) animated components by copy-paste or the shadcn/jsrepo CLI - 63 animated backgrounds such as Prism, Liquid Ether, Silk and Aurora, plus text animations (split, blur, decrypt, scroll reveal), cursor and hover effects, cards, carousels, galleries and micro-interactions. Use when a React page needs an animated background or a polished motion detail without writing the shader or animation from scratch. Vue, Svelte and Solid have official ports.
---

# React Bits

215+ free animated React components by David Haz. Every component exists in four flavours: JS or TS, styled with CSS or Tailwind. Demos with live controls: https://reactbits.dev (each component page has a Code tab and a prop playground).

## Find a component

`references/catalog.md` lists every free component with a one-line description, its page URL and its CLI name, grouped as Text Animations, Animations, Components, Micro and Backgrounds. Match the user's words against it and offer 2–3 candidates when the request is vague, with their demo links.

## Install

```bash
# shadcn CLI: <Component>-<JS|TS>-<CSS|TW>
npx shadcn@latest add https://reactbits.dev/r/Prism-TS-TW
# or jsrepo
npx jsrepo@latest add https://reactbits.dev/r/LiquidEther-TS-CSS
```

Component pages use kebab-case (`/backgrounds/liquid-ether`); CLI names are PascalCase (`LiquidEther`). Match the flavour to the project: TS if it has `tsconfig.json`, TW if it uses Tailwind.

Dependencies differ per component (`ogl`, `three`, `gsap`, `motion`, ...): read the installed file's imports and install what it needs. The CLI usually does this; manual copy does not.

Optional MCP: add `"registries": { "@react-bits": "https://reactbits.dev/r/{name}.json" }` to `components.json`, then `npx shadcn@latest mcp init --client claude`.

## Examples

```tsx
import Prism from '@/components/Prism';

<div style={{ position: 'relative', height: 600 }}>
  <Prism animationType="rotate" glow={1} noise={0.4} scale={3.6} hueShift={0} colorFrequency={1} timeScale={0.5} />
</div>
```

```tsx
import LiquidEther from '@/components/LiquidEther';

<div style={{ position: 'absolute', inset: 0 }}>
  <LiquidEther colors={['#5227FF', '#FF9FFC', '#B19EEF']} mouseForce={20} cursorSize={100}
    autoDemo autoSpeed={0.5} autoIntensity={2.2} />
</div>
```

Backgrounds fill their parent: give the parent a size and `position: relative`, and layer content above with `z-index`. Exact props and defaults live at the top of each installed file (the `Props` interface).

## Using it well

- One animated background per view; pair it with calm, static UI on top.
- Lower `dpr` / `resolution` (and pause when off-screen) for full-screen WebGL backgrounds on mobile.
- Respect `prefers-reduced-motion`: render a static frame or a plain gradient instead.
- Text animations: keep the real text in the DOM for screen readers and SEO.
- React Bits Pro is a separate paid product; suggest it only if the user asks for page blocks or templates.

## Licence

MIT + Commons Clause: free to use in your own projects, commercial included; you may not resell or redistribute the components as a product. See `LICENSE.md`.

Source: https://github.com/DavidHDev/react-bits. Ports: Vue Bits (https://vue-bits.dev), Svelte Bits (https://sveltebits.xyz), Solid Bits (https://solid-bits.dev).
