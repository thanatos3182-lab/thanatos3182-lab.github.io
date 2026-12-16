# Little Fred — Character Consistency Bible v1.0 LOCKED
**Thanatos Entertainment Universe · clay animation · locked 2026-12-16 by Fred**
**Version pin: `little-fred-v1.0.0`** — scenes must pin this exact version.

> **LOCK DECISIONS (Fred, 2026-12-16):** Black drawstrings are canonical (not green). Head proportion is the as-built consistent proportion from the approved turnaround/proof library — head+cap ≈27% of figure height — not the earlier 1/6 target. Consistency across poses is the standard.
Companion: `little-fred-consistency-contact.jpg` (14 representative poses, height-normalized, feet on one line)

> The problem this solves, in Fred's words: *"Little Fred can turn around, walk, dance, talk, gesture, and appear in different scenes without looking like five different Freds."*
> One good clay figure is not a character. A character is the same figure, measurably, in every pose.

---

## 1. Audit — what we actually have, and how it drifts

Measured 2026-12-15 from the pose files themselves (bounding boxes, alpha, palette sampling), not from memory.

### 1.1 The five generations of Little Fred

| Gen | Set | Poses | Canvas | Figure height | Alpha | Where used |
|---|---|---|---|---|---|---|
| A | Front library (blue-jeans recolor) | 13 | 360×360 registered | 316–340 px | **4,300–6,300 semi-transparent px/pose** | Showcase v1–v3, Kat showcase, Dottie dance class, Flip Studio starter |
| B | Side-walk library | 8 | 640×900 | 838–855 px | **10,000–23,800 semi px/pose** | Showcase v3 turn/walk, dance moonwalk |
| C | Turn sheet (3/4 + side) | 2 | cropped, unregistered | 848–852 px | binary ✓ | Showcase v3 turn |
| D | Dance sheets (front 9 + side 9) | 18 | cropped, unregistered | 451–494 px | binary ✓ | Dance v1/v2, Dottie dance class |
| E | Dance v3 intermediate sheets a/b/c | 27 | cropped, unregistered | 476–512 px | binary ✓ | Dance v3 |

Total: **68 pose files, 5 generations, 3 different canvas conventions, 2 alpha standards.** That — not any single bad drawing — is why he reads as five Freds. Every show so far has mixed generations inside one scene (showcase v3 = A+C+B; dance v3 = D+E+A-groove; Dottie class = A+D).

### 1.2 Drift findings (numbered for Fred to point at)

1. **Head size.** Gen A head is small and the figure is tall/slim (standing w/h 0.32). Gens D/E head is noticeably larger, body stockier, bat logo bigger. Cutting A→E in one scene = a different person walks in. This is the #1 drift.
2. **Hat logo.** Gen A: plain black cap, no S. Gen B: blue-outlined S shield, large, side of cap. Gen C: plain cap again. Gens D/E: S shield on the **front** of the cap. Fred's lock is black Superman hat, black S outlined in blue — only B/D/E even attempt it, and they disagree on placement/size.
3. **Jeans.** Gen A was recolored black→blue in post and it shows: **black splotch holes** on the legs in every A pose (see contact sheet A1–A4). Gens B–E have clean sculpted blue denim. A-poses can never sit next to B–E poses in a close shot.
4. **Shoes.** Gen A: black with red accents. Gens B–E: plain black. Fred's lock: black shoes (side-walk library). Red accents = Gen A tell.
5. **Bat logo size/brightness.** Green share of figure pixels: A 0.27% → B 0.64% → C 0.78% → D 1.82% → E 2.04%. The dance Fred's bat is ~7× the front-library bat by area share. Partly head/body ratio, partly logo drawn bigger and brighter neon.
6. **Beard/hair.** A: neat goatee, hair to shoulders, tidy. D/E: fuller beard, wavier/longer hair, more volume. C: hair longest, beard pointed. Same man, different barber.
7. **Skin/face.** Skin share A 5.8% vs D/E 8.4% (bigger head = more face). Eyes bigger/rounder in D/E; A eyes smaller, brows heavier.
8. **Alpha.** A and B carry thousands of semi-transparent edge pixels — the exact see-through/ghost Fred flagged twice. D/E/C are binary. Mixing A/B with D/E in a morph = ghost double.
9. **Registration.** A: registered 360², feet baseline y≈333–352 (19 px wander — hero pose sits 10–19 px lower than the rest). B: registered 640×900, feet y≈878–880 ✓ tight. C/D/E: **cropped tight, no canvas, no baseline** — every placement is eyeballed per show, so scale/feet drift scene to scene.
10. **Height within set.** A heights wander 316–340 px (7.6%) pose to pose — he grows/shrinks swapping poses. E: 476–512 (7.5%). B is tightest: 838–855 (2%). Dance v3's own notes already caught it: "library groove pose reads taller/narrower than sheet poses."
11. **Turnaround gap.** There is **no true back view** of Little Fred anywhere, no 3/4-back, and only ONE 3/4-front (C1, which actually reads near-profile). "Turn around" currently = front → side → front. A full turn is impossible today.
12. **Talk gap.** No dedicated talk set: talking reuses standing/groove poses with mouth warp. No open-mouth, laugh, surprised, thinking, or listening poses registered for closeup; waist-up closeup crops a full-body pose, so face resolution is whatever's left.
13. **Gesture gap.** Finger pistols (signature!) has no clean canonical pose — dance v1 generated actual pistols (rejected), groove pose stands in. No point-at-camera, shrug, thumbs-up, wave, arms-crossed, hands-in-pockets, hold-prop (tea/phone/toaster) set.

