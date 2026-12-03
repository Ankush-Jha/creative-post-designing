# Experiment 02: Byran Peters, "Your renewal letter arrived? Check these 4 lines before you sign."

Date: 2 Dec 2026. Status: proof for review (brokerage name flag still open in the kit).

## What changed from 01 (after the user's review: copy too basic, design too plain)
- Benchmarked against Byran's real feed (radar thumbs): dense, specific content, layered visuals, logo on top, footer at the bottom.
- The letter in the photo now carries the content: a renewal statement set in code (the fields FCAC says a statement must contain) mapped onto the photographed paper (measured 4.39° rotation, multiply blend so the ink takes the paper's texture), marked up with seeded red-marker circles, underline, bracket and four handwritten notes (statics `hand.js`, Nanum Pen Script).
- Brand header: Mortgage Doctors logo badge; italic serif lead-in + heavy condensed caps headline (mirrors his feed's type system); "4 LINES" in red.
- Compliance: no separate text line on the image (user's call). Brokerage name via the logo, licence numbers via his footer, full kit line in caption lines 1–2.

## Facts (FCAC "Renewing your mortgage", canada.ca, page dated 2025-10-15)
1. "You may qualify for a discounted interest rate that is lower than the rate quoted in your renewal letter." / "Tell your lender about offers you received…"
2. "You don't have to renew your mortgage with the same lender."
3. "Ask if your new mortgage lender is willing to pay for some or all your costs to switch."
4. "If you don't take action, the renewal of your mortgage term may be automatic."
Statement fields (balance, interest rate, payment frequency, term, charges or fees) are the ones FCAC lists. All values are blank; the sheet is stamped ILLUSTRATIVE.

## Process
- Plate: ChatGPT via Codex, 2 takes in 48 s (~41k input tokens, 28k cached), 1024×1536; take 1 used. Prompt in `prompts.md`.
- Paper geometry measured from pixels (`plates/paper.json`), so the statement lands exactly on the sheet.
- Render: `build/build.mjs` (pass 1 flat letter with marks, transparent; pass 2 post).

## Next
- Magnific (once connected): cut out the stethoscope so it can overlap the statement for depth; upscale/enhance the plate; try a Magnific-generated base for comparison.
- Run contrast/OCR/duplicate checks like experiment 01 on the final.
