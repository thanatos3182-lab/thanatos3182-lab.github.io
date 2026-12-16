# Little Fred Proof v1 — Batch B QA (gesture 12 + sit/action 8)

2026-12-16 · Source: `little-fred-turnaround-sheet.jpg` canonical · 4 media.image_gen calls (3 sheets + 1 finger-pistols redo) · No publish.
Canvas 480×640, feet baseline y=612 (sole bottom pixel 611), binary alpha (0 semi-transparent px in all 20, verified), magenta-keyed + 1px erosion + despill.
Gesture choice: facepalm taken as #12; **bow deferred** (not generated).
Smoothness ref gif used as style reference only per task; outfit from turnaround.

## Identity locks (§2.3) — PASS all 20
Long dark wavy hair ✓ · moustache/goatee, mouth visible ✓ (facepalm: mouth visible, eyes covered by design) ·
black cap, blue-outlined S front ✓ · black hoodie, ONE neon-green bat ✓ (partially obscured arms-crossed / faceplant, side-profile in runs — natural occlusion) ·
BLUE jeans ✓ · black shoes, NO red ✓ (saturated-red pixels 0.16–0.71% = lips/mouth; sit-desk 3.2% = wooden desk) ·
2 arms / 2 legs, no extra limbs, no stray text ✓ · finger pistols = hands only, NO actual pistols ✓.

## Two systematic deviations from Bible §2 (turnaround itself carries them — Fred verdict item)
1. **Head proportion (§6.1 fail, all):** cap-top→chin ≈150px on 560px figure ≈27% vs Bible 16.7% (1/6). The canonical turnaround sheet has the same big-head clay proportions; Batch B matches the turnaround, not the §2.1 numbers. Either Bible §2.1 or the turnaround needs Fred's ruling before library lock.
2. **Drawstrings (§6.7 fail, all):** rendered black, Bible/task spec green. Turnaround also shows black/dark drawstrings. Green bat share 1.9–2.8% (Bible auto-check 1.2–2.2%) — bat slightly large/bright, consistent across set.

Because both are uniform, the set reads as ONE man at thumbnail size; they are spec conflicts, not pose-to-pose drift.

## 13-point scores (§6; ship ≥11)
Common: −1 head proportion, −1 palette/drawstrings → base 11/13.

| Pose | Score | Notes |
|---|---|---|
| g01-finger-pistols | 10 | Pose reads partly double-thumbs-up (index foreshortened). Redo in `alt/g01b-finger-pistols-alt.png` reads true finger-pistols but head/body drifted larger — kept out of poses/ for consistency; Fred picks. |
| g02-point-camera | 11 | |
| g03-point-left | 11 | Viewer-left point, head turned to hand. |
| g04-point-right | 11 | Viewer-right point. |
| g05-wave | 11 | Height 566 (raised hand). |
| g06-thumbs-up | 11 | |
| g07-arms-crossed | 10 | Bat half-obscured by crossed arms (natural). |
| g08-hands-pockets | 11 | Hands at pocket openings. |
| g09-open-palms | 10 | Width-capped to fit 480 canvas: height 492 vs 560 (−12%); scale exception flagged in anchors. |
| g10-hold-tea | 11 | Plain white cup, no text. |
| g11-hold-phone | 11 | Blank black phone, gaze down. |
| g12-facepalm | 11 | Eyes occluded by design (anchors null); mouth visible. |
| s01-sit-chair | 11 | Chair included in pose. |
| s02-sit-desk | 10 | Desk included; shoes float above desk-leg floor line (inherent in source); blue share low (desk occludes jeans). |
| s03-stand-from-sit | 11 | Half-risen, chair behind. |
| s04-crouch | 11 | Deep squat, heels down. |
| s05-kneel | 11 | Right-knee kneel. |
| s06-faceplant | 9 | Width-capped (472 wide, height 140); bat hidden face-down; face turned to camera, cap on. Comedy pose, not a talk pose. |
| s07-run-a | 11 | Side run R, front heel-strike. Not mirrored from s08. |
| s08-run-b | 11 | Side run R, airborne knee-lift. |

Ship-ready (≥11): **15/20**. Flagged but identity-clean: g01, g07, g09, s02, s06.
No pose rejected for identity drift.

## Registration / scale
- Gesture standing heights 553–566px (target 560), feet 612. Sheet-uniform scale per sheet (A 0.838, B 0.809, sit/action 0.812) so relative sizes inside a sheet are preserved.
- Sit/action heights are pose heights at standing-equivalent scale (sit ≈480, crouch 435, kneel 451, run ≈455) — same character scale, not stretched to 560.
- Width-capped exceptions: g09-open-palms, s06-faceplant (flagged `width_capped` in anchors-b.json). In scenes, scale these by their recorded scale factor, not by bbox height.
- Anchors: mouth/eyes/head grid-read on 40px overlays + skin-cluster cross-check, dot-overlay verified; feet/bbox automated from alpha. Eye anchors null where occluded/profile (g12 both, s07/s08 far eye).

## Files
- `poses/*.png` — 20 registered poses
- `anchors-b.json` — per-pose anchors, bbox, scale, width-cap flags
- `contact-b.jpg` — 5×4 contact sheet
- `sheets/` — gesture-a/b, sit-action source sheets (+ raw generation files)
- `alt/g01b-finger-pistols-alt.png` — finger-pistols redo (pose-correct, proportion-drifted)
- `extract-meta.json` — source bboxes/scales
