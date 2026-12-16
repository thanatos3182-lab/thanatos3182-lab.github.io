# Maximus proof v1 — Batch A QA

Walk/trot 10 (side cycle 8 + toward 2) + talk/face 12 = **22 poses**, 480×640 PNG, binary alpha. 3 image-gen calls used (side trot 8 sheet, toward 2 sheet, talk 12 sheet), refs = approved maximus-turnaround-v2 poses + cover crop (`1000071325_0_fpj3.jpg`). No rejects, no regen. Not published.

## Identity lock (pass/fail, separate from score)
ALL 22 PASS: athletic muscular dark near-black brown subtle-brindle bulldog/pit, broad head, dark face, grey-white chin/jowls, floppy ears, small round glasses low on muzzle (except yawn, below), blue collar with red/yellow S shield at front, white chest, white toes (walk), long thin tail (walk), **exactly 4 legs in every walk pose** — counted per pose on the sheets, no extra/missing legs. No stray text. Bright blue eyes carried over from the approved turnaround front — consistent with v2, flagged for Fred's call. Side profile: shield reads as small red tag at throat (natural), white chest as sliver.

## Registration
- Walk/toward feet baseline **y=612**; talk waistline (crop bottom) **y=612**, feet anchors null. Centre x=240 via upper-body median, clamped so nothing clips the 480 canvas. Common scale per sheet, no per-pose height stretching. Alpha binary, 0 semi-transparent px audited every pose; magenta key + despill + 1px fringe erosion.
- **Side walk is width-limited:** stride + tail spans 439–468px wide, so figure height is 294–314px vs turnaround side 349–352px (~0.87×). The cycle is internally consistent at one scale; it cannot match turnaround height inside a 480-wide canvas without clipping stride/tail. Toward poses match turnaround front height (353–359 vs 356). Talk closeups 452–477px tall, head top y135–160.
- Side trot faces LEFT (matches turnaround 03-side-l); near legs = dog's left, far = right; diagonal pairs alternate (LF+RH, then RF+LH), L/R phases genuinely different poses, **never mirrored**. Toward pair likewise not mirrored (ear flop, tail side, body roll all differ).

## Quirks / flags for Fred
- **talk-11-yawn: glasses missing** — slipped off / not drawn in the yawn (-1). Only identity-item miss in the batch.
- talk-12-head-tilt: glasses askew with the tilt (-1); eyes diagonal by design.
- Contact vs up phases read close (both wide diagonal stride) — distinction weak (-1 phase ×4), same pattern as Chuck batch A. Down/passing are clearly gathered under the body.
- Toward poses lean slight 3/4 rather than dead-front (-1 view ×2); forward-leg alternation is correct (toward-L: dog's left-front viewer-right forward; toward-R: right-front viewer-left forward).
- Smile/laugh/surprise broader than Maximus's deadpan baseline, but still dog jowls/tongue, no human teeth grin.
- Feet-anchor clusters count ground-band paw groups (1–3), not legs — lifted/merged paws merge in the alpha band; leg count was verified visually per pose.

## Per-pose QA (13pt; ship ≥11)
Items: 1 head/face 2 glasses low 3 collar+shield 4 brindle/white chest 5 white toes (talk: chest/shield framing) 6 exactly 4 legs (talk: two ears) 7 tail (talk: ears) 8 grey chin/jowls 9 proportions 10 binary alpha 11 registration 12 phase/expression 13 anchors/no stray text.

| pose | score | identity | height | width | semi | notes |
|---|---|---|---|---|---|---|
| walk-contact-L | 12/13 | PASS | 295 | 462 | 0 | wide diagonal stride, near(left)-front forward flat, left-hind trailing; contact/up distinction weak (-1 phase) |
| walk-down-L | 13/13 | PASS | 314 | 443 | 0 | legs close under body, weight settling, trailing toes lifting |
| walk-passing-L | 13/13 | PASS | 304 | 439 | 0 | legs gathered mid-swing under body, paws lifted |
| walk-up-L | 12/13 | PASS | 314 | 460 | 0 | push-off extension, reads close to contact-L (-1 phase) |
| walk-contact-R | 12/13 | PASS | 294 | 468 | 0 | opposite diagonal forward (far right-front + near left-hind), not mirrored |
| walk-down-R | 13/13 | PASS | 314 | 448 | 0 | legs close under body opposite pair bearing weight |
| walk-passing-R | 13/13 | PASS | 304 | 442 | 0 | legs gathered mid-swing opposite pair |
| walk-up-R | 12/13 | PASS | 302 | 458 | 0 | push-off extension, reads close to contact-R (-1 phase) |
| walk-toward-L | 12/13 | PASS | 359 | 248 | 0 | dog's left-front (viewer right) forward larger/lower; body slight 3/4 roll (-1 view) |
| walk-toward-R | 12/13 | PASS | 353 | 284 | 0 | dog's right-front (viewer left) forward larger/lower; body more 3/4, tail out right (-1 view); not a mirror of toward-L |
| talk-01-neutral | 13/13 | PASS | 452 | 392 | 0 |  |
| talk-02-talk-open | 13/13 | PASS | 454 | 398 | 0 |  |
| talk-03-talk-small | 13/13 | PASS | 455 | 398 | 0 |  |
| talk-04-smile | 13/13 | PASS | 454 | 394 | 0 | broad-ish smile for deadpan Maximus, still dog jowls, no human teeth |
| talk-05-eyebrow-raise | 13/13 | PASS | 468 | 399 | 0 |  |
| talk-06-side-eye | 13/13 | PASS | 460 | 405 | 0 |  |
| talk-07-blink | 13/13 | PASS | 457 | 401 | 0 | eyes fully closed; anchors = closed-eye line |
| talk-08-surprise | 13/13 | PASS | 477 | 412 | 0 | ears perked, eyes wide; broader than deadpan baseline |
| talk-09-concern | 13/13 | PASS | 460 | 431 | 0 |  |
| talk-10-laugh | 13/13 | PASS | 459 | 416 | 0 | open chuckle, tongue out; broader than deadpan baseline |
| talk-11-yawn | 12/13 | PASS | 466 | 402 | 0 | GLASSES MISSING/slipped off in yawn (-1 glasses); eyes squeezed shut, anchor = closed-eye line |
| talk-12-head-tilt | 12/13 | PASS | 474 | 468 | 0 | glasses askew with tilt (-1 glasses); eyes diagonal by design of tilt |

No pose below 11. Anchors in anchors-a.json (mouth/eyes/head-centre/head-top/feet; talk feet null + waistline_y=612), grid-measured (work/grid-walk-heads.jpg, work/grid-talk-heads.jpg) and overlay-verified (work/anchor-overlay.jpg; walk mouth anchors nudged +12px after first overlay read).
