# Using a ChatGPT plan to generate images from Claude Code through Codex CLI

Researched 2 Dec 2026 against the Codex source on `main` (latest release 0.175.0-alpha.8). Scope: plans only (Claude plan + ChatGPT plan), no API keys, no other providers. Key source claims were re-checked by reading `codex-rs/ext/image-generation/src/tool.rs` directly.

## 1. Codex CLI can generate images when signed in with ChatGPT
- **Plans:** the Codex pricing page lists "Image generation and editing" for Plus, Pro, Business and Enterprise. "Image generation isn't available on the Free plan."
- **Model:** `gpt-image-2`, hard-coded as `const IMAGE_MODEL: &str = "gpt-image-2"` (verified). The `-m` flag only changes the agent model that drives the tool.
- **Calling it:** plain language, or `$imagegen` in the prompt. Attach references with `-i/--image`. The `image_generation` feature is Stable and on by default.
- **Tool parameters (verified in source):** `prompt`, `transparent_background`, `referenced_image_paths` (**max 5**), `num_last_images_to_include` (1–5). Requests go out with `size: "auto"` and `quality: auto`: **size and quality can't be set.**
- **Measured here:** "auto" returned 1024×1536 in two runs and 1092×1440 in another. Crop to 4:5 or 9:16 afterwards.
- **Transparent background:** exposed by the tool; test before relying on it (the API-key fallback script doesn't support it with gpt-image-2).
- **Editing:** edit targets are images already in the session (`-i` or `view_image`). Label what each input is for and repeat what must stay fixed.
- **Where files go:** `~/.codex/generated_images/<session>/exec-*.png` (one executor path writes `./generated_images/` in the working folder). No output-path argument; Codex never overwrites, it writes a `-v2` sibling.
- **Provenance:** files carry a C2PA `caBX` chunk (seen in our outputs).

## 2. How Claude Code calls it
**Recommended: `codex exec` from Bash** (documented, JSONL events, resumable, exit codes).
```bash
codex login                     # once; "Sign in with ChatGPT"
codex exec -m gpt-5.6-luna -c model_reasoning_effort="low" \
  --skip-git-repo-check --sandbox read-only --json -o last.txt \
  '$imagegen Generate 3 images, one per brief below. Portrait. No text, letters or numbers. ...' < /dev/null
```
- `< /dev/null` because non-terminal runs wait on stdin.
- `read-only` sandbox is enough; Codex saves images itself. Copy them out afterwards; the session id is in the `thread.started` event.
- `--full-auto` is gone; `danger-full-access` is for isolated runners only.
- Edits in the same session: `codex exec resume <SESSION_ID> "…"`.
- **Batch several images per call.** A third-party measurement found ~110–130k input tokens of overhead per fresh run; ours were 37–91k (mostly cached).
- **Model note for this Mac:** the user's `~/.codex/config.toml` pins `gpt-5.5`, which ChatGPT sign-in rejects; pass `-m gpt-5.6-luna` per call instead of editing the config.

**`codex mcp-server` was removed** (PR openai/codex#42993, merged 2026-09-05, CLI 0.154.0). `claude mcp add codex -- codex mcp-server` now fails. Third-party replacement `tuannvm/codex-mcp-server` (650★, stale, no licence): not recommended.

**Official plugin `openai/codex-plugin-cc`** (35.6k★, Apache-2.0, last push 2026-07-08): hands coding/review tasks to Codex (`/codex:rescue`). Not documented for images.

Community image wrappers (reference only): `yazelin/codex-imagegen-skill` (2★, MIT), `stephenlzc/codex-image-gen` (6★, MIT).

## 3. Manual fallback, and the terms
If Codex limits run out: one ChatGPT Project per client with 3–5 style references; Claude writes `prompts.md`; a person saves results as `<job>_<slot>_v<n>.png` into an `inbox/` folder; Claude finishes them.

**Never automate chatgpt.com with a browser bot.** OpenAI Terms of Use (effective 1 Jan 2026) forbid users to "automatically or programmatically extract data or Output." Codex CLI is an official interface, so `codex exec` with ChatGPT sign-in is fine.

## 4. Plan limits and account risk
- Image generation in Codex "counts toward the same general usage limits as local messages and cloud chats" and uses them "3–5x faster on average".
- Past the limit, Codex offers paid credits: don't buy them to stay plans-only.
- The ChatGPT app's own image cap is separate from Codex's.
- Plus: estimated ranges per 5-hour window; Pro: no 5-hour limit currently, weekly limits may apply. No per-plan image count is published.
- Rough agency volume (35 clients × 3 posts × ~2 images × ~4 tries ≈ 840/week) is very likely beyond Plus. On Plus: 2 takes per image, strong prompts, reuse approved plates.
- One person per seat; several staff → Business seats.

## 5. Rights and labels
- OpenAI assigns its rights in Output to you "if any" (pure AI images may carry no copyright). No IP indemnity found for ChatGPT plans.
- Images from ChatGPT, Codex and the API carry C2PA Content Credentials and a SynthID watermark. Our compositing writes a new file, so C2PA likely drops; SynthID may survive.
- Instagram shows "AI info" when it detects C2PA/IPTC or the poster discloses AI. The Instagram API has `is_ai_generated` (22 Jun 2026).

## What happened on this Mac
1. Codex was signed in to a personal account whose Plus had lapsed → image tool returned `403 Forbidden`. Fix: `codex logout && codex login` with the agency account. **If images fail, check the signed-in account first** (`codex login status`).
2. Smoke test: 1 image in 29 s. Experiment 01: 3 images in 96 s. Experiment 02: 2 images in 48 s.

## Sources (fetched 2 Dec 2026)
- Codex image generation: https://learn.chatgpt.com/codex/image-generation.md
- Codex pricing and limits: https://learn.chatgpt.com/docs/pricing.md
- `codex exec`: https://learn.chatgpt.com/codex/noninteractive.md
- Tool source: https://github.com/openai/codex/blob/main/codex-rs/ext/image-generation/src/tool.rs
- Imagegen skill: https://github.com/openai/codex/blob/main/codex-rs/skills/src/assets/samples/imagegen/SKILL.md
- mcp-server removal: https://github.com/openai/codex/pull/42993 · breakage report: https://github.com/KjellKod/quest/issues/176
- Official plugin: https://github.com/openai/codex-plugin-cc
- Codex with a ChatGPT plan: https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan
- Terms of Use: https://openai.com/policies/row-terms-of-use/
- Provenance: https://help.openai.com/en/articles/8912793-c2pa-in-chatgpt-images
- Meta labelling: https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/ · https://transparency.meta.com/governance/tracking-impact/labeling-ai-content/
- Instagram API changelog: https://developers.facebook.com/documentation/instagram-platform/changelog.md
- Headless overhead (third party): https://www.dariuszparys.com/notes/codex-cli-headless-image-generation
