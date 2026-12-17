# Joker Poker UI · Agent Skill for Game UI and Motion

**Center-first interfaces with a full-height rail, a persistent HUD, and tactile controls.** Use `joker-poker-ui` for games, game studio sites, and graphic design. It ships working examples, 239 ordered Color Hunt palettes, original SVG art, and a visual verification workflow.

[Install](#install) · [Open SKILL.md](skills/joker-poker-ui/SKILL.md) · [See six examples](#example-gallery) · [Run and verify](#run-and-verify)

## The rail in two states

[![Minefield in play: the centered board sits beside a vertically flush, horizontally inset rail](docs/minefield/play.png)](docs/minefield/play.png)

**Inset from the side, flush at the top and bottom.** The rail is part of the scene, not a floating dashboard. In Minefield, **Field briefing** fills the upper slot without moving the clock, progress, or any lower HUD row. The board and the timer keep running. [Compare the briefing frame](docs/minefield/briefing.png) · [Phone landscape](docs/minefield/landscape.png) · [Read the rail contract](skills/joker-poker-ui/references/center-first.md).

## Example gallery

<table>
<tr><td width="50%" valign="top">
<a href="docs/preview.png"><img width="100%" src="docs/preview.png" alt="Signal Table with a centered hand and a continuous left-side score rail"></a><br><strong>02 · Signal Table</strong><br>Layered feedback, a card hand, and a persistent score rail.
</td><td width="50%" valign="top">
<a href="docs/layouts/property.png"><img width="100%" src="docs/layouts/property.png" alt="Market Circuit perimeter board with a left-side turn and holdings rail"></a><br><strong>03 · Market Circuit</strong><br>Roll and acquire land without moving the ledger and turn counters.
</td></tr>
<tr><td width="50%" valign="top">
<a href="docs/layouts/chess.png"><img width="100%" src="docs/layouts/chess.png" alt="Opening Room with a central chessboard and right-side move history"></a><br><strong>04 · Opening Room</strong><br>Replay chess; keep clocks, history, and controls in a stable right rail.
</td><td width="50%" valign="top">
<a href="docs/layouts/studio.png"><img width="100%" src="docs/layouts/studio.png" alt="Night Relay studio website with a large illustrated scene and a right-side project rail"></a><br><strong>05 · Night Relay</strong><br>Original studio artwork leads; the rail identifies the active project.
</td></tr>
<tr><td width="50%" valign="top">
<a href="docs/palette/catalogue.png"><img width="100%" src="docs/palette/catalogue.png" alt="Color Lab with the palette catalogue centered beside a weight and filter rail"></a><br><strong>06 · Color Lab</strong><br>Browse all 239 palettes and put one to work in Layout Lab.
</td><td width="50%" valign="top">
<a href="docs/minefield/briefing.png"><img width="100%" src="docs/minefield/briefing.png" alt="Minefield with a briefing in the top bay and unchanged HUD rows below"></a><br><strong>01 · Minefield, briefing open</strong><br>The rail remains flush and the lower HUD does not move.
</td></tr>
</table>

[Property portrait](docs/layouts/property-mobile.png) · [Signal Table portrait](docs/preview-mobile.png) · [Studio in a rose palette](docs/palette/studio-rose.png) · [Nearest-neighbor corner audit](docs/palette/corners-3x.png)

## Install

Use `main` for the full-height rail, current gallery, and regression checks:

```sh
git clone https://github.com/subsurfmod/JokerPokerUI.git
mkdir -p .agents/skills
cp -R JokerPokerUI/skills/joker-poker-ui .agents/skills/
```

Copy the **whole** skill directory. Use `~/.agents/skills/` for a user-level Codex install or `.claude/skills/` for a Claude Code project. Invoke `$joker-poker-ui` in Codex. Other [Agent Skills](https://agentskills.io/specification) hosts can import the same folder.

For the **older, pinned** v1.1.0 build, use [GitHub CLI](https://cli.github.com/manual/gh_skill_install):

```sh
gh skill install subsurfmod/JokerPokerUI joker-poker-ui@v1.1.0 --agent codex --scope project
```

> Use `$joker-poker-ui` for a management-game HUD. Put the simulation in the center. Set the run HUD in a right rail that has a side gutter but no top or bottom gap. Keep its lower rows mounted when the top context changes. Draw and wire original SVG icons; show me desktop, phone landscape, and portrait captures.

## Design and verification references

| Use it for | Start here |
| --- | --- |
| Layout and state continuity | [Rail anatomy](skills/joker-poker-ui/references/center-first.md) |
| Shadow, thickness, face, and focus | [Renderer recipe](skills/joker-poker-ui/references/render-recipe.md), [surface weight](skills/joker-poker-ui/references/surface-weight.md), and [motion](skills/joker-poker-ui/references/motion.md) |
| Palette, type, and original SVG art | [Weighted color roles](skills/joker-poker-ui/references/palette-system.md) and [SVG workflow](skills/joker-poker-ui/references/svg-art.md) |
| Checks and other media | [Visual gate](skills/joker-poker-ui/references/visual-verification.md), [adaptations](skills/joker-poker-ui/references/adaptations.md), and [source audit](skills/joker-poker-ui/references/evidence.md) |

## Run and verify

From the repository root, start `python3 -m http.server 8000`. No build step, framework, or remote runtime assets are required.

- **[Minefield](http://localhost:8000/skills/joker-poker-ui/assets/minefield/)** and its [five-viewport rail check](http://localhost:8000/skills/joker-poker-ui/assets/minefield/verify-rail.html).
- **[Layout Lab](http://localhost:8000/skills/joker-poker-ui/assets/layout-lab/)** for chess, property, and studio. **[Signal Table](http://localhost:8000/skills/joker-poker-ui/assets/reference/)** for cards and motion. **[Color Lab](http://localhost:8000/skills/joker-poker-ui/assets/palette-lab/)** for the catalogue.

```sh
node --test tests/*.test.mjs
python3 scripts/validate.py
```

The [gallery runner](scripts/gallery.mjs) exercises all six examples in Chromium at desktop, short desktop, phone landscape, and portrait sizes. With Playwright and its Chromium installed in your environment, run `node scripts/gallery.mjs` to verify or add `--write` to regenerate the renderer captures (ImageMagick is used only for the nearest-neighbor diagnostic crop). Use truecolor PNG exports. See [Contributing](CONTRIBUTING.md).

## Credits

Independent design study, not affiliated with Balatro, Chess.com, Richup.io, or Color Hunt. No original game source, screenshots, or game assets are distributed. The [MIT license](LICENSE) covers original repository work. The bundled [m6x11plus by Daniel Linssen](https://managore.itch.io/m6x11) and Noto Sans carry [separate font terms](skills/joker-poker-ui/assets/fonts/NOTICE.md). [Color Hunt provenance](docs/palette/README.md).
