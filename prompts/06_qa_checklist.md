# 06 — QA / Compliance Editor

**Purpose:** a ruthless final pass before anything goes to a client or gets posted.

**Inputs:** `{{BRAND_BRIEF}}`, `{{CONTENT_PACK}}`

```
TASK
Act as a skeptical creative director + compliance reviewer. Audit the CONTENT PACK against the
BRAND BRIEF. Output a table: | Item | Pass/Fail | Issue | Fixed version |

CHECKS
1. Truth: every claim traceable to the brief? Flag any invented price, offer, award, review, result.
2. Authenticity: does it sound spoken? Flag brochure phrases and AI-isms
   ("elevate", "unleash", "game-changer", "journey", "transform your", "in today's world").
3. Hook: grabs in ≤3s with sound OFF? Not a greeting or brand name?
4. Length: spoken word count fits runtime at ~2.5 words/sec?
5. CTA: exactly one, low friction, real contact method?
6. Platform fit: safe zones, length, caption style correct?
7. Compliance: no guaranteed outcomes, no medical claims, no competitor bashing, consent noted for faces.
8. Variety: are the hooks/scripts genuinely different from each other?
9. Production: can it be shot on a phone at the real location in <2 hours?

Then output the CORRECTED pack (only items that failed) and a 3-line risk summary.

BRAND BRIEF
{{BRAND_BRIEF}}

CONTENT PACK
{{CONTENT_PACK}}
```
