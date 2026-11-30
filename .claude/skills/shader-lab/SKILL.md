---
name: shader-lab
description: Works with basement.studio's Shader Lab, a "Photoshop for shaders" editor that stacks layers like halftone, dithering, CRT, ASCII, ink, pixel sorting and chromatic aberration over images, video, text or gradients, then exports the composition as a config that the @basementstudio/shader-lab React runtime renders (as a component, a three.js texture or postprocessing over a scene). Also covers driving the editor from Claude through its MCP server. Use for stylised image/video treatments, retro or print looks, and post effects on WebGPU.
---

# Shader Lab (basement.studio)

Editor: https://eng.basement.studio/tools/shader-lab (community gallery: https://eng.basement.studio/tools/shader-lab/community). You design a composition from layers on a timeline, then ship it with the React runtime.

## The workflow

1. **Design** in the editor: a source layer (image, video, live camera, gradient, text or a custom TSL shader) plus effect layers stacked on top (ASCII, dithering, halftone, CRT, ink, pattern, particle grid, pixel sorting, posterize, slice, edge detect, displacement map, directional blur, chromatic aberration, blob tracking). Layers have blend modes, masks and keyframes.
2. **Export** the composition config from the editor (a `ShaderLabConfig`: `layers`, `timeline`, optional `composition` size).
3. **Render** it in your app with the runtime below. Host every media file at a URL the browser can reach and put it in `layer.asset.src`.

Optional: let Claude build the composition in the editor (see MCP below), then export.

## Runtime install

```bash
npm install @basementstudio/shader-lab three
```

Peer deps: `react`, `react-dom`, `three`. **Requires WebGPU** in the browser; all APIs are client-side (`"use client"` in Next.js).

### 1. Render a composition

```tsx
"use client"
import { ShaderLabComposition, type ShaderLabConfig } from "@basementstudio/shader-lab"
import config from "./hero-composition.json"

export function HeroTreatment() {
  return (
    <ShaderLabComposition
      config={config as ShaderLabConfig}
      onRuntimeError={(msg) => msg && console.error(msg)} // called with null once resolved
    />
  )
}
```

Aspect ratio is preserved only when `config.composition` is set; otherwise it fills its container.

### 2. As a texture in your own three.js / R3F scene

`useShaderLab(config, { width, height })` returns `{ texture }` (a `THREE.CanvasTexture`). Set `texture.needsUpdate = true` each frame and use it as `material.map`. Works with WebGL or WebGPU host scenes.

### 3. As postprocessing over your scene

`useShaderLab(...).postprocessing` takes your scene rendered to a texture and runs the Shader Lab effect layers over it. It must share the same `THREE.WebGPURenderer` as the scene.

Full code for all three, the hooks (`useShaderLabCanvasSource`, `useShaderLabTextureSource`, `useShaderLabPostProcessingSource`), classes, clock utilities and the custom-shader (TSL `Fn()`) contract: `references/runtime.md`.

## Let Claude drive the editor (MCP)

Add the MCP server (no repo or install needed):

```json
{ "mcpServers": { "shader-lab": { "command": "npx", "args": ["-y", "@basementstudio/shader-lab-mcp"] } } }
```

Open the editor in a WebGPU browser with `?agent=1` (for example `https://eng.basement.studio/tools/shader-lab?agent=1`), then call `get_project_state` to confirm the connection. Tools: read (`get_project_state`, `get_layer`, `list_layer_types`, `describe_layer_type`, `screenshot`), edit (`add_layer`, `update_layer_params`, `reorder_layer`, `set_layer_visibility`, ...) and custom shaders (`write_custom_shader`, which returns compile errors, plus `get_shader_api_reference`). Every change goes into the editor's undo history. One editor tab at a time; the bridge listens only on 127.0.0.1. Details: `references/mcp.md`.

## Gotchas

- WebGPU only: Chrome/Edge 113+, Safari 26+, Firefox 141+. Provide a fallback (a still image or a pre-rendered video of the composition) for other browsers.
- Media URLs in the config must be reachable from the deployed site (same origin or CORS-enabled).
- Live camera layers need HTTPS and a camera permission prompt; don't autoplay them on a landing page.

Source: https://github.com/basementstudio/shader-lab (Apache-2.0). See `LICENSE.md`.
