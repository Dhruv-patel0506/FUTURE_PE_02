# FUTURE_PE_02 — UGC Ad Prompt System

Built a prompt system that generates high-converting UGC ad content, the same way real content marketing agencies work.

**AI-powered UGC ad scripts for any local business or D2C brand**

A reusable, agency-style prompt pipeline that turns a **brand brief** into scroll-stopping UGC ad hooks, shootable scripts, platform cuts, CTAs and captions — with a built-in truth/compliance check so nothing is invented.

**Demo client:** [The Shvet Salon](https://shvetsalon.com/) — hair colour, styling, bridal makeup, men's grooming and academy, Nizampura, Vadodara.
**Deliverable:** a ready-to-send **UGC Ad Content Pack** in [`outputs/shvet-salon/`](outputs/shvet-salon/).

> Portfolio/spec work for the Future Interns task. Not commissioned by or affiliated with The Shvet Salon. All brand facts come from the salon's public website and are audited in [`brands/shvet-salon/facts_ledger.md`](brands/shvet-salon/facts_ledger.md).

---
## The pipeline
```
brand_brief.md
   │
   ▼
00 System prompt  ─ rules: authentic, truth-only, one idea, hook in 3s
   │
01 Strategy    → audience × pain × angle map (7 angles)
02 Hooks       → 6+ hooks per angle (10 archetypes)
03 Script      → timestamped table: visual | spoken | overlay + CTA
04 Platform    → Reel / Meta ad / YouTube Short cuts
05 CTA+Caption → CTAs, captions, hashtags, pinned comment, DM openers
06 QA          → truth, authenticity, length, compliance audit
```

## Proof of work: finished videos + case study
- **2 finished Reels** (1080×1920) built from the salon's real published client results and credentials, rendered by the open renderer in [`video/`](video/) (JSON scene spec → MP4 in ~2 min). Portfolio and salon-ready cuts for each.
- **Case study** ([`case_study/index.html`](case_study/index.html)): client, problem, audit, strategy, embedded videos, copy-paste captions, claim-by-claim proof, a performance table left honestly *pending* until the reels run, and next steps.
- Media files (client photos, MP4s, PDF) are git-ignored because they belong to the salon; regenerate with `video/fetch_assets.sh`, `video/prep_assets.py` and `node video/render.mjs`.

## What's in the Content Pack (Shvet Salon)
| File | Contents |
|---|---|
| [`01_angle_map.md`](outputs/shvet-salon/01_angle_map.md) | 7 angles, personas, frameworks, funnel stage, ranking |
| [`02_hooks.md`](outputs/shvet-salon/02_hooks.md) | **42 hooks** (spoken line, text overlay, opening visual) + A/B test picks |
| [`03_scripts.md`](outputs/shvet-salon/03_scripts.md) | **7 full UGC scripts** (15–30s) with shot tables, sound, b-roll, no-salon fallbacks |
| [`04_platform_versions.md`](outputs/shvet-salon/04_platform_versions.md) | IG Reel, Meta Ad and YouTube Short versions of the 2 hero scripts |
| [`05_ctas_captions.md`](outputs/shvet-salon/05_ctas_captions.md) | CTA bank, captions for all 7 scripts, hashtags, reply & DM templates |
| [`06_qa_report.md`](outputs/shvet-salon/06_qa_report.md) | QA/compliance audit + owner clarification list |
| [`07_client_ugc_brief.md`](outputs/shvet-salon/07_client_ugc_brief.md) | Interview kit to collect **real** client testimonials |

## Key features
- **Authentic UGC tone** — spoken-word rules, no brochure language, one specific detail + one honest friction moment per script.
- **Multiple hooks** — 10 archetypes, written to be A/B tested (swap only the first 3 seconds).
- **Clear conversion intent** — one CTA per ad, mapped to funnel stage (cold/warm/hot) using only real contact methods.
- **Platform-specific** — Reels, Meta ads (safe zones, button CTAs) and Shorts.
- **Truth-first** — no invented prices, offers or reviews; unknowns are listed as "ASSETS NEEDED".
- **Reusable** — swap the brand brief, keep every prompt.

## Reuse for a new brand (10 minutes)
1. Copy `brands/_template/` → `brands/<new-brand>/` and fill `brand_brief.md` from the brand's real site/Instagram.
2. Paste `prompts/00_system_master.md` as the system prompt in your LLM.
3. Render and run each stage, feeding output forward:
   ```bash
   python tools/render_prompt.py prompts/01_strategy_angles.md --brand brands/<new-brand>/brand_brief.md
   python tools/render_prompt.py prompts/02_hook_generator.md  --brand brands/<new-brand>/brand_brief.md \
       --var ANGLE="<one row from step 01>" --var N_HOOKS=10
   ```
4. Finish with `06_qa_checklist.md`, and save results in `outputs/<new-brand>/`.

## Repo map
```
prompts/        00–06 reusable prompt templates
frameworks/     ad frameworks + hook archetypes
brands/         _template/ and shvet-salon/ (brief + facts ledger)
outputs/        generated content packs
video/          reel renderer + JSON specs for the 2 Reels
case_study/     shareable case-study page (index.html)
tools/          render_prompt.py — fills a prompt template with a brand brief (no API keys)
docs/           POSTING_GUIDE.md — how the 2 trial reels are posted
```

## Social sharing
Two trial Reels from this pack (S1 and S2) are meant to be posted on the **DS Conquest** Instagram account, tagging **@future_interns**. See [`docs/POSTING_GUIDE.md`](docs/POSTING_GUIDE.md).

## Tools for producing the videos
[CapCut](https://www.capcut.com) · [Runway](https://runwayml.com) · [Pika](https://pika.art)
