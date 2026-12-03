# GitHub repos and tools for the pipeline (checked 2 Dec 2026)

Stars, last push and licence from `gh api` on 2 Dec 2026. Nothing here is installed yet except Codex CLI and the Magnific MCP registration.

## Generate the image layer
| Repo / tool | ★ | Last push | Licence | Use |
|---|---|---|---|---|
| openai/codex | 137k | 2026-12-02 | Apache-2.0 | **Installed (0.173.0).** `codex exec` + `$imagegen` on the ChatGPT plan (gpt-image-2) |
| openai/codex-plugin-cc | 35.6k | 2026-07-08 | Apache-2.0 | Official Claude Code → Codex plugin; coding/review only so far |
| gemini-cli-extensions/nanobanana | – | 2026 | – | Gemini CLI image extension (Nano Banana 2/Pro); Gemini CLI is installed but this needs a Gemini key, so not used (plans-only) |
| mflux-community/mflux | 2.7k | 2026-11-29 | MIT | FLUX on Apple Silicon; free local fallback, slow on 16 GB |
| QwenLM/Qwen-Image | 8.5k | 2026-02-10 | Apache-2.0 | Open-weight generator with strong text rendering (reference) |

## Magnific (connected via MCP, runs on account credits)
Official hosted MCP: `claude mcp add --transport http magnific https://mcp.magnific.com` (OAuth, no API key; added to this project's local config on 2 Dec 2026; needs a session restart, then `/mcp` sign-in). Docs: https://docs.magnific.com/modelcontextprotocol

Image tools that matter here (27 image tools in total):
| Tool | Use in the pipeline |
|---|---|
| `images_generate` | Alternative base image, with subject/style/composition references |
| `images_expand` | Extend to 4:5 or 9:16 and fill the new area (replaces our hand-made top extension) |
| `images_segment`, `images_remove_background` | Cut out the hero object so it can sit over the type (depth) |
| `images_relight` | Up to 4 lights; match the light across a batch |
| `images_restyle` | Apply a palette, style image or brand look while keeping layout |
| `images_upscale` (+ `_modes_list`) | 2–16× upscale that adds real detail (fixes the "AI-smooth" look) |
| `images_retouch` | Fix one masked region |
| `images_depth_map` | Parallax / depth effects |
| `simulate_cost` | Free cost estimate before running |

REST API (separate, API key, not used): `https://api.magnific.com`, e.g. `POST /v1/ai/image-upscaler-precision-v2` (`scale_factor` 2–16, `sharpen`, `smart_grain`, `ultra_detail`, `flavor`).

## Cut out, layer and clean up
| Repo | ★ | Last push | Licence | Use |
|---|---|---|---|---|
| danielgatis/rembg | 25.9k | 2026-11-24 | MIT | Background removal (can load BiRefNet models) |
| ZhengPeng7/BiRefNet | 4.5k | 2026-11-30 | MIT | High-quality cut-out edges |
| QwenLM/Qwen-Image-Layered | 2.2k | 2025-12-31 | Apache-2.0 | Split a flat image into RGBA layers (type between background and object) |
| CyberAgentAILab/LayerD | 146 | 2026-01-19 | Apache-2.0 | Decompose finished graphic designs into layers (ICCV 2025) |
| facebookresearch/sam3 | 12.4k | 2026-11-17 | custom | Segment an object by name ("the stethoscope") |
| IDEA-Research/Grounded-SAM-2 | 3.8k | 2025-11-11 | Apache-2.0 | Text-prompted detection + segmentation |
| upscayl/upscayl | 53.6k | 2026-12-02 | AGPL-3.0 | Local upscaling app |
| xinntao/Real-ESRGAN | 37.8k | 2024-08-06 | BSD-3 | Upscaler (stale) |
| philz1337x/clarity-upscaler | 5.2k | 2025-03-06 | AGPL-3.0 | Open "Magnific-like" creative upscaler |

## Uniqueness and quality checks
| Repo | ★ | Last push | Licence | Use |
|---|---|---|---|---|
| facebookresearch/dinov2 | 13.6k | 2026-11-05 | Apache-2.0 | Embeddings for "same idea, recoloured" duplicate checks |
| idealo/imagededup | 5.7k | 2025-08-15 | Apache-2.0 | Hash + CNN duplicate finding |
| nathanReitinger/simsim | – | – | – | SSCD/DINOv2/CLIP/pHash thresholds reference |
| christophschuhmann/improved-aesthetic-predictor | 1.3k | 2024-07-01 | Apache-2.0 | Weak aesthetic pre-filter |
| Q-Future/Q-Align | 638 | 2026-06-24 | custom | Aesthetic/quality scoring (over-optimises if used for steering) |
| adobe/leonardo | 2.2k | 2026-07-08 | Apache-2.0 | Contrast-safe colour ramps from each client's accent |

## Design-generation research (learn from, don't install)
| Repo | ★ | Note |
|---|---|---|
| Ephemeral182/PosterCraft (ICLR'26) | 548 | Aesthetic poster generation, text baked into pixels (conflicts with live-type rule) |
| graphic-design-ai/creatiposter (ByteDance) | 121 | Layered poster JSON + background synthesis; matches our approach, but code/weights not released |
| CyberAgentAILab/OpenCOLE | 88 | Open re-implementation of COLE layered design generation |
| graphic-design-ai/graphist | 136 | Layout generation |
| vxkram/ad_template | – | Empty-scene plate + rembg cut-out + text colour from the pixels behind it |

## Style control (for later, local/open models)
| Repo | ★ | Licence | Use |
|---|---|---|---|
| ostris/ai-toolkit | 12.8k | MIT | Train per-client LoRAs |
| bytedance/USO | 1.2k | Apache-2.0 | Style + subject-driven generation |
| bytedance/UNO | 1.4k | Apache-2.0 | Multi-subject customization |
| tencent-ailab/IP-Adapter | 6.7k | Apache-2.0 | Image-prompt style references |
| Comfy-Org/ComfyUI | 149.6k | GPL-3.0 | Node-based pipelines if we ever run open models |
