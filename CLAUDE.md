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

## Open task from the move (8 Dec 2026)
516 uploaded media files (≈460 MB) that exist only in the artifact are not in `media/` yet. The artifact is too large for claude.ai's ZIP export, so take them from the SSD:
    python3 tools/sync-media-from-export.py "/Volumes/DorisQ ssd/DQ Archive/00 Master/06 Working Files"
then, for any still missing, the same command on "/Volumes/DorisQ ssd/DQ Archive/00 Master" and on the project folders.
It matches files by checksum against `tools/blob-manifest.json` (names don't matter) and writes them to `media/<id>/<file>`. It only reads the SSD. List what is still missing at the end; those can be fetched from the artifact in a Claude chat. Until this is done, project pages with those photos show gaps when served from here.
