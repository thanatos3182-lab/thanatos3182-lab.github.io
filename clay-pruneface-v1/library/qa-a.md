# Pruneface proof v1 — Batch A QA

Turnaround 8 (copied approved poses, NOT regenerated) + Walk 10 (side 8 + toward 2)
+ Talk 6 = **24 poses**, 480×640 PNG, binary alpha. 3 image-gen calls used
(side-walk 8 sheet, toward 2 sheet, talk 6 sheet), all with the approved turnaround
front pose composited on magenta as reference (`src/ref-front-magenta.png`).
Not published to hub. Desk is a later-batch prop, not in this batch.

## Identity lock (pass/fail, separate from score)

ALL 24 PASS: wrinkled purple PRUNE body (never a person), stem+leaf on top,
grumpy face, gold monocle+chain over HIS right eye — viewer-left in every front/
3-4 view, camera-side visible in right-facing profile, same side every view,
never mirrored — black broadcast headset + mic, dark purple suit, black shoes,
skin-tone hands, exactly 2 arms / 2 legs, plasticine clay texture. No stray text
or letters anywhere. One Pruneface throughout; walk/talk/toward proportions match
the approved turnaround.

## Registration

- Turnaround: copied as-is, figure 552–568px, feet y=612.
- Walk: figure height 554–566px (~560), feet baseline **y=612**, centred x=240 on
  upper-body median, common scale per sheet (side 0.860, toward 0.361), never
  mirrored. Side walk faces RIGHT with the monocle eye to camera.
- Talk: waistline **y=562** (jacket-hem fraction per pose; hands may hang below),
  head centred x≈240 except talk-listening (head centre x=258, tilt). Talk heights
  490–523, closeup head scale vs full-body. Eye-line y spread across talk poses is
  ~242–257, so cutting talk-to-talk shows a small head bob.
- Alpha binary: **0 semi-transparent px and 0 strict-magenta fringe px audited on
  all 24** (fringe = r−g>90 & b−g>70 & r>120; the gizmo metric r−g>55
  false-positives on bright purple prune highlights). No centre clamps needed.
- Keying fixes, all in `process.py`: edge-only despill (outer 2px) so the purple
  body is not darkened; bright-purple highlights that trip the loose magenta key
  would leave alpha holes in faces, so enclosed keyed holes with purple median
  colour are filled (pure-magenta sub-regions stay keyed); enclosed pale-pink
  background patches behind the headset in walk-toward removed; detached mic dots
  in profile reattached to their figure; transparent-pixel RGB neutralized so
  resize cannot bleed magenta into edges.
- Anchors grid-measured (20px head grids) with eye-white centroid cross-check,
  verified on `anchor-overlay-a.jpg` — mouth sits on the actual mouth and the
  monocle eye is the correct eye in every pose. Back views: face anchors null.
  Far eye null in profile. Feet null for talk (waist_y given); down/passing
  trailing foot sits above the foot band, so one foot cluster is recorded.

## Honest quirks

- Side-walk mic boom arm is invisible in profile: the mic reads as a detached
  black dot in front of the mouth (all 8 side poses, −1 headset each). The dot is
  present and correctly placed; a connecting boom would need a regen.
- L/R walk rows: leg layering is weak — the near leg reads forward in both rows,
  so L/R distinction is soft (same flaw as Gizmo Batch A). The cycle still
  alternates contact→down→passing→up within each row and is never mirrored.
  Down/absorb distinction is subtle; up reads close to contact.
- talk-neutral hands are cropped at the source figure's bottom edge.
- Turnaround quirks carry over from the approved sheet: suit buttons on the
  jacket back (04/05/06), white shirt cuffs in some views only, small white patch
  behind the ear cup in turn-01, leaf direction varies.
- No rejects/regens: all three sheets passed identity first try; the reserve
  4th gen call was not spent, to avoid proportion drift against a consistent set.

## Per-pose QA (13pt; ship ≥11)

