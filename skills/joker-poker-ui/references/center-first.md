# Center first, signature rail

The sidebar treatment is the fixed visual signature on every desktop interactive screen this skill presents as compliant. **Only placement, contents and theme change.** A floating HUD, disconnected card stack or footer rail is not the signature sidebar. Start from the pictured Balatro-style spine, not a
floating analytics card or a generic website nav. Keep the center for the
thing the person opened the screen to do, see or decide.

## Rebuild the rail, not its game data

In the 1920×1080 player references the outer rail was approximately x=68–502
and x=84–520: about 434–436 px wide (22.6–22.7% of the frame), with a hard outer
keyline and uninterrupted top-to-bottom slab. These are approximations from
the supplied screenshots, not a viewport requirement. Use a quarter-ish of
the desktop width as an initial comparison; bound it based on real content.
The adaptation lab uses a 216–370 px desktop clamp.

| Keep visually | Change by project |
|---|---|
| A single continuous, opaque dark spine; firm vertical edge rules; compact inset gutters | Left or right of the available stage, depending on context and reading order |
| A short cap; a deep hero bay with emblem and a single dominant status/value; a thin label/value bar; one recessed activity/readout well | Exact labels, art, data, and which bay is most important; compress unused groups rather than showing placeholder chrome |
| Bottom split: narrow vertical stack of block controls; beside it, 2-up counters, one wide value, then 2-up counters | Commands, icons, information density and ordering; fold secondary tools rather than adding unrelated controls |
| Stepped/beveled inside corners, small 6–10 px-equivalent gaps at reference scale, hard downward relief that physically extends outside raised faces; well depth comes from smaller nested planes, not inset shadows | Theme pigments, type family, art, localization and medium. Keep the lightness steps and role hierarchy, not mandatory green felt or pixel text |

A busy turn can shift emphasis inside the existing rail without moving the
whole layout. Attach a clock to the player or active side, not to an arbitrary
corner. Use optional supporting rails only when there is a separable task
(history, trades, navigation). In a static composition the same spine can
become an editorial strip, not a stack of fake buttons.

## Decide the first read

1. Write the first-screen job in one sentence. At thumbnail size the biggest
   useful silhouette should answer it: the playable board, the featured game,
   the acquisition decision, or the poster's main subject. Align the heading,
   stage and primary action to the same central axis. Center within the stage
   that remains after reserving side UI, not blindly on page x=50%.
2. Put state needed for the **next** decision in the signature rail. Group by
   proximity to the relevant player or item. Push past events and social tools
   to a quieter side or a disclosure. Color and animation in the rail should
   not outperform the primary stage; keep background texture behind safe tones.
3. Put palette role 1 on the stage field, role 2 on the rail and surface family, role 3 on real selections, and role 4 on one immediate signal or primary action. Place the natural main action in or adjacent to the central task, not also
   in the rail. Preserve stable edges if the rail changes side, text expands,
   numbers tick, or the nearest inspector opens. Track status with real data.
4. Reflow at a content breakpoint: show the stage first, retain a short
   textual live-context line, then put the same rail after it or in an
   accessible disclosure. Never make a 22% desktop rail into 22% of a phone
   viewport. Do not crop the board, trap a second scroll area or cover it with
   a floating toolbar. Retain rectangular, readable focus and caption states.

## Compare three working examples

- **Chess:** center the board and position; place clocks near their context,
  primary replay at the board and quieter move history in a right rail. For a
  live match, keep active timer visible; do not reuse replay sample times.
- **Property board:** center the perimeter board and turn action; use a left
  rail for the current player, balance, parcels and an actionable ledger.
- **Game studio website:** center the flagship art and its primary call to
  action; use the right spine for current build, channels and the project
  catalogue. Body copy can use a normal UI font and document scrolling.

- **Card HUD:** keep the selected hand and commit control centered, and put target, latest result, calculation, options and counters in the [full-height Signal Table sidebar](../assets/reference/index.html).

See the [interactive Layout Lab](../assets/layout-lab/index.html) for those
three implementations. Their roles were informed by the supplied references
and [Chess.com](https://www.chess.com/play/online) and [Richup.io](https://richup.io/),
but no screenshots, piece designs, brands or in-game assets are bundled.

## Acceptance before calling it polished

Compare a wide and narrow screenshot with populated, empty/disabled, active
and keyboard-focused states. At each size check: dominant center object, one
clear next action, intact rail silhouette, aligned insets, contrast without
hue, no clipped labels or horizontal document overflow. Squint or downsample:
if your eye goes to a panel border, decorative counter, logo or toolbar before
the primary object, lower its contrast or size. Exercise an interaction and
verify only the relevant well and stage state change. Use original artwork and
test reduced motion. For a port, state any deliberate visual deviations rather
than claiming screenshot identity.
