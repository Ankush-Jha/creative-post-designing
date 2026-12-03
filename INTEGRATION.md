# Claude plan + ChatGPT plan: how they work together for image generation

Researched 2 Dec 2026. Constraint: subscription plans only (Claude plan for Claude Code, ChatGPT plan for images). No API keys, no pay-per-use.

## Bottom line

Claude Code calls **Codex CLI signed in with your ChatGPT account** from the terminal (`codex exec`). Codex has built-in image generation on Plus, Pro, Business and Enterprise plans, using `gpt-image-2`. Claude does the thinking and the finishing; ChatGPT only paints the picture.

| Job | Who does it |
|---|---|
| Brief, concept, art direction, the prompt for each image | Claude |
| The image itself (scene, object, texture, illustration), **with no text in it** | ChatGPT via Codex (`gpt-image-2`) |
| Picking the best take, cropping, cut-outs, colour grading to the client's palette | Claude + local tools |
| Every word, number, logo, footer and licence line, set as live type | Claude, with the existing Playwright renderer |
| QA: contrast, safe zones, compliance, near-duplicates | Existing Studio gate, plus an image-similarity check |

## Status on this Mac (2 Dec 2026)

- Codex CLI 0.173.0 installed (`npm i -g @openai/codex`), already signed in with ChatGPT (`codex login status` → "Logged in using ChatGPT", plan `plus`).
- `~/.codex/config.toml` pins `model = "gpt-5.5"`, which ChatGPT sign-in rejects. Studio runs pass the model per call instead of editing that file: `-m gpt-5.6-luna -c model_reasoning_effort="low"` (models offered to this account: gpt-5.6-luna, gpt-5.6-terra, gpt-6-luna).
- First smoke test returned **`403 Forbidden`**: Codex was signed in to the wrong account (a personal Gmail whose Plus lapsed 4 Nov). Re-signed in with **the agency's ChatGPT account** (Plus, active until 1 Jan 2027). Check with `codex login status` and, if images fail, confirm the account before anything else.
- **Smoke test passed:** one text-free still life (brass key on a cream letter, oak desk, empty top 40% for the headline) in **29 s**, saved to `~/.codex/generated_images/<session>/exec-*.png`. Result: **1024×1536 PNG**, RGB (no alpha), 2 MB, with a C2PA `caBX` chunk (Content Credentials) embedded. It followed the brief: no text, empty headline area, soft side light. One run cost about 37k input tokens (27k cached) + 450 output.
- Size maths: a 4:5 post = crop 1024×1280 from the 1024×1536 plate, upscale ×1.055 to 1080×1350. A 9:16 cover = crop 864×1536, upscale ×1.25 to 1080×1920 (ask for extendable edges).

## Route A (primary): `codex exec` from Claude Code

Verified against the openai/codex source on 2 Dec 2026 (`codex-rs/ext/image-generation/src/tool.rs`).

**One-time setup (not done yet; needs your OK):**
```sh
npm i -g @openai/codex        # or: brew install codex
codex login                    # choose "Sign in with ChatGPT"
```

**A batch run, called by Claude Code:**
```sh
codex exec --skip-git-repo-check --sandbox read-only --json \
  -o "jobs/<id>/gen/last.txt" \
  '$imagegen Generate 6 images, one per numbered brief below. Portrait. No text, letters or numbers anywhere. Keep the top 35% calm and empty for a headline. ...' < /dev/null
```
- `$imagegen` (or a plain request) triggers the tool. `-i path.png` attaches reference images (**5 at most**).
- `< /dev/null` stops it waiting for keyboard input.
- Images are saved by Codex itself under `~/.codex/generated_images/<session>/` (one code path uses `./generated_images/` in the working folder). Claude copies them into `jobs/<id>/gen/` afterwards. The session id comes from the `thread.started` JSON event.
- Edits and variants in the same session: `codex exec resume <SESSION_ID> "…"`.
- **Batch many images per session.** Each fresh `codex exec` run costs about 110–130k tokens of overhead against your plan (third-party measurement, 20 Nov 2026).

**What you can't control:**
- **Size and quality are fixed to "auto".** You can't ask for 1080×1350. Plan: ask for a portrait image, then crop to 4:5 or 9:16 and upscale locally. Ask for plain, extendable edges so the crop is safe. The exact size "auto" returns is unverified (likely 1024×1536): the first experiment measures it.
- **Transparent background** exists as an option. Test it before relying on it; otherwise cut objects out locally (rembg / BiRefNet).
- No output-path option (see the copy step above).

