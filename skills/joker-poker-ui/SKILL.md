---
name: joker-poker-ui
description: Build center-first game interfaces with a full-height side rail, persistent HUD, weighted color roles, tactile stepped controls, and original SVG art. Also use for board games, game-dev sites, and graphics when this visual language fits.
license: MIT for skill and examples; see assets/fonts/NOTICE.md for typeface terms.
metadata:
  author: subsurfmod
  version: "1.3.0"
---

# Joker Poker UI

Build the screen around the object the player came to use. The rail keeps
decision-relevant state at a fixed address while the stage changes.

## The layout contract

1. **Inset sideways, flush vertically.** On desktop and playable phone
   landscape, the side rail begins at the scene's top edge and runs all the way
   to its bottom edge. Keep a horizontal gutter between it and the screen
   edge. These are independent axes. No top or bottom margin, outer rounded
   endcaps, global header/footer consuming the vertical span, or freestanding
   card. The rail is a continuous scene surface; round and step the components
   *inside* it. A safe area pads contents, not the slab.
2. **Persistent HUD below, replaceable context above.** Use one HUD instance
   with a stable lower anchor. At a fixed size, switching screens leaves the
   HUD's frame, row boundaries, typography, and semantic color assignments
   unchanged; data can update. The independent slot above it can be empty,
   show the current challenge, or render a shop sign. It never adds a row,
   squeezes the HUD, or becomes a permanent title/hero. See the
   [rail anatomy and state comparison](references/center-first.md).
3. **Keep play in the center.** Measure the main board in the remaining stage,
   not against the window's midpoint. Use the source HUD's rhythm: a thin
   readout, a deep well with substantial values near its base, then a compact
   lower split of tall actions and grouped counters. Map those slots to real
   data and actions. Do not manufacture two numbers merely to imitate an
   operator or add decorative dashboard cards to fill space.
4. **Prefer landscape for a game on a phone.** Keep the board and full-height
   rail together where play and touch targets fit. In tight portrait, put the
   board first, retain essential live context beside it and put the rail below.
   Never block portrait, force rotation, or reset the run, timer, or focus.

## Material, type and motion

- Build the surface in separate passes: projection, solid emboss, face,
  contents, then focus. Cast the shadow visibly outside the lower face; an
  inset shadow, bottom border or blur is not a substitute. The face and label
  descend together during a press, while focus and the hitbox stay put.
  Use a common, rounded stepped contour and a heavier case rim than child trim.
  Compare the [render recipe](references/render-recipe.md) and
  [source-derived motion](references/motion.md).
- Assign the four ordered [palette roles](references/palette-system.md):
  field, structure, meaningful local state, rare action/signal. The Color
  Hunt swatch sizes are priorities, not screen-area quotas. Keep semantic
  role colors stable across screens; use text or shape as well as hue.
- Use the credited pixel face for display labels and key numerals. Use
  Noto Sans for prose, units and supporting metadata. Let labels wrap or
  reflow with adequate room for actual glyphs; mask the decorative layers,
  not the text or keyboard focus. Generate and mount original [SVG artwork
  and icons](references/svg-art.md). Never ship reference art or Lua source.
- Keep authority separate from animation. Show state changes at their
  source. Don't move the input rectangle or tie game time to animations.
  In reduced motion keep clear static state feedback and skip travel, shake,
  flare and ambience. For other media, follow [the adaptation recipes](references/adaptations.md).

## Prove the layout before calling it done

First compare the same live scene in two states: context absent and context
present. In a supported side-by-side layout, verify the rail's sides are
inset and its top/bottom meet the scene edges. Measure the HUD and each row
in both frames; reject any movement or replacement. Then run the
[visual release gate](references/visual-verification.md): real screenshots
of desktop, short desktop, phone landscape and portrait, enlarged text,
keyboard focus, pressed states, and long labels. Follow shared changes into
every affected consumer and updated screenshot. If required visual evidence
is missing, keep the candidate in review.
