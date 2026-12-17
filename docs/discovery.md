# Repository discovery

These are maintainer settings, not effects of committing this file.

- **Title:** Joker Poker UI: Game UI & Motion Agent Skill. Keep the repository slug stable for existing installs.
- **About:** Game-first Agent Skill for tactile pixel UI and expressive motion. Original Lua-free reference for games, web design, and graphics.
- **Topics:** agent-skills, game-ui, ui-design, motion-design, design-system, design-tokens, web-design, graphic-design, pixel-art, codex, claude-code.
- **Social preview:** In repository Settings → Social preview, upload the [1280 × 640 social preview](social-preview.png), under 1 MB and rendered from original project artwork.
- **Version:** Publish the first version after validating install and reference from a clean checkout; a real release makes the install pinnable. A topic is not marketplace approval.

For a maintainer with an authorized GitHub CLI session:

```sh
gh repo edit subsurfmod/JokerPokerUI \
  --description 'Game-first Agent Skill for tactile pixel UI and expressive motion. Original Lua-free reference for games, web design, and graphics.' \
  --add-topic agent-skills,game-ui,ui-design,motion-design,design-system,design-tokens,web-design,graphic-design,pixel-art,codex,claude-code
gh repo view subsurfmod/JokerPokerUI --json description,repositoryTopics
gh skill publish --dry-run
gh skill publish --tag v1.0.0
```

[GitHub topics](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/classifying-your-repository-with-topics) · [Social preview](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview) · [CLI skill publish](https://cli.github.com/manual/gh_skill_publish)
