# Visual verification: evidence before “done”

Do not sign off from code, token declarations, a generated mock, an
accessibility tree, or an automation pass alone. Check the pixels actually
rendered in the intended engine. Preserve the user's visual references as
evidence, not as reusable shipped pixels.

## Before building

1. State the user job, focal region, peripheral status, palette roles and
   corner profile. When exploring, make two or three candidates using the
   **same content and viewport** so the design is the only meaningful change.
2. Pin an approved reference when one exists. Inventory regions: native
   layout/text/controls, SVG surfaces and icons, and necessary raster plates.
   Match the role, geometry and lighting of approved artwork. Render
   shadows, text, radius and interactive chrome in the component, never bake
   them into an illustration. If a plate needs transparency, open its alpha
   channel and composite on a light and dark ground; check clear holes,
   solid material, edges, halos, crop and adequate native resolution.
3. Record conditions: revision, renderer and platform, viewport, DPR,
   zoom/text scale, fonts loaded, data fixture and state, palette ID,
   normal/reduced motion. Note what the renderer or capture cannot observe.

## Rail regression gate

In the same live session, open and close the context slot without resetting the run. Capture both states and measure scene/rail y extents, positive horizontal gutter, HUD element identity, and every row rectangle. Desktop and phone landscape require a flush top and bottom and no HUD displacement at fixed viewport. Check for regressions from a new global masthead/footer, outer margin, endcaps, dynamic strings, and the larger-text portrait fallback. Use [the live rail check](../assets/minefield/verify-rail.html) as a repeatable baseline, then inspect the rendered pixels.

## Geometry contract

- One named stepped profile for a visual family. Define **one corner** and
  mirror it in x and y; the flat runs, step lengths, offsets and join order
  must be identical. A deliberate square viewport rail or separate media
  silhouette is a documented exception, not an accidental fourth style.
- Reuse the exact mask for face, side depth and relief. Recessed wells and
  controls may use a documented size tier, never independently drawn
  quadrants. For raised faces, use hard layered fills: the same reflected mask on a separate shadow below the face; no inset shadow, bottom border, blur, or clipped drop. Recessed content uses nesting and a darker fill. Keep hover, pressed,
  focused and disabled silhouettes stable; move only cosmetic layers.
  Focus may be a separate high-contrast boundary, not a substitute for
  a correctly shaped face.
- Capture corner crops at native scale and at 4× **nearest neighbor**. Look
  at all four corners of a button, well, slab, badge and overlay, including
  top/bottom joins, silhouette mirroring, shadow direction, pixel grid,
  focus clipping and unintended one-pixel seams. In tests, compare
  mirrored corner coverage or pixel masks with an explicit tolerance;
  computed CSS alone does not rule out a device-pixel seam. Sample the rendered bottom edge: last inside pixel is face, first rows below it are the shadow, next row is the underlying plane. Fail if no exterior shadow pixels exist or the bottom inside row contains a fake shadow stripe. Repeat for a rail well and a button in normal/pressed state.

## Capture matrix

| Evidence | Minimum exercise | Inspect |
| --- | --- | --- |
| Screens | Desktop, short desktop or 1280×720, phone landscape and narrow portrait, including relevant touch/controller layout | First read, center axis, rail grouping, title/caption baselines, board ratio, free-standing rail gutters, thicker consistent edge hierarchy, gap rhythm, viewport safe areas, true empty space, no surprise scrolling or overlap |
| Components | Rest, pointer hover, keyboard focus, press/release, selected, disabled; loading, empty, error, success where applicable | Stable hitbox and reserved focus space, sharp icon silhouette, correct stacking, consistent text/icon centering, disabled reason, current status not hue alone |
| Type and color | Normal plus 125–130%/larger text; long real copy and localized extremes; three palette directions; grayscale | Loaded pixel display face and Noto Sans secondary face, not an unintended fallback, pixel sampling when intended, no orphaned glyph or split clock, actual stage, rail, selection, primary action and foreground/background pairs; role 4 must not leak into counters; proportional accent footprint, optical alignment |
| Inputs | Keyboard traversal and return, touch sizes, controller direction if supported, double activation, open/dismiss and focus return | Native control semantics; no hover-only knowledge, focus traps or hidden scroll; clear one next action; no authority from visuals |
| Motion | Same fixture and interaction, normal and reduced; before, first changed, midpoint(s), last moving, settled; also interrupt/reverse | No geometry/stacking jump at boundary, no repeated entrance, brightness/opacity dip, lingering old content, shadow pop, or repaint order swap. State remains legible without movement. |
| Artwork | Actual screen crops plus native export | Correct asset, uncut focal artwork, crisp scaling, no fake placeholders, no unexpected chrome or alpha fringe |

