# Recreating the reference UI, pass by pass

Read this before a fidelity build. Start with one scene of the reference at a
known scale; rebuild its elements from their layout roles and draw passes,
rather than styling an unrelated native widget until it looks similar.
Use the [source register](evidence.md) to trace builders, measurement, paint,
input and transitions. Source art and source code are not dependencies.

## 1. Measure and align

Resolve a content tree before painting. Text leaves measure their actual face
and size; explicitly account for font-specific width factor, line height, and
ink offset. Images and spacers have their own extents. Measure each container
bottom-up with intrinsic sizes, requested minimums, asymmetrical content
groups, and the embossed child’s extra depth. Stack rows and center peers
over a shared width; align columns against a shared height as intended. Then
position children and propagate transforms. Source text can be remeasured on a
second pass under maximum dimensions; for accessibility, adapt that behavior
with wrapping, reflow or a body scroll region rather than blindly shrinking text.

For a plain options panel, source baselines are a 0.07-unit nesting gap at
the outer frame, 0.20-unit inner padding, 0.10-unit frame emboss, a nominal
7-unit body width floor, and repeated 5 × 0.9-unit menu buttons. Back is a
distinct bottom row. For the tooltip, the source frame uses 0.05 padding and
0.07 emboss, tint/face inset 0.07; the light description panel and separate
badge use 0.05 emboss. The title has its own row. These are world-unit
starting points, not viewport pixels. Exact source art, labels and colors
are not needed for a faithful recreation of the drawing system.

## 2. Paint material, not CSS box styling

Use one rounded stepped profile family. For fidelity, start the art-grid step
at 0.8 above a 3.5-unit short side, 0.6 above 0.3 units, otherwise 0.15. The
historical corner arrays are not perfectly symmetric; the supplied skill
intentionally uses a mirrored profile. Tune the step reach for a slightly
rounder corner and visibly thicker frame while preserving crisp grid joins.
Derive the inner contour from the outer one, not an unrelated corner radius.

Paint in this order:

1. **Projection (raised items only):** cast the face silhouette onto the
   underlying plane before the face is drawn. In source terms the light
   displacement vector is based on position in the room. For horizontal
   normalized position u, the source vector is (1.5 × (2u − 1), −1.5);
   the shadow uses the negative of this vector times 1.5. Its draw scale
   is 0.98 about the center and default black alpha is 0.3 times face alpha.
   Use the matching CSS/SVG draw-space transform in another renderer.
2. **Emboss (solid volume):** a separate darkened copy of the contour displaced
   down by the requested depth in world units. That depth survives even
   if projections are disabled. The source darkens the emboss more on hover.
   Do not confuse this solid thickness with the cast shadow.
3. **Face and nested planes:** solid skin for frames, distinct face within the
   outer rim, inset or contrasting description plate, then real children.
   For progress, draw the empty shape then the same fill shape clipped at
   the measured fraction. Keep zero empty and one completely filled. Never
   clip the host, glyphs, focus or shadows to simulate material.
4. **Ink and focus:** draw optional tight ink relief before the display label;
   prose uses Noto Sans with clean contrast. Add a separate stepped focus
   boundary after the face, independent of tactile motion. A role label or
   marker, not just a hue, identifies selected/disabled state.

[Surface pose helper](../assets/reference/surface-pose.mjs) computes the
source-relative paint offsets, focus curve, size thresholds and progress
fraction. It does not replace layout or input. Its clamping and reduced-motion
behavior are defensive adaptations.

## 3. Move visual layers, not the input box

On hover change the owned face/tint and appropriate emboss pigment, not the
surrounding layout. In the original, pressed state persists during a held
hover/drag or for 100 ms after a committed activation. The face moves along
the projection, takes a 0.985 scale and closes the shadow separation. The
glyphs inherit the parent’s visual offset. Keep input bounds and focus fixed.
If the pointer leaves, focus is lost, an overlay replaces the control, or
input is cancelled, settle visuals immediately without duplicating a command.

On focus the original introduces a short quadratic flare, adding
50 × max(0, 0.3 − elapsed)² to a 1.5-art-pixel outline. Keep the settled
outline visible. Reduced motion removes displacement and flare while retaining
a static pressed/focus cue. Measure press, hold and return as distinct frames.

On overlay open, the source introduces a screen scrim and moves one control
scope from an initial offset toward center. It replaces a prior overlay,
clears stale captured input, and pops its navigation scope on dismissal.
Recreate those relationships separately from game time. Don't implicitly
pause a timed game merely because a dialog opened. Use safe travel and
immediate focus in your engine; do not move HTML dialog ink outside the
viewport to start an animation.

## 4. Prove it transfers

Open the [Minefield reference](../assets/minefield/index.html) from a local server. Compare playing without and with the independent briefing. This example validates the rail geometry in a working game; the pose helper documents the source-relative draw stack separately. Neither claims framebuffer identity.

Capture a progress well, a repeated-action stack, a text-heavy tooltip or
dialog and a focused/pressed control. Compare shell/rim/face contours and
actual ink clearances at the same scale as the reference. Repeat with the
phone on its side, portrait fallback, enlarged text, and reduced motion.
Separate measured reference behavior, deliberate design variations, and bugs.
An approximation may be useful, but it is not a verified recreation until this
comparison passes in the target renderer. See the full [release gate](visual-verification.md).
