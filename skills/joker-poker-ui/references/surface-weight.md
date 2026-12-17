# Surface weight and text fit

Use this reference before selecting primitives for a game UI. The rule is not
“put a shadow on every rectangle.” Every element must read as belonging to a
physical plane. Weight comes from a shared contour, the separation of adjacent
tones, visible thickness where an object has thickness, and readable type.
Apply the same family to the HUD, dialog, menus, tooltips, buttons and badges.
A popup is not an exempt web-style card.

For measured render order and press/focus math, read [the render recipe](render-recipe.md).

## Define the cross-section first

| Role | Build it this way | It fails when |
| --- | --- | --- |
| Backdrop | Quiet field. For a modal, darken the scene with a separate scrim. | The scene shows through the modal's face and disrupts copy. |
| Raised frame | Hard underside below the face; opaque stepped shell with a contrast-safe stepped rim. Derive any inset contour from the same corner profile. | Square container/border surrounds beveled controls; the rim or cast depth disappears at the corners. |
| Inset well | A distinct nested plane with its own stepped boundary. Use a quiet low-contrast well for meters; for a tooltip or rules card, a contrasting opaque inset can make the copy feel printed on a distinct surface. | One outline or fake inset stripe has to do all the work. |
| Raised control | Same silhouette and down-light direction as its ancestor; solid face and exterior relief. Related actions keep equal widths, heights, and actual ink baselines. Press the painted face and its contents toward the stationary shadow. | A border, blurry drop, or inset shadow stands in for depth; a glyph or focus ring moves off its hit region. |
| Readout, badge, track | Use a dedicated label/value lane; reserve enough line room for value, unit and descenders. Tags occupy a separate badge plane only when useful. The progress fill is clipped by its own track, not the containing well. | Numerals and caption look squeezed onto a common line, the track intrudes into ink or padding, or the badge looks actionable when it is not. |
| Text and icon | Match the silhouette and typographic rhythm. For short pixel display labels, use a tiny hard down-offset of ink if needed against the face; keep body copy clean. Accent only meaningful values or terms. | Font substitution, mixed baselines, wrapping through chrome, or repeated decorative accent that competes with the focal action. |

Use shared tokens for a slightly rounder stepped profile, thickness tiers,
rim width, spacing and type scale. Increase shell rim and outside relief
before adding detail; keep tiles and insets on the same profile at smaller
tiers. Use Noto Sans for secondary text and retain the pixel face for display
labels and key values. Match the proportions to the reference before choosing a theme.
The shell should usually have visibly more thickness than its buttons; details
like a progress track, a status separator or prose shouldn't gain the same
elevation as an action. Tone/rim/underside must be distinguishable in grayscale
and against the actual background. Use the four palette roles; reserve the rare
signal hue for the single focal action or signal. Contrast-safe derived tones
and neutral ink/paper are not extra palette roles.

## Compose dialogs, tooltips and readouts

- **Menu/dialog:** one centered, opaque raised shell on a separate scrim.
  Use a common gutter, a clear title or coherent action stack, and an anchored
  footer. When there are repeated peer actions, align them to one width and
  optical baseline. Give the one dismissal/confirmation its own lane, visually
  separated from the body. An information-only dialog can use a single
  footer action across its padded width; do not invent menu buttons.
- **Tooltip:** compact stepped frame, a distinct title, contrast-safe inset
  description body, and a category badge only if meaningful. Body copy wraps
  into natural phrases; emphasize important inline values without changing
  line height. Re-anchor the tooltip before it clips, and do not block the
  underlying interaction.
- **Progress readout:** caption, value with denominator/unit, and progress
  track occupy three intentional lanes. Use tabular digit widths or measured
  widths for changing values. Let the row wrap into a second line at a
  content breakpoint; don't squeeze the unit into a narrow gap. Check empty,
  near empty, odd intermediate values, full and the longest terminal label.
- **Implementation:** layout boxes own measurement, padding, text flow, hit
  regions and focus. Decorative siblings own masks, rims and shadows. Mask
  painted planes, not the text/container. Avoid fixed text-bearing heights;
  use a minimum block size plus intrinsic content. Keep icons in a bounded
  slot, allow prose to wrap, and provide internal dialog-body scrolling on
  short viewports while preserving the footer. Reserve clearance under each
  action for raised pixels and for keyboard focus.

These are observed composition principles from the supplied menu and tooltip
crops and original adaptations for readouts. They are not a claim that the
browser demo duplicates the original rendering pipeline. Do not ship the
reference frames or their art.