Items: 1 prune body/face 2 stem+leaf 3 monocle+chain correct side 4 headset+mic
5 suit/shoes 6 hands + 2 arms/2 legs 7 clay texture 8 proportions/consistency
9 binary alpha/clean key 10 registration 11 phase/expression 12 anchors
13 no stray text.

| pose | score | identity | h×w | notes |
|---|---|---|---|---|
| turn-01-front | 12/13 | PASS | 568×204 | approved turnaround copy; small white patch behind ear cup (turnaround quirk) |
| turn-02-three-quarter-front-l | 12/13 | PASS | 560×215 | approved turnaround copy |
| turn-03-side-l | 12/13 | PASS | 560×171 | approved turnaround copy |
| turn-04-three-quarter-back-l | 11/13 | PASS | 560×207 | approved copy; face/monocle naturally absent (-1), suit buttons on jacket back (-1) |
| turn-05-back | 11/13 | PASS | 552×232 | approved copy; face/monocle naturally absent (-1), suit buttons on jacket back (-1) |
| turn-06-three-quarter-back-r | 11/13 | PASS | 560×169 | approved copy; face/monocle naturally absent (-1), suit buttons on jacket back (-1) |
| turn-07-side-r | 12/13 | PASS | 560×165 | approved turnaround copy |
| turn-08-three-quarter-front-r | 12/13 | PASS | 563×195 | approved turnaround copy |
| walk-contact-L | 12/13 | PASS | 558×286 | wide stride heel-strike; mic boom arm invisible in profile, mic dot detached (-1 headset) |
| walk-down-L | 11/13 | PASS | 554×236 | support leg under body, trailing leg bent up; down/absorb subtle (-1 phase), mic dot detached (-1) |
| walk-passing-L | 11/13 | PASS | 566×239 | feet close passing; reads contact-lite (-1 phase), mic dot detached (-1) |
| walk-up-L | 11/13 | PASS | 560×294 | raised push-off stride; reads close to contact (-1 phase), mic dot detached (-1) |
| walk-contact-R | 11/13 | PASS | 560×286 | stride alternates vs contact-L but near/far leg layering weak, L/R distinction soft (-1 phase), mic dot detached (-1) |
| walk-down-R | 11/13 | PASS | 560×234 | down subtle + L/R layering weak (-1 phase), mic dot detached (-1) |
| walk-passing-R | 11/13 | PASS | 563×247 | passing close + L/R layering weak (-1 phase), mic dot detached (-1) |
| walk-up-R | 11/13 | PASS | 559×283 | close to contact-R + L/R layering weak (-1 phase), mic dot detached (-1) |
| walk-toward-L | 13/13 | PASS | 560×193 | his left foot forward toward camera (viewer-right), monocle viewer-left |
| walk-toward-R | 13/13 | PASS | 560×194 | his right foot forward toward camera (viewer-left), monocle viewer-left, not mirrored |
| talk-neutral | 12/13 | PASS | 503×254 | grumpy deadpan; hands cropped at source figure bottom (-1) |
| talk-smile | 13/13 | PASS | 523×261 | grudging one-corner smirk, brows still grumpy, presenting gesture |
| talk-laugh | 13/13 | PASS | 495×314 | head back, open laugh, squinted eyes, both hands up |
| talk-surprised | 13/13 | PASS | 497×298 | brows up, wide eyes, O mouth, hands at cheeks |
| talk-thinking | 13/13 | PASS | 490×243 | eyes up-side, hand on chin, folded arm |
| talk-listening | 12/13 | PASS | 516×287 | head tilt, hand cupped at ear cup; head centre x=258 off-centre (-1 registration) |

No pose below 11; all 24 ship as proof. Anchors in `anchors-a.json`, full
per-pose record in `meta-a.json`, contact sheet `contact-a.jpg`, anchor overlay
`anchor-overlay-a.jpg`, source sheets in `src/`, extraction in `process.py`
(rerunning it regenerates poses/meta/contact/overlay; turnaround poses are
read from `poses/` as copied, never regenerated).
