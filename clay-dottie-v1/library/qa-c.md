# Dottie proof v1 — Batch C QA (dance 8 + sit/action/egg 11)
Note: the brief said "sit/action/egg 10" but listed 11 poses (sit chair, sit floor, crouch, egg hold, egg beside, hatching memory, jump, run a, run b, getting up, sleep curled) — all 11 built, **19 poses total**. Generated in 4 sheets (dance 4+4, sit/egg 6, action 5) from the dottie-turnaround reference (front / 3/4-front-R / side-L). No rejects, no regens. Not published.

## Identity lock (pass/fail, separate from score)
ALL 19 PASS: one Dottie throughout — gentle teenage T-rex, light olive mottled clay, pale belly, oversized orange headphones + cream headband in every pose (incl. sleep/hatching), exactly 2 tiny arms / 2 thick legs / 1 long tail, 3 toes with tan toenails where feet read. No text, no furniture (sit-chair reads by body alone); only prop is the cream speckled egg/shell in s04–s06. Raised-arm dance/jump poses stretch her tiny arms longer than turnaround (d03/d05/d07/d08/s07) — flagged per pose, not a different character.

## Registration
- 480×640 PNG, binary alpha audited 0 semi-transparent px every pose; centre x=240; magenta key + despill + 1px fringe erosion.
- Common scale per sheet (dance-A 0.794, dance-B 0.743, sit/egg 0.806, action 0.80) calibrated to turnaround standing height ~550px; grounded bottoms on feet baseline y=612.
- **Airborne (feet leave baseline, noted in meta-c.json):** d05-tiptoe-reach bottom 575 (toes pointed, reads as tiptoe hop), s07-jump bottom 560, s08-run-a bottom 575, s09-run-b bottom 565.
- Width-capped to 450px (smaller body scale, honest quirk): s03-crouch, s06-hatching-memory, s08/s09 run, s10-getting-up, s11-sleep-curled — wide profile/low poses cannot fit 480 canvas at standing scale.
- s01-sit-chair: tail tip reaches 612, feet dangle ~585 — composite onto a seat at that height. s07 headband top margin only 2px.
- Anchors grid-measured all 19 (mouth/eyes/head_centre/feet in anchors-c.json), overlay-inspected work/anchor-overlay-c.jpg and corrected twice; far eye null in profile d04/s08/s09; closed-eye anchors on lids d03/d06/s11.

## Per-pose QA (13pt; ship ≥11)
Items: 1 olive mottled/pale belly 2 orange headphones 3 cream band 4 gentle face 5 tiny arms 6 thick legs 7 3 toes/tan nails 8 one long tail 9 exactly 2 arms/2 legs 10 pose reads as named 11 binary alpha 12 registration/scale 13 no text/props (egg excepted s04–s06).

| pose | score | h | w | bottom_y | notes |
|---|---|---|---|---|---|
| d01-side-step-l | 13/13 | 552 | 354 | 612 | sway + tail counter-curve |
| d02-side-step-r | 13/13 | 551 | 358 | 612 | true opposite of d01, not mirrored |
| d03-hip-shake | 12/13 | 548 | 369 | 612 | eyes closed bliss; raised arms long |
| d04-spin | 11/13 | 534 | 376 | 612 | reads profile pivot-step more than mid-spin/back turn; tail sweep sells it |
| d05-tiptoe-reach | 12/13 | 563 | 309 | 575 airborne | stretched tall, arms long |
| d06-groove-bounce | 13/13 | 437 | 330 | 612 | low bounce, eyes closed, head bobbed |
| d07-kick-step | 12/13 | 500 | 387 | 612 | gentle forward kick; arms long |
| d08-finale | 12/13 | 550 | 412 | 612 | proud finale; arms long |
| s01-sit-chair | 11/13 | 558 | 335 | 612 | invisible-chair sit; thighs not fully horizontal, could read crouch-sit; feet dangle, tail on baseline |
| s02-sit-floor | 13/13 | 491 | 390 | 612 | soles forward, tail curled beside |
| s03-crouch | 12/13 | 383 | 450 | 612 | profile duck-crouch; width-capped |
| s04-egg-hold | 12/13 | 550 | 328 | 612 | egg cradled at belly/chin, one hand visible on it |
| s05-egg-beside | 13/13 | 524 | 434 | 612 | tender look-down, hand reaching to egg |
| s06-hatching-memory | 12/13 | 478 | 450 | 612 | in cracked shell + cap piece beside, headphones on (memory reenactment); width-capped |
| s07-jump | 12/13 | 558 | 423 | 560 airborne | knees tucked, big grin; arms long, top margin 2px |
| s08-run-a | 12/13 | 437 | 450 | 575 airborne | profile stride facing right; width-capped |
| s09-run-b | 11/13 | 427 | 450 | 565 airborne | opposite arm pump/heel kick but silhouette similar to run-a; width-capped |
| s10-getting-up | 11/13 | 370 | 450 | 612 | knee down + foot planted mid-rise; reads low, width-capped smaller |
| s11-sleep-curled | 12/13 | 240 | 450 | 612 | curled on side, tail wrapped, eyes closed; headphones shifted by pillow pose; width-capped |

No pose below 11, no identity fails. Weakest reads: d04 spin, s01 sit-chair, s09 run-b distinction, s10 getting-up — all usable, regen candidates only if Fred wants them stronger. Faint magenta fringe possible at full zoom despite despill/erosion.
