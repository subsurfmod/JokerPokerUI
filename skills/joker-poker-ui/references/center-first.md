# The signature rail: a continuous plane and a persistent HUD

The rail is **horizontally inset and vertically flush**, not a floating panel.
In the supplied play/shop screenshots, the left edge is around 4% of the
frame and the rail occupies roughly 22% of the width. Its slab crosses
the very first and last scanlines. Right placement is equally valid:
mirror the horizontal gutter. The stage occupies the remaining width.

## Two layers of layout, not a stack of header cards

| Slot | Play state | Shop state | Invariant |
| --- | --- | --- | --- |
| Continuous side slab | A largely quiet upper region; vertical divider | Same slab; divider tint can reflect the scene | No gap at y=0 or at the bottom edge; no outer top/bottom corners |
| Independent context | Empty when there is nothing useful to display | Shop marquee and short description | It stays inside the reserved space; never pushes the HUD |
| HUD | Score strip, large calculation well, action/counter block | Same rows at the same screen locations | Same component and data bindings; same anchor, geometry, color meanings |

The screenshot measurements are approximate, not arbitrary spacers: the
HUD begins around 37% down the reference frame, and its lower controls end
near 95%, leaving a small **internal** floor for shadows and focus. The
slab itself still reaches 100%. Different viewports can compact the layout,
but a screen/state switch at the same size must not move these anchors.
Use the earlier challenge state as a third check: it may introduce a new
header/context, but it is still not a reason to rebuild the run HUD.

### Implementation

- Make the rail a child of the full-height scene, not of the stage content,
  a page banner, or a centered card wrapper. For a web game, the root scene
  starts at y=0 and uses at least `100svh`; the rail stretches across that
  grid row. Use lateral layout gutters, not all-sides container padding.
  If the page scrolls, the slab stays continuous through the scene; for
  supported game viewports keep the main controls in reach.
- With a fixed-size scene, a `minmax(0, 1fr) auto` rail resolves to a
  reserved flexible context slot and an intrinsic HUD at the lower edge.
  If safe viewport size changes, recompute both together. Wrap or scroll
  oversized *context content* or compact it; never let its minimum size
  push the run cluster or clip glyphs. Pad from device safe areas inside
  the rail. Check the edges of the actual scene, not of a framed mockup.
- Keep the HUD mounted while the stage changes. No second DOM/HUD copy,
  transient remount, new timer, or front-to-back reordering. Set fixed
  numeric slots or measure long labels up front so a data update doesn't
  change row geometry. Focus returns to its opener after dismissing a
  dialog. A true layout breakpoint may reflow the cluster without changing
  game state.
- The balancing convention is strong wells on a quiet slab: a slim status
  strip, a deep activity well with substantial value faces, then tall
  action blocks alongside a compact group of counters. Use the size and
  value hierarchy, not the poker-specific labels or invented counters.
- For a phone, prefer a useful landscape composition. Keep the stage
  first in portrait and retain any essential live status there. Do not
  turn the portrait fallback into a blocker for play.

## Verification contract

At the same viewport, compare **context absent**, **context present** and
one live state update. In both desktop and landscape, require rail top and
bottom to match the scene within one rendered pixel; require a real positive
horizontal outer gutter. Compare the HUD's bounding box, row bounds, and
element identity. At fixed viewport these must not change across context
swaps. Inspect both raw captures: the upper slot may change, the lower run
HUD must not. Test large text, keyboard focus, shadow clearance, and the
portrait reflow independently. Do not infer continuity from two similar
static mockups.
