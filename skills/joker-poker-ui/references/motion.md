# Motion and feedback

Times below are seconds; angles are radians. Treat these as translation targets, not durations for a generic easing library.

| Channel | Source behavior | When to use |
| --- | --- | --- |
| Press | Source reference: hold active visual 0.10 s. In a port, move face and label toward the exterior shadow; the actual hit rectangle and captured state stay fixed | Any committed control, never change hitbox |
| Hand | For centered index q=(i−(n+1)/2)/n, angle 0.20q, vertical arc abs(0.50q)−0.20 units; add 0.02 sin(2t+x) radians and 0.03 sin(0.666t+x) units; selected rises 0.20×height | A spread of selectable objects; weaker 0.10 fan and half lift for a shelf |
| Flip | Pinch width at 8 full widths/s, swap art at zero, then grow at same rate (0.125 s each half) | Reveal information without sliding the anchor |
| Dry impact | 0.40 s; start scale bias −0.6A and add target scale displacement A sin(50.8t)(1−t/0.4)^3; angle contribution R sin(40.8t)(1−t/0.4)^2 | Small competitive object feedback; start with A=.02/R=.012 for hover, A=.24/R=.04 for scoring impact; sign the rotation consistently or use seeded cosmetic variation |
| Glyph reveal | For index j starting at 0, square clamp((t−delay)·N·rate−j,0,1); rate 3 by default, 6 for a brief anchored status | Transform owned glyphs; keep semantic text and advance widths in place |
| Glyph pulse | Amplitude .20 default, moving triangular envelope, center advances 40 glyphs/s, falloff over 2.5 glyphs | One notice or a new score, not every label |
| Tint | Transition field palette over .60 s, leave text and input layout alone | Major screen/phase changes |
| Square particles | Optional 15 particles at 10 ms spacing, .50 s lifetime; maximum size halfway through life, then back to zero | One outcome at its source; decorative only |

## Track real pose, not layout

Keep an authoritative target and a visible pose. For frame real time Δ and a gameplay movement step h, decay the prior position increment by exp(−50Δ); blend in 35h times target minus current position with the remaining weight. Limit the two-dimensional increment magnitude to 70h, then integrate. Snap when each gap and increment is below .01 units. Angle and scale increments use exp(−190Δ) and exp(−60Δ) respectively to blend the corresponding target gap without the h gain. Add 0.015 times horizontal increment/h to the target rotation for travel lean. Guard h=0 and split unusually long frames; the bundled reference uses 1/60 presentation substeps (an explicit portability choice).

## Press continuity

For fidelity, reproduce the source’s separate poses: the face translates
along the projection, the projection separation collapses, and labels inherit
the face offset. Use the [renderer recipe](render-recipe.md) and pose helper.
A stationary cast-shadow sibling is the simple CSS adaptation, not the exact
source draw sequence. Neither approach uses an inset stroke. Do not translate the wrapper, change the corner mask, or leave
a static label behind when the face descends. With reduced motion, retain an
immediate visible state change without spatial translation.

## Sequence by cause

Keep one lane for action resolution and a real-time lane for UI feedback. Check the result first, then acknowledge it. In a deal, the source pre-rolls .30 s and spaces arrivals .10 s. In a result sequence, identify contributors left-to-right, tag the acting object, update the corresponding meter, and let the total land after .40 s. Its positive result holds .80 s. Input should not enqueue duplicate results. A dismiss or teardown cancels stale visual events, not committed data.

Keep pointer hover below the impact hierarchy. Do not tie queue or game advancement to an animation end event. Use color plus signed numbers or a word. Do not move focus to a transient notice. When reduced motion is on, render target poses immediately, stop parallax/sway/background phase and particles, and show the full result without a stagger. For tilt-heavy UI, allow ambient motion and camera shake to be disabled independently.

## Ambient layer and material

The field uses screen-diagonal normalization, a quantized art grid (~700 cells along the diagonal), a shallow off-center swirl, and three tonal bands; background uses a frozen phase in reduced motion. Reimplement the principle, not the original shader. Fade state-tints across the field, leave the center quiet behind key information. For a dissolve, advance a monotone spatial threshold at texel scale, clip to shape alpha, and ensure progress endpoints actually show all and none. Trim scan lines, RGB splitting, noise, bloom and flame to the optional visual layer, with zero dependence on them for status.
