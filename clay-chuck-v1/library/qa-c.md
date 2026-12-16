# Chuck Proof Library — Batch C QA

22 poses: kung fu k01–k08, dance d01–d08, sit/action s01–s06.
Reference: approved turnaround v2 (`chuck-turnaround-v2/chuck-turnaround-sheet-v2.jpg`).
Generation: 4 image calls total (kung-fu sheet 4×2, dance sheet 4×2, action sheet 3×2, regen sheet 4×1). Solid magenta, identity + negative lock in every prompt.
Extraction: magenta key + despill, binary alpha (0 semi-transparent pixels, audited per pose), 480×640 canvas, bbox bottom / feet baseline y612, centered x240.
Registration: common per-sheet scale (standing reference figure → 560px) so crouch/lunge/faceplant keep true relative height and head size matches within a sheet. Width capped at 456px and height at 600px where a pose would overflow (noted per pose in `anchors-c.json`): k07, d07, s03, s05 width-capped; d05 height-capped (wings overhead + toe stand). s01 sit-chair: chair legs on y612, total height 560. s03 faceplant: body baseline y612, height 265, scale 0.929 (width-capped).

## QA13 checks
1. Slate-grey head · 2. Orange beak · 3. Blue-green-purple iridescent neck · 4. Yellow CHAMP headband, text readable · 5. Yellow sleeveless top, no sleeve caps · 6. Yellow pants, black stripes · 7. Exactly two grey wings from torso sides · 8. No arms/hands/fists · 9. Grey tail · 10. Yellow pigeon feet · 11. Pose reads as named · 12. Binary alpha, 0 semi · 13. 480×640, baseline y612

Scoring: ✓ pass · ~ partial/quirk · ✗ fail · n/a not visible by pose design. Identity checks 1–3, 5–10, 12, 13 pass on all 22 unless noted below. No arms/hands/sleeve caps/extra wings in any accepted pose.

| Pose | Score | Notes |
|---|---|---|
| k01-stance | 13/13 | Guard wings, wide stance. |
| k02-high-kick-R | 13/13 | Kick to viewer's right (anatomically his left leg — named by screen direction). |
| k03-high-kick-L | 13/13 | Kick to viewer's left (anatomically his right leg — named by screen direction). |
| k04-low-sweep | 12/13 | ~11: reads as low side lunge, sweeping leg extended but foot planted, not a floor sweep. Usable as low stance. |
| k05-wing-block | 13/13 | Wings crossed in X. Standing scale reference. |
| k06-wing-chop | 13/13 | One wing overhead chop. |
| k07-jump-kick | 13/13 | Airborne, width-capped scale 1.016. Small grey tail visible under torso. |
| k08-bow-stance | 13/13 | Deep lunge, guard wings. |
| d01-disco-point-wing | 13/13 | Diagonal disco wings, toe touch. Height 599 (wing up). |
| d02-hip-shake-L | 13/13 | Hips one way; pair with d03. |
| d03-hip-shake-R | 13/13 | Regen. Hips clearly opposite d02. |
| d04-spin | 11/13 | Regen. ~4: CHAMP not readable in back/side view (band present, plain yellow). ~7: two wings correct, small tail at back waist — fixed from rejected original. One eye visible (back three-quarter). |
| d05-toe-stand | 13/13 | On tiptoes, wings overhead, height-capped scale 1.033. |
| d06-moonwalk-glide | 11/13 | Regen. ~4: CHAMP not readable in side view (band present). ~7/11: far wing hidden behind body in profile (one wing + tail visible); glide reads as backward step, toe raised. |
| d07-wing-flap-groove | 13/13 | Beak open singing/grooving, width-capped. |
| d08-finale-pose | 13/13 | Lunge, wings in V. |
| s01-sit-chair | 13/13 | Chair included, feet dangling, chair legs y612. |
| s02-crouch | 13/13 | Deep crouch, head up. |
| s03-faceplant | 11/13 + n/a | Face down, tail up, wings splayed, legs sprawled. Eyes/beak hidden by design (anchors null/[]). ~4: CHAMP band visible, text not readable face-down. Width-capped scale 0.929. |
| s04-getting-up | 13/13 | One knee, wing on ground, headband askew as prompted, CHAMP partly readable. |
| s05-run-a | 11/13 | ~4: CHAMP not readable in side view. ~7: far wing hidden behind near wing in profile. Width-capped scale 0.954. |
| s06-run-b | 11/13 | Regen. ~4: CHAMP not readable in side view. ~7: far wing hidden in profile. Front knee raised/tucked — clearly alternates with s05. Head scale matches s05 (eye–beak distance); head sits higher because s05 leans further forward. |

All 22 poses score ≥11/13. No pose below 11.

## Rejects (not in poses/, originals remain in sheets/work)
- Original d03-hip-shake-R: near-duplicate of d02, hips same direction. Replaced by regen.
- Original d04-spin: tail hung over front of pants, read as a third wing. Replaced by regen.
- Original d06-moonwalk-glide: CHAMP missing, weak glide. Replaced by regen (CHAMP still not readable in profile — model limitation across all side views).
- Original s06-run-b: leg positions identical to s05, not alternating. Replaced by regen with raised front knee.

## Anchors
`anchors-c.json`: head/beak/eyes/feet per pose in 480×640 pose coordinates. Grid overlay + pupil/beak colour detection, hand-corrected, verified by reading `work/anchor-overlay-c-v2.jpg` (eye/beak markers land on actual eyes/beak; s03 eyes/beak null — face down; side/back views have one eye). Feet anchor is the orange-feet centroid in the bottom band (stance centre between feet where both planted), baseline y612.

## Quirks for Fred's verdict
- Side/profile and back views (d04, d06, s05, s06) never render readable CHAMP text — plain yellow band. Front views all read CHAMP.
- k02/k03 named by screen direction of the kick; anatomically swapped.
- k04 reads low lunge more than sweep.
- d06 far wing hidden in profile; moonwalk is a backward glide step.
- Run pair head height differs (lean), head size matches.
