# Chuck proof v1 — Batch B QA

Talk/face waist-up 12 + Gesture full-body 12 = **24 poses**, 480×640 PNG, binary alpha. 4 image-gen calls used (talk sheet 12, gesture sheet A 6, gesture sheet B 6, compact replacement sheet for talk-shrug + g05). Not published.

## Registration
- Gesture: feet baseline **y=612**, common sheet scale (median body height 560 head-top→feet, raised wings excluded; bbox heights 546–571 incl. wings-up/crouch/bow). Torso centred x=240 except g01 clamp dx=-84 and g09 dx=+11 to keep wings in canvas.
- Talk waist-up: waistline **y=562**, head/beak centred x=240 except talk-listening clamp dx=-28 and talk-explaining dx=-49. Median figure height 495 — a closeup scale, head larger than in full-body gesture poses; do not cut talk↔gesture at same scale expecting head match. Feet anchors null for talk; waist_y given.
- Alpha binary (0 semi-transparent px, verified per pose below); magenta key + 1px fringe erosion/despill.
- Anchors grid-measured per pose (beak/eyes/head/feet in anchors-b.json), verified on work/anchor-overlay.jpg. g07 eyes/beak occluded by wing (null); g09/g11 single visible eye.

## Identity check (every pose)
Slate-grey head, orange beak, blue-green-purple iridescent neck, yellow CHAMP headband, yellow **sleeveless** tracksuit top with no sleeve caps, **exactly two grey feathered wings from the torso sides, no arms/hands/fists/thumbs in any pose**. Gesture poses add yellow pants with black stripes/ankle bands, grey tail (where visible), yellow pigeon feet. No stray text except CHAMP, no props, no second character.

## Rejects / replacements / flags
- Original talk-shrug **rejected for scale**: full wingspan needed a 21% shrink to fit 480 canvas. Compact replacement used (wings up beside shoulders); torso sits left of centre because head is centred. 12/13.
- Original g05-open-wings-welcome **rejected for scale**: wide wingspan needed a 16% shrink (467px tall vs 560). Compact replacement used; now close in silhouette to g02 celebrate. 12/13.
- talk-emphatic shrunk x0.954 (~5% smaller) to fit raised wings. 12/13.
- Borderline 11/13: g07-facepalm-wing (face fully wing-covered, eye/beak anchors null) and g09-bow (profile, far wing hidden, CHAMP partly out of view). Both read clearly as named; kept.
- No pose below 11/13. No arms/sleeves/extra-wing drift found in any sheet, so no identity regen was needed; the 4th call went to the two scale replacements.

## Per-pose QA (13pt; ship ≥11)

