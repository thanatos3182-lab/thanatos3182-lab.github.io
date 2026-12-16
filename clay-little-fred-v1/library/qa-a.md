# Little Fred proof v1 — Batch A QA

Walk 10 + Talk 12 + 1 extra (determined) = **23 poses**, 480×640 PNG, binary alpha. 4 image-gen calls used (walk sheet, talk sheet 1, talk sheet 2, shrug/worried replacement sheet). Not published.

## Registration
- Walk: feet baseline **y=612**, common sheet scale (median height 560; range 546–565).
- Talk waist-up: jeans-top waistline **y=562**, head/bat centred x≈240, cap-top y62–81. This is a closeup scale — head is larger than in full-body walk poses; do not cut talk↔walk at same scale expecting head match. Feet anchors are null for talk; waist_y given instead.
- Alpha binary (0 semi px, verified per pose below); magenta key + 1px fringe erosion/despill.

## Identity flags (all poses)
1. **Drawstrings**: canonical green mostly rendered black (model copies turnaround, which also lacks green strings). Proud/sign-off have green pair; explaining/emphatic/determined one green one black; replacement shrug/worried green side strings + black centre pair. Not paint-fixed per bible §7. Fred verdict needed: fix turnaround reference first, or accept black?
2. **Head size** ~27% of figure height vs bible §2.1 1/6 — but this matches the turnaround sheet itself, so QA item 1 scores 0 across the batch. Bible proportion and turnaround disagree; turnaround was treated as visual truth.
3. Cap S blue-outlined front ✓, one neon bat ✓ (profile/thinking partial), blue jeans ✓, black shoes no red ✓ (walk), hair/goatee/mouth visible ✓.

## Rejects / regen
- Scores: proud/sign-off 12/13; toward + most talk 11/13; side-walk/thinking/determined 10/13 (borderline, systematic items); down-R 9/13 reject-flag.
- Original talk-shrug **rejected**: hands clipped both canvas edges at head-consistent scale (16% shrink to fit). Regenerated compact — replacement used.
- Original talk-worried replaced: bat hidden by clasped hands. Replacement used (bat visible, 4-string quirk).
- walk-down-R **9/13 reject-flagged, kept in proof**: 546px tall (-2.5%), reads stride not down. No calls left to regen (4/4).
- talk-determined-extra is the +1: height outlier (564, hand to y626), usable as extra only.

## Per-pose QA (13pt, bible §6; ship ≥11, identity flags above apply regardless)

| pose | h | green% | blue% | skin-red%* | semi | QA | notes |
|---|---|---|---|---|---|---|---|
| walk-contact-L | 561 | 0.32 | 16.51 | 8.972 | 0 | 10/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); bat only edge-visible in profile; drawstrings black, not green (copies turnaround) |
| walk-down-L | 563 | 0.37 | 11.17 | 9.032 | 0 | 10/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); bat only edge-visible in profile; drawstrings black, not green (copies turnaround); down/passing distinction subtle |
| walk-passing-L | 565 | 0.41 | 13.27 | 9.973 | 0 | 10/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); bat only edge-visible in profile; drawstrings black, not green (copies turnaround); down/passing distinction subtle |
| walk-up-L | 562 | 0.32 | 16.87 | 8.645 | 0 | 10/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); bat only edge-visible in profile; drawstrings black, not green (copies turnaround); up reads stride-like, toe-rise weak |
| walk-contact-R | 557 | 0.38 | 17.8 | 8.237 | 0 | 10/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); bat only edge-visible in profile; drawstrings black, not green (copies turnaround) |
| walk-down-R | 546 | 0.44 | 15.29 | 8.897 | 0 | 9/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); bat only edge-visible in profile; drawstrings black, not green (copies turnaround); height 546 vs median 560 (-2.5%), pose reads stride not down — REJECT/do-not-ship, regen candidate |
| walk-passing-R | 556 | 0.49 | 13.36 | 9.532 | 0 | 10/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); bat only edge-visible in profile; drawstrings black, not green (copies turnaround); down/passing distinction subtle |
| walk-up-R | 555 | 0.38 | 20.21 | 8.467 | 0 | 10/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); bat only edge-visible in profile; drawstrings black, not green (copies turnaround); up reads stride-like, toe-rise weak |
| walk-toward-L | 560 | 2.79 | 12.59 | 11.312 | 0 | 11/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); drawstrings black, not green (copies turnaround) |
| walk-toward-R | 560 | 2.73 | 14.24 | 11.401 | 0 | 11/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); drawstrings black, not green (copies turnaround) |
| talk-neutral | 527 | 3.55 | 2.3 | 14.016 | 0 | 11/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); drawstrings black, not green (copies turnaround) |
| talk-smile | 520 | 3.34 | 2.82 | 14.47 | 0 | 11/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); drawstrings black, not green (copies turnaround) |
| talk-laugh | 526 | 3.72 | 1.62 | 20.51 | 0 | 11/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); drawstrings black, not green (copies turnaround) |
| talk-surprised | 525 | 3.23 | 2.14 | 21.735 | 0 | 11/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); drawstrings black, not green (copies turnaround) |
| talk-thinking | 521 | 2.12 | 2.34 | 19.574 | 0 | 10/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); drawstrings black, not green (copies turnaround); bat partly covered by crossed arm |
| talk-listening | 520 | 3.63 | 2.67 | 16.32 | 0 | 11/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); drawstrings black, not green (copies turnaround) |
| talk-explaining | 522 | 3.7 | 2.47 | 17.778 | 0 | 11/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); one green + one black drawstring |
| talk-emphatic | 523 | 3.69 | 2.44 | 17.646 | 0 | 11/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); one green + one black drawstring |
| talk-shrug | 523 | 4.0 | 3.58 | 17.197 | 0 | 11/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); green strings at sides + black centre pair (4 strings) — palette/drawstring drift |
| talk-worried | 523 | 4.56 | 3.09 | 18.701 | 0 | 11/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); green strings at sides + black centre pair (4 strings) — palette/drawstring drift |
| talk-proud | 532 | 3.71 | 2.6 | 20.835 | 0 | 12/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); green drawstrings present |
| talk-signoff-grin | 530 | 3.64 | 2.45 | 19.189 | 0 | 12/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); green drawstrings present |
| talk-determined-extra | 564 | 3.6 | 2.53 | 16.548 | 0 | 10/13 | head ~27% of height, not bible 1/6 (matches turnaround reference itself); one green + one black drawstring; extra pose; height 564, low hand to y626 — height outlier |

*skin-red% counts skin/mouth tones (R>G+60), NOT shoe red — shoes visually black, no red accents in any walk pose. Green% talk ~3.5% and blue% ~2.5% reflect waist-up crop (bat large, jeans strip only), not palette drift.

QA items: 1 head 1/6 · 2 cap+S · 3 hair/beard/mouth · 4 one bat centred · 5 blue jeans · 6 black shoes no red (talk n/a=1) · 7 palette/drawstrings · 8 binary alpha · 9 registered · 10 anchors measured · 11 limbs/not mirrored · 12 height ±1% · 13 no stray text/props. Full score arrays in anchors-a.json.

## Quirks
- Walk up poses read stride-like (weak toe-rise); down vs passing subtle. Cycle order contact→down→passing→up L then R, alternating, never mirrored; toward-camera L/R step distinct.
- Talk expressions all distinct/readable at thumbnail; mouth visible inside goatee in every talk pose (lip-sync baked mouth present).
- Magenta fringe px counts in anchors-a.json stats; despilled, check on light backgrounds before shipping.
