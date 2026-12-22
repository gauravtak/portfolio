# 3D experience

## What the visitor gets

- One cloud of glowing dots sits behind every page and changes shape to match the section on screen.
- Moving the mouse pushes the dots, dragging empty space spins the shape, clicking sends a ripple.
- Pointing at a project, tool or skill area shows its shape.
- A playable 3D sliding puzzle on the home page (mouse, touch or arrow keys).
- A pause button stops all animation. The choice is remembered, and the system "reduce motion" setting is respected.

## How it works

| Part | File |
| --- | --- |
| Sections say which shape and side they want | `src/components/ui/Section.tsx` |
| Current shape, including hover previews | `src/scene/sceneStore.ts` |
| Shape generators (plain math, no model files) | `src/scene/shapes/` |
| Morph, push and ripple run on the graphics chip | `src/scene/shaders.ts` |
| Position and size per screen width | `src/scene/layout.ts` |

## Adding a shape

1. Write a function returning parts in `src/scene/shapes/`.
2. Register it in `src/scene/shapes/index.ts`.
3. Use its name in a `Section` or in `src/content/`.

## Decisions

- Plain `three` without a React wrapper: one particle system and one small puzzle did not justify more dependencies.
- `three` is loaded after the page text, so reading never waits for graphics.
- Project shapes are generated in code, so there are no model or image downloads.

## Performance

- Fewer dots on screens under 768px.
- A device that averages under 40 frames a second after start-up gets half the dots at normal resolution.
- The puzzle only draws while it is on screen.

## Limitations

- Without WebGL the 3D background and puzzle are absent. All text and links still work.
- Behind text on narrow screens the shape is faint on purpose.
- Frame rate was measured on one laptop with a dedicated graphics card, not on a real phone.

## Dependencies

`three`, `@fontsource-variable/inconsolata`, `@fontsource-variable/space-grotesk`. Tests use `vitest` and `@playwright/test`.
