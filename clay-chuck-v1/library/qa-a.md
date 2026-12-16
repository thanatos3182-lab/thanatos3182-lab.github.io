# Chuck proof v1 — Batch A QA

Turnaround 8 (registered copies, as-is) + walk 10 new = **18 poses**, 480×640 PNG, binary alpha. 4 image-gen calls used (side-walk sheet, toward sheet, regen1 down/passing REJECTED, regen2 down/passing used). Not published.

## Identity lock (pass/fail, separate from score)
ALL 18 PASS: slate-grey head, orange beak, blue-green-purple iridescent neck, yellow CHAMP headband, yellow SLEEVELESS tracksuit top with NO sleeve caps/shoulders, yellow pants black stripes, exactly two grey feathered wings emerging directly from torso sides (far wing occluded in profile, never a third wing), NO arms/hands/fists in any pose, grey tail (occluded in toward views), yellow pigeon feet. No stray text; CHAMP readable front/toward, partial at 3/4 and profile (natural).

## Registration
- Figure height 556–562px (turnaround 560), feet baseline **y=612**, centre x=240 (walk centred on upper-body median x so torso/head stay put while feet swing; common scale per sheet, no per-pose height stretching).
- Alpha binary, 0 semi-transparent px audited every pose; magenta key + despill + 1px fringe erosion.
- Magenta-fringe counter reads 0-34px; residual counts are iridescent purple neck pixels matching the magenta test, no visible fringe on contact sheet.
- Side walk faces RIGHT; near leg = left, far leg = right; true alternating, never mirrored.

## Rejects / superseded
- Original sheet down-L/passing-L/down-R/passing-R superseded: down/passing distinction subtle, down-R read as wide stride.
- Regen1 down/passing sheet REJECTED whole: down poses compressed/leaning (~15% shorter), passing foot kicked up behind thigh (butt-kick), proportion drift.
- Regen2 down/passing used: upright, same height, feet close. Passing foot sits ahead of the standing ankle rather than tucked beside it (-1 phase each).
- Up-L/up-R read close to contact (wide stride both) — up/contact distinction weak (-1 phase each). No calls left (4/4).

## Per-pose QA (13pt; ship ≥11)
Items: 1 head/beak 2 CHAMP headband 3 iridescent neck 4 sleeveless/no caps 5 pants stripes 6 wings two/from torso 7 no arms/hands 8 tail+feet 9 proportions 10 binary alpha 11 registration 12 phase/view 13 anchors/no stray text.

| pose | score | identity | height | semi | notes |
|---|---|---|---|---|---|
| turn-01-front | 13/13 | PASS | 560 | 0 |  |
| turn-02-three-quarter-front-l | 13/13 | PASS | 560 | 0 |  |
| turn-03-side-l | 13/13 | PASS | 560 | 0 | profile: far wing occluded, near wing folded large over torso side (true depth) |
| turn-04-three-quarter-back-l | 13/13 | PASS | 560 | 0 | beak sliver only at edge; beak/eye anchors null (back view) |
| turn-05-back | 12/13 | PASS | 560 | 0 | true back; beak/eye anchors null; neck iridescence muted grey-blue from behind (natural) |
| turn-06-three-quarter-back-r | 13/13 | PASS | 560 | 0 | eye/beak sliver at edge only; anchors null (back view) |
| turn-07-side-r | 13/13 | PASS | 560 | 0 | profile: far wing occluded |
| turn-08-three-quarter-front-r | 13/13 | PASS | 560 | 0 |  |
| walk-contact-L | 13/13 | PASS | 556 | 0 | wide stride, near(left) foot forward flat, far foot trailing toe |
| walk-down-L | 13/13 | PASS | 558 | 0 | feet close together under body, both near-flat; trailing toe-lift subtle |
| walk-passing-L | 12/13 | PASS | 562 | 0 | standing leg flat, far foot low forward lifted; passing foot ahead of ankle, not tucked beside it |
| walk-up-L | 12/13 | PASS | 557 | 0 | wide stride, reads close to contact-L; up/contact distinction weak |
| walk-contact-R | 13/13 | PASS | 562 | 0 | wide stride, legs swapped vs contact-L (stripe pattern confirms far leg forward) |
| walk-down-R | 13/13 | PASS | 558 | 0 | feet close, trailing toe dragging behind — clearest down phase |
| walk-passing-R | 12/13 | PASS | 562 | 0 | standing leg flat, far foot low forward lifted; passing foot ahead of ankle |
| walk-up-R | 12/13 | PASS | 558 | 0 | wide stride, reads close to contact-R; up/contact distinction weak |
| walk-toward-L | 13/13 | PASS | 559 | 0 | left foot (viewer right) forward toward camera, larger/lower; tail occluded behind body |
| walk-toward-R | 13/13 | PASS | 561 | 0 | right foot (viewer left) forward toward camera, larger/lower; tail occluded behind body |

No pose below 11. Anchors in anchors-a.json (beak/eyes null on back views turn-04/05/06), grid-measured and overlay-verified (work/anchor-overlay.jpg).
