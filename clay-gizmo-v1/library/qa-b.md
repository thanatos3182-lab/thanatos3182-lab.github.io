# Gizmo proof library v1 — Batch B QA

22 poses (8 gesture, 6 toaster, 8 dance), 4 image_gen sheets (6/6/6/4), magenta-keyed,
common scale per sheet, canvas 480x640, feet baseline y=612, centre x=240.
Binary alpha audited: 0 semi-transparent px in every pose.
Identity lock: grey raccoon, small rounded ears (no gremlin/big/pointed ears in any pose),
black mask, white/light muzzle, tan explorer hat, light belly, brown backpack + wooden
spoon, ringed tail, 2 arms / 2 legs, clay texture. No text/letters anywhere;
all toasters plain blank silver, toast plain.
Ship rule: QA >= 11/13 AND identity pass. Result: 21/22 ship, 1 reject-flag.

| Pose | QA/13 | Identity | Ship | Notes |
|---|---|---|---|---|
| g01-point | 12 | pass | yes | Tail mostly behind leg, ringed tip visible; spoon viewer-left |
| g02-wave | 12 | pass | yes | Spoon hidden behind raised arm/backpack |
| g03-celebrate-paws-up | 12 | pass | yes | Spoon hidden behind arm |
| g04-arms-crossed | 13 | pass | yes | Clean |
| g05-open-paws-welcome | 12 | pass | yes | Spoon largely hidden |
| g06-facepalm | 12 | pass | yes | Face covered (intentional); mouth/eye anchors null |
| g07-scratch-head | 13 | pass | yes | Clean |
| g08-spoon-draw | 13 | pass | yes | Spoon held out like a tool, backpack on |
| t01-toaster-hold-front | 12 | pass | yes | Blank toaster; spoon hidden; tail viewer-left |
| t02-toaster-up | 11 | pass | yes | Toaster rests on hat, ears obscured by prop; spoon hidden |
| t03-toaster-listen | 11 | pass | yes | Toaster beside cheek, ear not truly pressed; one eye partly obscured |
| t04-toaster-scan | 12 | pass | yes | Blank toaster, spoon left |
| t05-toast-pop-surprised | 13 | pass | yes | Plain toast, startled |
| t06-toaster-hug | 12 | pass | yes | Eyes closed; tail hidden |
| d01-disco-point | 12 | pass | yes | Spoon hidden behind raised arm |
| d02-hip-shake-L | 11 | FAIL | NO | Spoon on viewer's RIGHT — wrong side vs reference; otherwise on-model |
| d03-hip-shake-R | 12 | pass | yes | Spoon correctly viewer-left |
| d04-spin | 11 | pass | yes | Reads side-step more than mid-spin; backpack side/front, face front; anchors visible so not null |
| d05-toe-stand | 11 | pass | yes | Elongated body/legs, pointed feet read as jump |
| d06-moonwalk-glide | 12 | pass | yes | True side view; mouth + far eye null; ear flops over hat |
| d07-groove | 12 | pass | yes | Tail mostly hidden |
| d08-finale-pose | 13 | pass | yes | Clean |

## Quirks / honest notes
- Only reject: d02 spoon side. Flipping it would break the L/R hip-shake pairing, so it is
  flagged, not flipped. Needs a regen in a later batch if Fred wants the pair perfect.
- Spoon is hidden (not wrong) in g02, g03, g05, t01, t02, d01 — behind arm/backpack.
- t02 ears are obscured by the toaster-on-hat, not missing/wrong.
- d04 and d05 are the weakest reads (spin, toe-stand) but identity-clean.
- Anchors grid-measured and overlay-inspected (contact-b-overlay.jpg): mouths on muzzles.
  Nulls: g06 mouth+eyes, d06 mouth+far eye. d04 face is visible, so anchored.
- Heights 495–565px (median ~517; t02/d05 taller due to prop/raised pose), widths 266–452px.

## Coordinator regen d02 (post-batch)
Original d02 rejected (spoon viewer-right) saved as src/d02-hip-shake-L-REJECTED-spoon-right.png. Regen1 copied d03 lean (rejected). Regen2 used: head lean viewer-left/hips right, spoon viewer-left, identity PASS, 11/13, height 490 width-capped, ear/tail tips at edge, anchors grid-measured.
