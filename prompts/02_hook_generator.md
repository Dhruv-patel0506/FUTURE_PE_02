# 02 — Hook Generator

**Purpose:** many scroll-stopping first-3-seconds per angle, for A/B testing.

**Inputs:** `{{BRAND_BRIEF}}`, `{{ANGLE}}` (one row from 01 output), `{{N_HOOKS}}` (default 10)

```
TASK
Generate {{N_HOOKS}} hooks for the ANGLE below. Each hook = the first ~3 seconds.

Use a MIX of these archetypes (label each): Callout, Pain statement, Confession,
Curiosity gap, Myth flip, Result-first, Social proof, Question, Pattern interrupt,
Price/Value reveal (only if a real price exists in the brief).

For each hook output a table row:
| # | Archetype | SPOKEN LINE (≤12 words) | TEXT OVERLAY (≤7 words) | OPENING VISUAL | Why it stops the scroll |

Rules:
- Spoken line must sound like a real person, not a slogan.
- Never start with "Hey guys", "Hi everyone", the brand name, or "Are you tired of".
- Each hook must work as a standalone — different words, not rewordings of each other.
- Include 2 "no-voice" hooks that rely purely on visual + text overlay.
- End with: TOP 3 PICKS to test first, and the hypothesis each one tests
  (e.g. "pain-led vs. result-led").

BRAND BRIEF
{{BRAND_BRIEF}}

ANGLE
{{ANGLE}}
```