## Route B: official Claude Code plugin (not for images yet)

`openai/codex-plugin-cc` (35.6k★, Apache-2.0, uses your ChatGPT login) hands tasks from Claude Code to Codex (`/codex:rescue`). It is documented for code review and coding, not images. Keep Route A; revisit if the plugin adds image support.

## Route C (fallback): a person in the ChatGPT app

For when the Codex limit is used up, or for a hero image that needs hand-steering:
1. One ChatGPT Project per client, holding 3–5 style reference images and the house-style text.
2. Claude writes a prompt pack: `jobs/<id>/prompts.md`, one numbered block per image slot.
3. The person saves results as `<job>_<slot>_v<n>.png` into `jobs/<id>/inbox/`. Claude picks them up and finishes the post.

## What does not work

- **`codex mcp-server` was removed** (openai/codex PR #42993, merged 5 Sep 2026). Adding Codex to Claude Code as an MCP server fails. Use `codex exec` instead.
- **No browser bots on chatgpt.com.** OpenAI's Terms of Use (effective 1 Jan 2026) forbid "automatically or programmatically extract[ing] data or Output". Codex CLI is an official interface, so Route A is allowed.

## Plan limits (the real constraint)

- In Codex, image generation counts against the same usage limits as normal Codex work and uses them **3–5× faster**. It is separate from the ChatGPT app's own image cap.
- No per-plan image count is published. Plus has 5-hour windows; Pro currently has no 5-hour limit but weekly limits may apply.
- When the limit runs out, Codex offers paid credits. **Don't buy them** if you want to stay plan-only; switch to Route C or wait.
- Rough volume: 35 clients × 3 posts/week × ~2 images × ~4 tries ≈ **840 generations a week**. That is very likely beyond Plus (unverified). Realistically you need **Pro**, or fewer tries per image (better prompts, more reuse of approved plates), or both. OpenAI's own docs suggest an API key for large batches, which is the route you've ruled out.
- One person per seat. If several staff run it, use Business seats.

## Rights and AI labels

- OpenAI assigns its rights in the output to you ("if any": pure AI images may carry no copyright). No IP indemnity was found for ChatGPT plans.
- Images from Codex carry **C2PA Content Credentials and a SynthID watermark**. Our compositing step writes a new file, so the C2PA tag likely drops; the SynthID mark may survive in the picture area.
- Instagram adds "AI info" when it detects these markers or when the poster discloses AI use (the API has an `is_ai_generated` flag since 22 Jun 2026). Decide a disclosure policy per client; it matters more for financial content.
- House rules still apply (PLAYBOOK): **no AI faces of real people, never the broker or a "client" invented by AI**, and no text from the image model.

## Proposed stages (for the experiment phase)

Adjusted for Plus: few takes per image, so the work goes into the brief and the prompt, not into volume.

1. **Batch allocation** (Claude): each client in the week's batch gets its own cell of *metaphor × composition × medium × accent*, logged in their history so a cell doesn't repeat for N weeks. Instagram's 30 Apr 2026 originality update now covers photos and carousels, so near-identical posts across 35 broker accounts are the main reach risk.
2. **Layout first** (renderer): fix where the headline, numbers, footer and licence line go; that tells the prompt where the empty space must be.
3. **Art-direction JSON → prompt** (Claude): subject, medium, crop, light, palette hex from the client's tokens, empty-space position, banned tells ("no text, no people, no centred symmetry, no glossy generic 3D"). Up to 5 reference images per call (client style refs, approved past plates).
4. **Generate** (Codex, one session per batch): 2 takes per slot on Plus (4+ only for hero posts).
5. **Hard filters** (local, free): OCR finds no text in the plate; the headline area is calm (low edge energy); pHash + embedding similarity (DINOv2/SSCD) against this batch and the last 90 days.
6. **Pick** (Claude vision): pairwise comparison with a yes/no checklist (headline space clear, one focal object, on palette, no artifacts, matches the metaphor), run twice with the order swapped. Research shows vision judges are reliable pairwise but not on 1–10 scores; aesthetic scorers are only a weak pre-filter.
7. **Finish the plate** (local): crop to 4:5 / 9:16, cut out if needed (rembg with BiRefNet), grade to the client palette, add grain/texture, upscale.
8. **Composite** (existing renderer): headline, numbers, footer and compliance as live type; contrast measured on the real pixels behind the type.
9. **QA + provenance**: existing gate + final similarity check; record model, prompt and session in the job; mark "AI info recommended" for whoever posts. Never strip metadata to dodge a label.
10. **Gate 2** (you, in the Desk), then the library keeps the plate's hashes and embeddings for future checks.

## What the pipeline research added (full report summarised)

- **Direction that fits the evidence:** one object-metaphor photo or tactile 3D plate + oversized live type in an editorial grid (Robinhood's object photography, Mercury's muted cinematic look); second direction: collage of cut-out objects on paper texture. 2026 trend reports (Adobe, Canva, Vistaprint, Creative Market) all push texture, grain and "imperfect" over AI smoothness.
- **AI-slop tells to ban in prompts and the judge:** waxy skin, the same even lighting on every image, dead-centre symmetry, smeared background text, glossy generic 3D. A NielsenIQ EEG study (Dec 2024) found viewers spot most AI ads and remember them less.
- **Carousels beat single images** on engagement (0.50% vs 0.35%, Socialinsider Q3 2026), so the strongest use of a plate is the carousel cover.
- **Rules:** Competition Act general-impression test applies to AI images; an AI "client" with a story is a fabricated testimonial; Ad Standards (Oct 2025) asks for disclosure of AI images that show benefits. Ontario O. Reg. 188/08 s.6 (brokerage name + licence, clearly and prominently) found unchanged. **BC moved to the Mortgage Services Act framework on 13 Oct 2026** (Rules ss. 54–56; full registered brokerage name, no "PMC"): re-check BC client kits. Québec (OACIQ, real estate) requires a visible "image generated by AI" statement on AI ad images.
- **Instagram labels:** generated images get "AI info" when C2PA/IPTC is detected; our re-render drops C2PA but SynthID stays in the pixels. The posting API has `is_ai_generated` (22 Jun 2026; set it on the carousel container).
- **Reference repos:** `vxkram/ad_template` (empty-scene plate + rembg cut-out + text colour from pixels behind it), `QwenLM/Qwen-Image-Layered` (split a plate into RGBA layers so type can sit behind the object), `ZhengPeng7/BiRefNet` / `danielgatis/rembg` (cut-outs), `facebookresearch/dinov2` + `nathanReitinger/simsim` (similarity thresholds), `adobe/leonardo` (contrast-safe client colour ramps).

## Experiment 01 result (2 Dec 2026)

`experiments/01-byran-second-opinion/` (see its NOTES.md). Three plates from one Codex call in 96 s (~91k input tokens, 74k cached). Picked the editorial still life (stethoscope on a blank renewal letter, hard window light, navy). Composited a 1080×1350 static with live type, the verbatim compliance line and his footer: all contrast checks pass (compliance line 6.6:1), 33 words, OCR reads the licence line back exactly. Lessons:
- "auto" size varies (1024×1536 once, 1092×1440 the next): the crop step reads the size.
- Write the empty zone into the prompt as a hard number, then check it with pixels before compositing. The first composite put text on the subject; fixed by shifting the plate and extending the plain top locally.
- Next push: depth (cut-out object crossing the headline), a hero number, and the duplicate check + Studio gate.

## First experiment (as proposed)

1. Install Codex CLI and sign in with ChatGPT (you do the sign-in in the browser).
2. One session: 3 text-free plates for one client and topic, plus 1 transparent-background object.
3. Measure: the size "auto" returns, transparency quality, how much of the usage window it took, and how long it ran.
4. Composite one plate into a 1080×1350 static with real compliance, and compare it side by side with the current library style.

## Sources

- Codex image generation: https://learn.chatgpt.com/codex/image-generation.md
- Codex pricing and limits: https://learn.chatgpt.com/docs/pricing.md
- `codex exec`: https://learn.chatgpt.com/codex/noninteractive.md
- Image tool source (model, size "auto", 5 references, transparency): https://github.com/openai/codex/blob/main/codex-rs/ext/image-generation/src/tool.rs
- `codex mcp-server` removal: https://github.com/openai/codex/pull/42993
- Official plugin: https://github.com/openai/codex-plugin-cc
- Codex with a ChatGPT plan: https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan
- OpenAI Terms of Use: https://openai.com/policies/row-terms-of-use/
- Provenance (C2PA, SynthID): https://help.openai.com/en/articles/8912793-c2pa-in-chatgpt-images
- Meta AI labelling: https://transparency.meta.com/governance/tracking-impact/labeling-ai-content/
- Instagram API changelog: https://developers.facebook.com/documentation/instagram-platform/changelog.md
- Headless overhead measurement (third party): https://www.dariuszparys.com/notes/codex-cli-headless-image-generation
