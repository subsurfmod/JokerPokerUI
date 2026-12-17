---
name: joker-poker-ui
description: Design center-first interfaces with a signature edge-anchored sidebar, inset status wells, custom SVG art, weighted palettes and tactile motion. Use for game boards, HUDs, menus, inventories, game-dev sites or graphic design when this visual language fits. Cards are optional; the central task and sidebar hierarchy are not.
license: MIT for skill and reference implementation; see assets/fonts/NOTICE.md for typeface terms.
metadata:
  author: subsurfmod
  version: "1.2.0"
---

# Joker Poker UI

Build around the thing the user is here for: a board, scene, decision, product, hero image or headline. Put it first in the center. Frame it with the signature rail, not a second spotlight. Controls have thickness, numbers react where they change, and the background never competes with the work. Preserve the intended game's identity. This is a visual and interaction toolkit, not a poker rules engine or a license to reuse another game's expression.

## Non-negotiable visual contract

- **Every desktop interactive example has the signature sidebar.** From
  stage top to bottom, use one continuous side spine, a cap, hero/status
  bay, slim summary, activity well, and lower split of short actions next
  to grouped counters. It can move left or right but cannot turn into a
  floating HUD, generic tile column, or detached bottom bar. Reflow it
  below the primary task at phone widths.
- **Use actual palette roles, not a cosmetic picker.** In source order,
  41% is the field role, 26% the sidebar and structure, 18% selected
  or important local state, and 15% one primary action or immediate
  signal. These are swatch weights, not viewport quotas. Use contrast-safe variants with the same role/hue;
  do not reuse the fourth color in ordinary counters or rails.
- **Raised geometry casts its shadow under the object.** Draw the matching
  stepped silhouette on a separate layer behind the face, below it in Y,
  with visible pixels outside the face’s lower boundary. Do not use a
  bottom border, inset shadow, or clipped face as a substitute. Keep
  recessed wells recessed through nesting and tonal contrast only.

## Choose the mode

- **Fidelity** (explicit “same feel”, recreation, or exact port): use the measured world units, stepped corners, typography, and draw order in the [design system](references/design-system.md) and timing in [motion](references/motion.md). Source colors are historical unless the exact palette was requested; otherwise apply the chosen [four palette roles](references/palette-system.md). Start with the [interactive reference](assets/reference/index.html). Keep original artwork, names, icons and copy.
- **Game adaptation**: keep the same hierarchy and feedback grammar, but remap colors to the game's signals. Use the [game, web and graphic recipes](references/adaptations.md).
- **Website or graphic adaptation**: keep rhythm, pixel geometry and semantic emphasis; use the recipes rather than forcing a game canvas, controller metaphor or permanent animated backdrop into the medium.

## Build in this order

1. **Choose the center and build the signature rail.** Follow [Center first, signature rail](references/center-first.md). Reserve the central stage for the primary object and next action. Preserve the rail’s continuous dark slab, stepped inset wells, compact seams and bottom split. Left/right placement, content, palette and density may adapt. At narrow widths keep the stage first and reflow the rail. Compare the [chess, property board and studio examples](assets/layout-lab/index.html) before borrowing a card layout.
2. **Choose the palette and one corner system.** [Palette weights](references/palette-system.md) put Color Hunt’s four bands in order: dominant field, structural color, selection, sparse signal. Compare distinct palettes on the same screen; do not default to green. Preserve exact swatches separately from contrast-tested UI tokens. Use one mirrored stepped profile for bevels, faces and depth, including all interactive states.
3. **Create and wire the visual assets.** Read the [SVG art workflow](references/svg-art.md). Design a coherent icon family for key actions and statuses and at least one larger piece of artwork for the screen’s focal point. Generate project-native SVG files and mount them in the real screen, controls and card art. A text-only layout, emoji substitutes, a detached icon sheet or written prompts alone do not satisfy a design-and-build request. Do not make an icon for every label: choose the controls and categories that gain from recognition.
4. Implement target state separately from the rendered pose. Add resting, focused/hovered, pressed, selected and disabled states. A reveal cannot grant input authority or delay updates to the model. Give each state a text, shape or position cue in addition to color.
5. Add local motion first: a press sinks into its own shadow; a selected piece rises; a state change marks its source and pulses the number that changed. Only then add ambient motion. Leave layout, hit regions and focus stable while the art moves.
6. Build and check in the target medium. Use the bundled [geometry tokens](assets/tokens.json) and [motion primitives](assets/reference/motion.mjs) rather than eyeballing constants. Copy only the assets you need and preserve the [font notice](assets/fonts/NOTICE.md) when including the font. See the [source register](references/evidence.md) to distinguish observed behavior from adaptations.
7. **Run the [visual verification gates](references/visual-verification.md) on rendered captures.** Verify first read, shared edges, the continuous rail, rendered palette assignments, exterior shadow pixels, and no clipping at full and compact sizes. Capture one resting frame and one interrupted transition. Test pointer and keyboard, focus return on dismiss, held-button behavior, disabled state, repeat input, text expansion and reduced motion. For static art, export sharp at integer multiples and check its small preview. Report which values matched, what changed for the medium, and what could not be compared.

## Do not flatten the system

Avoid pill controls, generic blur shadows, global bouncing, continuous flashy score counters, and arbitrary rainbow category colors. Do not hard-code a title, card art, game text or rules from the source. Lower-priority ambience may stop completely. Reduced-motion mode preserves selection, score and focus, and uses instant or quiet static acknowledgment instead of shake, drift, fan animation or stagger.
