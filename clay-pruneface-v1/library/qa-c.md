# Pruneface proof v1 — Batch C QA
Dance 8 + sit/action 10 = **18 poses**, 480×640 PNG, binary alpha (0 semi-transparent px audited every pose). 3 image-gen calls used (sheet A d01–d06, sheet B d07–d08+s01–s04, sheet C s05–s10), all from the Fred-approved turnaround front reference. No rejects/regens needed. Not published.

## Identity lock (pass/fail, separate from score)
ALL 18 PASS: wrinkled purple PRUNE, not a person; stem+leaf; grumpy scowling face in every pose (he does not enjoy dancing); gold monocle+chain over his right eye = viewer's left in every front view, same side in profiles (edge-on in s02, hidden only in d04 back-spin); black broadcast headset + mic boom; dark purple suit; black shoes; skin-tone hands; exactly 2 arms/2 legs; plasticine clay. No text, no props/furniture — chair/desk/wall read by body alone. One Pruneface throughout.

## Registration
- Common scale per sheet (A 0.80, B 0.80, C 0.76 calibrated to sheet C's larger figures); centre x=240; grounded feet/seat baseline y=612.
- Airborne poses keep body scale, feet leave baseline (feet_y in meta-c.json): d04-spin 600, s06-jump 560, s07-run-a 595, s08-run-b 590.
- Magenta key + edge-only despill (3px band, purple-safe — prune body/suit interior untouched) + 1px fringe erosion, binary alpha.
- Anchors grid-measured all 18 (head/eyes/mouth/feet; eyes+mouth null on d04 back view, far eye null in profiles d06/s02/s07/s08), overlay-inspected work/anchor-overlay-c.jpg, corrected once from overlay.
- Heights: standing dance poses 535–570px (turnaround 552–568); crouch/kneel/bow/getting-up naturally lower (430–494).

## Per-pose QA (13pt; ship ≥11)
Items: 1 prune not a person 2 stem+leaf 3 grumpy face 4 monocle+chain correct side 5 headset+mic boom 6 dark purple suit 7 black shoes + skin-tone hands 8 exactly 2 arms/2 legs 9 same proportions/one character 10 pose reads as named 11 binary alpha 12 registration/scale 13 no text/props.

| pose | score | h | w | feet_y | notes |
|---|---|---|---|---|---|
| d01-disco-point | 13/13 | 547 | 375 | 612 | diagonal point both arms |
| d02-hip-shake-L | 12/13 | 546 | 253 | 612 | pelvis viewer-left; hip push subtle |
| d03-hip-shake-R | 12/13 | 538 | 263 | 612 | pelvis viewer-right; true opposite of d02, not mirrored |
| d04-spin | 11/13 | 541 | 369 | 600 | 3/4-back mid-spin; face/monocle hidden, mic+chain visible |
| d05-toe-stand | 12/13 | 567 | 341 | 612 | arms V, feet pointed; toe rise modest |
| d06-moonwalk-glide | 11/13 | 539 | 344 | 612 | profile glide stride; moonwalk lean weak |
| d07-shoulder-groove | 12/13 | 535 | 308 | 612 | shoulders shrugged, palms out |
| d08-finale-pose | 13/13 | 564 | 386 | 612 | arm high, leg kicked, still grumpy |
| s01-sit-chair | 12/13 | 552 | 240 | 612 | invisible-chair sit; seated figure tall, head near standing height |
| s02-sit-desk-chair | 12/13 | 505 | 251 | 612 | profile desk sit, forearms to invisible desk; monocle edge-on |
| s03-crouch | 13/13 | 457 | 249 | 612 | deep crouch, fingertips down |
| s04-kneel | 12/13 | 494 | 257 | 612 | one knee down; strong head tilt |
| s05-leaning | 12/13 | 570 | 246 | 612 | arms/ankles crossed, invisible wall |
| s06-jump | 13/13 | 501 | 321 | 560 | airborne, knees tucked |
| s07-run-a | 12/13 | 495 | 319 | 595 | profile run right |
| s08-run-b | 12/13 | 439 | 320 | 590 | opposite stride, back heel kicked up, not mirrored |
| s09-getting-up | 12/13 | 430 | 255 | 612 | knee down, hand on knee, mid-rise |
| s10-bow | 12/13 | 446 | 334 | 612 | formal bow; face turned to camera |

No pose below 11. Quirks: d06 moonwalk is the weakest read (glide stride, little backward lean) and d04 spin hides the monocle by design (back view); s01 seated head sits at standing height, so composite onto a chair with that seat height in mind; leaf direction flips in a few poses (as in turnaround); faint magenta fringe possible at full zoom despite edge despill/erosion.
