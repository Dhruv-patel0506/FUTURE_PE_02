# Reel renderer

Turns a JSON scene spec + the salon's own published photos into a finished 1080×1920 Reel (H.264 + soft whoosh SFX).

```bash
bash video/fetch_assets.sh && python3 video/prep_assets.py      # one-time: pulls images from shvetsalon.com
cd video
node render.mjs reels/reel1_real_shades.json out/reel1.mp4       # ~2 min
node render.mjs reels/reel1_real_shades.json out/check.png --still 6.0   # preview one frame
```
Needs Node + Playwright, ffmpeg, Python Pillow. Fonts (Playfair Display, Montserrat — SIL OFL) are in `fonts/`.

## Specs
| File | What it is |
|---|---|
| `reels/reel1_real_shades.json` | Reel 1, portfolio cut (credits DS Conquest in the end card) |
| `reels/reel1_real_shades_SALON.json` | Reel 1, salon-ready cut (no third-party credit) |
| `reels/reel2_educator.json` / `_SALON.json` | Reel 2, same two cuts |
| `reels/how_it_works.json` | The 42 s step-by-step tutorial reel used in the main README (no client photos) |

Scene types: `hook`, `text`, `shade`, `stats`, `founder`, `press`, `flash`, `cta`. Edit text/timings in the JSON and re-render. `*word*` marks gold accent text.

## Rights note
Images and credentials are the salon's. `video/assets/` and `video/out/` are git-ignored; get the owner's written OK before posting publicly.
