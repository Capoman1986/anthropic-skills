---
name: threeui
description: Uses ThreeUI Community (@designcodeio/threeui by Meng To), an open-source set of 100+ cinematic three.js and shader React components - full landing pages like the Kage temple you scroll through, hero scenes, animated backgrounds, glowing buttons, text animations and CTAs. Use when a page needs a ready-made cinematic 3D landing, hero or background in React rather than a scene built from scratch.
---

# ThreeUI Community

The free, MIT-licensed edition of ThreeUI. Browse everything live at https://threeui.com (Community items are the ones without a Pro or Beta badge). Example landing: https://mengto.github.io/kage/

## Install

```bash
npm install @designcodeio/threeui
```

```tsx
import { NebulaBackground } from "@designcodeio/threeui";
import "@designcodeio/threeui/style.css";

export function Hero() {
  return (
    <section style={{ position: "relative", height: "100vh" }}>
      <NebulaBackground />
    </section>
  );
}
```

For a smaller import graph, import one component by subpath:

```tsx
import { KageLandingPage } from "@designcodeio/threeui/components/KageLandingPage";
```

## Catalog

`references/catalog.md` lists every Community component with its category, export name and description (Backgrounds, Three.js scenes, Buttons, Text Animation, UI Elements, CSS, Hero, Sections, Landing Pages). Pick from there, then open its page on threeui.com to see the variants and controls. Only names in that catalog are in the free package (the upstream README's `AtTheHorizon` example is not one of them). Each component page on threeui.com also offers its source and a ready agent-skill description of how to port it without the package.

## Full-page components need their assets

Landing pages and some heroes (`KageLandingPage`, `CompleteShelfLandingPage`, `BestsellersBookShowcase`, `SylvaHero`, `MengToSketchbookLandingPage`) render a complete HTML document in an iframe and load their runtime files from root-relative URLs such as `/landing-pages/kage.html`. Copy the needed files from `node_modules/@designcodeio/threeui/lib-dist/assets/` into your app's `public/` folder so they resolve at those same paths. The landing-page components do not take a `sourceUrl` prop; a few others (for example `Sketchbook`) take an `assetBaseUrl` prop to load from another folder.

## Using it well

- Treat full landing pages as a starting point or a reference for mood, motion and typography; for a client site, rebuild the content (copy, brand, imagery) instead of shipping the demo as-is.
- One heavy three.js scene per page. Pair it with a static poster image for slow devices and `prefers-reduced-motion`.
- Pro components are not in npm; `npx @designcodeio/threeui-cli add <name>` downloads them only for paying members (browser sign-in). Don't suggest Pro items unless the user has a membership.

## Licence

Code and ThreeUI-authored Community imagery: MIT. Bundled fonts: SIL Open Font License 1.1. Bundled three.js runtime: MIT. Thumbnails and previews loaded from threeui.com are not covered by the repo licence. Details: `references/ASSET-LICENSES.md`, `references/FONT-LICENSES.md`, `LICENSE`.

Source: https://github.com/MengTo/threeui
