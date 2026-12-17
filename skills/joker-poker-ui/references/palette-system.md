# Palette weights are visual priorities

The catalogue contains 239 distinct four-color combinations from 11 public
[Color Hunt](https://colorhunt.co/) category feeds. Each record retains the
original four hex values, order, source category, and direct palette URL.
This is a separately selected subset of hex data, not a local copy of the
website, its markup, rank, imagery or branding. The source is credited; do
not apply this repository's MIT notice to the source site.

Use the [Color Lab](../assets/palette-lab/index.html) to filter and apply a
palette, or load [the source catalogue](../assets/design-system/color-hunt.json)
programmatically rather than putting all 239 records in your prompt.

## Rank first, then assign roles

Color Hunt's stacked swatches cover **41% / 26% / 18% / 15%** in that order
(the source CSS uses cumulative heights 100/85/67/41). These are **the sample's
visible proportions**, not measured viewport ratios or strict screen-area
quotas. The first color owns the broadest treatment; the fourth is the
smallest, most selective signal. Brightness is not prominence, and a cream
first swatch may be a very broad quiet paper surface.

| Source band | Use in the UI | Avoid |
| --- | --- | --- |
| 41% · Field | Shell, arena, hero ground or paper; derive low-noise variants if the source hue is vivid | Four equal stripes or a bright field that obscures the subject |
| 26% · Structure | Rail, structural wells, recurrent surfaces | Fine print or every border painted saturation-first |
| 18% · Selection | Current item, state or value highlight, important local art | Using it for everything interactive |
| 15% · Signal | One primary CTA or one immediate state marker; in a restrained UI it may occupy far less than 15% | Repeating the same accent in the rail, footer, modal, or ordinary numerical counters |

Commit to an intended theme, not a default green skin. Test at least three
genuinely distinct candidates on the **same real screen and content** before
picking when the palette is open. Start with a cool, a warm and a neutral or
high-chroma direction. Describe the tradeoff in a sentence each. Existing
brand tokens and user-selected palettes take precedence; take measurements
from approved brand references, not remembered hex codes.

## Make usable tokens

- Preserve the exact ordered source quartet. Derive field, rail, well,
  recessed plane, ink, muted ink, and keylines separately. Keep dark and
  light themes as independent tonal systems rather than inverting pixels.
  The included runtime derives dark surfaces; this is a reference choice,
  not a mandate that downstream projects use a dark theme.
- In the actual UI, measure the stage, rail, selected object and primary action against their assigned roles. Changing only slot 4 must not recolor the first three. Keep authored illustration colors separate from UI role accounting. Declare a paired ink per fill and state. Verify actual resting and hover
  backgrounds, composited overlays and image-backed labels. Normal text
  needs 4.5:1; large text and meaningful non-text boundaries/icons need
  3:1. Use a focus treatment that survives adjacent fills, not one
  decorative hue assumed to work everywhere. Avoid color-only semantics.
- Keep state semantics stable across themes. When red/green or adjacent
  hues become ambiguous, add names, shape, signs or an icon rather than
  inventing a second attention channel.
- Record actual visual prominence: thumbnail/squint walk and grayscale,
  the chosen ID, which chips were tinted and why, token hexes as rendered,
  contrast measurements and the focal accent's intended surface. Do not
  claim all application text is contrast-verified from a source swatch score.
