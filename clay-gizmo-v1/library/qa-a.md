# Gizmo proof v1 — Batch A QA

Walk 10 (side 8 + toward 2) + Talk 12 = **22 poses**, 480×640 PNG, binary alpha.
4 image-gen calls used (side-walk 8 sheet, toward 2 + talk 4 sheet, talk 8 sheet,
reserve regen of R-row walk — REJECTED, see below). Not published.

## Identity lock (pass/fail, separate from score)

ALL 22 PASS: grey raccoon, SMALL short rounded ears in every pose (never gremlin,
never big/pointed), black eye mask, pale muzzle, tan explorer hat, light belly,
brown backpack + straps, wooden spoon over the viewer-left shoulder in front views
(trailing behind the shoulder in profile, same side as the approved turnaround),
ringed tail in all full-body poses, exactly 2 arms / 2 legs, plasticine clay texture.
No stray text or letters anywhere. One raccoon throughout — no proportion drift
between sheets beyond the talk scale change noted below.

## Registration

- Walk: figure height 518–524px (~520), feet baseline **y=612**, centred x=240 on
  the upper-body median so torso/head stay put while feet swing. Side walk faces
  RIGHT; common scale per sheet (side 1.104, toward/talk sheet 0.908), no per-pose
  stretching, never mirrored.
- Talk: waistline **y=562**, head centred x=240 except talk-explaining (clamp dx=3,
  head centre x=200) and talk-shrug (clamp dx=25, head centre x=228) to keep
  gestures in canvas. Talk heights 469–521 (sheet-2 talk ~470 at sheet scale;
  sheet-3 talk median 495). Head is closeup-scale vs full-body; sheet-2 talk heads
  read slightly larger than sheet-3 — cutting talk across the two sheets will show
  a small head-scale step. talk-neutral crop runs to the hips (bbox bottom 629),
  waistline aligned at 562 rather than a flat waist crop.
- Alpha binary: **0 semi-transparent px and 0 magenta-fringe px audited on all 22**
  (magenta key r-g>55 & b-g>45 & r>70, connected components, despill).
- Anchors grid-measured (20px head grids), verified and corrected on
  `anchor-overlay-a.jpg` — mouth sits on the muzzle in every pose. Far eye null in
  profile; feet null for talk (waist_y given). Passing poses' feet merge into one
  alpha cluster.

## Rejects / superseded

- Reserve regen of the 4 R-row walk phases (far-leg-forward emphasis) **REJECTED
  whole**: head/proportions drifted larger than the L row (would pop cutting
  L→R) and near/far leg assignment still flipped in down/passing. Original R row
  kept. Honest quirk: in the kept R row the forward leg still reads as the near
  leg, so L/R distinction is weak (scored -1 phase on R poses); the cycle still
  alternates contact→down→passing→up within each row and is never mirrored.
- Down phases: absorb/bob distinction subtle (trailing toe near ground, body
  height ~same). Up phases read close to contact (wide stride both).

## Per-pose QA (13pt; ship ≥11)

Items: 1 head/muzzle/mask 2 small rounded ears 3 tan explorer hat 4 grey body/
light belly/ringed tail where visible 5 backpack+straps 6 spoon correct side
7 exactly 2 arms (+2 legs) 8 clay texture 9 proportions 10 binary alpha/clean key
11 registration 12 phase/expression 13 anchors/no stray text.

| pose | score | identity | h×w | notes |
|---|---|---|---|---|
| walk-contact-L | 13/13 | PASS | 520×335 | wide stride, near foot forward flat, far toe trailing |
| walk-down-L | 12/13 | PASS | 519×314 | down distinction subtle (-1 phase) |
| walk-passing-L | 12/13 | PASS | 524×307 | passing foot ahead of ankle, not tucked beside it (-1 phase) |
| walk-up-L | 12/13 | PASS | 520×333 | reads close to contact-L (-1 phase) |
| walk-contact-R | 12/13 | PASS | 521×335 | legs swapped vs contact-L, near/far layering weak (-1 phase) |
| walk-down-R | 11/13 | PASS | 518×316 | down subtle + L/R layering weak (-2 phase) |
| walk-passing-R | 11/13 | PASS | 522×308 | passing foot ahead + L/R layering weak (-2 phase) |
| walk-up-R | 11/13 | PASS | 519×332 | close to contact-R + L/R layering weak (-2 phase) |
| walk-toward-L | 13/13 | PASS | 520×297 | left foot (viewer right) forward toward camera |
| walk-toward-R | 13/13 | PASS | 520×299 | right foot (viewer left) forward; spoon not mirrored |
| talk-neutral | 12/13 | PASS | 536×346 | crop to hips below waistline (-1 registration) |
| talk-smile | 13/13 | PASS | 473×374 | wave + open smile |
| talk-laugh | 13/13 | PASS | 469×354 | head back, mouth wide, eyes squinted |
| talk-surprised | 13/13 | PASS | 471×374 | wide eyes, O mouth, paws at cheeks |
| talk-thinking | 12/13 | PASS | 521×364 | head sits ~25px higher than other talk at waist 562 (-1 registration) |
| talk-listening | 13/13 | PASS | 506×356 | head tilt, paw cupped at ear |
| talk-explaining | 12/13 | PASS | 498×411 | head centre x=200, clamp dx=3 (-1 registration) |
| talk-emphatic | 13/13 | PASS | 491×449 | leaning in, both paws gesturing |
| talk-shrug | 12/13 | PASS | 494×472 | widest pose, clamp dx=25, paw near canvas edge (-1 registration) |
| talk-worried | 13/13 | PASS | 486×368 | brows up-middle, clasped paws |
| talk-proud | 13/13 | PASS | 496×372 | chin up, half-closed eyes, paws on hips |
| talk-signoff-grin | 13/13 | PASS | 487×445 | toothy grin, thumbs-up + wave |

No pose below 11; all 22 ship as proof. Anchors in `anchors-a.json`, full
per-pose record in `meta-a.json`, contact sheet `contact-a.jpg`,
anchor overlay `anchor-overlay-a.jpg`, source sheets in `src/`
(including the rejected R-row regen), extraction in `process.py`.
