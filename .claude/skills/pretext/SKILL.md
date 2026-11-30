---
name: pretext
description: Measures and lays out multiline text without touching the DOM, using Cheng Lou's Pretext (@chenglou/pretext), and flows text around shapes, images or a moving object live on canvas, SVG or DOM. Use for text that wraps around anything, shrink-wrapped chat bubbles, editorial magazine layouts, masonry or virtualised lists that need exact text heights, line clamping with ellipsis, or checking that labels never overflow.
---

# Pretext

Pure JS/TS text measurement and layout. It uses the browser's own font engine through canvas once, then computes line breaks with plain arithmetic, so there is no `getBoundingClientRect` or reflow. Handles every script (CJK, Arabic, emoji, mixed bidi). Demos: https://chenglou.me/pretext/ and https://somnai-dreams.github.io/pretext-demos/

## Install

```bash
npm install @chenglou/pretext
```

## Pattern 1: height without the DOM

```ts
import { prepare, layout } from '@chenglou/pretext'

const prepared = prepare(text, '16px Inter')          // once per text + font
const { height, lineCount } = layout(prepared, 320, 24) // cheap; call on every resize
```

- `font` is a canvas font shorthand and must match the CSS exactly (weight, size, family). `lineHeight` must match CSS `line-height` in px.
- To paint it, give one element the same font, line-height and width, plus `overflow-wrap: break-word`: the browser wraps to the same lines.
- Options: `{ whiteSpace: 'pre-wrap' }` for textarea-like text, `{ wordBreak: 'keep-all' }`, `{ letterSpacing: n }`.
- Wait for web fonts (`await document.fonts.ready`) before `prepare()`, or the measurements use the fallback font.

## Pattern 2: text that wraps around anything

Use `prepareWithSegments` and pull one line at a time, giving each line its own width:

```ts
import { prepareWithSegments, layoutNextLineRange, materializeLineRange, type LayoutCursor } from '@chenglou/pretext'

const prepared = prepareWithSegments(article, '18px "Newsreader"')
let cursor: LayoutCursor = { segmentIndex: 0, graphemeIndex: 0 }
let y = 0
const lineHeight = 28

while (true) {
  // ask your shape how much room this row has: an image, a circle, a cursor-following blob...
  const { x, width } = freeSpanAt(y, lineHeight)
  const range = layoutNextLineRange(prepared, width, cursor)
  if (range === null) break
  const line = materializeLineRange(prepared, range)
  ctx.fillText(line.text, x, y)           // or position a <span>, or an SVG <text>
  cursor = range.end
  y += lineHeight
}
```

Re-run the loop every frame and the text re-flows live around a moving object; this is cheap because `prepare` already happened.

## Other useful calls

| Need | Call |
|---|---|
| All lines at one width | `layoutWithLines(prepared, maxWidth, lineHeight)` → `{ lines: [{ text, width, start, end }] }` |
| Shrink-wrap a bubble to its widest line | `measureLineStats(prepared, maxWidth).maxLineWidth`, then width `Math.min(Math.ceil(w), maxWidth)` |
| Widest line with only hard breaks | `measureNaturalWidth(prepared)` |
| Walk lines without allocating strings | `walkLineRanges(prepared, maxWidth, line => ...)` |
| Mixed fonts, @mentions, chips, inline images | `@chenglou/pretext/rich-inline`: `prepareRichInline([...items])`, `walkRichInlineLineRanges`, `materializeRichInlineLineRange`; pass `{ width }` for an inline box |
| Hyphenation | Insert soft hyphens (U+00AD) before `prepare()` |

## Where it pays off

- Text around a product photo, a 3D object or the cursor (editorial landing pages).
- Virtualised feeds and chats with exact row heights, no layout shift when text loads.
- Masonry grids and JS-driven layouts that need text heights up front.
- Build-time checks that button labels and nav items never wrap, in every language.

## References

- `references/api.md`: the full README with the API glossary and all types
- `references/markdown-chat.md`: patterns for a long chat or list (virtualisation, streaming, markdown)

Source: https://github.com/chenglou/pretext (MIT). See `LICENSE`.
