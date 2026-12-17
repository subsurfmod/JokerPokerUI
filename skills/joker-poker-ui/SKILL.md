---
name: joker-poker-ui
description: Design and implement tactile pixel-interface systems with stepped silhouettes, layered buttons, semantic score colors, custom SVG sprites, fanned cards, anchored feedback and damped motion. Use for game menus, HUDs, inventory and collection screens, or intentional adaptations for websites and graphics. Do not apply this style to unrelated tasks.
license: MIT for skill and reference implementation; see assets/fonts/NOTICE.md for typeface terms.
metadata:
  author: subsurfmod
  version: "1.0.0"
---

# Joker Poker UI

Build a game interface that behaves like objects on a table: controls have thickness, cards have rest poses, numbers react where they change, and the background never competes with the action. Preserve the intended game's identity. This is a visual and interaction toolkit, not a poker rules engine or a license to reuse another game's expression.

## Choose the mode

- **Fidelity** (explicit “same feel”, recreation, or exact port): use the measured palette, world units, stepped corners, typography, draw order and timing in [design system](references/design-system.md) and [motion](references/motion.md). Start with the [interactive reference](assets/reference/index.html). Keep original artwork, names, icons and copy.
- **Game adaptation**: keep the same hierarchy and feedback grammar, but remap colors to the game's signals. Use the [game, web and graphic recipes](references/adaptations.md).
- **Website or graphic adaptation**: keep rhythm, pixel geometry and semantic emphasis; use the recipes rather than forcing a game canvas, controller metaphor or permanent animated backdrop into the medium.

## Build in this order

1. Draw the full hierarchy in one static frame: ambient field → slab → inset wells → accent surfaces → text/glyphs. Choose one identity zone and one obvious next action. Keep the focal score or decision readable before adding movement.
2. **Create and wire the visual assets.** Read the [SVG art workflow](references/svg-art.md). Design a coherent icon family for key actions and statuses and at least one larger piece of artwork for the screen’s focal point. Generate project-native SVG files and mount them in the real screen, controls and card art. A text-only layout, emoji substitutes, a detached icon sheet or written prompts alone do not satisfy a design-and-build request. Do not make an icon for every label: choose the controls and categories that gain from recognition.
3. Implement target state separately from the rendered pose. Add resting, focused/hovered, pressed, selected and disabled states. A reveal cannot grant input authority or delay updates to the model. Give each state a text, shape or position cue in addition to color.
4. Add local motion first: a press sinks into its own shadow; a selected piece rises; a state change marks its source and pulses the number that changed. Only then add ambient motion. Leave layout, hit regions and focus stable while the art moves.
5. Build and check in the target medium. Use the bundled [tokens](assets/tokens.json) and [motion primitives](assets/reference/motion.mjs) rather than eyeballing constants. Copy only the assets you need and preserve the [font notice](assets/fonts/NOTICE.md) when including the font. See the [source register](references/evidence.md) to distinguish observed behavior from adaptations.
6. Verify one resting frame and one interrupted transition at full and compact sizes. Test pointer and keyboard, focus return on dismiss, held-button behavior, disabled state, repeat input, text expansion and reduced motion. For static art, export sharp at integer multiples and check its small preview. Report which values matched, what changed for the medium, and what could not be compared.

## Do not flatten the system

Avoid pill controls, generic blur shadows, global bouncing, continuous flashy score counters, and arbitrary rainbow category colors. Do not hard-code a title, card art, game text or rules from the source. Lower-priority ambience may stop completely. Reduced-motion mode preserves selection, score and focus, and uses instant or quiet static acknowledgment instead of shake, drift, fan animation or stagger.
