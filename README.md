# Joker Poker UI · Center First

**An Agent Skill for tactile, center-first interfaces.** Put the main thing in the center: the board you’re playing, the choice you’re making, or the game you came to see. Keep the same sidebar silhouette around it: a continuous dark spine, stepped inset wells, and a compact split for actions and metrics. What goes in the sidebar, and which side it sits on, depends on the project.

[Install the skill](#install) · [Tagged release: v1.1.0](https://github.com/subsurfmod/JokerPokerUI/releases/tag/v1.1.0) · [Read SKILL.md](skills/joker-poker-ui/SKILL.md) · [Run the examples](#run-the-examples)

![Market Circuit: the board and roll action are centered, with balance and ledger in the signature left sidebar](docs/layouts/property.png)

## Color Lab: 239 palettes, no fixed green theme

Browse [239 ordered Color Hunt palettes](docs/palette/README.md) across 11 categories. Swatch size sets the priority: **41% field, 26% structure, 18% selection, 15% signal** in the sample, not rigid screen quotas. Both demos have palette pickers. The skill also requires a shared mirrored corner profile and a [rendered visual review](skills/joker-poker-ui/references/visual-verification.md), including native-size and enlarged corner crops.

## One sidebar, three different jobs

| Example | First thing you see | What the sidebar does |
| --- | --- | --- |
| [Opening Room · Chess](docs/layouts/chess.png) | A chessboard and replay controls | Keeps clocks and move history on the right |
| [Market Circuit · Property](docs/layouts/property.png) | The board and its roll action | Groups balance, location, and ledger on the left |
| [Night Relay · Studio site](docs/layouts/studio.png) | Original game art and the featured project | Holds build status and project navigation |

[Compare the screenshots](docs/layouts/README.md) · [See the phone layout](docs/layouts/property-mobile.png) · [Read the sidebar design guide](skills/joker-poker-ui/references/center-first.md)

Cards are optional. The skill also covers game HUDs, menus, websites, and static graphics. It tells an agent to **make original SVG artwork and use it in the interface**, not hand over an unused icon sheet. It pairs deliberate motion with stable controls, visible keyboard focus, and a layout that keeps the main task first on small screens.

## Install

With a recent GitHub CLI that supports [`gh skill install`](https://cli.github.com/manual/gh_skill_install):

```sh
gh skill install subsurfmod/JokerPokerUI joker-poker-ui --agent codex --scope project
```

Or clone this repository and copy the **entire** `skills/joker-poker-ui` directory into `.agents/skills/` for a Codex project, `~/.agents/skills/` for a Codex user install, or `.claude/skills/` for a Claude Code project. In Codex, invoke it with `$joker-poker-ui`. Other [Agent Skills](https://agentskills.io/specification) hosts can import the same directory.

Try: “Use `$joker-poker-ui` to design a studio homepage. Lead with the flagship game and its main action, use the signature rail for build status and other projects, and generate original SVG art. Show me desktop and phone layouts.”

## Run the examples

From the repository root:

```sh
python3 -m http.server 8000
```

- **[Color Lab](http://localhost:8000/skills/joker-poker-ui/assets/palette-lab/):** filter the catalogue, inspect exact swatch weights, and carry the selected palette into Layout Lab.
- **[Layout Lab](http://localhost:8000/skills/joker-poker-ui/assets/layout-lab/):** switch between chess, property, and studio layouts to see the same sidebar doing three jobs.
- **[Signal Table](http://localhost:8000/skills/joker-poker-ui/assets/reference/):** the original card-motion study. Select cards and transmit to see local feedback resolve into a total. [View its screenshot](docs/preview.png).

No build step, framework, remote assets, or poker runtime.

## Design references

[Design tokens](skills/joker-poker-ui/assets/tokens.json) · [Motion guide](skills/joker-poker-ui/references/motion.md) · [SVG art workflow](skills/joker-poker-ui/references/svg-art.md) · [Game, web and graphic adaptations](skills/joker-poker-ui/references/adaptations.md)

## Provenance and credits

This is an independent design study. It takes cues from Balatro by LocalThunk and Playstack, and compares board layouts with Chess.com and Richup.io. It is not affiliated with them and distributes no original game code, archive, screenshots, art, audio, or shaders. The [MIT license](LICENSE) covers this project’s original work. The bundled [m6x11plus by Daniel Linssen](https://managore.itch.io/m6x11) has [separate attribution terms](skills/joker-poker-ui/assets/fonts/NOTICE.md).

## Verify and contribute

```sh
node --test tests/*.test.mjs
python3 scripts/validate.py
```

[Contributing](CONTRIBUTING.md) · [Source audit and fidelity limits](skills/joker-poker-ui/references/evidence.md)
