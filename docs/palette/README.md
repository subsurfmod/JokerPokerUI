# Palette and visual craft update

The skill preserves a fixed layout grammar without a fixed green theme.
[Source catalogue](../../skills/joker-poker-ui/assets/design-system/color-hunt.json) ·
[Palette roles](../../skills/joker-poker-ui/references/palette-system.md) ·
[Visual verification procedure](../../skills/joker-poker-ui/references/visual-verification.md)

- **Color Hunt:** 239 ordered palettes sampled from 11 public categories.
  Entries retain only hex values, category and permalink. Swatch shares
  come from Color Hunt's [published stylesheet](https://colorhunt.co/css/style-2023.css?15).
- **What informed the revision:** The supplied Impeccable reference bundle
  and asset/motion reviews informed the separate capture and finish passes:
  compare equal-fidelity alternatives, inventory layout vs art plates, inspect
  real alpha and clean boundaries, then validate live states and paired
  motion traces. Those source documents, prompts, example images and
  configs were read privately and are not redistributed. This repo adapts
  those review practices rather than adopting another project's theme,
  branding, or surface rules wholesale.
- **How to run:** Start a local HTTP server from the repo root. Open
  [Color Lab](http://localhost:8000/skills/joker-poker-ui/assets/palette-lab/),
  select a palette, then try it in Layout Lab. Or choose a palette directly
  in Layout Lab or Signal Table.

## Rendered examples

- [Same studio screen in violet](../layouts/studio.png) and [in rose](studio-rose.png): the controls and geometry are identical; only the shell and semantic theme tokens change.
- [Palette browser](catalogue.png): per-palette weighted bands, family and hex filtering, and a live role preview.
- [Sidebar crop at 3× nearest neighbor](corners-3x.png): compare the two action faces, lower relief, and the narrow and wide wells.

### Capture fidelity

The gallery preserves the browser's full-color PNG pixels. The earlier
96-color indexed export added dithering to flat sidebar fills. As a
reproduction, a 24×16 chess-sidebar patch was one RGB color in the raw
capture; both the old gallery image and a repeat of the old export contained
the same 11 dark speckles in that patch. No theme, layout, or live UI code
was changed to remove an export artifact.

### Runtime conformance checks

The six examples are covered by the [Chromium gallery runner](../../scripts/gallery.mjs). It checks lateral inset, flush rail edges and portrait reflow at desktop, short desktop, phone landscape and portrait sizes, then exercises a real interaction in each. For Minefield it also checks that the briefing never moves the HUD. The [five-viewport check](../../skills/joker-poker-ui/assets/minefield/verify-rail.html) covers the individual Minefield rows and enlarged portrait text. These checks do not imply parity across every engine or renderer.