### 1.3 What is already consistent (protect it)
Green bat on black hoodie in every generation ✓ · blue jeans direction locked by Fred ✓ · long dark wavy hair + moustache/goatee ✓ · cap always worn ✓ · clay fingerprint texture in D/E is the best surface we have ✓ · B-set walk cycle (alternating contacts, never mirrored) ✓ · mouth-warp-in-place method ✓.

---

## 2. Canonical model — the ONE Little Fred

**Reference generation: E/D (dance sheets) for head/body/face, B (side-walk) for hat/jeans/shoes/walk.** Rationale: D/E is the most recent, binary-alpha, best texture, and Fred's dance direction ("detailed textures, smooth") was set on it; B has the correct hat/jeans/shoes. Gen A is **retired as a visual reference** (recolor holes, plain cap, red shoes, semi-alpha) — it stays in old shows untouched, per Fred's rule, but no new scene pulls from A.

### 2.1 Proportions (measure on the registered canvas, §4)
As-built canonical proportion (locked): figure height **560 px** on 480×640 canvas, feet y=612; **head+cap ≈27% of figure height** (≈150 px), consistent across turnaround and all 64 proof poses. Tolerance ±3 percentage points. Do NOT use the retired 1/6-head target — it would create a different Fred. Body-segment proportions are taken from the approved turnaround sheet / v1.0.0 library poses as reference, not from head-unit ratios.
- Cap: brim forward always (except a deliberate backwards-cap gag pose, tagged as such); S shield front-centre, black S, blue outline.
- Beard: moustache + goatee + jawline scruff, mouth visible inside it — mouth must never be buried (lip-sync needs baked mouth pixels).

### 2.2 Palette (sampled targets, ±10% per channel)
| Part | Colour | Notes |
|---|---|---|
| Hoodie | near-black `#17181c` | fingerprint texture, **black drawstrings (canonical)** |
| Bat | neon green `#39d353`→`#57ff7a` highlight | one bat, centred, never duplicated/text |
| Jeans | mid blue denim `#2e5fa3` / shadow `#1d3f6e` | sculpted, no recolor patches |
| Shoes | black `#101114`, pale sole line | **no red accents** |
| Cap | black, S black with blue `#2b6cff` outline | front-centre |
| Hair/beard | dark brown-black `#241a14` | warm highlights, not grey |
| Skin | warm tan clay | consistent warm, not pink, not grey |

### 2.3 Identity locks (fail = reject pose, no exceptions)
Long dark wavy hair · moustache/goatee · black cap with blue-outlined S · black hoodie, ONE neon-green bat, **black drawstrings** · blue jeans · black shoes · exactly 2 arms, 2 legs, 5 fingers-ish clay hands (no extra digits) · no text anywhere on clothing except the S · solid binary alpha.

---

## 3. Pose requirements — the complete library

Target: **one registered library, ~64 poses**, replacing five generations. Every pose same canvas/baseline/anchors (§4).