| pose | h | w | yellow% | irid% | grey% | semi | QA | notes |
|---|---|---|---|---|---|---|---|---|
| talk-neutral | 510 | 293 | 41.61 | 12.58 | 16.23 | 0 | 13/13 |  |
| talk-smile | 510 | 306 | 41.73 | 12.1 | 14.85 | 0 | 13/13 |  |
| talk-laugh | 512 | 365 | 36.94 | 12.26 | 18.65 | 0 | 13/13 |  |
| talk-surprised | 510 | 353 | 38.52 | 11.37 | 17.59 | 0 | 13/13 |  |
| talk-thinking | 490 | 292 | 40.1 | 7.61 | 25.16 | 0 | 13/13 | raised wing tip at beak is a single feather, slightly finger-like; no hand |
| talk-listening | 485 | 314 | 41.37 | 10.74 | 16.97 | 0 | 12/13 | beak-centring clamped dx=-28 (strong head tilt); torso sits right of centre |
| talk-explaining | 495 | 436 | 36.89 | 9.89 | 27.77 | 0 | 12/13 | beak-centring clamped dx=-49 so gesturing wing stays in canvas; beak x~191 |
| talk-emphatic | 472 | 456 | 32.88 | 8.04 | 39.65 | 0 | 12/13 | shrunk x0.954 to fit wingspan in 480 canvas, ~5% smaller than talk set |
| talk-shrug | 495 | 327 | 34.37 | 8.2 | 26.51 | 0 | 12/13 | REPLACEMENT compact shrug (original wingspan needed 21% shrink); head centred, torso left of centre; expression reads unsure/worried-shrug |
| talk-worried | 492 | 316 | 34.86 | 11.25 | 23.63 | 0 | 13/13 |  |
| talk-proud | 497 | 379 | 36.33 | 11.79 | 26.39 | 0 | 13/13 | wing tips pressed at waist read slightly hand-like; feathered wings, no hands/fingers |
| talk-signoff-grin | 489 | 388 | 35.86 | 9.39 | 27.38 | 0 | 13/13 |  |
| g01-point-wing | 570 | 447 | 40.26 | 6.69 | 24.09 | 0 | 12/13 | torso-centring clamped dx=-84 so pointing wing stays in canvas; torso x~156, wing tip feather slightly finger-like |
| g02-wings-up-celebrate | 571 | 419 | 39.02 | 6.56 | 32.55 | 0 | 13/13 |  |
| g03-wave-wing | 565 | 283 | 43.06 | 8.03 | 25.38 | 0 | 13/13 |  |
| g04-wings-crossed | 560 | 218 | 33.8 | 10.41 | 27.1 | 0 | 13/13 |  |
| g05-open-wings-welcome | 560 | 251 | 46.97 | 7.42 | 17.63 | 0 | 12/13 | REPLACEMENT compact welcome (original wide wingspan needed 16% shrink); wings-up V now close to g02 celebrate, distinction is narrower/vertical wings + grin |
| g06-wing-salute | 556 | 296 | 43.31 | 8.48 | 23.14 | 0 | 13/13 |  |
| g07-facepalm-wing | 557 | 238 | 48.71 | 6.29 | 22.16 | 0 | 11/13 | wing covers whole face: eyes/beak occluded, anchors null except head centre estimate |
| g08-scratch-head-wing | 561 | 242 | 44.96 | 8.46 | 17.21 | 0 | 12/13 | wing-to-head reads close to g06 salute (opposite side); puzzled face sells scratch, borderline |
| g09-bow | 501 | 408 | 41.47 | 10.97 | 17.81 | 0 | 11/13 | profile bow: far wing hidden behind body (one wing + tail visible), CHAMP text partly out of view ('MP'); height 501 is the bow bend, common sheet scale |
| g10-look-left | 565 | 224 | 50.43 | 9.56 | 12.06 | 0 | 13/13 | head turned three-quarter, body front; far eye sliver only |
| g11-look-right | 559 | 234 | 49.06 | 10.66 | 13.93 | 0 | 13/13 | head turned three-quarter, body front; far eye sliver only |
| g12-clown-scared | 546 | 245 | 42.28 | 1.4 | 31.75 | 0 | 12/13 | screen-left eye is a white ball with no visible pupil (wing covers inner edge); height 546 is crouch/recoil, common sheet scale |

QA items: 1 proportions · 2 CHAMP headband · 3 slate head/orange beak/eyes · 4 iridescent neck · 5 sleeveless yellow top, no sleeve caps · 6 exactly two wings, no arms/hands · 7 pants stripes + yellow feet (talk n/a=1) · 8 binary alpha · 9 registered · 10 anchors measured · 11 pose reads as named · 12 scale/height consistent · 13 no stray text/props. Full score arrays in anchors-b.json. Magenta fringe px counts in anchors-b.json stats; despilled, check on light backgrounds before shipping.

## Quirks
- Wing-tip feathers read slightly finger-like where a wing points (g01, talk-thinking) or presses the waist (talk-proud) — feathered wings throughout, no hands.
- g08 scratch-head vs g06 salute are similar wing-to-head silhouettes on opposite sides; face/expression separates them.
- g12 screen-left eye has no visible pupil (white ball, wing over inner edge) — actually sells the terror, but flagged.
- Talk head tilts (listening/thinking/shrug/worried) shift the torso off-centre under head-centred registration; clamp_dx/offsets are in anchors-b.json if torso-stable cutting is preferred.
