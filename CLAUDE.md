# DQ website (Doris Quek · Architect, educator and curator)

Doris Quek's portfolio site. This repo is now the main copy, live at https://dorisquek.github.io (GitHub Pages, branch `main`, files at the root). It was moved here from the Claude artifact https://claude.ai/artifact/VMX6HJpUuzNuXhK59jpLzp (last version 1796697293-748d, 8 Dec 2026). From now on, edit here, not in the artifact.

## Ground rules
- **Never push to `main` unless Doris says so** ("publish", "push it", "send it live", "I'm confident"). Pushing to `main` puts it on the public site. Commit freely on a working branch and push that branch for backup.
- Ask Doris to approve photo and text choices before they go live.
- Never delete files from the repo unless she asks. Never force-push.
- Commit message for a live update: `Site update: <what changed> (<YYYY-MM-DD>)`.

## Saving tokens
- Don't read whole pages. `index.html` (~140 KB), `project.html` (~130 KB) and `more.js` (~150 KB) are big. Use `grep -n` to find the place, then read only those lines.
- Never open images or videos unless Doris asks you to look at one. The `media/` folder is ~600 MB.
- Run the full site check (below) only before publishing, not after each edit.
- Keep this file short.

## How the site is built
- Pages: `index`, `archive`, `about`, `research`, `colllab`, `grassspace`, `conversations` (.html), and `project.html?p=<id>` for each project. Drafts and tools: `new-home.html`, `atlas-keramat.html`, `clip-editor.html` (+ `clips.js`).
- Project data: `more.js` (`window.MORE`) and `less.js` (`window.LESS`), one entry per project id. Media fields (`hero`, `gal`, `steps`, list `img`, `dia`, `vid`, `clips`, `loop`) point at `media/<id>/<file>`.
- `window.BLOB` at the top of `more.js` maps `"<id>/<file>"` to the old artifact asset ids. Pages use it only when running inside a Claude artifact (`*.claudeusercontent.com`); everywhere else they load `media/<id>/<file>`. New media now go straight into `media/<id>/`, and need no BLOB entry.
- Homepage videos: the `VIDS` map in `index.html`, loaded from `media/<id>/<v>.mp4`.
- Archive project list: `const P=[...]` in `archive.html`. Awards: `C.awards` in `conversations.html`.
- Placeholders still to fill: `<span class="tbc">` (blue to-confirm text) and the `T('...')` helper.

## Design (keep consistent)
- Type: page titles IBM Plex Serif; section labels and quotes IBM Plex Mono; small text Inter. (No page loads Fraunces.)
- Platform colours: Grassspace green `#52ff3d`, UCSI red `#ff3426`, Colllab blue `#29c5ff`, Doris Quek `#121212`; neon yellow `#f3ff00` highlighter behind the focus dots.
- Five focuses: Creative Archival · Curatorial Design · Material & Tectonic · Space Activation · Participatory (main = filled dot, supporting = open circle).
- Grassspace photos are always in full colour.
- The site must stay usable on slow internet: lazy-load images, keep new photos ≤ ~600 KB (long side ~2000 px) and clips short and compressed.
- Copy avoids "I curate / I make" phrasing.

## Files on the SSD
- Doris's files live on her SSD "DorisQ ssd" › "DQ Archive" (`/Volumes/DorisQ ssd/DQ Archive`). The website hub is `00 Master` (`01 Site Export`, `02 Content`, `03 Media`, `06 Working Files`, `_Reports`, `00 Drop here`). Never use `~/Downloads/DQ Archive` (old copy).
- Don't move or rename anything outside `00 Master`. Never delete. Start new file names with YYMMDD.
- New site photos: take from the SSD, resize, save into `media/<id>/`, and add to the project's entry in `more.js`.

## Checking before publishing
On "check the site": serve locally (`python3 -m http.server 8000`) and check every page and `project.html?p=<id>` for script errors, missing media (every reference in more.js / less.js / index VIDS must exist under `media/`), the mobile layout at 390 px, and leftovers (tbc text, "add email", links to the old Wix site). Use a fresh reviewer agent if available. Save the report to `00 Master/_Reports/<YYMMDD> Site check.md` on the SSD. Start it with PASS or NOT READY.

## Practices and project decisions (11 Dec 2026)
- Three practices: **Colllab**, **Grassspace**, **Doris Quek**. "Independent" is renamed Doris Quek everywhere.
- **UCSI is teaching, not a practice.** Keep teaching separate from the practice projects.
- Shared projects Reflections of New Villages and Revisit Sungai Lembing belong to **Grassspace**.
- Grassspace projects also include Curvi Coffee Bar, Rustic Bar, Modular Block Tittar, Rice Lightbox Noodle, Acrylic Tube Noodle, Casa Taynton, Forest School, Casa Sering and Tensile Flyship.
- **Still to decide:** Symphony Pavilion and Unfolding Daylight (practice or teaching). Don't move them until Doris decides.
- Where a project has no code yet, use the placeholder **GS 2600** (Grassspace) or **CL 2400** (Colllab).
- Plan: one master project list in DQ Archive (`00 Master/02 Content`) becomes the source the site reads from. Until then, the site's own lists (`archive.html` `const P`, `more.js`, `less.js`) must match it by hand.

## Media copy from the move (done)
All media from the old artifact are now in `media/`. The only BLOB entries without a file are videos removed on 10 Dec 2026 as unused. The site is ~968 MB, close to GitHub Pages' 1 GB limit: keep new clips short and compressed (~1–3 MB).
