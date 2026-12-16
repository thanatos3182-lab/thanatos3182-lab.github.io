# Dottie proof v1 — Batch B QA

**PARTIAL BATCH: 22 of 28 poses.** Talk/face waist-up 6 of 12 + gesture 8 + duck-doorway 8, 480×640 PNG, binary alpha. 3 image-gen sheets landed (talk A 6, gesture 8, duck 8), magenta-keyed. Not published.

## Missing — talk-07..12
The second talk sheet (giggle, concern, listening, thinking, yawn, proud) failed with a service-overloaded error and was not re-run in this pass. Those 6 waist-up poses still need one generation sheet + extraction at waist y=562 to complete the 12. No substitute poses were faked from older libraries.

## Registration
- Talk: waist baseline **y=562**, common sheet scale, median figure height 500.
- Gesture: feet **y=612**, common sheet scale, median height 536 — matches turnaround (537–557) so gesture cuts against it without scale jump. Bow (468 wide) caps scale.
- Duck: doorway frame base **y=612**, common sheet scale, median scene height 415. Prop-scene framing: wide doorway scenes (measuring-height 468 wide) cap scale, so Dottie reads smaller than in gesture; frame is the same size in all 8. Flagged for assembly.
- Alpha binary (0 semi-transparent px every pose); magenta key + despill/fringe kill.
- Anchors grid-read per pose (work/grid-*.jpg), verified on contact-*.jpg dot overlays. Null = occluded (profile far eye/headphone, measuring far headphone, hidden tails).

## Identity check (every pose)
Gentle teenage T-rex, light olive mottled clay, pale belly, oversized orange-brown headphones + cream headband in all 22, thick legs, three-toed feet with tan toenails, one long tail where visible. No stray text, no second character, headphones never removed.

## Rejects / flags
- **No rejects among the 22 delivered** — all ship at 11/13 or better.
- **Gesture arm drift (main flag):** wave/cheer/shrug/point arms are longer than the turnaround's tiny arms and hands are fingered. Still clearly Dottie, but Fred's call whether a fix pass shortens them. Clasp/fist-pump/bow/dance arms read tiny and correct.
- duck-04 peeking: body clings to the post with feet off the ground — reads as peeking, physically floaty. Kept as quirk, flagged.
- duck-05 entering vs duck-06 exiting are close silhouettes, separated by frame position and tail clearance.
- gesture-02 cheer is airborne in the sheet; registering feet to 612 grounds it — bounce read is in the bent legs/arms, not air.
- Talk waist crops are curved belly cuts, not ruler-straight — natural clay waist line at y=562.

## Per-pose QA (13pt; ship ≥11)

