---
name: three-geospatial
description: Renders a physically based sky, sun, moon, stars, aerial perspective and live volumetric clouds over real photoreal 3D maps (Google Photorealistic 3D Tiles or Cesium ion) in three.js / React Three Fiber, using Takram's @takram/three-atmosphere and @takram/three-clouds. Use for a cinematic flyover of a real place (Mount Fuji, Tokyo, London, your city), time-of-day lighting tied to a real date, or realistic sky and clouds over any large-scale 3D scene.
---

# three-geospatial (Takram)

A set of libraries for geospatial rendering in three.js, designed to sit next to `3d-tiles-renderer`. Live demos: https://takram-design-engineering.github.io/three-geospatial/ (for example the Fuji clouds story).

| Package | What | Status |
|---|---|---|
| `@takram/three-atmosphere` | Precomputed atmospheric scattering: sky, sun and sky light, aerial perspective, stars, moon | Beta |
| `@takram/three-clouds` | Volumetric clouds with shadows, light shafts, haze | Beta |
| `@takram/three-geospatial` | Core: `Geodetic`, `PointOfView`, ellipsoid maths, `radians` | Alpha |
| `@takram/three-geospatial-effects` | Post effects (lens flare, dithering, normal/depth helpers) | Alpha |

## Install (R3F)

```bash
npm i @takram/three-atmosphere @takram/three-clouds @takram/three-geospatial \
  three postprocessing @react-three/fiber @react-three/postprocessing @react-three/drei \
  3d-tiles-renderer
```

## The core recipe

```tsx
import { Canvas } from '@react-three/fiber'
import { EffectComposer, ToneMapping, SMAA } from '@react-three/postprocessing'
import { AerialPerspective, Atmosphere } from '@takram/three-atmosphere/r3f'
import { Clouds } from '@takram/three-clouds/r3f'

const Scene = () => (
  <Atmosphere date={new Date('2026-07-19T17:30:00+09:00')}>
    {/* your world: 3D tiles, terrain, meshes (unlit materials for post-process lighting) */}
    <EffectComposer enableNormalPass multisampling={0}>
      <Clouds qualityPreset="high" coverage={0.4} />   {/* before AerialPerspective */}
      <AerialPerspective sky sunLight skyLight />
      <ToneMapping />
      <SMAA />
    </EffectComposer>
  </Atmosphere>
)

export default () => <Canvas gl={{ depth: false }}><Scene /></Canvas>
```

Order matters inside `EffectComposer`: `Clouds` → `AerialPerspective` → tone mapping → AA. Update the sun with `atmosphereRef.current.updateByDate(date)` every frame to animate the time of day.

## Real places: photoreal 3D tiles

`examples/Globe.tsx` wires `TilesRenderer` from `3d-tiles-renderer/r3f` with `GoogleCloudAuthPlugin` (Google Photorealistic 3D Tiles, needs a Google Maps Platform API key with the Map Tiles API enabled) or `CesiumIonAuthPlugin` (Cesium ion token), plus DRACO, compression and fade plugins. `examples/3DTilesRenderer-Story.tsx` is the full scene used for Fuji, Tokyo and London. Place the camera with:

```ts
import { Geodetic, PointOfView, radians } from '@takram/three-geospatial'

new PointOfView(distance, radians(heading), radians(pitch)).decompose(
  new Geodetic(radians(138.634), radians(35.5)).toECEF(),   // Fuji: lon, lat
  camera.position, camera.quaternion, camera.up
)
```

The Fuji story uses heading -91°, pitch -27°, day 200, 17:30 local time, exposure 10.

## Lighting choices

- **Post-process lighting** (`AerialPerspective sunLight skyLight`): for huge scenes and 3D tiles; materials must be unlit (`MeshBasicMaterial`), Lambert-only.
- **Light-source lighting** (`<SkyLight>` + `<SunLight>` with standard PBR materials): for normal-scale scenes and objects.
- **Mixed**: both, with a lighting mask. See `references/atmosphere.md`.

## References

- `references/atmosphere.md`: every component (`Atmosphere`, `Sky`, `Stars`, `SkyLight`, `SunLight`, `AerialPerspective`), vanilla three.js usage, limitations
- `references/clouds.md`: cloud layers, weather, procedural textures, quality presets and performance tweaks
- `references/atmosphere-webgpu.md`: the newer WebGPU / TSL version
- `examples/`: the storybook scenes (they import storybook helpers; copy the parts you need)

## Gotchas

- Heavy: target desktop GPUs, use `qualityPreset="low"` or `"medium"` on laptops, and offer a video fallback for phones.
- Google 3D tiles require the on-screen attribution (`TilesAttributionOverlay`) and are billed per tile load; keep the API key restricted to your domain.
- After changing camera near/far (GlobeControls does this), call `adoptCameraSettings(camera)` on the effect materials, as the example does.

Source: https://github.com/takram-design-engineering/three-geospatial (MIT). See `LICENSE`.
