# Source register and fidelity claims

This register refers to the privately supplied reference archive (build marker
1.0.1o). It does not reproduce or link to that archive. File names and
line ranges are audit locators, not runtime dependencies.

| Input areas | Where the design decisions come from |
| --- | --- |
| Room scale, palette, accessibility switches | `globals.lua` 141–195, 266–277, 343–472; `game.lua` 969–1015 |
| Primary toolbar, HUD, containers and buttons | `functions/UI_definitions.lua` 6194–6243, 1210–1415, 6335–6436; shop starts 637, encounter picker 1417, results 1612 |
| Layout measurement, layered rendering and input | `engine/ui.lua` 669–756, 853–935, 965–994; `engine/node.lua` and `engine/controller.lua` own spatial traversal and focus. Platform glyph helpers start at `UI_definitions.lua` 6126 |
| Hand/deck/shelf layout and visible pose | `cardarea.lua` 410–528, `card.lua` 4306–4361, `engine/moveable.lua` 250–275 and 405–456, `game.lua` 2618–2624 |
| Text reveal, floating callouts, palette and scoring | `engine/text.lua` 174–255, `functions/UI_definitions.lua` 883–983, `functions/common_events.lua` 258–359 and 779–912, `functions/state_events.lua` 355–374, 600–620 and 1029–1040 |
| Queue timing and particle envelope | `engine/event.lua` 109–195; `engine/particles.lua` 63–126 |
| Field, CRT and masked surface effects | `resources/shaders/background.fs` 15–49; `CRT.fs` 20–38, 73–132; `dissolve.fs` 15–66; `flame.fs` 16–65; `game.lua` 2464–2468, 2940–2952 |

## What matches, what transfers

- **Directly measured:** reference scale, proportions, source colors, accent roles, approximate input feedback layouts, 100 ms click window, geometry thresholds, flip/impact/fan/glyph math and event beats. The bundled typeface is the original unchanged font.
- **Implemented in the demo:** paired operands in a continuous side rail, visible external hard shadows, one mirrored stepped shape and a prioritized four-role theme, angle/selected lift/visible tracking, press depth, keyboard selection, one local-first resolution then total, frozen ambient field and instant result under reduced motion. CSS body ink choice, responsive breakpoints, CSS corner resolution, original crest, SVG controls and card illustrations, ambient algorithm, fixed simulation substeps and demo action cadence are adaptations.
- **Documented but not simulated in the demo:** gamepad device mapping, full shader/CRT/edition pipeline, game-specific screens, original art, evaluator, save systems and audio. No source-versus-port framebuffer comparison is claimed. Porting all of those would be a game clone rather than a reusable skill.
- **Excluded from design extraction:** game progression and content tables, networking, save/profile serialization, platform services, controller mapping database and game assets. They are not needed to use the skill.

The source scan separated interface recipes from systems and content. The
register is a practical callsite index for reviewing the design-critical paths,
not a claim of a manual semantic review of every gameplay line.

## Surface-weight follow-up

| Rechecked callsites | Reusable finding |
| --- | --- |
| Options and overlay builders, UI definitions 2208–2263 and 6308–6350 | Related options share a minimum width and one button builder. Separate screen scrim, outer embossed frame, inset body and dedicated Back row give the modal its volume. |
| Card popup and badge, UI definitions 1072–1154; card UI data, common events from 2397 | The popup is composed as separate frame, tinted face, name, description and conditional badges. Emboss thickness differs across these layers. Localized values belong to description runs, not pre-baked art. |
| Draw, measure and input, UI engine 547–575, 669–756, 853–935 and 957–994 | The renderer paints a shadow before the face, implements an independent emboss layer and moves the pressed face. Near-mirrored source vertices have historical asymmetries; a consistently mirrored rounded contour is a deliberate skill decision. Measure nested content separately from draw poses and input eligibility. |

The supplied crops confirm the hierarchy visually. Rounding and rim strength,
Noto Sans, outer rail gutters, landscape preference and fully opaque adapted
dialogs are project decisions, not claims about the source. The [renderer recipe](render-recipe.md) records layout measurement (UI engine
120–246), light geometry (movable engine 71 and 459–461), the press and focus
passes (UI engine 669–850), and overlay entry and dismissal (button callbacks
1328–1372). This was a targeted audit from builder through renderer/input, not a source framebuffer comparison
or a manual read of all gameplay lines.

## Rail placement: what the screenshots and source establish

- The play and shop screenshots show the same uninterrupted rail from the first to last scanline, with a visible *horizontal* outer gutter. The shop sign occupies the upper bay; the run HUD remains lower. Geometry in the screenshots is the placement evidence.
- In the archive, the game builds the run HUD separately from the blind HUD (game 2396–2407). The shop builds a separate sign and anchors it to the existing HUD's blind row (UI definitions 637–692); it does not replace the score, paired calculation or action/counter cluster (UI definitions 1274–1415).
- The earlier web adaptation confused lateral inset with all-edge margin and made the top context permanent. The rebuilt rail uses one scene-spanning plane and keeps the context separate from the mounted HUD.
