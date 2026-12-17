# 06 — QA & Compliance Report
*Run against `prompts/06_qa_checklist.md`. Auditor mode: skeptical creative director.*

| # | Check | Result | Notes / fixes applied |
|---|---|---|---|
| 1 | **Truth** — every claim traceable to brief | ✅ Pass | All claims map to `facts_ledger.md` F1–F17. G1–G3 are general-knowledge and flagged for owner verification. No prices, offers, reviews, or "best" claims. |
| 2 | **Authenticity** — no brochure language | ✅ Pass | Removed "premium", "elevate", "transform". Spoken lines are contractions/fragments. |
| 3 | **Hook ≤3s, sound-off ready** | ✅ Pass | Every hook has an overlay; none starts with a greeting or brand name. |
| 4 | **Length vs runtime** | ✅ Pass | Counted from the script tables: S1 53 words/25s · S2 71/30s · S3 54/25s · S4 54/26s · S5 47/22s · S6 53/28s · S7 29/15s (all ≤ 2.5 words/sec, leaving room for pauses and overlays) |
| 5 | **Single CTA, real contact method** | ✅ Pass | All CTAs = shvetsalon.com appointment request (or DM keyword). WhatsApp not used (unconfirmed). |
| 6 | **Platform fit** | ✅ Pass | Safe zones, button CTAs, link mechanics documented in `04_platform_versions.md`. |
| 7 | **Compliance** | ⚠️ Conditional | (a) First-person confession hooks (A1-2, A1-3, A2-3, A4-4, A5-3, A7-6) are for a **real client/creator speaking about their own real experience** only. (b) Credentials like "Pan-India Best Technical Educator L'Oréal" not used in scripts until proof is provided. (c) Before/after images require consent and salon permission. |
| 8 | **Variety** | ✅ Pass | 7 angles differ by persona, pain, service, funnel stage; 42 hooks use 9 archetypes. |
| 9 | **Production feasibility** | ✅ Pass | All scripts shootable on a phone <2h; each has a no-salon-access fallback. |

## Risk summary
1. **Credential claims** (L'Oréal educator, 22K+ students) come from the salon's own site → ask owner for a certificate/screenshot before running as *paid* ads.
2. **G1–G3** colour-science statements are mainstream but should be sanity-checked by Shveta for wording.
3. **Spec status**: if this is portfolio work (not commissioned), disclose it ("concept ad") when posting — see `docs/POSTING_GUIDE.md`.

## Owner clarifications to request
Brand name spelling · phone/WhatsApp number · price ranges or "from" prices · current offers · opening hours · permission to use gallery photos · 2–3 real client reviews (use `07_client_ugc_brief.md`).
