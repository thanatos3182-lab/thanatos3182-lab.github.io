# Pruneface proof library v1 — Batch B QA

22 poses: talk 6 (waist-up) + desk-announcer 8 + gesture 8 (full-body). 3 image_gen sheets
(6/8/8) from approved turnaround front as reference, solid magenta, extracted in process.py.
Canvas 480x640, binary alpha audited 0 semi-transparent px every pose, edge-only despill
(3px edge band, spill>45) so purple prune body does not darken. Strict magenta key
(r>170,b>120,g<100,r-g>120,b-g>80): looser key ate bright purple face skin — caught on grid, fixed.
Registration: gesture median height 560, feet y=612; talk median 495 closeup, waistline y=562
(head-aligned exceptions noted per pose); desk median 500, desk/seat baseline (desk bottom) y=562,
desk top ~y408, feet anchors null seated. Talk/desk are closeup scale — heads larger than gesture;
do not cut talk/desk <-> gesture expecting head match. Desk kept desk-centred (head x~222-242).
Identity lock all 22 PASS: wrinkled purple PRUNE not a person, stem+leaf, grumpy face, gold
monocle+chain over HIS right eye = viewer-left in EVERY pose (never switched), black headset+mic
boom viewer-right, dark purple suit, black shoes (gesture), skin-tone hands, exactly 2 arms
(+2 legs gesture), plasticine clay, NO text/letters anywhere, desk papers/mic/desk blank.
Ship rule QA>=11/13 AND identity pass: 22/22 ship, 0 rejects.

| Pose | Kind | QA/13 | Identity | Ship | HxW | Notes |
|---|---|---|---|---|---|---|
| talk-explaining | talk | 12 | pass | yes | 530x321 | Head-aligned shift; low hand below waist, jacket waist ~y521, figure bottom 598 not 562. |
| talk-emphatic | talk | 11 | pass | yes | 437x330 | Source crop ends at chest (no waist); head-aligned, bottom 504, head larger/leaning, mouth lower than other talk. |
| talk-shrug | talk | 12 | pass | yes | 483x407 | Bottom 551 (11px above waistline 562 after head alignment). |
| talk-worried | talk | 13 | pass | yes | 495x249 | Clean; clasped hands. |
| talk-proud | talk | 13 | pass | yes | 495x284 | Clean; hand on chest, smug. |
| talk-signoff-grin | talk | 13 | pass | yes | 495x339 | Clean; wave + grin. |
| desk-neutral | desk | 13 | pass | yes | 518x287 | Desk/seat baseline (desk bottom) y=562, desk top ~y408; feet null (seated behind desk). |
| desk-announcing | desk | 12 | pass | yes | 502x288 | Finger-up announcing rather than lean to mic; desk bottom 562, desk top ~y408. |
| desk-pointing | desk | 13 | pass | yes | 510x286 | Clean point at viewer; desk bottom 562. |
| desk-reading-papers | desk | 12 | pass | yes | 509x286 | Holding blank paper, eyes down; head bow is slight. Papers blank, no text. |
| desk-side-eye | desk | 12 | pass | yes | 497x287 | Strong head tilt + sideways glance; desk bottom 562. |
| desk-laughing | desk | 12 | pass | yes | 478x282 | Head tilted laughing; hand open on desk, not slapping. |
| desk-shocked | desk | 13 | pass | yes | 492x293 | Clean shocked, hands at headset. |
| desk-signoff | desk | 13 | pass | yes | 498x302 | Clean wave + grin at desk. |
| g01-point | gesture | 13 | pass | yes | 564x218 | Clean. |
| g02-arms-up-celebrate | gesture | 13 | pass | yes | 557x335 | Clean. |
| g03-wave | gesture | 12 | pass | yes | 557x263 | Smirk rather than friendly smile. |
| g04-arms-crossed | gesture | 12 | pass | yes | 557x190 | Small magenta fringe patch at mic boom (viewer-right). |
| g05-open-arms-welcome | gesture | 13 | pass | yes | 563x395 | Clean. |
| g06-salute | gesture | 12 | pass | yes | 566x234 | Salute hand touches monocle rim; reads close to monocle-adjust but palm flat at brow. |
| g07-facepalm | gesture | 12 | pass | yes | 560x213 | Hand covers eyes+monocle (intentional); eye anchors null, chain/headset still identify. |
| g08-monocle-adjust | gesture | 13 | pass | yes | 560x256 | Clean; fingers on monocle rim viewer-left. |

## Quirks / honest notes
- talk-emphatic weakest registration (11): source waist-up crop actually ends at chest, head bigger/leaning; head-aligned so bottom y=504, mouth ~50px lower than other talk.
- talk-explaining low hand hangs below waist: bottom 598, waist ~521 after head alignment. talk-shrug bottom 551.
- desk-announcing is finger-up, not leaning into mic; desk-reading-papers bow is slight (eyes down on blank paper); desk-laughing hand open, not desk-slap.
- g06 salute hand touches monocle rim — close read to g08, distinguished by flat palm at brow vs fingers pinching rim + hand on hip.
- g07 facepalm covers eyes and monocle (eye anchors null); identity carried by prune/headset/chain/suit.
- g04 small magenta fringe patch at mic boom; faint magenta edge fringe possible at full zoom elsewhere.
- Anchors grid-measured (40px grids) and overlay-checked in contact-b-overlay.jpg: mouth crosses on mouths, eye crosses in monocle/plain eye. Nulls: g07 eyes; talk/desk feet.