### 3.1 Turnaround (8) — currently 2 exist, back missing
front · 3/4-front-L · side-L · 3/4-back-L · **back** · 3/4-back-R · side-R · 3/4-front-R. All neutral standing, arms relaxed. This is the sheet every future generation is checked against.
### 3.2 Walk (10) — B-set is the base, re-register + extend
contact-L, down-L, passing-L, up-L, contact-R, down-R, passing-R, up-R (8-cycle, alternating, never mirrored) + walk-toward-camera 2 (front step L/R).
### 3.3 Talk / face (12) — currently 0 dedicated
Waist-up closeup set: neutral, smile, laugh, surprised, thinking (hand to chin), listening/nod, explaining (open palm), emphatic point, shrug, worried, proud, sign-off grin. Mouth baked visible in each; these carry TED/interview scenes.
### 3.4 Gesture (12) — currently ~3 usable
finger pistols (canonical, NO actual pistols) · point at camera · point stage-left/right · wave · thumbs-up · arms crossed · hands in pockets · open-palms "here it is" · hold tea · hold phone · facepalm · bow.
### 3.5 Dance (14) — D/E pool, re-register the best
disco point L/R · hip shake L/R · moonwalk glide L/R · Elvis hip · air guitar · spin mid · toe stand · lean · crouch point · jump · finale point-up. Plus intermediates per movement doctrine (beginning→halfway→almost→major→settling).
### 3.6 Action/sit (8) — currently 0
sit chair · sit desk/talk-show · stand-from-sit · crouch · kneel · fall/faceplant (Chuck isn't the only one) · run 2.

**Gap list (poses that do not exist in any generation):** back, 3/4-back ×2, 3/4-front-R, walk-toward ×2, all 12 talk/face, finger-pistols canonical, point-at-camera, wave, thumbs-up, arms-crossed, pockets, hold-tea, hold-phone, facepalm, bow, all 8 sit/action. **= 38 of 64 poses to generate.** Existing usable after re-registration: B walk 8, D/E dance ~14, C turn 2 (as reference, regen to canonical), A: none for new work.

---

## 4. Registration + anchors (the anti-drift machinery)

- **Canvas 480×640** (matches Kat/Chuck/Dottie capable libraries — one standard universe-wide), feet baseline **y=612**, figure height **560 px** standing neutral, centre-x 240.
- Every pose delivered registered on that canvas. Cropped-tight poses are **not library poses** until registered.
- **Anchors per pose, grid-measured on actual artwork** (never guessed — beard lesson): mouth centre, eye L/R, head centre, cap brim tip, shoulder L/R, hip centre, foot L/R contact. Stored `anchors.json` beside poses.
- Scale rule in scenes: place by **feet baseline + figure height**, never by image box. Two Freds in one scene (flashback, mirror) must match height ±1%.
- Warp rule: any in-between warp is zero at feet row, head/shoulders phase-lag hips (movement doctrine), mouth warp anchored pre-placement, single transform pose→placement.

## 5. Generation prompt lock

Use verbatim, append only the pose line. Always generate **from the canonical turnaround sheet as reference image**, 3×3 sheets max, same session per set:

> "Plasticine claymation character, same character as reference sheet: man with long dark wavy hair to shoulders, moustache and goatee, black baseball cap with black Superman S shield outlined in blue on the front, black hoodie with one neon green bat logo centred on chest and black drawstrings, blue denim jeans, black shoes with pale soles. Head plus cap is about twenty-seven percent of total height, matching the reference sheet exactly. Fingerprint-ridge clay texture, solid figure, full body, feet visible. Plain solid magenta background. No text, no extra limbs, no other characters. Pose: [POSE]."

Negative lock (state every time): no red on shoes, no plain cap, no second logo, no actual guns for finger pistols, no short hair, no clean-shaven, no black pants.

## 6. QA checklist — score every frame/pose before it ships

Score each 0/1; **ship ≥ 11/13, identity locks (§2.3) are pass/fail regardless of score.**
1. Head+cap ≈27% height (±3 points), matching v1.0.0 turnaround 2. Cap + blue-outlined S front-centre 3. Hair length/wave, beard + visible mouth 4. One green bat, centred, right size 5. Blue jeans, no patches/holes 6. Black shoes, no red 7. Palette within tolerance 8. Binary alpha, zero semi px 9. Registered canvas, feet on baseline 10. Anchors measured, mouth warp on baked mouth 11. 2 arms/2 legs, knees/toes forward, not mirrored 12. Same height as scene partners (±1%) 13. No stray text/props/fragments.

Automated pre-check (scriptable today): alpha audit, bbox height/baseline, palette shares (green 1.2–2.2%, blue 14–20%, red <0.2%), canvas size. Human check: 1–7, 11, 13 on contact sheet at phone size — if Fred can't tell it's the same man at thumbnail size, it fails.

## 7. Versioning rules

- Library versions `little-fred-vMAJOR.MINOR`: MAJOR = proportion/palette/identity change (needs Fred's explicit yes), MINOR = added poses. Current five generations freeze as `legacy-A…E`, never edited, old shows keep pointing at them.
- Locked library = **v1.0.0** (`little-fred-v1.0.0`), 64 poses. Legacy generations freeze as `legacy-A…E`. Every pose file carries version in manifest; scenes pin the exact library version they were built with — updating Fred never breaks an old production.
- A pose that fails QA is regenerated, never patched with recolor/paint-over (Gen A jeans are the cautionary tale).
- One character at a time, plan first, Fred's verdict on the turnaround sheet before the full 64 are generated.

## 8. Status
1. Canonical turnaround sheet (8 views incl. true back) — built, Fred approved direction.
2. Proof library rebuilt/registered 480×640, 64 poses, anchors measured, QA-scored — built.
3. 30s consistency test (turn → walk → talk → finger pistols → dance → sit) — rendered.
4. **v1.0.0 LOCKED 2026-12-16:** black drawstrings canonical; head+cap ≈27% as-built consistent. Next shows pin `little-fred-v1.0.0` and pull only from this library; never mix legacy generations in a scene.
