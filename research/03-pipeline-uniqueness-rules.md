# AI plate + code typography: pipeline, uniqueness, quality judging and rules

Researched 2 Dec 2026. Every claim is dated. **UNVERIFIED** = found only in secondary/vendor sources, or the primary page couldn't be read (Ontario e-Laws, the FSRA advertising page, the BCFSA advertising guideline and the Meta ads help page returned HTTP 403).

## 1. How teams build "AI plate + code typography"
- **Klarna** (press release, 28 May 2024): Midjourney, DALL-E and Firefly for images, Topaz Gigapixel for upscaling, Photoroom for cut-outs and edits, then brand, quality and legal checks. Reported 1,000+ images in Q1 2024, cycle cut from 6 weeks to 7 days, US$6M lower image costs (Klarna's own figures).
- **Adobe Firefly Services / Custom Models** (18 Mar 2025): models trained on a brand's style, steered per image with a composition reference and a style reference (Gatorade case). Firefly Foundry (Oct 2025) builds models from a company's catalogue.
- **Open-source versions of the pattern:** `vxkram/ad_template` has the model paint only an empty scene, cuts the product in with rembg, picks light/dark text from the pixels behind it, and keeps story UI zones clear. A Claude Code "social-media-generator" skill puts FLUX backgrounds under HTML/CSS templates with a scrim.

**Composition control (room for type)**
- FLUX 3 Image (BFL, 1 Oct 2026): bounding boxes as a JSON list in the prompt, up to 10 reference images, output up to 4K. FLUX 3 Image Klein (15 Oct 2026, open weights, 5.6B; free commercial use only under US$5M revenue).
- FLUX.2 prompting (Nov 2025): JSON prompt fields (scene, subjects, style, color_palette, lighting, composition, camera) and hex colours tied to objects (approximate match).
- FLUX.1 Fill (21 Nov 2024): inpainting/outpainting. Pattern: generate the subject off-centre, then outpaint clean background into the type area.
- Recraft styles API: a style from 1–10 reference images with no training, with a stored palette.
- Qwen-Image-Layered (Dec 2025): splits a finished image into RGBA layers; weak at generating layers from text, so use it to split plates.

**Cut-outs:** BiRefNet beats rembg's default U2Net/ISNet on hair and glass (one vendor test: 94% vs 81%, UNVERIFIED). rembg can load BiRefNet models; both MIT. SAM 2/3 selects what you point at; pair with a matting model. BEN2 reportedly better on fur/hair (UNVERIFIED).

**Colour grading to a palette:** no primary source on a standard method. Practice: constrain at generation (hex in prompt or a Recraft palette), then a per-client LUT or LAB colour transfer.

**Upscaling:** native 2K–4K output makes it mostly unnecessary for Instagram's 1080×1440 maximum feed size (3:4 supported since 29 May 2025).

## 2. Making every post unique at scale
**Instagram originality rule** (creators.instagram.com, 30 Apr 2026, "Rewarding original creators on Instagram"):
- The 2024 Reels rules now cover **photos and carousels**. Accounts that mostly post unoriginal content lose recommendations; followers still see them.
- Eligibility returns when most posts in a rolling 30 days are original; Account Status shows it and can be appealed.
- "Original" = wholly created or shows your unique perspective. A border, watermark, subtitles or caption credit don't count.
- The post doesn't mention AI. Claims of "10 reposts", "AI fingerprinting" or a 40–60% penalty are blog claims (UNVERIFIED).
- Real risk for the agency: near-identical posts across 35 broker accounts look like reposts.

**Methods**
- **Style matrix with allocation:** metaphor × composition × medium (photo, 3D, collage, paper) × accent. Each client gets its own cell per week; keep per-client history so cells don't repeat for N weeks.
- **Per-client look:** style references by default; a LoRA only for high-volume clients. Seeds alone vary too little.
- **Duplicate checks in layers:** pHash (already in the gate); copy-detection embeddings (SSCD: 0.75 = high-precision cutoff; false positives on template content); semantic sameness (CLIP/DINOv2/DreamSim, no standard threshold; one pipeline uses cosine ≥ 0.93 after pHash ≤ 8; calibrate on our library). Run on the plate and on the final, against this week's batch and the last 90 days.

**Avoiding the "AI slop" look**
- NielsenIQ EEG study (Dec 2024, CES 2025): viewers spotted most AI ads, rated them more annoying/boring/confusing, with weaker memory activation.
- Tells people flag: waxy poreless skin, the same even lighting everywhere, dead-centre symmetry, smeared background text, bad hands, glossy generic 3D.
- 2026 trend reports (Adobe, Canva "Imperfect by Design", Vistaprint, Creative Market): texture, grain, collage, "imperfect by design".
- Practical rules: no people by default, no text in plates, add grain/texture, art-direct specific objects and crops.

## 3. Judging quality automatically
- Vision-LLM judges are reasonably aligned with humans on **pairwise** comparisons but biased and inconsistent on absolute scores (MLLM-as-a-Judge, ICML 2024). MJ-Bench (2024) covers artifacts; MM-JudgeBias (ACL 2026) found 26 MLLMs ignore one modality.
- Use pairwise/tournament comparisons with a yes/no checklist (copy space clear? one focal object? on palette? artifacts? matches the metaphor?), randomised order, each pair run twice with positions swapped.
- Aesthetic predictors: LAION ignores the prompt; Q-Align over-optimises and HPSv3 is unstable when used for steering (arXiv 2604.07427); preference models favour attractive faces (arXiv 2610.28195). Use them only as a weak pre-filter.
- Deterministic checks beat judges for: stray text (OCR → reject), copy-space cleanliness (edge energy in the type box), contrast on real pixels, near-duplicates.
- Loop: generate 4–8 → hard filters → aesthetic pre-filter → pairwise VLM tournament → top 2–3 to a human.

## 4. Rules for AI imagery in this niche
**Meta / Instagram**
- Meta reads C2PA/IPTC and self-disclosure (6 Feb 2024; "AI info" since 1 Jul 2024). From 12 Sep 2024, AI-*edited* images show the label in the menu; fully generated images show it on the post.
- Mandatory self-disclosure applies to photorealistic video and realistic audio; no mandatory rule found for organic still images.
- Instagram API `is_ai_generated` (22 Jun 2026); for carousels set it on the container.
- Ads significantly edited or generated with AI get "AI info" in "About this ad" from about 1 Jun 2026 (UNVERIFIED in detail).
- Our re-render strips C2PA; SynthID stays in pixels (whether Meta scans for it: UNVERIFIED). Don't strip metadata to dodge labels; write our own C2PA manifest with IPTC `compositeWithTrainedAlgorithmicMedia`.

**Canada**
- Competition Act ss. 52 and 74.01 (general-impression test) apply with no AI exception. Bureau synthetic-media paper (17 Sep 2025): deepfake endorsements/reviews as potential violations; an "AI generated" label prompts little scepticism. Private access to the Tribunal since 20 Jun 2025.
- Ad Standards (Oct 2026, via Daily Hive): no dedicated AI ad framework; a disclaimer doesn't fix a misleading impression. Influencer guidelines (8 Oct 2025): disclose AI-generated or significantly altered benefit images (#MadeWithAI).
- **FSRA (Ontario):** no AI-specific advertising guidance found. The 2026 Annual Information Return asks how brokerages use AI (due 31 Mar 2027). Team-names guidance MB0055INT still proposed.
- **O. Reg. 188/08 s.6(1):** "A brokerage shall disclose its authorized name and its licence number in all of its public relations materials and the name and number must be clearly and prominently disclosed." No amendment found (e-Laws unreachable).
- **BC:** Mortgage Services Act framework in force **13 Oct 2026**; Rules s.54 (licensee name), s.55 (advertising), s.56 (no false/misleading ads). BCFSA guideline reportedly requires the full registered brokerage name, "personal mortgage corporation" spelled out, no "PMC" (UNVERIFIED in detail). **Re-check BC client kits.**
- **Alberta (RECA):** brokerage name on all advertising, unabbreviated (2016 guidelines); AI content must still represent accurately (UNVERIFIED).
- **Québec (OACIQ, real estate):** AI images in ads need a visible "image generated by AI" statement: the only explicit Canadian AI-image disclosure rule found.
- **AI people:** an AI "client" with a story is a fabricated testimonial; an AI likeness of the broker misrepresents who the consumer deals with. Rule: no photoreal AI people in client posts.

## 5. What performs for "explain money" accounts in 2026
- Socialinsider (67.5M posts, Q3 2026): carousels 0.50%, Reels 0.48%, single images 0.35% engagement by followers. Single images fell from 0.45% in 2024. Carousels lead on saves.
- Fintech direction: Robinhood's editorial object photos as metaphors; Mercury's cinematic, muted photography; Wealthsimple's real photography + classic type, later 3D/illustration. Roundups describe a move away from flat illustration and gradients toward editorial photography, custom 3D and deeper palettes.
- Trend reports: tactile texture, collage/"distorted cut", candid grainy photography, magazine/zine layouts, oversized type.
- For the agency: an object-metaphor photo or tactile 3D plate + oversized live type in an editorial grid; second direction: collage of cut-out objects on paper texture.

## Recommended pipeline stages (from the evidence)
1. Brief → art-direction JSON (metaphor, object, medium, crop, light, palette hex, banned tells) from a per-client style file.
2. Batch allocation: a unique metaphor × composition × medium × accent cell per client per week, logged.
3. Layout first: the renderer fixes type blocks, licence line and safe zones, and exports the empty-zone boxes.
4. Plate generation: 4–8 per post (2 on ChatGPT Plus), with the empty zone in the prompt, client style references, "no text, no people".
5. Hard filters: OCR finds no text; calm type area; pHash + SSCD (≥ 0.75 = block) + DINOv2/CLIP (calibrated) against the batch and the last 90 days.
6. Judging: aesthetic pre-filter → pairwise VLM tournament with a checklist (positions swapped) → top 2–3 to a human.
7. Finish: cut-out if needed → LUT/LAB colour transfer → grain → upscale only if under 2× target.
8. Composite in HTML: live type, provincial compliance, contrast on real pixels, final duplicate check.
9. Provenance: our own C2PA/IPTC manifest; store model, prompt and session in the job; flag "AI info recommended"; never strip metadata to dodge a label.
10. Library: keep plate and final hashes/embeddings for future checks.

## Sources (accessed 2 Dec 2026 unless noted)
- Instagram originality (30 Apr 2026): https://creators.instagram.com/blog/rewarding-original-creators-on-instagram · https://www.socialmediatoday.com/news/instagram-updates-algorithm-to-benefit-original-creators/819016/
- Meta labelling: https://about.fb.com/news/2024/04/metas-approach-to-labeling-ai-generated-content-and-manipulated-media/ · https://transparency.meta.com/governance/tracking-impact/labeling-ai-content/
- Instagram Platform changelog: https://developers.facebook.com/documentation/instagram-platform/changelog/
- Meta help, AI in ads (unreadable): https://www.meta.com/help/artificial-intelligence/355108217670024/
- C2PA 2.4: https://spec.c2pa.org/specifications/specifications/2.4/specs/C2PA_Specification.html
- SynthID on X images: https://arxiv.org/pdf/2607.05434
- Competition Bureau synthetic media (17 Sep 2025): https://competition-bureau.canada.ca/sites/default/files/documents/CDRF-Synthetic-media-paper-Sept17-2025--EN--FINAL.pdf
- Competition Bureau AI consultation: https://competition-bureau.canada.ca/en/how-we-foster-competition/education-and-outreach/consultation-artificial-intelligence-and-competition-what-we-heard
- Ad Standards influencer guidelines: https://adstandards.ca/wp-content/uploads/Ad-Standards-Influencer-Marketing-Disclosure-Guidelines-2025-10-08.pdf · Daily Hive: https://dailyhive.com/vancouver/ai-ads-metro-vancouver-legal-standards
- O. Reg. 188/08: https://ca.vlex.com/vid/reg-188-08-mortgage-779368449 · https://www.ontario.ca/laws/regulation/080188
- FSRA MB0055INT: https://www.fsrao.ca/industry/mortgage-brokering/regulatory-framework/guidance-mortgage-brokering/proposed-guidance-use-team-names-mortgage-brokering-sector · AIR sample: https://www.fsrao.ca/media/29896/download
- BC Mortgage Services Rules: https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/110_2025 · BCFSA guideline: https://www.bcfsa.ca/industry-resources/mortgage-broker-resources/msa-landing-page/mortgage-broker-knowledge-base/mortgage-services-regulatory-index/guideline-on-advertising
- RECA: https://www.reca.ca/wp-content/uploads/advertising-guidelines.pdf · OACIQ: https://www.oaciq.com/en/broker/guidelines/guideline-representation-solicitation-promotion-and-advertising/advertising/
- Adobe Firefly Custom Models: https://news.adobe.com/news/2025/03/adobe-firefly-services-custom-models-unlock-on-brand-content-production
- Klarna: https://www.marketingdive.com/news/klarna-gen-ai-openai-cut-marketing-spend-efficiency/717332/
- BFL: https://docs.bfl.ml/release-notes · https://docs.bfl.ai/guides/prompting_guide_flux2 · https://bfl.ai/blog/24-11-21-tools · VentureBeat on Klein: https://venturebeat.com/technology/black-forest-labs-opens-flux-3-image-klein-weights-with-free-commercial-use-limited-to-smaller-businesses
- Recraft styles: https://www.recraft.ai/docs/api-reference/styles
- Qwen-Image-Layered: https://github.com/QwenLM/Qwen-Image-Layered
- ad_template: https://github.com/vxkram/ad_template
- BiRefNet vs rembg: https://dev.to/om_prakash_3311f8a4576605/birefnet-vs-rembg-vs-u2net-which-background-removal-model-actually-works-in-production-2j70
- simsim: https://github.com/nathanReitinger/simsim · MONET: https://arxiv.org/pdf/2605.21272
- MJ-Bench: https://arxiv.org/pdf/2407.04842 · MM-JudgeBias: https://aclanthology.org/2026.acl-long.1162/
- Reward steering: https://arxiv.org/html/2604.07427 · faces bias: https://arxiv.org/pdf/2610.28195 · HPSv3: https://arxiv.org/html/2508.03789v1
- NielsenIQ: https://www.marketingdive.com/news/consumer-perceptions-generative-ai-in-marketing-openai-sora/735761/
- Socialinsider: https://www.socialinsider.io/social-media-benchmarks/instagram
- Trends: https://www.adobe.com/express/learn/blog/design-trends-2026 · https://www.vistaprint.com/hub/graphic-design-trends · https://creativemarket.com/trends/
- Fintech identity: https://www.rebrand.gallery/industries/fintech · https://www.stripedhorse.com/blog/best-financial-website-designs · https://www.wealthsimple.com/en-ca/magazine/new-wealthsimple-15
- Instagram 3:4 grid: https://www.engadget.com/social-media/instagrams-experimental-profile-grid-has-rectangular-images-instead-of-squares-160007086.html
