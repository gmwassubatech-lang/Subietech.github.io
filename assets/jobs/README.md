# Recent jobs photos

The Recent jobs gallery on the site (`#jobs` in `index.html`) is built from the
`JOBS` array in `js/main.js`. This folder holds those photos. Until a photo file
exists here, the gallery stays hidden — no stock images, no empty frames.

## Current 3 jobs (filenames expected by js/main.js)

| File | What it should show |
|---|---|
| `wrx-engine.webp` | Mechanic working on a WRX engine bay |
| `ej-timing-belt.webp` | EJ timing belt kit with idlers + water pump |
| `callout-night.webp` | Night call-out kit (tools + jump leads) |

- Confirm the mechanic in each shot is happy to be published before adding it.
- Keep captions in `js/main.js` to what the photo actually shows.

## Converting a new photo

Specs: WebP, ~1200 px wide, quality 78, under ~150 KB. CSS crops to 4:3, so
smart-crop portrait shots around the subject.

```python
from PIL import Image
p = Image.open('input.jpg').convert('RGB')
w, h = p.size
p = p.resize((1200, round(h * 1200 / w)), Image.LANCZOS)
p.save('assets/jobs/<name>.webp', 'WEBP', quality=78, method=6)
```

Then add one entry to `JOBS` in `js/main.js` with `src`, `alt` and `cap`, and
check the gallery appears between "Why us" and "Parts".
