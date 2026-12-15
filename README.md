# Moaz Mohamed: portfolio

Live: https://mo3az96.github.io/portfolio/

This is a static site with no build step. Everything comes from `data/projects.json`, with screenshots in `shots/`.

## Adding a project

1. Add three screenshots to `shots/`, named after the project's `slug`:

   | File | What it is | Size |
   |---|---|---|
   | `shots/<slug>.webp` | Desktop, first screen | 1440×900 viewport, saved at 960×600 |
   | `shots/<slug>-full.webp` | Desktop, the whole page | 1440 wide, saved at 760 wide |
   | `shots/<slug>-m.webp` | Phone, first screen | 390×760 viewport at 2x, saved at 480 wide |

   PNG or JPG work too. If you use them, set the paths with `images` (see below).

2. Add an entry to the `projects` array in `data/projects.json`:

   ```json
   {
     "slug": "my-project",
     "name": "My Project",
     "nameAr": "مشروعي",
     "category": "Platforms & tools",
     "year": 2026,
     "dir": "rtl",
     "desc": "One sentence about what it is and who it's for.",
     "tags": ["React", "Laravel", "MySQL"]
   }
   ```

   Optional fields:

   - `"live": "https://..."`: the default is `https://mo3az96.github.io/<slug>/`.
   - `"code": "https://github.com/..."`: the default is `https://github.com/mo3az96/<slug>`. Use `false` for private or client code.
   - `"featured": 1`: puts the project in "Selected work". The number sets its position.
   - `"images": { "card": "...", "full": "...", "m": "..." }`: custom image paths.
   - `"hideInStream": true`: keeps the project out of the moving strips at the top.

   `category` can be any text. A new category gets its own filter chip automatically.

3. Commit and push. GitHub Pages redeploys on its own.

## Contact details

Fill in `profile` at the top of `data/projects.json` (`email`, `linkedin`, `cv`). Any field you leave empty stays hidden.

## Running locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

The page loads `projects.json` with `fetch`, so open it through a local server, not by double-clicking the file.
