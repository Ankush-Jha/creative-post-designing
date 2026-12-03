# Experiment 01: Byran Peters, "Renewal letter here? Get a second opinion."

Date: 2 Dec 2026. Status: **proof for review, not for posting** (brokerage name is flagged as unconfirmed in the kit; AI-image disclosure not yet decided).

## What was made
- `out/static.jpg`: 1080×1350 feed static. ChatGPT plate (Codex `$imagegen`, gpt-image-2) + live type (Newsreader + Instrument Sans) + verbatim kit compliance line + Byran's footer image, rendered in Chromium at 2× and finished to sRGB JPEG q92.
- `gen/plate-A|B|C.png`: the three plates (one Codex session). `plates/plate-A-1080x1350.png`: the finished plate. `prompts.md`: the art direction. `build/build.mjs`: the compositor. `qa/`: boxes, comparison and check sheets.

## Facts and copy
- Source: FCAC "Renewing your mortgage" (canada.ca, page dated 2025-10-15): federally regulated lenders must send the renewal statement at least 21 days before the term ends; you don't have to renew with the same lender.
- Profile facts used: Oshawa; the "Mortgage Doctors" brand (doctor/stethoscope in his footer) as the visual metaphor ("second opinion").
- Compliance: kit `complianceLine` verbatim on the image + his footer (brokerage lic 13626, agent lic M16001371). Kit flag still open: the brokerage name "The Mortgage Doctors Inc" is not confirmed (his email is migroup.ca).

## Measurements
| Step | Result |
|---|---|
| Generation | 3 plates in one `codex exec` call, 96 s; ~91k input tokens (74k cached) + 1.5k output from the Plus allowance |
| Plate size | 1092×1440 this time (the one-image smoke test returned 1024×1536): "auto" varies, so the crop step must read the size |
| Stray text | OCR on all three plates: noise only, no words |
| Contrast (99th-percentile background) | headline 16.1:1, body 10.0:1, kicker 10.5:1, compliance 6.6:1: all pass |
| Words (excl. legal) | 33 (cap ~40) |
| Safe box | all text inside x 72–1008, y 76–547; footer top 1152 |
| OCR of compliance line | reads back exactly |

## What went wrong and how it was fixed
1. First composite: after the 4:5 crop the subject started at y≈480, so body text and the compliance line ran over the stethoscope and the cream letter (compliance unreadable). Fix: moved the plate down 170 px and extended the plain navy top locally (per-column colour + matched grain, 90 px feathered seam). Lesson: **lay out the type first and tell the prompt the exact empty zone ("top 45%"), then verify the zone with a pixel check before compositing.**
2. Headline broke into 3 lines; widened the text column and forced the break after the question.

## Honest critique (what to push in experiment 02)
- Layout is a safe stack (type on top, photo below). The premium step is **depth**: cut the stethoscope out (rembg/BiRefNet) so the tube passes *over* the headline, or split the plate into layers (Qwen-Image-Layered).
- The body sentence is dense. A big "21 days" figure as the hero would stop the scroll harder than the sentence.
- Plate B (paper house + stethoscope) is a stock cliché; plate C is plain. The still-life direction with hard light won clearly.
- Not yet run: duplicate check against the library, the full Studio gate, the critic rubric.

## Before anything like this is posted
- Confirm the brokerage name with Byran (kit flag).
- Decide AI disclosure (Instagram "AI info" / `is_ai_generated`); the plate is AI-generated, the C2PA tag is dropped by the re-render.
