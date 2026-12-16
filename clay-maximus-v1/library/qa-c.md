# Maximus Proof Library — Batch C QA

14 poses: sit/lie s01–s08, dance/action d01–d06.
Reference: turnaround v2 (`maximus-turnaround-v2/poses/`, front 154×356, side-l 452×349, feet y612) + cover crop (`maximus-turnaround-v2/src/cover-maximus-crop.jpg`, from `user/files/1000071325_0_fpj3.jpg`). Both passed as image references on every generation call.
Generation: 3 image calls total, no regens needed (sheet-sit-a 2×2, sheet-sit-b 2×2, sheet-dance 3×2). Solid magenta #FF00FF, identity + negative lock (quadruped, never bipedal, no arms/hands, exactly 4 legs) in every prompt.
Extraction: magenta key + despill, binary alpha (0 semi-transparent px, 0 magenta-fringe px, audited per pose), 480×640 canvas, centred x240, bbox bottom / feet baseline y612.
Registration: common per-sheet scale matched to the turnaround envelope — quadruped figure is ~340–362px tall, NOT 560. sit-a ref s01-sit-front → 340px (scale 0.500), sit-b ref s07-sit-proud → 340px (scale 0.386), dance ref d01-groove-L → 355px (scale 0.497, turnaround standing height 349–356). Width capped at 456px: s03-lie-down only (scale 0.466, head ~7% smaller than s01/s02). d05-jump is airborne: bbox bottom y542, floats 70px above the y612 ground baseline by design.

## QA13 checks
1. Athletic dark brindle coat · 2. White chest · 3. White toes · 4. Round glasses low on nose, eyes above rims · 5. Blue collar · 6. Red/yellow S shield present/readable · 7. Exactly 4 legs · 8. Long thin tail · 9. Broad head, floppy folded ears · 10. Real quadruped proportions, no arms/bipedal · 11. Pose reads as named · 12. Binary alpha, 0 semi · 13. 480×640, baseline y612

Scoring: ✓ pass · ~ partial/quirk · ✗ fail · n/a not visible by pose design. Checks 1, 5, 7–10, 12, 13 pass on all 14 unless noted. No extra/missing legs, no arms, no bipedal poses in any accepted pose.

| Pose | Score | Size (w×h) | Notes |
|---|---|---|---|
| s01-sit-front | 13/13 | 181×340 | Sit front, front paws flat, hind toes peeking, tail curled beside. Sheet scale reference. |
| s02-sit-side | 12/13 | 416×335 | Sit profile facing left, tail along ground. ~6: S shield side-on, partial. |
| s03-lie-down | 12/13 | 456×218 | Lying profile, front legs stretched forward. ~6: S side-on partial. Width-capped scale 0.466. |
| s04-roll | 13/13 | 436×251 | On his back, all 4 legs up, white toes + chest/belly, glasses stayed on. |
| s05-stretch | 12/13 | 371×330 | Play-bow: front flat, hindquarters high, tail up over back (tail tip is bbox top). ~6: S side-on partial; near glasses lens has a pink/magenta tint from the key colour. |
| s06-sleep-curl | 11/13 | 323×227 | Tight curl, eyes closed (anchors eyes=[]), tail wrapped round, S visible. ~2: white chest hidden by curl. ~3: white toes only on the tucked front paws; legs folded, not individually countable. |
| s07-sit-proud | 13/13 | 190×340 | Sit front, chest out, chin up. Sheet scale reference. Reads close to s01 — prouder chin/chest is the difference; Fred's call whether both earn a slot. |
| s08-crouch | 12/13 | 361×210 | Low crouch, head forward at camera. ~6: S partly under chin. Head reads larger (three-quarter, closer to camera) at common sheet scale. |
| d01-groove-L | 12/13 | 333×355 | Head/hips tilted to viewer's left, tail wagging right. ~11: hip sway is subtle — the L/R read is mostly head tilt + body direction. Far hind paw merged behind near hind (3 distinct paw points). Sheet scale reference. |
| d02-groove-R | 12/13 | 324×356 | Mirror-direction partner to d01, head/hips to viewer's right. ~11: same subtle-sway note. |
| d03-spin | 11/13 + n/a | 321×362 | Three-quarter back mid-turn, head over shoulder at camera, tail sweeping. 2 n/a: white chest hidden in back view. ~6: S tag sits at back of neck (collar rotated). ~3: white toes minimal. |
| d04-paw-tap | 12/13 | 347×341 | One front paw raised tapping, head bobbed toward it, 3 planted. ~6: S partly under chin. Far hind paw hidden (3 paw points). |
| d05-jump | 12/13 | 416×329 | Airborne profile, 4 legs tucked, ears flying up, tail streaming. ~6: S side-on partial. Bbox bottom y542 (floats above baseline by design, check 13 counted pass). |
| d06-finale | 12/13 | 323×362 | Proud stance, one front paw raised high, tail curved up. ~4: glasses sit higher than usual, eyes partly behind lenses. |

All 14 poses score ≥11/13. No pose below 11, no rejects, no regens.

## Anchors
`anchors-c.json`: head/muzzle/eyes/feet/paw_points per pose in 480×640 pose coordinates. Grid overlay (`work/grid-c.jpg`) hand-read, cross-checked with bright-blue eye clusters and white-toe paw clusters, verified on `work/anchor-overlay-c.jpg` (markers land on eyes/nose/paws; corrections applied for s03/s05/d04 muzzle and stray paw points on s08/d01/d03/d04/d06). Feet = alpha centroid x in the bottom 30px band at y=bottom_y, except s03/s04/s06 where feet = ground-contact centre [240,612] (body on ground). s06 eyes=[] (asleep). Profile poses have one eye.

## Quirks for Fred's verdict
- s01 vs s07 are near-twins (both front sits); s07 is the prouder chin/chest version.
- Groove L/R hip sway is subtle; the pair reads by head tilt + facing direction. A stronger sway would need a regen.
- s05 near glasses lens picked up a pink tint; s06 chest/toes mostly hidden by the curl; d03 S tag rotated to the back of the neck; d06 glasses higher than the lock.
- s08 head reads bigger than s05/s06 (camera angle, same sheet scale); s03 head ~7% smaller (width cap).
- Blue eyes are bright in several poses — matches the v2 turnaround front, stronger than the cover.
