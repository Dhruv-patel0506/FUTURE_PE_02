#!/usr/bin/env python3
"""Render a prompt template with a brand brief, ready to paste into any LLM.

Usage:
  python tools/render_prompt.py prompts/02_hook_generator.md \
      --brand brands/shvet-salon/brand_brief.md \
      --var ANGLE="A1 Planned Wrong ..." --var N_HOOKS=10

Reads the first fenced code block (```...```) from the template — that is the prompt
body — and substitutes {{PLACEHOLDERS}}. `{{BRAND_BRIEF}}` is filled from --brand.
Any placeholder you do not supply is left visible and reported on stderr.
No network access, no API keys: it only prints text.
"""
import argparse
import re
import sys
from pathlib import Path


def extract_prompt(text: str) -> str:
    m = re.search(r"```(?:[a-z]*)\n(.*?)```", text, re.S)
    return m.group(1).strip() if m else text.strip()


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("template", help="path to a prompts/*.md template")
    ap.add_argument("--brand", help="path to brand_brief.md (fills {{BRAND_BRIEF}})")
    ap.add_argument("--var", action="append", default=[], help="KEY=VALUE (repeatable)")
    args = ap.parse_args()

    prompt = extract_prompt(Path(args.template).read_text(encoding="utf-8"))
    values = {}
    if args.brand:
        values["BRAND_BRIEF"] = Path(args.brand).read_text(encoding="utf-8").strip()
    for item in args.var:
        if "=" not in item:
            ap.error(f"--var needs KEY=VALUE, got: {item}")
        k, v = item.split("=", 1)
        values[k.strip()] = v

    for k, v in values.items():
        prompt = prompt.replace("{{" + k + "}}", v)

    left = sorted(set(re.findall(r"\{\{([A-Z_]+)\}\}", prompt)))
    if left:
        print("Unfilled placeholders: " + ", ".join(left), file=sys.stderr)
    print(prompt)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
