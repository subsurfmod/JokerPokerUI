# SVG art workflow

An interface needs a visual focal point as well as usable controls. Default to a
small **functional icon family** plus **one expressive illustration family**.
A menu can pair a hero crest with action icons; an inventory can pair mapped
item illustrations with action and status glyphs. On a graphic, use the same
icon language in the composition instead of putting a sprite sheet beside it.

## Make and integrate

1. Inventory the primary actions, modes and statuses (for example, build, pack,
   compare, reset and locked). Define a silhouette and an intended display size
   for each. Pick a distinct emblem or illustration for the hero or most valuable
   object. Never draw arbitrary ornament before choosing the screen's focal point.
2. Draw actual SVG files. For action icons start with a **24×24** viewBox, a
   **2–3 unit** safe inset, low path count, consistent filled silhouettes or
   consistent stroke weight, and integer geometry. Build larger illustration art
   on a separate **64- or 96-unit grid**. Give each item its own recognizable
   silhouette and use a shared palette, motif and light direction. Do not use
   emoji, font glyphs, traced game art, stock icon soup, external hotlinks, or
   scripts embedded in SVG. Do not convert labels into paths.
3. Put named assets in the target project's source tree and reference them from
   actual buttons, HUD labels, item card data or hero composition. Use SVG
   images/components on web, TextureRect or icon resources in Godot, and
   Vector Graphics or SVG-derived sprite imports in Unity. Where the engine
   can't render required SVG features, keep SVG as editable source and commit
   a PNG generated at target integer scales alongside it. Never leave the
   vector masters orphaned or require a designer to wire them later.
4. Keep readable labels for unfamiliar or consequential actions. Decorative
   icons next to equivalent text should have empty alt text or be hidden from
   accessibility; icon-only controls need an accessible action name. Use focus
   outline, silhouette, label, or shape changes for non-color state cues.
   Animation belongs on the visual layer; the hitbox and focus order hold still.
5. Verify assets in the real UI. At nominal icon size, full desktop and the
   smallest intended viewport, inspect authored SVGs for clipping, invisible
   strokes, missing loads, accidental blur, low contrast and layout crowding.
   Test one affordance without relying on hue. Show an implemented screen, not
   just an icon sheet. A list of generated files is not proof they were used.

## Reference

[Signal Table](../assets/reference/index.html) uses a full-height signature rail and mounts a distinct
[crest](../assets/reference/art/signal-crest.svg), custom action icons such as
[transmit](../assets/reference/art/transmit.svg) and [reset](../assets/reference/art/reset.svg),
paired meter marks, and four themed card illustrations such as
[Beacon](../assets/reference/art/beacon.svg) and [Lattice](../assets/reference/art/lattice.svg).
Use the common geometry as a template; generate art whose motif and control
semantics belong to the new project.
