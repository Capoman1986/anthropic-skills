---
name: spark
description: Renders real 3D scans (Gaussian splats, .ply/.spz/.splat/.ksplat/.sog) in the browser with Spark (@sparkjsdev/spark) on top of three.js, and animates them with GPU "dyno" shader effects such as dissolve, reveal, particle scatter and transitions between scans. Use when a page needs a photoreal 3D scan of a place, product or person, a splat viewer, or a splat that dissolves into particles or materialises on scroll.
---

# Spark: Gaussian splats for three.js

Spark (by World Labs, MIT) draws Gaussian splats inside a normal three.js scene, so splats and meshes sort and render together. It runs on WebGL2 (about 98% of devices) and stays fast on phones. Live examples: https://sparkjs.dev/examples/ Docs: https://sparkjs.dev/

## When to reach for it

- A hero section built around a real 3D scan (interior, product, statue, person) instead of a render or a video.
- A scan that **dissolves, reveals, scatters or morphs** as an effect (the "unslop" use).
- A walkable or orbitable viewer for a .ply / .spz capture made with Polycam, Luma, Scaniverse, KIRI, Postshot and similar tools.

Prefer `.spz` for delivery: it is the most compact format. Large `.ply` captures should be converted (or use the `lod` option) before shipping.

## Install

```bash
npm install @sparkjsdev/spark three
```

No bundler: use an import map. Pin both versions.

```html
<script type="importmap">
{ "imports": {
  "three": "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js",
  "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.180.0/examples/jsm/",
  "@sparkjsdev/spark": "https://sparkjs.dev/releases/spark/2.4.0/spark.module.js"
} }
</script>
```

## Minimal scene

```js
import * as THREE from "three";
import { SparkRenderer, SplatMesh } from "@sparkjsdev/spark";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.01, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

const spark = new SparkRenderer({ renderer }); // one per renderer
scene.add(spark);

const scan = new SplatMesh({ url: "/scans/room.spz", onLoad: () => console.log("ready") });
scan.quaternion.set(1, 0, 0, 0); // most captures are Y-down: flip them upright
scan.position.set(0, 0, -3);
scene.add(scan);

renderer.setAnimationLoop(() => renderer.render(scene, camera));
```

`SplatMesh` behaves like an `Object3D` (`position`, `rotation`, `quaternion`), but `scale` is uniform only. It also has `opacity` and `recolor`.

## Effects: dissolve, reveal, transitions

Effects are written as a `dyno` graph that edits every splat on the GPU each frame. The pattern is always the same:

```js
import { dyno } from "@sparkjsdev/spark";

const t = dyno.dynoFloat(0); // a uniform you update every frame

scan.objectModifier = dyno.dynoBlock({ gsplat: dyno.Gsplat }, { gsplat: dyno.Gsplat }, ({ gsplat }) => {
  const fx = new dyno.Dyno({
    inTypes: { gsplat: dyno.Gsplat, t: "float" },
    outTypes: { gsplat: dyno.Gsplat },
    statements: ({ inputs, outputs }) => dyno.unindentLines(`
      ${outputs.gsplat} = ${inputs.gsplat};
      // edit .center (vec3), .scales (vec3), .rgba (vec4), .quaternion here
      float h = fract(sin(dot(${inputs.gsplat}.center, vec3(12.9, 78.2, 45.1))) * 43758.5);
      ${outputs.gsplat}.rgba.a *= smoothstep(h, h + 0.1, ${inputs.t});
    `),
  });
  return { gsplat: fx.apply({ gsplat, t }).gsplat };
});
scan.updateVersion(); // after assigning a new modifier

renderer.setAnimationLoop((ms) => {
  t.value = ms / 1000;
  scan.needsUpdate = true; // re-run the modifier this frame
  renderer.render(scene, camera);
});
```

Ready-made effects to copy from (in `examples/`):

| Folder | What it shows |
|---|---|
| `splat-dissolve-effects/` | Splats drift away, brighten and fade out with per-splat random timing |
| `splat-reveal-effects/` | Several reveal styles switched by an `effectType` int uniform |
| `splat-transitions/` | Morphing between scans (`main.js` plus one file per effect in `effects/`) |
| `hello-world/` | Smallest scene, and a carousel of several scans |

The examples load Spark from the repo (`../../dist/...`) and assets through a helper. When copying, replace the import map with the CDN one above and the asset helper with your own URLs.

## References (read when needed)

- `references/spark-2.0-quick-start.md`, `references/overview.md`: concepts and setup
- `references/splat-mesh.md`: every `SplatMesh` option (LoD, `onFrame`, `objectModifiers`/`worldModifiers`, raycasting)
- `references/spark-renderer.md`, `references/performance.md`: renderer options and speed tuning
- `references/dyno-overview.md`, `references/dyno-stdlib.md`: the shader graph system and its built-in functions
- `references/splat-editing.md`, `references/procedural-splats.md`, `references/loading-splats.md`, `references/controls.md`, `references/packed-splats.md`

## Gotchas

- Captured scenes are usually upside down: `quaternion.set(1, 0, 0, 0)` fixes most of them.
- Set `needsUpdate = true` on the mesh every frame an animated modifier must re-run, and `updateVersion()` after replacing the modifier.
- Big scans: use `lod: true` (or a pre-built `.rad`) and keep `.spz` under a few tens of MB for mobile.
- Check the licence of every scan you ship: many public splats are CC BY and need credit.

Source: https://github.com/sparkjsdev/spark (MIT, World Labs). See `LICENSE`.