| pose | h | w | base_y | semi | QA | notes |
|---|---|---|---|---|---|---|
| talk-01-neutral | 505 | 417 | 562 | 0 | 13/13 | neutral soft smile, waist crop clean |
| talk-02-talk-open | 505 | 403 | 562 | 0 | 13/13 | mouth open mid-sentence, 3/4 turn |
| talk-03-talk-small | 503 | 423 | 562 | 0 | 12/13 | small half-open mouth; close to talk-02 silhouette, separated by mouth size/eyes |
| talk-04-smile | 497 | 418 | 562 | 0 | 13/13 | big warm smile, small teeth |
| talk-05-surprise | 495 | 411 | 562 | 0 | 13/13 | round O mouth, eyes wide |
| talk-06-shy | 483 | 412 | 562 | 0 | 12/13 | head ducked, eyes down; waist crop slightly higher (h483) |
| gesture-01-wave | 534 | 340 | 612 | 0 | 11/13 | wave clear; raised arm longer than turnaround tiny arm, fingered hand - flagged |
| gesture-02-arms-up-cheer | 533 | 406 | 612 | 0 | 11/13 | cheer/bounce clear, feet registered at 612 (airborne read lost); arms long, fingered hands - flagged |
| gesture-03-shrug | 538 | 426 | 612 | 0 | 11/13 | shrug clear; arms long, fingered hands - flagged |
| gesture-04-clasp-shy | 537 | 282 | 612 | 0 | 12/13 | clasped tiny hands, foot turned in; tail hidden behind legs |
| gesture-05-point | 542 | 439 | 612 | 0 | 11/13 | point clear; pointing arm long with finger - flagged |
| gesture-06-fist-pump | 536 | 320 | 612 | 0 | 12/13 | small fist pump, supportive smile |
| gesture-07-bow | 468 | 468 | 612 | 0 | 12/13 | bow with tail raised for balance; widest pose, sets gesture scale |
| gesture-08-dance-sway | 536 | 402 | 612 | 0 | 12/13 | eyes closed sway, tail curved; eye anchors = closed-eye positions |
| duck-01-duck | 414 | 294 | 612 | 0 | 13/13 | ducked low under beam, knees bent, headphones clear of beam |
| duck-02-doorway-squeeze | 414 | 407 | 612 | 0 | 12/13 | profile squeeze through frame, tail out behind; far eye/headphone occluded (null) |
| duck-03-head-bump | 416 | 295 | 612 | 0 | 12/13 | forehead at beam, eyes squeezed shut, gentle wince; eye anchors = closed-eye positions |
| duck-04-peeking | 412 | 363 | 612 | 0 | 11/13 | peeking around post reads clear, but body clings/floats on post, feet off ground - flagged quirk |
| duck-05-entering | 409 | 322 | 612 | 0 | 12/13 | stepping through ducking, tail still behind frame |
| duck-06-exiting | 415 | 377 | 612 | 0 | 11/13 | stepping out ducking, relieved; silhouette close to entering - separated by frame position/tail clear |
| duck-07-measuring-height | 417 | 468 | 612 | 0 | 12/13 | tiny arm flat to post top, looking up; widest scene, sets duck scale; far headphone occluded (null) |
| duck-08-proud-through | 419 | 401 | 612 | 0 | 13/13 | tall past doorway, chin up, triumphant gentle smile |

QA items: 1 proportions · 2 olive mottled/pale belly · 3 headphones+cream headband · 4 gentle face · 5 tiny arms · 6 thick legs/3 toes · 7 long tail · 8 binary alpha · 9 registered base (562 talk / 612 full) · 10 anchors measured · 11 pose reads as named · 12 scale consistent · 13 no stray text/extra character.

## Completion — talk-07..12 (finishing pass)
Generated one 3x2 waist-up sheet from turnaround refs (ref-front + ref-3q), magenta-keyed, common scale median h~500, waist baseline y=562, binary alpha 0 semi-transparent px, anchors grid-read (work/grid-talk2.jpg). Identity PASS all 6: olive mottled clay, pale belly, orange headphones + cream band, exactly 2 tiny arms (fingered hands, same drift flag as gesture), no legs/tail/text. New sheet figures read slightly narrower (w354-370) than talk-01..06 (w403-423) at matched height — head scale consistent, torso slimmer; flagged quirk. Faint magenta fringe 12-31px by threshold despite despill.

| pose | h | w | base_y | semi | QA | notes |
|---|---|---|---|---|---|---|
| talk-07-giggle | 504 | 363 | 562 | 0 | 12/13 | giggle clear, eyes squeezed shut, hand to cheek; big toothy grin wider than talk-04 (-1 expression scale) |
| talk-08-concern | 503 | 370 | 562 | 0 | 13/13 | concern clear, worried brows, downturned mouth, hands clasped |
| talk-09-listening | 501 | 354 | 562 | 0 | 12/13 | listening head-tilt, hand cupping headphone; strong tilt shifts head centre right (-1 registration) |
| talk-10-thinking | 491 | 357 | 562 | 0 | 13/13 | thinking clear, eyes up-side, finger to chin |
| talk-11-yawn | 497 | 361 | 562 | 0 | 12/13 | big sleepy yawn, eyes closed, hand near mouth; mouth very wide (-1 expression scale) |
| talk-12-proud | 499 | 366 | 562 | 0 | 13/13 | proud chin-up, half-lidded quiet pride, hands on hips |
