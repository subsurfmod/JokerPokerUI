# Medium recipes

## Game UI: Godot, Unity or another retained engine

Scale from a 20 × 11.5 room into a safe viewport, keeping text resolvable and the viewport's native focus system enabled. Design a controller focus path separately from decorative draw order. In Godot use Containers and Control focus with a separate child for cosmetic transforms; in Unity use layout groups and selectable navigation with a separate RectTransform for art. Update animated pose in unscaled UI time, game effects from the game clock. Render blur/postprocessing only behind UI text. Put rules and authoritative state outside the skin. Use the reference's frame-by-frame primitives for parity, not CSS timing in disguise.

Example: inventory selection lifts an item by one fifth of its height, focus remains on its grid cell, and an anchored status callout identifies which item contributed the newly displayed stat. If a player opens Settings in the middle of a reward animation, stop consuming gameplay cues until it closes, but let the Settings UI remain responsive. Test at 1080p and your smallest supported safe area with a controller.

## Web: campaign page, portfolio, or product surface

Keep normal document flow and native buttons. A chunky solid CTA may sink 2–4 CSS pixels on press; do not alter its target size. Use the stepped geometry for feature cards and a restrained ambient layer behind one hero. Keep the continuous side rail at desktop widths; in compact portrait, move that same rail below the primary content or disclose its grouped details; never require dragging, hover or gamepad input to learn the product. Prefer phone landscape for game-like, board-first screens, preserving the inset side rail when it fits. Keep portrait fully usable and never lock orientation. For ordinary web content, follow natural document flow in either orientation. Use Noto Sans for supporting type and reflow rather than scaling text down. Detect reduced motion even if the user has never opened site settings. The reference HTML is unbundled; the palette picker reads local JSON, with no external runtime fetches, analytics, framework or external font calls.

## Graphics: poster, stream slate, thumbnail or design tool

Use the same cast-under-face layer in the artboard where you show an elevated object, never an inset edge masquerading as a shadow. Set a sharp display headline, one high-emphasis badge, and a readable detail column. Nest the badge inside a stepped rim and pitch a few cards around a shared horizon; a static selected card may rise by 20%. Convey motion with overlap, one bright impact shape, and a quiet field derived from the selected palette, not blurred text. Set UI counters as a typographic scale reference but avoid dense ornament when the asset will be viewed small. Honor m6x11plus credit, and supply vector master plus intended pixel-size export with nearest sampling for hard-edged raster layers. Test grayscale and view the exported graphic at its actual on-screen size.
