# Ahl B. Satingin — Portfolio

A simple, minimalist, one-page portfolio. Monochrome, lots of whitespace, light and dark mode.
Built with **React + Vite** and plain CSS.

**Sections:** Home · My stack · Selected work · About · Contact

- Click a project card to open its details: overview, objectives, key features, results, tech stack, demo video, and screenshots.
- Screenshots and the certificate open full screen (use ← / → to browse, Esc to close).
- Works on any screen size, from small phones to large desktops.

---

## Project structure

```
index.html                  ← page title, meta tags, fonts
vite.config.js
package.json
.github/workflows/deploy.yml  ← auto-deploy to GitHub Pages
public/assets/
  images/                   ← profile photo, project thumbnails
  images/gallery/           ← Reunited screenshots + certificate (full size and thumbnails)
  videos/                   ← demo videos
  docs/                     ← resume PDF
src/
  content.js                ← ALL text, links, projects, and media paths
  App.jsx  main.jsx
  components/               ← Navbar, Hero, Stack, Projects, ProjectCard, ProjectModal,
                              Gallery, Lightbox, MediaPlayer, About, Contact, Footer…
  hooks/                    ← theme toggle, fade-in on scroll
  styles/global.css         ← colors, fonts, buttons
```

---

## Run it on your computer

Requires **Node.js 20 or newer** (https://nodejs.org — check with `node -v`).

```bash
npm install      # first time only
npm run dev      # live preview at http://localhost:5173
```

Changes you save show up instantly. Press `Ctrl + C` to stop.

| Command | What it does |
|---|---|
| `npm run dev` | Live preview while editing |
| `npm run dev -- --host` | Same, but also viewable from your phone on the same Wi-Fi |
| `npm run build` | Makes the final website in the `dist/` folder |
| `npm run preview` | Previews that final build locally |

---

## Edit your content

Everything lives in **`src/content.js`**: the summary, social links, stack, projects,
project details, about text, certification, and media paths. You don't need to touch the components.

- **Project links:** fill in a project's `github` or `live` field — its button only appears once a link is set.
- **Project details:** each project has a `details` block with `overview`, `objectives`, and `features`.
- **Screenshots:** add images to a project's `gallery` list (`src`, `thumb`, `caption`).
- **YouTube instead of a local video:** put the video ID in the project's `youtube` field.
- **Photo in black and white:** set `photoGrayscale: true`.

---

## Media files

Paths in `content.js` are relative to `public/`. If a file is missing, the site shows a clean
placeholder instead (initials and "Demo coming soon").

| What | File |
|---|---|
| Profile photo | `public/assets/images/ahl-profile.jpg` |
| Project thumbnails | `public/assets/images/<project>.jpg` (e.g. `reunited.jpg`) |
| Demo videos | `public/assets/videos/sipat-kilatis.mp4`, `reunited.mp4` |
| Reunited screenshots | `public/assets/images/gallery/reunited-1.jpg` … `reunited-3.jpg` |
| Certificate | `public/assets/images/gallery/microsoft-certificate.jpg` |
| Resume (Resume button) | `public/assets/docs/Ahl_Satingin_Resume.pdf` |
| Social share image (1200×630) | `public/assets/images/og-image.jpg` |

**Tips**
- Keep videos small (MP4, H.264, ideally under ~20 MB). GitHub rejects files over 100 MB.
- Every file in `public/` is published with the site, even ones the page doesn't use.

---

## Put it online (free)

**Vercel (easiest)**
1. Push this folder to a GitHub repo.
2. Go to https://vercel.com → *Add New Project* → import the repo.
3. It detects Vite automatically. Click *Deploy*.

**GitHub Pages**
1. Create a repo — name it `Felisyal.github.io` to get the address `https://felisyal.github.io`
   (any other name works too; it becomes `https://felisyal.github.io/<repo-name>/`).
2. Push this folder to it.
3. On GitHub: *Settings → Pages → Source → GitHub Actions*.
4. The included workflow builds and publishes the site on every push to `main`.

**Netlify:** import the repo; build command `npm run build`, publish directory `dist`.

---

## Design notes

Floating pill navbar, soft blurred grayscale gradient in the hero, large Space Grotesk headlines,
and an icon-based grouped tech stack. Fonts: Space Grotesk + Inter. The only color on the page
comes from tech logos, the photo, screenshots, and videos.
