---
name: react-three-fiber
description: Builds three.js 3D scenes declaratively in React with React Three Fiber (@react-three/fiber, R3F v9 for React 19) - Canvas setup, meshes and materials in JSX, useFrame animation, pointer events, loading GLTF models and textures, performance and common pitfalls. Use for any 3D in a React or Next.js site, and as the base layer for drei, postprocessing, ShaderGradient, three-geospatial and similar libraries.
---

# React Three Fiber

A React renderer for three.js: `<mesh />` becomes `new THREE.Mesh()`, with no overhead and nothing from three.js missing. Most of the 3D sites in this skill set are built on it. Examples gallery: https://r3f.docs.pmnd.rs/getting-started/examples

## Install

```bash
npm install three @types/three @react-three/fiber
npm install @react-three/drei            # helpers: OrbitControls, Environment, useGLTF, Text, ...
npm install @react-three/postprocessing  # bloom, DOF, vignette, ...
```

Pair majors with React: `@react-three/fiber@9` ↔ React 19, `@8` ↔ React 18. Next.js 15 App Router needs v9 + React 19. Put the canvas in a `'use client'` component.

## Minimal scene

```tsx
'use client'
import { Canvas, useFrame, type ThreeElements } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { useRef, useState } from 'react'
import type { Mesh } from 'three'

function Box(props: ThreeElements['mesh']) {
  const ref = useRef<Mesh>(null!)
  const [hovered, setHovered] = useState(false)
  useFrame((_, delta) => { ref.current.rotation.y += delta * 0.5 })   // mutate, don't setState
  return (
    <mesh {...props} ref={ref}
      onPointerOver={(e) => (e.stopPropagation(), setHovered(true))}
      onPointerOut={() => setHovered(false)}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={hovered ? 'hotpink' : 'orange'} />
    </mesh>
  )
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [3, 2, 5], fov: 45 }} dpr={[1, 2]}>
      <Environment preset="city" />
      <Box position={[0, 0, 0]} />
      <OrbitControls enableZoom={false} />
    </Canvas>
  )
}
```

The `<Canvas>` fills its parent: give the parent a height.

## Rules that prevent most bugs

- Animate in `useFrame` by mutating refs. Never `setState` every frame.
- Constructor arguments go in `args` (`<boxGeometry args={[1, 1, 1]} />`); changing `args` rebuilds the object.
- Nested properties use dashes: `position-x={1}`, `material-color="red"`.
- `attach` puts a child on a parent property (`<color attach="background" args={['#000']} />`).
- Load assets with `useLoader` / drei's `useGLTF` / `useTexture` inside `<Suspense>`; preload with `useGLTF.preload(url)`.
- Turn a model into a component with `npx gltfjsx model.glb --transform` (also compresses it).
- Hooks (`useFrame`, `useThree`, `useLoader`) work only inside `<Canvas>`.
- Re-use geometries and materials; for many copies use `<instancedMesh>` or drei `<Instances>`.
- Use `frameloop="demand"` for mostly static scenes and call `invalidate()` when something changes.

## References

- `introduction.md`, `installation.md`, `your-first-scene.md`, `how-it-works.md`
- API: `canvas.md`, `hooks.md`, `events.md`, `objects.md`, `typescript.md`, `additional-exports.md`, `testing.md`
- `pitfalls.md` and `scaling-performance.md`: read before shipping anything heavy
- Tutorials: `basic-animations.md`, `events-and-interaction.md`, `loading-models.md`, `loading-textures.md`, `v9-migration-guide.md`

All under `references/`. They are MDX pages from the official docs, so ignore JSX doc widgets like `<Sandpack>` in them.

## Shipping checklist

- `dpr={[1, 2]}`, compressed GLB (Draco/Meshopt), KTX2 textures where possible
- a static poster or CSS fallback while loading and for `prefers-reduced-motion`
- pause rendering off-screen (drei `<View>` / `frameloop` / IntersectionObserver)
- check on a mid-range phone, not only on a desktop GPU

Source: https://github.com/pmndrs/react-three-fiber (MIT, Poimandres), docs at https://r3f.docs.pmnd.rs. See `LICENSE`.
