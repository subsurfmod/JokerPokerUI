# Joker Poker UI: Game UI & Motion Agent Skill

**Build interfaces that feel like objects on a table.** Joker Poker UI is a [Agent Skill](https://agentskills.io/specification) for tactile game menus, HUDs, inventories, and cards. Adapt the same stepped shapes, hard shadows, and motion hierarchy to websites and graphic design.

[Read the skill](skills/joker-poker-ui/SKILL.md) · [Design tokens](skills/joker-poker-ui/assets/tokens.json) · [Motion guide](skills/joker-poker-ui/references/motion.md) · [SVG art workflow](skills/joker-poker-ui/references/svg-art.md) · [Run the demo](#run-the-reference)

![Signal Table showing a stepped action rail, charge HUD and a hand of four signal cards](docs/preview.png)

[Compact viewport preview](docs/preview-mobile.png)

## Layout Lab: three non-card examples

The work comes first in the center. The signature sidebar keeps its dark spine, inset wells and compact action/metric split; the content and side can change. Run the [Layout Lab](http://localhost:8000/skills/joker-poker-ui/assets/layout-lab/) using the local server below, or compare the rendered [chess](docs/layouts/chess.png), [property board](docs/layouts/property.png), and [game studio](docs/layouts/studio.png). See the [comparison gallery](docs/layouts/README.md) and [rail contract](skills/joker-poker-ui/references/center-first.md).

## Install

With a recent GitHub CLI that supports [`gh skill install`](https://cli.github.com/manual/gh_skill_install):

```sh
gh skill install subsurfmod/JokerPokerUI joker-poker-ui --agent codex --scope project
```

Or clone this repository and copy the **entire** `skills/joker-poker-ui` directory to `.agents/skills/` (Codex project), `~/.agents/skills/` (Codex user), or `.claude/skills/` (Claude Code project). Other Agent Skills hosts can import the same folder. In Codex, invoke it with `$joker-poker-ui`.

## What it gives an agent

- **Game UI:** build a controller-friendly HUD, inventory, shop, or card hand with a readable resting pose, visible focus, and local result feedback.
- **Web design:** adapt the stepped edges and hard-shadow controls to a landing page without sacrificing semantic HTML or small-screen readability.
- **Graphic design:** transfer the typographic rhythm, shadows, and tonal hierarchy to a poster or stream slate. No animation required.
- **SVG art that ships:** generate a shared icon family and original illustrations, then mount and verify them in the actual controls and screen. The demo has an original crest, four illustrated cards, and distinct action and status icons.
- **Fidelity and adaptation:** use exact measured tokens and motion math where they matter, and label any deliberate departures instead of claiming pixel parity.

Try: “Use `$joker-poker-ui` to design a deck inventory. Show idle, focused, selected, committed, and disabled states at desktop and compact sizes. Include reduced motion.”

## Run the reference

From the repository root:

```sh
python3 -m http.server 8000
```

Open [Signal Table](http://localhost:8000/skills/joker-poker-ui/assets/reference/) and select cards using the mouse or keyboard. Transmit to see contributors resolve before the total. Toggle reduced motion under Options. There is no build, framework, remote asset, or poker runtime.

## Provenance and credits

This is an independent study of UI and motion principles observed in Balatro, by LocalThunk and Playstack. It is not affiliated with or endorsed by them. It distributes no game source, archive, game art, audio, or copied shaders. Signal Table uses its own visuals, names, and data. The [MIT license](LICENSE) covers the project’s original work; the bundled [m6x11plus by Daniel Linssen](https://managore.itch.io/m6x11) has [separate attribution terms](skills/joker-poker-ui/assets/fonts/NOTICE.md).

## Verify and contribute

```sh
node --test tests/*.test.mjs
python3 scripts/validate.py
```

See [contributing](CONTRIBUTING.md) and the [source audit and fidelity limits](skills/joker-poker-ui/references/evidence.md).
