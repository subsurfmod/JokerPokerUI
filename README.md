# Joker Poker UI | Agent Skill for Game UI & Motion

**Center-first interfaces with a full-height rail, persistent HUD, and tactile controls.** `joker-poker-ui` gives coding agents a working model for games, game studio sites, and graphics: put the task in the center, inset the rail from the side without a gap at the top or bottom, and keep the lower HUD fixed when the context changes.

[Install the skill](#install) · [Read SKILL.md](skills/joker-poker-ui/SKILL.md) · [See five examples](#example-gallery) · [Run the demos](#run-the-demos) · [Tagged releases](https://github.com/subsurfmod/JokerPokerUI/releases)

## Reference implementation: Minefield

[Open the Minefield reference source](skills/joker-poker-ui/assets/minefield/index.html). Run the demos locally and choose **Field briefing**. The context above the HUD changes while the same HUD stays mounted and anchored. The rail starts at the scene’s top, ends at the bottom, and keeps its sideways gutter. The [browser regression check](skills/joker-poker-ui/assets/minefield/verify-rail.html) compares geometry and state across five viewports. Start here for rail fidelity.

## Example gallery

These earlier studies show how the palette, art and interactions transfer to different products. They predate the exact full-height, persistent-HUD contract; use Minefield above, not the older gallery, as the rail template.

### 01 · Market Circuit · Property board

**The board and roll action lead.** A full-height left sidebar handles the turn, balance, and holdings without competing with play.

[![Market Circuit, a geometric property board centered beside a stepped left sidebar](docs/layouts/property.png)](docs/layouts/property.png)

[See the phone layout](docs/layouts/property-mobile.png)

<table>
<tr>
<td width="50%" valign="top">
<a href="docs/layouts/chess.png"><img src="docs/layouts/chess.png" width="100%" alt="Opening Room, a centered chessboard beside a right rail with clocks and move history"></a><br>
<strong>02 · Opening Room · Chess</strong><br>
The board stays center stage. The replay’s clocks and move history get a quieter rail.
</td>
<td width="50%" valign="top">
<a href="docs/layouts/studio.png"><img src="docs/layouts/studio.png" width="100%" alt="Night Relay, a game studio home page with original landscape art and a right-hand build status rail"></a><br>
<strong>03 · Night Relay · Studio site</strong><br>
Original project art leads the page. Build status and project switching live in the sidebar.
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="docs/preview.png"><img src="docs/preview.png" width="100%" alt="Signal Table, an illustrated hand of four cards with a score HUD and tactile controls"></a><br>
<strong>04 · Signal Table · Card HUD</strong><br>
A centered hand and commit action, with a continuous score rail, original SVG sprites, and cast shadows below the faces.
</td>
<td width="50%" valign="top">
<a href="docs/palette/catalogue.png"><img src="docs/palette/catalogue.png" width="100%" alt="Color Lab, a filterable grid of weighted Color Hunt palettes above a live UI preview"></a><br>
<strong>05 · Color Lab · Design workbench</strong><br>
Browse 239 ordered palettes in the center. Use the right rail to inspect weights and filter by family or hex.
</td>
</tr>
</table>

[Same studio, rose palette](docs/palette/studio-rose.png) · [Enlarged corner audit](docs/palette/corners-3x.png)

## Install

**Skill name:** `joker-poker-ui`  
**Entry point:** [`skills/joker-poker-ui/SKILL.md`](skills/joker-poker-ui/SKILL.md)

With a recent [GitHub CLI](https://cli.github.com/manual/gh_skill_install), install the tagged build for Codex:

```sh
gh skill install subsurfmod/JokerPokerUI joker-poker-ui@v1.1.0 --agent codex --scope project
```

**Install from `main` for the full-height rail, Minefield reference, all 239 palettes, and the new verification gates.** The tagged v1.1.0 command above installs the older version. Clone this repo and copy the **entire** `skills/joker-poker-ui` directory into `.agents/skills/` for a Codex project, `~/.agents/skills/` for a Codex user install, or `.claude/skills/` for a Claude Code project. Other [Agent Skills](https://agentskills.io/specification) hosts can import the same folder.

In Codex, invoke `$joker-poker-ui`. For example:

> Use `$joker-poker-ui` to design a management-game HUD. Keep the simulation in the center, put the next-decision stats in a stepped right sidebar, draw and wire original SVG icons, and show me desktop, phone, and keyboard-focus captures.

## What the skill ships

| Capability | Reference |
| --- | --- |
| **Game UI and responsive layouts** | [Center-first stage and signature sidebar](skills/joker-poker-ui/references/center-first.md) |
| **Palette and design tokens** | [239 sourced Color Hunt palettes](skills/joker-poker-ui/assets/design-system/color-hunt.json) and [how to apply swatch priorities](skills/joker-poker-ui/references/palette-system.md) |
| **Custom SVG sprites and icons** | [Draw, wire, and inspect original artwork](skills/joker-poker-ui/references/svg-art.md) |
| **Motion design and state feedback** | [Timing, focus, and reduced motion](skills/joker-poker-ui/references/motion.md) |
| **Visual verification** | [Rendered review and four-corner checks](skills/joker-poker-ui/references/visual-verification.md) |
| **Web and graphic design adaptations** | [Game, web, and static graphic recipes](skills/joker-poker-ui/references/adaptations.md) |

## Run the demos

Run `python3 -m http.server 8000` at the repository root, then open:

- [Minefield](http://localhost:8000/skills/joker-poker-ui/assets/minefield/) and its [five-viewport rail check](http://localhost:8000/skills/joker-poker-ui/assets/minefield/verify-rail.html). Toggle **Field briefing** to compare the same persistent HUD in two states.

- [Layout Lab](http://localhost:8000/skills/joker-poker-ui/assets/layout-lab/) for chess, property, and studio examples.
- [Signal Table](http://localhost:8000/skills/joker-poker-ui/assets/reference/) for card selection and score feedback.
- [Color Lab](http://localhost:8000/skills/joker-poker-ui/assets/palette-lab/) to search palettes and apply them to a layout.

No build step, framework, runtime download, or Lua source.

## Verify and contribute

```sh
node --test tests/*.test.mjs
python3 scripts/validate.py
```

[Contributing](CONTRIBUTING.md) · [Source audit and fidelity limits](skills/joker-poker-ui/references/evidence.md)

## Credits

Independent design study, not affiliated with Balatro, Chess.com, Richup.io, or Color Hunt. No original game source, screenshots, or game assets are distributed. Palette values retain their [Color Hunt provenance](docs/palette/README.md). The [MIT license](LICENSE) covers this repo’s original work. The bundled [m6x11plus by Daniel Linssen](https://managore.itch.io/m6x11) and Noto Sans have [separate font terms](skills/joker-poker-ui/assets/fonts/NOTICE.md).
