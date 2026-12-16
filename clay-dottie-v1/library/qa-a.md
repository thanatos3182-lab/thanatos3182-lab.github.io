# Dottie proof v1 — Batch A QA

Turnaround 8 (approved copies, byte-identical to `dottie-turnaround/poses/`,
verified with `cmp`) + Walk 10 (side 8 facing right + toward 2) = **18 poses**,
480×640 PNG, binary alpha. 4 image-gen calls used. Not published.

## Identity lock (pass/fail, separate from score)

ALL 18 PASS: gentle teenage T-rex, light olive-green mottled clay, pale belly,
oversized orange-brown headphones + cream headband in every pose, exactly
2 tiny arms / 2 thick legs / big three-toed feet with tan toenails / 1 long
tail, plasticine fingerprint texture. No stray text anywhere. One Dottie
throughout — walk sheets generated from the turnaround references
(07-side-r + 01-front for side, 01-front + 08 for toward); no proportion or
colour drift between sheets beyond the R-row sheet reading a touch more
yellow-green than the L row.

## Generation / rejects

1. Side-walk 8 sheet (2 rows × contact/down/passing/up): top L row KEPT.
   Bottom R row **REJECTED** — it duplicated the L row; the near leg led in
   all 8 figures, so the cycle would never alternate.
2. Toward 2 sheet: KEPT both. Tail curves to viewer's left in both figures
   (genuinely redrawn, not mirrored); no leg artwork mirrored anywhere.
3. R-row regen sheet (far leg drawn darker, passing behind near thigh):
   KEPT all 4. Contact-R and passing-R are genuinely far-leg led (dark far
   leg forward / planted, near leg trailing / swinging through). Down-R and
   up-R flipped back to near-leg led — phase reads, leg identity weak.
4. Targeted down/up-R regen (2 figures, dark planted leg emphasised):
   **REJECTED whole** — near leg reached forward in both again. Original
   regen row kept, quirks scored below.

## Registration

- Walk: common scale per sheet to median figure height 548px (turnaround
  figures 537–557, so walk cuts with turnaround at matched scale); walk
  heights 541–556, feet baseline **y=612** all 18.
- Profile figures are ~450px wide in a 480 canvas, so torso-median centring
  clamps to the edge and steps the head ~25px L→R. Registered bbox-centred
  instead: head-centre x 310–338 (L row; down-L widest at 477px, edge to
  edge) vs 292–306 (R row) — ~12px head step across the alternation, tail
  and snout never cropped. Toward pair head-centred at x≈248–252.
- Alpha binary: **0 semi-transparent px on all 18; 0 magenta-fringe px on all
  10 generated walk poses** (magenta key r−g>55 & b−g>45 & r>70, despill).
  Turnaround copies carry 8–19 fringe px by that threshold — pre-existing in
  the approved files, left untouched.
- Anchors grid-measured (20px head grids), verified and corrected on
  `anchor-overlay-a.jpg` (first pass read ~10px left; corrected). Mouth sits
  on the mouth line in every pose with a visible face; mouth/eyes null in
  back views, far eye null in profile. Feet from alpha x-clusters in the
  bottom 60px band; passing poses and several turnaround views merge into
  one cluster (feet/tail overlap) — recorded as one cluster, not invented
  splits.

## Cycle quirks (honest)

- Alternation is real at contact and passing (dark far leg vs light near
  leg), weak at down/up on the R side (leg shading flips). Foot *positions*
  stay continuous through the cycle; identity of the planted foot is what
  flips in down-R.
- Bob is subtle/absent: feet-baseline registration plus the sheets give
  near-constant head height (head_top_y 56–71 across the side cycle);
  down poses don't dip, up poses read close to contact (both feet off the
  ground, reaching leg forward).
- Contact feet strike heel-first but hover slightly (toes up, heel at
  baseline) rather than planting flat.

## Per-pose QA (13pt; ship ≥11)

Items: 1 head/snout/eyes 2 headphones (orange cups + cream band)
3 olive mottled skin/pale belly 4 exactly 2 tiny arms
5 exactly 2 thick legs, three-toed feet, tan nails 6 long tail
7 clay texture 8 proportions/consistency 9 binary alpha/clean key
10 registration 11 phase/view reads 12 anchors 13 no stray text.

| pose | score | identity | h×w | notes |
|---|---|---|---|---|
| 01-front | 12/13 | PASS | 551×307 | approved copy; eyes half-lidded/sleepy vs wide-awake 02/08 (-1 expression) |
| 02-three-quarter-front-l | 13/13 | PASS | 557×373 | approved copy |
| 03-side-l | 12/13 | PASS | 553×451 | approved copy; far arm/leg occluded in profile (-1 limbs read) |
| 04-three-quarter-back-l | 12/13 | PASS | 549×290 | approved copy; back mottling stronger/yellow-brown (-1 colour) |
| 05-back | 12/13 | PASS | 537×292 | approved copy; smallest figure + strong mottling (-1 proportions) |
| 06-three-quarter-back-r | 12/13 | PASS | 544×312 | approved copy; back mottling stronger (-1 colour) |
| 07-side-r | 13/13 | PASS | 550×452 | approved copy; walk profile matches this view |
| 08-three-quarter-front-r | 12/13 | PASS | 546×274 | approved copy; tiny arms read a touch long (-1 arms) |
| walk-contact-L | 12/13 | PASS | 548×452 | near heel strike toes-up, far toe trailing; heel hovers (-1 phase) |
| walk-down-L | 11/13 | PASS | 548×477 | near planted flat; no bob dip (-1 phase), widest pose edge-to-edge (-1 registration) |
| walk-passing-L | 12/13 | PASS | 552×458 | near planted, far foot tucked behind ankle not beside it (-1 phase) |
| walk-up-L | 11/13 | PASS | 544×454 | reads close to contact-L, both feet off ground (-2 phase) |
| walk-contact-R | 12/13 | PASS | 556×437 | dark far leg genuinely forward, near toe trailing; far foot raised not flat (-1 phase) |
| walk-down-R | 11/13 | PASS | 551×437 | phase reads but near leg planted (leg-id flip -1), no bob (-1) |
| walk-passing-R | 12/13 | PASS | 541×437 | dark far leg planted, near swinging through; foot ahead = late passing (-1 phase) |
| walk-up-R | 11/13 | PASS | 545×425 | near reaching, support toe behind not under hip (-1 phase), leg-id weak (-1) |
| walk-toward-L | 13/13 | PASS | 543×332 | left foot (viewer right) planted forward, right toe back, tail viewer-left |
| walk-toward-R | 12/13 | PASS | 553×335 | right foot (viewer left) planted forward; back foot mostly hidden, feet merge into one anchor cluster (-1 phase) |

No pose below 11; all 18 ship as proof. Anchors in `anchors-a.json`,
contact sheets `contact-walk.jpg` / `contact-turnaround.jpg`, anchor overlay
`anchor-overlay-a.jpg`, source sheets (including rejected rows) in `src/`,
extraction in `process.py`, anchor build in `anchors.py`.
