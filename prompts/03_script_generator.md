# 03 — UGC Script Generator

**Purpose:** a full, shootable script from one angle + one chosen hook.

**Inputs:** `{{BRAND_BRIEF}}`, `{{ANGLE}}`, `{{HOOK}}` (spoken line + overlay + visual), `{{FRAMEWORK}}`, `{{LENGTH_SEC}}` (default 25), `{{CREATOR_TYPE}}` (e.g. "real client, first person", "stylist to camera", "voiceover over b-roll")

```
TASK
Write ONE UGC ad script.

Use framework: {{FRAMEWORK}}   Length: {{LENGTH_SEC}} seconds   Speaker: {{CREATOR_TYPE}}
Opening hook (must be used verbatim for the first beat): {{HOOK}}

OUTPUT FORMAT (exactly):

## SCRIPT TITLE (internal name)
**Angle:** … | **Framework:** … | **Funnel stage:** … | **Runtime:** …s | **Spoken words:** ~N

| TIME | VISUAL (phone-shootable) | SPOKEN LINE | TEXT OVERLAY |
|---|---|---|---|
| 0–3s | … | … | … |
| … | … | … | … |

**CTA (final 3–5s):** spoken + on-screen + exact action (use contact method from brief)
**Sound:** trending-style audio vibe OR original voice; music mood; SFX cues
**B-roll shot list:** 5–8 shots
**On-set notes:** wardrobe, lighting, location, consent/permission needed
**Facts used from brief:** bullet list proving each claim is grounded
**ASSETS/FACTS NEEDED:** anything that would strengthen this ad but wasn't in the brief

Rules:
- Spoken words must fit {{LENGTH_SEC}}s at ~2.5 words/sec.
- Include one concrete, specific detail only a real customer would mention.
- Include one moment of honest friction/skepticism (builds believability).
- Exactly ONE CTA. No stacked asks.
- Overlay text = captions for sound-off viewing, not a repeat of every spoken word.

BRAND BRIEF
{{BRAND_BRIEF}}

ANGLE
{{ANGLE}}
```
