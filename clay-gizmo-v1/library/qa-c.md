# Gizmo proof v1 — Batch C QA
Turnaround 8 (approved copies as-is, byte-identical, renamed turn-01..08) + sit/climb/action 12 new = **20 poses**, 480×640 PNG, binary alpha (0 semi-transparent px audited every pose). 3 image-gen calls used (sheet A 6, sheet B 6, regen sheet 3; 1 reserve unused). Not published.

## Identity lock (pass/fail, separate from score)
ALL 20 PASS: grey raccoon, SMALL rounded ears (never gremlin), black eye mask, white muzzle, tan explorer hat, light belly, brown backpack + wooden spoon on the same side as reference (viewer's left in front views), ringed tail, exactly 2 arms/2 legs, claymation plasticine. No text, no props/furniture — chair/perch/climb/hang read by body alone. One raccoon throughout.

## Registration
- Common scale per sheet (A 0.981, B 0.984, regen 0.66 calibrated to climb/run size); centre x=240; feet/seat baseline y=612 for turn/s02/s03/s04/s07/s12.
- Airborne/extended poses keep body scale, feet leave baseline (feet_y in meta-c.json): s01 feet dangle 522 (tail tip on 612), s05 560, s06 588, s08 530, s09 548, s10 602, s11 588.
- Magenta key + despill + 1px fringe erosion, binary alpha.
- Anchors grid-measured all 20 (head/eyes/mouth/feet; eyes+mouth null on back views turn-04/05/06, far eye null in profiles, s07 far foot null), overlay-inspected work/anchor-overlay-c.jpg, corrected twice from overlay.

## Rejects / superseded (in src sheets, not extracted)
- Sheet A s01 sit-chair REJECTED: read as standing, legs too straight. Regen used (clear L-leg three-quarter sit).
- Sheet A s11 run-b REJECTED: same leg stride as run-a, only arms differed. Regen used (flight stride, forward leg straight, back heel kicked up, arms swapped — genuinely opposite, not mirrored).
- Sheet B s06 climb-b REJECTED: spoon on wrong side (viewer's right, mirrored character) and legs same as climb-a. Regen used (spoon viewer-left, raised arm + raised knee viewer-right, true opposite of climb-a).

## Per-pose QA (13pt; ship ≥11)
Items: 1 grey raccoon/proportions 2 small rounded ears 3 black mask 4 white muzzle/nose 5 tan hat 6 light belly 7 backpack+spoon correct side 8 ringed tail 9 exactly 2 arms/2 legs 10 pose reads as named 11 binary alpha 12 registration/scale 13 no text/props.

| pose | score | h | w | feet_y | notes |
|---|---|---|---|---|---|
| turn-01-front | 12/13 | 522 | 259 | 612 | approved copy; spoon reads large |
| turn-02-three-quarter-front-l | 13/13 | 523 | 256 | 612 | approved copy |
| turn-03-side-l | 13/13 | 518 | 284 | 612 | approved copy; profile far eye occluded |
| turn-04-three-quarter-back-l | 12/13 | 517 | 319 | 612 | approved copy; face anchors null |
| turn-05-back | 12/13 | 512 | 342 | 612 | approved copy; true back |
| turn-06-three-quarter-back-r | 12/13 | 517 | 308 | 612 | approved copy; face anchors null |
| turn-07-side-r | 13/13 | 523 | 289 | 612 | approved copy; profile far eye occluded |
| turn-08-three-quarter-front-r | 13/13 | 523 | 260 | 612 | approved copy |
| s01-sit-chair | 12/13 | 547 | 315 | 522 | REGEN; feet dangle, tail tip on baseline — seat height above ground line |
| s02-sit-floor | 13/13 | 466 | 322 | 612 | soles forward, paws planted |
| s03-crouch | 12/13 | 418 | 297 | 612 | hat tilted, near ear prominent but small/rounded |
| s04-kneel-examine | 12/13 | 408 | 380 | 612 | spoon sticks out sideways viewer-left |
| s05-climb-a | 12/13 | 539 | 298 | 560 | tail merges with extended leg; spoon partly behind raised arm |
| s06-climb-b | 13/13 | 536 | 347 | 588 | REGEN; true opposite of climb-a |
| s07-climb-top-perch | 12/13 | 458 | 333 | 612 | far foot occluded by wrapped tail |
| s08-hang-one-paw | 13/13 | 561 | 267 | 530 | dangling by right paw |
| s09-jump | 12/13 | 517 | 373 | 548 | spoon mostly hidden behind raised arm, straps visible |
| s10-run-a | 12/13 | 482 | 411 | 602 | far arm occluded by body in profile |
| s11-run-b | 13/13 | 504 | 451 | 588 | REGEN; width 451, ~14px canvas margins |
| s12-getting-up | 12/13 | 498 | 352 | 612 | torso fairly upright for mid-rise |

No pose below 12. Quirks: s01 seat floats (feet 522 vs baseline 612, tail occupies baseline) — composite onto a chair/seat at that height or offset when cutting; s09 spoon near-invisible; faint magenta fringe possible at full zoom despite despill/erosion.
