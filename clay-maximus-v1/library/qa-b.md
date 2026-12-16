# Maximus proof v1 — Batch B QA

Gesture/paw 12 + tea/armchair 8 = **20 poses**, 480×640 PNG, binary alpha. 4 image-gen calls used (gesture sheet A 6, gesture sheet B 6, tea sheet A 4, tea sheet B 4), magenta-keyed. Not published.

Pose list note: "green armchair front/side" is covered as t01 (front, cup on paw) + t04 (side), keeping the tea set at 8.

## Registration
- Gesture: feet baseline **y=612**, common sheet scale, median figure height 360 — matched to the approved v2 turnaround height (~356) so gesture poses cut against the turnaround without a scale jump. Sniff (280) and play-bow heights are the poses themselves (head down / elbows down), same scale.
- Tea: chair base **y=612**, normalised by median chair-scene width 350 across both tea sheets so the armchair is the same size in all 8; scene heights 328–436 (sleepy slump and steam naturally lower). Dog in chair reads slightly larger than standing gesture Maximus — prop-scene framing, flagged for assembly.
- Alpha binary (0 semi-transparent px every pose); magenta key + 1px erosion + despill/fringe kill.
- Anchors grid-read per pose (work/grid-gesture.jpg, work/grid-tea.jpg), verified on work/anchor-overlay.jpg. Null = occluded (g06 eyes/shield, t08 eyes, profile far eyes).

## Identity check (every pose)
Athletic dark brindle, broad head, dark muzzle, grey chin, round glasses low on nose, blue collar + red/yellow S shield, white chest, white toes, long tail. **Exactly 4 dog legs in every pose; dog paws only — no human hands, fingers, thumbs or arms anywhere.** No stray text (book pages blank), no second character.
**Blue eyes** appear throughout, inherited from the approved v2 turnaround reference; on the cover his eyes read dark. Fred's call whether to keep or darken in a fix pass.

## Rejects / flags
- **No rejects.** No extra-leg or human-hand drift in any sheet; all 20 ship at 11/13 or better, so no replacement call was needed.
- g02 wave vs g03 stop are close silhouettes (both sitting, paw up) — separated by smile/open paw vs serious/pad-forward. 12/13 each.
- g06 sniff is the weakest identity read (11/13): shield hidden in profile, glasses slipped down the muzzle, eyes unreadable. Pose itself is unmistakable.
- t07 toast cup is tipped sideways on the paw — cheers reads clear, tea would spill. Kept as a quirk, flagged.
- t03 saucer / t06 book paws: white toes slightly finger-like where they grip; still clearly dog paws.
- Glasses slip in g06/g08/g09/t08 — reads as motion/sleep, consistent with pose, not drift.

## Per-pose QA (13pt; ship ≥11)

| pose | h | w | blue% | green% | semi | QA | notes |
|---|---|---|---|---|---|---|---|
| g01-paw-point | 362 | 277 | 0.8 | 0.0 | 0 | 13/13 | pointing paw extended, white toes, no fingers |
| g02-wave-paw | 362 | 203 | 0.82 | 0.0 | 0 | 12/13 | close silhouette to g03 stop; separated by smile + open waving paw |
| g03-paw-up-stop | 361 | 199 | 0.92 | 0.0 | 0 | 12/13 | close silhouette to g02 wave; separated by serious face + pad-forward paw |
| g04-head-tilt | 355 | 195 | 1.84 | 0.0 | 0 | 12/13 | tail mostly hidden behind body, tip visible right |
| g05-ear-perk | 352 | 250 | 2.02 | 0.0 | 0 | 12/13 | near ear perked, far ear still flopped; alert head-up read clear |
| g06-sniff | 280 | 373 | 2.61 | 0.0 | 0 | 11/13 | side profile: S shield hidden (blue collar visible), glasses slipped down muzzle, eyes not readable; nose-to-ground sniff clear, 4 legs, long tail |
| g07-bark | 359 | 233 | 2.23 | 0.0 | 0 | 13/13 | open bark mouth, teeth/tongue, tail up |
| g08-yawn | 357 | 172 | 1.29 | 0.0 | 0 | 12/13 | eyes squeezed shut (anchors = closed-eye positions), glasses pushed high |
| g09-shake | 348 | 364 | 3.67 | 0.0 | 0 | 12/13 | clay droplets kept in alpha; glasses askew mid-shake, ears flapping |
| g10-play-bow | 356 | 299 | 0.57 | 0.0 | 0 | 13/13 | elbows down, rear up, tail up; raised_paw anchor = front paw |
| g11-look-left | 360 | 271 | 2.45 | 0.0 | 0 | 12/13 | head in profile, single visible eye |
| g12-look-right | 361 | 237 | 0.79 | 0.0 | 0 | 12/13 | head turned right, tail tip visible left |
| t01-armchair-front-cup-paw | 434 | 343 | 0.92 | 21.34 | 0 | 13/13 | front armchair, cup balanced on raised front paw |
| t02-sip-tea | 431 | 344 | 0.43 | 24.15 | 0 | 12/13 | cup occludes muzzle + top of shield; nose/mouth anchors estimated behind cup |
| t03-hold-saucer | 433 | 352 | 1.03 | 19.12 | 0 | 12/13 | saucer balanced on paw; white toes under saucer slightly finger-like, still a dog paw |
| t04-armchair-side | 436 | 357 | 1.42 | 28.02 | 0 | 12/13 | side armchair profile, shield edge-on, tail draped over chair side, cup on arm |
| t05-tea-steam | 372 | 345 | 0.04 | 19.22 | 0 | 12/13 | steam swirls in alpha; collar in shadow (blue low), shield visible |
| t06-book-and-tea | 394 | 351 | 0.59 | 19.09 | 0 | 12/13 | blank book pages, no text; paws on book edges, cup on chair arm |
| t07-toast-cheers | 382 | 345 | 0.73 | 16.37 | 0 | 12/13 | toast cup tipped sideways on raised paw (cheers read clear, tea would spill - flagged quirk) |
| t08-sleepy-chair | 328 | 355 | 0.96 | 25.48 | 0 | 12/13 | eyes closed, head drooped, glasses slipped on muzzle; eye anchors null |

QA items: 1 proportions · 2 brindle/broad head/dark muzzle/grey chin · 3 glasses low on nose · 4 blue collar + S shield · 5 white chest + white toes · 6 exactly 4 legs, paws only, no hands · 7 long tail · 8 binary alpha · 9 registered feet/chair y=612 · 10 anchors measured · 11 pose reads as named · 12 scale consistent · 13 no stray text/extra character. blue% = blue-collar pixels, green% = armchair pixels (gesture 0 expected).
