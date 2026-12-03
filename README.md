# Creative post designing

Research and experiments for making Instagram statics for the agency's clients (Canadian mortgage brokers) at a much higher visual level than the code-only Studio library: **an AI image layer, with every word, number, logo and licence line set in code on top.**

Part of Studio (`/Users/ankushjha/Work/bots`). Started 2 Dec 2026.

## The approach
| Job | Who does it |
|---|---|
| Brief, concept, copy, art direction, prompts | Claude (Claude Code, Claude plan) |
| The picture (scene, object, texture), with no text in it | ChatGPT via Codex CLI (`gpt-image-2`, ChatGPT Plus), or Magnific |
| Enhance, cut out, extend, upscale | Magnific MCP (account credits) + local tools |
| Every word, number, logo, footer and licence line | Claude, rendered in headless Chromium (Playwright) |
| QA | Contrast on real pixels, safe box, OCR, duplicate checks, Studio gate |

Plans only: no API keys, no pay-per-use.

## Read in this order
1. [INTEGRATION.md](INTEGRATION.md): the working setup (commands, limits, 10 pipeline stages, experiment results).
2. [research/01-local-findings.md](research/01-local-findings.md): what Studio already has, its rules, and the client's real feed as the benchmark.
3. [research/02-chatgpt-codex-integration.md](research/02-chatgpt-codex-integration.md): Claude Code + ChatGPT plan through Codex CLI, verified against source.
4. [research/03-pipeline-uniqueness-rules.md](research/03-pipeline-uniqueness-rules.md): hybrid pipelines, uniqueness at scale, automatic judging, AI-image rules (Meta, Canada, provinces).
5. [research/04-github-repos-and-magnific.md](research/04-github-repos-and-magnific.md): repos and Magnific MCP tools, with stars, licences and uses.

## Experiments
| # | Client | Idea | Result |
|---|---|---|---|
| [01](experiments/01-byran-second-opinion/NOTES.md) | Byran Peters (Oshawa) | "Renewal letter here? Get a second opinion." Stethoscope on a blank letter | Works technically; the user judged the copy basic and the layout plain |
| [02](experiments/02-byran-four-lines/NOTES.md) | Byran Peters (Oshawa) | "Your renewal letter arrived? Check these 4 lines before you sign." A renewal statement set in code on the photographed paper, marked up in red marker | Big step up; next: Magnific depth (cut-out stethoscope over the statement) and upscale |

Each experiment folder: `prompts.md` (art direction), `gen/` (raw images), `plates/` (finished image layer), `build/build.mjs` (compositor), `out/` (static + caption), `qa/` (checks), `NOTES.md`.

## Re-render an experiment
```sh
cd experiments/02-byran-four-lines/build && node build.mjs
```
Needs the Studio machine: fonts, playwright-core and sharp are read from `/Users/ankushjha/Work/bots/graphic reels/content-desk/`, and the client kit from `/Users/ankushjha/Work/bots/kits/`.

## House rules that apply
- The image model never writes words, numbers or licence lines. No AI faces of real people; never an AI "client" or broker.
- Every fact sourced (FCAC for the renewal pieces); numbers illustrative and labelled.
- Compliance: no duplicate licence text on the image when the client's footer and logo already carry it; full compliance line in caption lines 1–2.
- Every client's post is different (Instagram originality rule, 30 Apr 2026).
- Proofs only. Nothing here has been posted.

## Note on client material
The experiments use one client's public business details (name, licence numbers, footer with contact details), as shown on his own website and Instagram. The posts here are unposted proofs for research: the brokerage name is still awaiting the client's confirmation, and the images are AI-generated.
