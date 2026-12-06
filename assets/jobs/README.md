# Recent jobs photos

The Recent jobs gallery on the site is plain HTML in `index.html`
(`<section id="jobs">`) — no JavaScript. Add a job by adding a
`<figure class="job">` there and dropping the WebP here.

## Current jobs

| File | What it shows |
|---|---|
| `xv-before.webp` | Impreza XV salvage restoration — before |
| `xv-front-damage.webp` | Damaged front end, bumper off |
| `gh2-engine-out.webp` | Impreza GH2 engine bay with engine stripped out |
| `xv-paint.webp` | Paint work in progress, front end stripped |
| `xv-after.webp` | Same XV, restoration 90% complete |

Converted from the original JPEGs uploaded to `main` (commit `fd91762`).
- Confirm anyone pictured is happy to be published before adding a new photo.
- Keep the caption and alt text in `index.html` to what the photo actually shows.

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

Then add the `<figure>` to `#jobs` in `index.html` and check the gallery
appears between "Why us" and "Parts".