## Weight and glyphs: release blockers

Run real UI, not just the resting main screen. Open every affected modal and
tooltip; inspect the fully settled shell, rim, body, and dedicated action lane.
Check all related buttons, gauges, size tiers, badge/text, hover and press
states in context. Compare each family's face, exterior depth, inset planes
and glyphs against the approved reference at comparable scale. A correct
shadow offset is not proof that the shell, inset plane and label read as a unit.

- At normal, enlarged text (at least 130%) and the smallest supported viewport,
  check ink clearance on **all four sides** of each label. Include descenders,
  diacritics, large live values and units, wrap boundaries, longest actual
  labels and font-load/fallback. Text box dimensions are not proof of visible
  ink. Inspect native pixels and integer zoom; supplement with text-run bounds,
  overflow checks and next/previous focus tests where available.
- Capture dialog open, shortest and longest content, keyboard-focus, one
  pressed frame, and the compact viewport with the footer reachable. Scroll
  only the body when space is constrained. Verify Esc/Back restores focus and
  the underlying task keeps its intended state. Inspect the HUD near zero,
  mid-progress, at maximum and each terminal state.
- Before deployment verify the exact candidate build and regenerated evidence.
  A clipped glyph, concealed focus, fake shadow, missing state, or unresolved
  deviation from the specified reference blocks “ship.” If you cannot gather
  evidence, say what wasn't tested and keep the candidate in preview.
- Check both phone orientations with real safe areas where supported. Rotate
  during play and with an open dialog; the game, clock and focus must survive.
  Prefer landscape by layout, not by blocking portrait.

## Keep evidence pixel-faithful

- Save straight from the renderer as full-color RGB/RGBA PNG. Screenshots are
  not texture exports: do not reduce them to an indexed palette, add diffusion
  or ordered dithering, sharpen, or convert to lossy image formats. Use only
  lossless compression. For a diagnostic zoom use an integer nearest-neighbor
  copy and keep the native original for comparison.
- Reopen the **published file** at 1× and inspect a zoom of at least one flat
  well, one gradient and one high-contrast edge. If it differs from the raw
  screenshot, isolate the export step before changing palette, corner or
  rendering code. A deliberate dithered artwork layer is a different case:
  confine it to the authored layer and do not dither the entire screenshot.

## Follow the change through the whole project

For every edit, list affected paths **before** calling it fixed: all screens
using the changed component or tokens, all affected states, screen sizes,
themes and input methods, and every derived screenshot, guide and example.
Review each consumer that exists in the project, not just the one in the
reported screenshot. If a shared label or theme rule changed, check the
neighboring controls and the published gallery too. Re-run the relevant tests
plus the unaffected core journeys, and record anything you could not verify.

## Close the review loop

- If the capture is blank, wrong, stale, tiny, missing a font, unfinished or
  missing a required state, mark **recapture**. Check comparable frames before
  drawing conclusions; a reduced-motion test that records the wrong
  interaction does not count.
- Rank real problems by impact and attach coordinates, crops, expected versus
  observed behavior and a proposed change. Fix the system token or shared
  primitive once; do not patch identical symptoms with unrelated per-screen
  offsets. Keep the original hierarchy, brand and meaning.
- Re-run the same captures after fixes, check adjacent surfaces and list
  resolved, partial and new findings. A browser automation pass verifies
  only measured claims. For consequential polish, have fresh eyes review
  the before/after frames without telling them what the author intended.
- Return **ship within the tested scope**, **fix remaining defects**, or
  **recapture**. Report untested engines, missing states or limitations.
  Never label visual verification complete just because lint/tests are green.
