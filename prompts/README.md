# Prompt Guide — create UGC ad content from scratch, from a website, or from other people's content

Copy-paste prompts that turn **real facts** (or a real customer's own words) into hooks, scripts, captions and video-ready edit plans. They work in any capable chat AI (this project used Claude). No code or API keys needed.

> Golden rule: **the AI may only use facts you give it.** Anything unknown stays `UNKNOWN`, so no invented prices, reviews or results end up in an ad.

---

## 1. Pick your path (30 seconds)

| You have… | Path | Start at | Typical time |
|---|---|---|---|
| A brand with a **website / Instagram** I can read | **A — From a website** | Fill `brands/_template/brand_brief.md` → prompt `01` | ~45 min |
| **Nothing written down** (new brand, offline shop, a friend's business) | **B — Fresh start** | Prompt `07` (AI interviews the owner) → `01` | ~60 min |
| **A real customer's video, voice note or review** to turn into an ad | **C — Repurpose real UGC** | Prompt `08` → `04` → `05` → `06` | ~30 min |

All paths end with the same QA prompt (`06`) and then a video tool (see the [main README](../README.md#which-software-what-we-used-and-what-you-can-try)).

---

## 2. Setup (once per chat)

1. Open a new chat with your AI.
2. Paste [`00_system_master.md`](00_system_master.md) (the code block) as the **first message / system prompt**. It sets the rules: authentic tone, truth-only, one idea per ad, hook in 3 seconds.
3. Keep one chat per brand so the AI remembers the brief.

**Faster option (no manual pasting):** fill the placeholders automatically.
```bash
python tools/render_prompt.py prompts/02_hook_generator.md \
    --brand brands/<brand>/brand_brief.md \
    --var ANGLE="<one row from step 01>" --var N_HOOKS=10
```
It prints the finished prompt. Copy it into your chat.

---

## 3. The prompt catalogue

| # | File | What it does | You give it | You get |
|---|---|---|---|---|
| 00 | [`00_system_master.md`](00_system_master.md) | Sets the rules for every task | — | A consistent, truthful AI "agency" |
| 01 | [`01_strategy_angles.md`](01_strategy_angles.md) | Maps audience × pain × angle | `BRAND_BRIEF` | 6–8 angles with persona, framework, funnel stage |
| 02 | [`02_hook_generator.md`](02_hook_generator.md) | Writes scroll-stopping first 3 seconds | `BRAND_BRIEF`, `ANGLE`, `N_HOOKS` | Hooks + overlay + opening visual + top-3 test picks |
| 03 | [`03_script_generator.md`](03_script_generator.md) | Full shootable script | `BRAND_BRIEF`, `ANGLE`, `HOOK`, `FRAMEWORK`, `LENGTH_SEC`, `CREATOR_TYPE` | Timed table: VISUAL / SPOKEN / OVERLAY + CTA + shot list |
| 04 | [`04_platform_adapter.md`](04_platform_adapter.md) | Re-cuts for a platform | `MASTER_SCRIPT`, `PLATFORM` | Reel / Meta ad / YouTube Short versions |
| 05 | [`05_cta_caption_generator.md`](05_cta_caption_generator.md) | CTAs, captions, hashtags, replies | `BRAND_BRIEF`, `SCRIPT`, `PLATFORM`, `FUNNEL_STAGE` | 5 CTAs, 3 captions, hashtags, pinned comment, DM openers |
| 06 | [`06_qa_checklist.md`](06_qa_checklist.md) | Audits every claim | `BRAND_BRIEF`, `CONTENT_PACK` | Pass/fail table + corrected pack |
| **07** | [`07_fresh_brief_interviewer.md`](07_fresh_brief_interviewer.md) | **Builds a brief by interviewing the owner** | `WHAT_I_KNOW` (can be empty) | Brand brief + facts ledger + what to collect next |
| **08** | [`08_repurpose_real_ugc.md`](08_repurpose_real_ugc.md) | **Turns someone's real words into an ad** | `BRAND_BRIEF`, `RAW_UGC`, `CONSENT_STATUS`, `PLATFORM`, `LENGTH_SEC` | Best quotes, edit list, hooks from their own words, consent check |

Frameworks and hook archetypes used by the prompts live in [`../frameworks/ad_frameworks.md`](../frameworks/ad_frameworks.md).

---

## 4. Path A — From a website (what this repo did for The Shvet Salon)

1. **Brief.** Copy `brands/_template/` to `brands/<brand>/`. Fill it **only** from the real site or Instagram. Tag each fact with its source and write `UNKNOWN` for the rest.
2. **Angles (01).** Paste the brief. Choose the 2–3 best angles by `conversion potential × filmability`.
3. **Hooks (02).** Run per angle. Pick the top 3 and note what each tests (e.g. pain-led vs result-led).
4. **Script (03).** One chosen hook → one script. Check word count: about 2.5 spoken words per second.
5. **Platform + captions (04, 05).** Re-cut for each placement, then write captions and CTAs.
6. **QA (06).** Paste the whole pack back in. Apply every fix it lists.
7. **Video.** Build it with CapCut, Runway, Pika or the renderer in [`../video/`](../video/).

*Worked example with real outputs:* [`../outputs/shvet-salon/`](../outputs/shvet-salon/).

## 5. Path B — Fresh start (no brief yet)

1. Gather whatever exists: a name, a link, a voice note, screenshots. It can be tiny.
2. Paste prompt **07** with that in `WHAT_I_KNOW`. Answer the AI's questions in rounds (it asks ≤5 at a time).
3. Save its output as `brands/<brand>/brand_brief.md` and `facts_ledger.md`.
4. Collect the "top 5 things to collect next" (usually: 3 real client reviews, a price range, approved photos).
5. Continue at prompt **01**.

Tip: if the owner is not available, answer from their Instagram bio and posts only and write `UNKNOWN` for the rest.

## 6. Path C — From other people's content (customers, creators)

1. **Get consent first.** A written yes (even a WhatsApp message) for the exact use: organic and/or paid, face and voice, credit or not. Template: [`../outputs/shvet-salon/07_client_ugc_brief.md`](../outputs/shvet-salon/07_client_ugc_brief.md) (interview questions + consent line).
2. **Collect raw material.** Ask the client the 6 interview questions on video, or collect existing reviews/DMs. Get a transcript (CapCut auto-captions or any speech-to-text).
3. Run prompt **08** with the transcript in `RAW_UGC` and the consent in `CONSENT_STATUS`.
4. **Check section 7 ("Removed / not used")**: make sure no meaning was twisted. The client's words stay verbatim.
5. Run `04` → `05` → `06`, then edit in CapCut (the Edit Decision List maps clip by clip).

---

## 7. Placeholder reference

| Placeholder | Meaning | Example |
|---|---|---|
| `{{BRAND_BRIEF}}` | Full text of your brand brief | contents of `brand_brief.md` |
| `{{ANGLE}}` | One row from the angle map | `A4 · Pinterest ≠ You · Cold · Myth-Buster` |
| `{{N_HOOKS}}` | How many hooks | `10` |
| `{{HOOK}}` | The chosen hook (spoken + overlay + visual) | `"That Pinterest hair colour won't look the same on you."` |
| `{{FRAMEWORK}}` | PAS / Before→After / Story / Myth-Buster / Social Proof / Offer-Led | `Myth-Buster` |
| `{{LENGTH_SEC}}` | Target runtime | `25` |
| `{{CREATOR_TYPE}}` | Who speaks | `creator POV` / `real client, first person` |
| `{{MASTER_SCRIPT}}` / `{{SCRIPT}}` | Output of prompt 03 | the script table |
| `{{PLATFORM}}` | Placement | `Instagram Reel` / `Meta ad` / `YouTube Short` |
| `{{FUNNEL_STAGE}}` | Cold / Warm / Hot | `Cold` |
| `{{CONTENT_PACK}}` | Everything to audit | angles + hooks + scripts + captions |
| `{{WHAT_I_KNOW}}` | Starting notes for path B | `Bakery in Pune, Instagram @xyz …` |
| `{{RAW_UGC}}` | Transcript / review text for path C | pasted transcript with timestamps |
| `{{CONSENT_STATUS}}` | Proof the person agreed | `WhatsApp OK 12 Dec, organic + paid` |

---

## 8. Quality bar (what "perfect" means here)

A script is ready only if **every** line is yes:
- [ ] The first spoken line stops the scroll, **and** works with sound off (overlay).
- [ ] It does not open with a greeting or the brand name.
- [ ] It could be said in one breath per line; word count fits the runtime at ~2.5 words/second.
- [ ] One specific, concrete detail a real customer would mention.
- [ ] Every claim is in the facts ledger (or comes verbatim from a consenting customer).
- [ ] **Exactly one** CTA, using a contact method that really exists.
- [ ] No guaranteed results, medical claims, competitor bashing or invented urgency.
- [ ] You can film it with a phone at the real location (or it has a fallback).

## 9. Troubleshooting

| Problem | Fix |
|---|---|
| Output sounds like an advert ("elevate your experience") | Re-paste `00`, then add: "Rewrite in spoken language, contractions, one concrete detail, no brochure words." |
| The AI invents a price or review | Add `Prices: UNKNOWN. Reviews: UNKNOWN.` to the brief, then run `06` to catch and remove it. |
| All hooks sound alike | Ask for "10 hooks, each a different archetype, no shared opening words". |
| Script too long for the runtime | Tell it the word limit: `Max 55 words for 22 seconds`. |
| Customer story got "polished" | Use prompt `08` and verify section 7; quotes must stay verbatim. |
| Chat forgets the brief | Start a new chat, paste `00` + the brief again, continue from the last output. |

## 10. All-in-one prompt (quick draft in a single message)

Use this when you just need a fast first pass. For client work, run the stages separately.

```
[Paste 00_system_master.md rules first]

Using ONLY the BRAND BRIEF below, produce in this order:
1) 5 ad angles (persona, pain, framework, funnel stage).
2) For the best angle: 8 hooks (spoken ≤12 words + overlay ≤7 words).
3) One 25-second script as a table: TIME | VISUAL | SPOKEN | OVERLAY, with ONE CTA.
4) One short and one medium Instagram caption with 5 hashtags.
5) A QA list: every factual claim and where in the brief it comes from. Flag anything not in the brief.
Never invent prices, offers, reviews or results.

BRAND BRIEF:
<paste brief>
```
