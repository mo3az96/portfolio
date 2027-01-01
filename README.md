# Moaz Mohamed: portfolio

**From pixel to database.** React on the front, Laravel on the back.

Live: https://moazmohamed.com/

Built with React and Vite. Every push to `main` builds the site and uploads it to moazmohamed.com over FTP (`.github/workflows/deploy-server.yml`).

## One-time setup

Create an FTP account in cPanel named `moaz@moazmohamed.com` with the directory set to exactly `public_html`, then save its password as the repository secret `FTP_PASSWORD` (**Settings → Secrets and variables → Actions**).

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173/
npm run build      # production build in dist/
```

## Project structure

```
src/
  data/projects.json     all projects + your contact details
  components/
    Logo.jsx             the layered "M" mark and wordmark
    StackVisual.jsx      the hero's 3D stack (interface / React / Laravel / MySQL)
    Sections.jsx         nav, hero, selected work, stack, contact, footer
    Work.jsx             filterable project grid + full-page preview dialog
  styles.css             all styles and design tokens
public/
  shots/                 screenshots, three per project
  favicon.svg, og.jpg
```

## Adding a project

1. Add three screenshots to `public/shots/`, named after the project's `slug`:

   | File | What it is | Size |
   |---|---|---|
   | `<slug>.webp` | Desktop, first screen | 1440×900 viewport, saved at 960×600 |
   | `<slug>-full.webp` | Desktop, the whole page | 1440 wide, saved at 760 wide |
   | `<slug>-m.webp` | Phone, first screen | 390×760 viewport at 2x, saved at 480 wide |

2. Add an entry to `projects` in `src/data/projects.json`:

   ```json
   {
     "slug": "my-project",
     "name": "My Project",
     "category": "Platforms & tools",
     "year": 2026,
     "language": "English",
     "desc": "One sentence about what it is and who it's for.",
     "tags": ["React", "Laravel", "MySQL"]
   }
   ```

   Optional fields:

   - `"live"`: the site URL. The default is `https://mo3az96.github.io/<slug>/`.
   - `"code"`: the repo URL. The default is `https://github.com/mo3az96/<slug>`. Use `false` for private client code.
   - `"featured": 1`: shows the project in "Selected work" and the hero stack. The number sets its position.
   - `"order"`: a lower number shows the project earlier within its year.
   - `"images": { "card": "...", "full": "...", "m": "..." }`: custom image paths, for PNG/JPG or other names.

   `category` is free text. It's used by the filters in "More projects".

3. Decide where it shows. At the top of `projects.json`, `sections` lists the curated sections in page order,
   each with a title, a one-line intro and an ordered list of slugs. The first slug in a section gets the large tile.
   Add your slug to a section to feature it there; leave it out and it goes into the "More projects" archive.
   Sections look best with 3, 6, 9 or 12 projects, because the large tile fills the rows evenly.

4. Commit and push. The site redeploys in about a minute.

## Contact details

Fill in `profile` at the top of `src/data/projects.json` (`email`, `linkedin`, `cv`). Any field you leave empty stays hidden. GitHub always shows.
