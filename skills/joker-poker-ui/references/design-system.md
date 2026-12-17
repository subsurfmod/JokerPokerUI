# Design system

Use [tokens](../assets/tokens.json) as machine-readable truth. Numerical values below are observations unless marked as adaptations. A world unit is not a CSS pixel.

## Geometry and hierarchy

- Source room: **20 × 11.5** units. Nominal **20 art pixels/unit** before the viewport zoom, initial zoom **3.65**. Size the room from the smaller dimension of the viewport; anchor rather than stretching all objects. Preserve **35:47** card aspect, baseline extent **2.4 × (35,47)/41**, selected rise **20% of card height**. Preserve integer sampling for pixel sprites, not necessarily integer scaling for the whole window.
- Neutral shell uses **#374244** and a raised rail **#4F6367**. A hard lower shadow establishes mass. Inner wells make numbers look seated rather than sprayed onto a card. Stack outer translucent dark rim, state-tinted surround, then the darker well. Source insets: **0.03 / 0.05 / 0.08 units**; generous menu inset **0.20**.
- Corners are stepped polygons, not anti-aliased pill radii. At each corner, inset **4s** on the outermost scanline, **2s** on the next, **1s** for rows 2–3, then full-width. The source uses step **s=0.8** art px if the minimum side exceeds **3.5** world units, **0.6** if above **0.3**, otherwise **0.15**. Adaptation: round it on the output art grid to avoid uneven sampling.
- The default repeated control is **2.7 × 0.9** units; label width ceiling is about **width−0.2**. Source bottom action rail has two **3.65 × 1.55** anchors around a **2.65 × 1.35** secondary stack. Structure the rail around one primary action; do not place four equal CTAs over the art.
- HUD pattern is a left spine, with target/current score → paired operands → resources and counters. A left operand is blue, a right multiplier coral, and the operator is a narrow gutter. Use deep wells (#009DFF and #FE5F55 for the operands), not a large gradient. Label compact counters above their values; numeric type is roughly **2.35×** its nearby caption in the source. Between adjacent HUD wells use **0.13** units.
- Layout families: stage/encounter = one prominent current choice and clear future choices; collection/shop = compact product strip, prominent price tag and an auxiliary inspector; tooltip = short title, pale body inset, badges near the relevant text; overlay = centered inset shell with a single explicit back action and an input scope independent of the background.
- Screen-specific palette changes tint the room and frame; semantic colors stay attached to their meaning. Blue = base score; coral = multiplier/destructive action; warm gold = currency; mint = confirmation/progress. Label these values or provide distinct glyphs. Use high-contrast text and a focus mark that does not require color recognition. For web body text, prefer an accessible UI face; keep pixel type for headlines and compact labels.

## Material, readability and inputs

Shadow is displaced, not a blur: body shadow scales **0.98** and uses black at **0.30 × face alpha**. Hover tint is **#00000055**. Press shrinks only the rendered body to **0.985**, removes its depth and lasts through the source **100 ms** click-feedback window. Keep the focus and input rectangles fixed. Disabled controls need both a muted surface and a textual reason when it affects a decision. Explain rather than flaunt unavailable actions.

Animation sits behind critical labels or on the acting object. If mixing materials, keep a common hard silhouette. Edition-like effects should use a mask confined to the object, ordered **shadow → base → surface effect → status icon → text/focus**. Distinguish a change of material from a change of authority. An optional CRT effect may affect the ambient/game layer, not required forms, controls or all page text.
