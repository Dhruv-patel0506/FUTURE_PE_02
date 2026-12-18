# FUTURE_PE_02 — UGC Ad Prompt System

Built a prompt system that generates high-converting UGC ad content, the same way real content marketing agencies work.

**Demo client:** [The Shvet Salon](https://shvetsalon.com/) (hair colour, bridal makeup, grooming and academy · Nizampura, Vadodara)

<p align="center">
  <a href="docs/media/how_it_works.mp4"><img src="docs/media/how_it_works.gif" alt="How we made a UGC reel with prompts, step by step (42-second reel)" width="300"></a><br>
  <sub>▶ <a href="docs/media/how_it_works.mp4"><b>Watch the 42-second how-it-works reel</b></a> — the 6 steps below, in video form.</sub>
</p>

## Example outputs — the two finished Reels

Both Reels were built with this repo's prompts and renderer from the salon's own published results and credentials, and are live on Instagram `@ds.conquest` (tagging @future_interns).

<table align="center">
<tr>
<td align="center" width="50%">
<a href="examples/reel1_real_shades.mp4"><img src="examples/reel1_real_shades.gif" alt="Reel 1: Same salon. Different people. Different shades." width="240"></a><br>
<b>Reel 1 — "Same salon. Different people. Different shades."</b><br>
Real shade results · 25 s<br>
<a href="examples/reel1_real_shades.mp4">MP4</a> · <a href="https://www.instagram.com/reel/DhE3BVphIMI/">Live on Instagram</a>
</td>
<td align="center" width="50%">
<a href="examples/reel2_educator.mp4"><img src="examples/reel2_educator.gif" alt="Reel 2: Who's behind these results?" width="240"></a><br>
<b>Reel 2 — "Who's behind these results?"</b><br>
Founder credentials · 28 s<br>
<a href="examples/reel2_educator.mp4">MP4</a> · <a href="https://www.instagram.com/reel/DhE3N2Ev5fC/">Live on Instagram</a>
</td>
</tr>
</table>

Each Reel is built from the facts in [`facts_ledger.md`](brands/shvet-salon/facts_ledger.md) and the hooks and scripts in [`outputs/shvet-salon/`](outputs/shvet-salon/). The scene specs are in [`video/reels/`](video/reels/). Previews above are shortened GIFs; the MP4s are the full Reels.

> The photos in these Reels are the salon's own published images. They are shown here as portfolio work, and the salon has not confirmed approval for this use. If it asks, they will be taken down.

---

> Portfolio/spec work for the Future Interns task. Not commissioned by or affiliated with The Shvet Salon. Every brand fact comes from the salon's public website and is audited in [`brands/shvet-salon/facts_ledger.md`](brands/shvet-salon/facts_ledger.md).

---

## At a glance

| | |
|---|---|
| **Problem** | Great salon work, but no scroll-stopping short-form ads: people fear bad colour ("will this suit me?"), and can't tell a great colourist from an average one. |
| **System** | 9 reusable prompts: (interview) → brief → strategy → hooks → script → platform → captions → QA, plus a repurpose-real-UGC prompt |
| **Output for the salon** | 7 angles · **42 hooks** · **7 UGC scripts** · IG / Meta / Shorts versions · captions & CTAs · **2 finished Reels** · case study |
| **Rule that matters** | **Truth-first:** no invented prices, offers or reviews. Unknowns are listed as "needed". |
| **Reusable?** | Yes. Swap the brand brief, rerun the same prompts. |

**Quick links:** [Content pack](outputs/shvet-salon/) · [Scripts](outputs/shvet-salon/03_scripts.md) · [Hooks](outputs/shvet-salon/02_hooks.md) · [Captions](outputs/shvet-salon/05_ctas_captions.md) · [QA report](outputs/shvet-salon/06_qa_report.md) · [Reel renderer](video/) · [Case-study source](case_study/index.html) · [Posting guide](docs/POSTING_GUIDE.md)

---

## Submission requirements checklist

| Requirement from the brief | Where it is |
|---|---|
| Multiple **hooks** | [42 hooks](outputs/shvet-salon/02_hooks.md) across 7 angles |
| **Ad scripts** (authentic UGC tone) | [7 scripts](outputs/shvet-salon/03_scripts.md), 15–30 s, shot tables + fallbacks |
| Clear **CTAs** | [CTA bank](outputs/shvet-salon/05_ctas_captions.md), one CTA per script |
| Optional **captions** | [Captions, hashtags, replies, DMs](outputs/shvet-salon/05_ctas_captions.md) |
| **Platform-specific** content | [Reel / Meta ad / YouTube Short](outputs/shvet-salon/04_platform_versions.md) |
| **Reusable prompt structure** | [Prompts 00–08](prompts/) + [usage guide](prompts/README.md) (website, fresh start, other people's UGC) |
| Public repo: structured prompts, generated outputs, documentation | this repo: `prompts/`, `outputs/`, `README.md`, [`docs/`](docs/) |
| Tools (CapCut / Runway / Pika) | [Software table](#which-software-what-we-used-and-what-you-can-try): what was and wasn't used, stated honestly |
| **Instagram posts** tagging @future_interns | [Reel 1](https://www.instagram.com/reel/DhE3BVphIMI/) · [Reel 2](https://www.instagram.com/reel/DhE3N2Ev5fC/) on `@ds.conquest`, Reels only |
| Explain product and problem solved | Instagram captions + [case study](case_study/index.html) + [At a glance](#at-a-glance) |
| LinkedIn share with experience and proof | [LinkedIn post](https://www.linkedin.com/feed/update/urn:li:ugcPost:7539542760719155201/) |

---

## Make a UGC reel in 6 steps (copy this workflow)

Each step shows **the prompt to paste**, a **real output from this project**, and **where it is saved**. Run them in order and paste each answer into the next prompt. Use any capable chat AI (this project used Claude). Start every chat by pasting [`prompts/00_system_master.md`](prompts/00_system_master.md) as the system prompt.

### Step 1 — Start with real facts (the brand brief)
Copy [`brands/_template/`](brands/_template/brand_brief.md) to `brands/<your-brand>/` and fill it **only from the brand's real website or Instagram**. Write `UNKNOWN` for anything you can't verify (prices, reviews, offers).

```md
## 2. Offer
- Hero services: hair colour, styling, bridal & occasion makeup, men's hair & beard, academy
- Prices: UNKNOWN            ← so the ads never mention a price
- Current offer: UNKNOWN
- Primary conversion action: Request Appointment form on shvetsalon.com
```
**Result:** [`brand_brief.md`](brands/shvet-salon/brand_brief.md) + a [facts ledger](brands/shvet-salon/facts_ledger.md) (17 verified claims, each with its source).

### Step 2 — Map the angles · [`prompts/01_strategy_angles.md`](prompts/01_strategy_angles.md)
```text
TASK: Read the BRAND BRIEF. Produce an ANGLE MAP of 6–8 distinct ad angles. For each:
persona, core pain (in their words), desired after-state, objection, hero service,
best framework (PAS / Before→After / Story / Myth-Buster / Social Proof / Offer-Led),
funnel stage (Cold/Warm/Hot), proof available, filmability 1–5.
Cover at least 2 cold, 2 warm, 1 hot. BRAND BRIEF: {{BRAND_BRIEF}}
```
**Real output** ([`01_angle_map.md`](outputs/shvet-salon/01_angle_map.md)): `A4 · "Pinterest ≠ You" · colour-curious women 20–35 · pain: "Will this shade even suit me?" · Myth-Buster · Cold`

### Step 3 — Write the hooks · [`prompts/02_hook_generator.md`](prompts/02_hook_generator.md)
```text
Generate 10 hooks for the ANGLE below (the first ~3 seconds). Mix archetypes: Callout, Pain,
Confession, Curiosity gap, Myth flip, Result-first, Social proof, Question, Pattern interrupt.
Spoken line ≤ 12 words, overlay ≤ 7 words. Never start with "Hey guys", the brand name or
"Are you tired of". Include 2 no-voice hooks. End with TOP 3 PICKS and the test each proves.
```
**Real output** ([`02_hooks.md`](outputs/shvet-salon/02_hooks.md)):

| # | Archetype | Spoken | Overlay |
|---|---|---|---|
| A4-1 | Myth flip | "That Pinterest hair colour won't look the same on you." | `Pinterest ≠ your skin tone` |
| A4-6 | Pattern interrupt | *(no voice)* | `Same shade. 3 skin tones.` |

### Step 4 — Script the reel · [`prompts/03_script_generator.md`](prompts/03_script_generator.md)
```text
Write ONE UGC ad script. Framework: Myth-Buster · Length: 26s · Speaker: creator POV.
Use this hook verbatim: "That Pinterest hair colour won't look the same on you."
Output a table: TIME | VISUAL (phone-shootable) | SPOKEN LINE | TEXT OVERLAY, then CTA,
sound, b-roll list, facts used, and ASSETS/FACTS NEEDED. Exactly ONE CTA. ~2.5 words/second.
```
**Real output** ([`03_scripts.md`](outputs/shvet-salon/03_scripts.md), script S4):

| TIME | VISUAL | SPOKEN | OVERLAY |
|---|---|---|---|
| 0–3s | Scroll a saved-reels folder, stop on one | "That Pinterest hair colour won't look the same on you." | `Pinterest ≠ your skin tone` |
| 3–9s | Same swatch on 3 different hands | "Same shade, different skin tone, completely different result." | `Same shade. 3 skin tones.` |

*Bonus prompts:* [`04_platform_adapter.md`](prompts/04_platform_adapter.md) re-cuts the script for Reel / Meta ad / Shorts · [`05_cta_caption_generator.md`](prompts/05_cta_caption_generator.md) writes CTAs, captions, hashtags and DM replies.

### Step 5 — Audit every claim · [`prompts/06_qa_checklist.md`](prompts/06_qa_checklist.md)
```text
Act as a skeptical creative director + compliance reviewer. Audit the CONTENT PACK against the
BRAND BRIEF. Flag any invented price, offer, award or review, brochure language, weak hooks,
bad word counts and platform mistakes. Output | Item | Pass/Fail | Issue | Fixed version |.
```
**Real output:** [`06_qa_report.md`](outputs/shvet-salon/06_qa_report.md) — word counts re-checked against the runtimes, first-person lines restricted to real clients, credentials flagged for proof.

### Step 6 — Build the video (pick a tool, see next section)
Turn the script's table into a video. The table columns map straight to the editor: **TIME** = clip length, **VISUAL** = the clip, **OVERLAY** = on-screen text, **SPOKEN** = voiceover or captions.

---

## Which software? What we used and what you can try

| Tool | Role in the workflow | Used for this project's files? |
|---|---|---|
| **Claude** (any chat AI works) | Runs prompts 00–08: interview, strategy, hooks, scripts, QA | ✅ Yes, for every pack file |
| **Open renderer** (Playwright + ffmpeg, in [`video/`](video/)) | Turns a JSON scene spec + the brand's own photos into a 1080×1920 MP4 in ~2 min | ✅ Yes, for both salon Reels and the how-it-works reel |
| **[CapCut](https://www.capcut.com)** | Manual edit: cuts, captions, overlays, audio | ⬜ Not used for these files. Recipe below |
| **[Runway](https://runwayml.com)** | AI text-to-video / image-to-video b-roll | ⬜ Not used. Needs your own Runway account. Prompts below |
| **[Pika](https://pika.art)** | AI b-roll and effects | ⬜ Not used. Prompts below |

> We're listing CapCut, Runway and Pika as the recommended routes from the task brief, but only the first two rows were actually run here. Their recipes use the tools' standard features and haven't been tested end to end by us.

### Route A — Our renderer (what we ran; fastest, fully repeatable)
```bash
bash video/fetch_assets.sh && python3 video/prep_assets.py   # pulls the brand's own images (one time)
cd video
node render.mjs reels/reel1_real_shades.json out/reel1.mp4    # ~2 min per reel
```
Edit the text and timings in the JSON (`*word*` = gold accent), re-render, done. See [`video/README.md`](video/README.md).

```json
{ "type": "shade", "start": 5.6, "dur": 1.5, "img": "g3", "label": "Teddy Bronde" }
```

### Route B — CapCut (manual edit, best for filmed footage)
1. New project → ratio **9:16**.
2. Import your filmed clips (or the brand's approved photos). Drop them on the timeline by the script's **TIME** column.
3. **Text** → add each **OVERLAY** line; keep text out of the top ~14% and bottom ~35% (Instagram's UI covers it).
4. **Captions → Auto captions** for the **SPOKEN** line, then restyle (bold, 2 lines max).
5. Add a CTA end card from the script's final row, then a licensed track.
6. Export **1080p · 30 fps** and upload as a Reel.

### Route C — Runway or Pika (AI b-roll to fill gaps)
Use AI clips only for **atmosphere shots** (hair swish, swatches, mirror, flat-lays). Never to fake a client's result or a testimonial. Label AI footage when you post.

```text
Runway / Pika prompt (9:16 vertical, 5 s):
"Close-up of glossy chestnut-brown wavy hair swinging slowly, soft window light, blurred
salon interior, shallow depth of field, slow push-in, no text, no logos."

"Hand fanning a ring of hair-colour swatches against skin, soft daylight, macro,
shallow depth of field, vertical."
```
Drop the clips into CapCut (Route B) at the matching **TIME** rows.

---

## The pipeline

```
[07 interview, if no brief] ─▶ brand_brief.md ─▶ 01 Strategy ─▶ 02 Hooks ─▶ 03 Script ─▶ 04 Platform ─▶ 05 CTA + Caption ─▶ 06 QA ─▶ video
     (facts)       (7 angles)    (42 hooks)   (7 scripts)   (Reel/Ad/Short)  (captions, DMs)   (truth)   (CapCut / Runway / Pika / renderer)
```

## What's in the content pack (Shvet Salon)

| File | Contents |
|---|---|
| [`01_angle_map.md`](outputs/shvet-salon/01_angle_map.md) | 7 angles, personas, frameworks, funnel stage, ranking |
| [`02_hooks.md`](outputs/shvet-salon/02_hooks.md) | **42 hooks** (spoken line, overlay, opening visual) + A/B test picks |
| [`03_scripts.md`](outputs/shvet-salon/03_scripts.md) | **7 UGC scripts** (15–30 s) with shot tables, sound, b-roll, no-salon fallbacks |
| [`04_platform_versions.md`](outputs/shvet-salon/04_platform_versions.md) | IG Reel, Meta Ad and YouTube Short versions |
| [`05_ctas_captions.md`](outputs/shvet-salon/05_ctas_captions.md) | CTA bank, captions, hashtags, reply and DM templates |
| [`06_qa_report.md`](outputs/shvet-salon/06_qa_report.md) | Claim-by-claim audit + owner clarification list |
| [`07_client_ugc_brief.md`](outputs/shvet-salon/07_client_ugc_brief.md) | Interview kit to collect **real** client testimonials |

**Finished videos and case study:** two Reels built from the salon's own published results and credentials (portfolio and salon-ready cuts) plus a case study ([`case_study/index.html`](case_study/index.html)). The two portfolio Reels are in [`examples/`](examples/). The salon-branded cuts, source photos and the case-study PDF stay out of the repo; regenerate them locally with the commands in Route A. Live performance numbers are marked *pending* in the case study until the Reels have gathered data.

## Reuse for a new brand (10 minutes)
> Full guide, including **starting from nothing** (prompt 07) and **turning other people's real UGC into ads** (prompt 08): [`prompts/README.md`](prompts/README.md).

1. Copy `brands/_template/` → `brands/<new-brand>/` and fill the brief from the brand's real site.
2. Render any prompt with your brief filled in (no API keys needed):
   ```bash
   python tools/render_prompt.py prompts/02_hook_generator.md --brand brands/<new-brand>/brand_brief.md \
       --var ANGLE="<one row from step 2>" --var N_HOOKS=10
   ```
3. Paste the result into your AI chat, then feed each output into the next prompt.
4. Finish with the QA prompt, build the video (Routes A–C), save results in `outputs/<new-brand>/`.

## Repo map
```
prompts/      00–08 reusable prompt templates + README (how to use them, 3 paths)
examples/     the two finished Reels (MP4 + GIF preview)
frameworks/   ad frameworks + 10 hook archetypes
brands/       _template/ and shvet-salon/ (brief + facts ledger)
outputs/      generated content packs
video/        reel renderer + JSON specs (2 salon Reels + the how-it-works reel)
case_study/   shareable case-study page (index.html)
docs/         POSTING_GUIDE.md and media/how_it_works.mp4
tools/        render_prompt.py: fills a prompt with a brand brief
```

## Social sharing — live posts
| Platform | Post |
|---|---|
| Instagram `@ds.conquest` | [Reel 1: "Same salon. Different people. Different shades."](https://www.instagram.com/reel/DhE3BVphIMI/) · [Reel 2: "Who's behind these results?"](https://www.instagram.com/reel/DhE3N2Ev5fC/) |
| LinkedIn (Dhruv Patel) | Full write-up with the 42-second how-it-works reel, the 6-step workflow, lessons learned and proof links |

Both Reels tag **@future_interns**, explain the product and the problem, and are labelled as portfolio/spec concepts. They were published as Reels-only posts (not to the feed). Posting notes: [`docs/POSTING_GUIDE.md`](docs/POSTING_GUIDE.md).

## Credits
Fonts: Playfair Display and Montserrat (SIL OFL, see `video/fonts/`). Tools: [CapCut](https://www.capcut.com) · [Runway](https://runwayml.com) · [Pika](https://pika.art).
