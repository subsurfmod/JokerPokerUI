# Contributing

Use GitHub Issues to report a broken install, an unreadable state, or a motion mismatch. Say what you expected, what happened, and the host, viewport, input method and motion preference. Attach only assets you have permission to share.

For a pull request:

1. Explain the design problem and the state involved. Show before and after at desktop and compact width, or document the animation timeline and reduced-motion result.
2. Distinguish measured reference observations from portable adaptations.
3. Preserve semantic or native controls, keyboard focus, readable inactive states, and all essential feedback with motion off.
4. Do not submit Lua, original game code, art, shaders or archives. Include separate rights and credits for third-party assets.
5. Run `node --test tests/*.test.mjs` and `python3 scripts/validate.py`; report what was and was not exercised.
