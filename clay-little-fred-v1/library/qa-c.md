# Batch C — Little Fred proof library QA
22 poses: turnaround 8 + dance 14. All 480×640, feet baseline y=612, binary alpha (0 semi-transparent px, verified), centre-x registered, magenta fringe stripped. No publish.

## Method / reuse vs new
- Turnaround 8: existing registered poses re-registered (shifted feet 611→612), binary alpha enforced.
- Dance reuse 10 (passed visual QA vs turnaround canonical: same head/body scale, S cap, one green bat, blue jeans, black shoes, long wavy hair + goatee): disco-L `a-1`, disco-R `inter-2`, hip-L `a-6`, moonwalk-L `side-0`, moonwalk-R `side-5`, spin `side-7`, lean `side-3`, crouch-point `side-8`, jump `front-8`, finale `b-7`.
- Dance new 4 (missing/weak in pool), generated from turnaround sheet reference, 3 of max 4 image calls used: hip-R + toe-stand (sheet 1), air-guitar (solo v2), Elvis (sheet 2 v2).
- Rejects: air-guitar v1 (sheet 1 pose 3) — model gave him a real guitar neck, rejected, regenerated empty-handed; Elvis v1 (sheet 1 pose 2) — splayed odd fingers, replaced by sheet 2; toe-stand v2 (sheet 2, profile) — true toe contact but arms-overhead fit shrank body/head vs set, rejected for scale consistency, kept v1; pool rejects noted: `front-1` actual pistols, `front-6` wrong scale/head, b-series wide-stance poses stockier than canonical except finale `b-7`.

## Scores (bible §6, /13; ship ≥11)
Universal deductions, every pose incl. turnaround: −1 head ≈27% of height vs bible §2.1 1/6 target (but consistent with the canonical turnaround itself — bible proportion and turnaround disagree; Fred's call which wins), −1 drawstrings render black/dark, not green (also true of turnaround; prompt lock asked green every time, model never delivered it).
| Pose | Score | Notes |
|---|---|---|
| turn-01..08 | 11 | S/bat visible where facing allows; back views clean, no stray logo |
| dance-01 disco-L | 11 | |
| dance-02 disco-R | 11 | head tilt strong, identity holds |
| dance-03 hip-L | 11 | |
| dance-04 hip-R (new) | 11 | distinct mirror-energy vs hip-L, not a flipped copy |
| dance-05/06 moonwalk L/R | 11 | profile glide, one flat + one toe foot; reads walk-glide, direction same both (foot phase differs) |
| dance-07 Elvis (new v2) | 11 | clean fist + point, wide knees |
| dance-08 air-guitar (new) | 10 | empty hands ✓ but reads partly fist-pump; S partial (3/4 head turn) |
| dance-09 spin | 11 | hair fly sells spin, arms out |
| dance-10 toe-stand (new v1) | 10 | pointed toes, arms V; feet dangle slightly jump-like |
| dance-11 lean | 11 | full-body forward lean, one foot planted |
| dance-12 crouch-point | 11 | bat hidden by crouch (pose-natural), S side visible |
| dance-13 jump | 11 | registered lowest foot to 612; scene should lift for airborne |
| dance-14 finale | 11 | double point-up |

## Auto QA (anchors-c.json)
Green bat share front poses 2.0–2.6% (bible band 1.2–2.2% — slightly hot, matches turnaround front 2.59%); side/back lower as expected. Blue jeans 14–22%. No red shoe accents (visual). 2 arms/2 legs all poses (visual). No stray text/props in shipped poses.
Anchors: face/head/brim/shoulder/hip grid-measured on 80px overlays (±10px); bat centre, jeans-top, shoe clusters segmentation-measured. Eyes/mouth null on back views.

## Quirks for Fred
1. Green drawstrings: nowhere in the whole proof set incl. turnaround — decide if lock changes or regen target.
2. Head size: turnaround/dance agree with each other (~27%) but not bible 1/6 — bible or sheet needs updating.
3. Air-guitar + toe-stand at 10/13 are the weak two; one image call remains in budget if Fred wants a retry sheet.
4. Moonwalk pair both face right (phase pair, not direction pair).
