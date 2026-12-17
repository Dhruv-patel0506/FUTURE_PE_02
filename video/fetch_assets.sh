#!/usr/bin/env bash
# Downloads the salon's own published images from shvetsalon.com into video/assets/ (kept out of git:
# they belong to the salon). Run once, then `python3 video/prep_assets.py`.
set -euo pipefail
cd "$(dirname "$0")"
RAW=assets/raw; mkdir -p "$RAW"
for f in PerfectU.png ProfilePic.png logo.png; do
  curl -sSL -A "Mozilla/5.0" -o "$RAW/$f" "https://shvetsalon.com/$f"
done
i=0
for n in 004113 004822 004923 004940 005118 005144 005214 005416 005432 005824 010109 010302; do
  i=$((i+1))
  curl -sSL -A "Mozilla/5.0" -o "$RAW/g$i.png" "https://shvetsalon.com/models/Screenshot%202026-06-03%20$n.png"
done
echo "downloaded to $RAW"
