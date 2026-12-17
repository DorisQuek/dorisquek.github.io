# DQ website (Doris Quek · architect, educator and curator)

Doris Quek's portfolio site. Plain HTML, CSS and JavaScript, with no framework or builder.
- **Repo:** `/Users/dorisquek/Documents/GitHub/dorisquek.github.io` (GitHub `DorisQuek/dorisquek.github.io`)
- **Live:** https://dorisq.work (custom domain since 16 Dec 2026; `dorisquek.github.io` forwards to it). DNS is in Wix (Grass space account); the `CNAME` file on `main` must stay. GitHub Pages publishes branch `main` in ~2 min.
- **Working branch:** `design/paper-feel`. Every chat works there or on its own branch, never on `main`.
- **Local preview:** `.claude/launch.json` › `dq-site` (port 8000).
- **Start a chat:** `/dq-start <name>`. **End a chat:** `/dq-handover`.

## Sources
- **DQ Archive** (SSD `/Volumes/DQ Archive`) is the master source for this site. Read only: never move, rename or delete anything there.
- The website hub on the SSD is `00 Master` (`02 Content` facts and project list, `03 Media`, `_Reports`). Never use `~/Downloads/DQ Archive`.
- Doris's CV doc "Doris Quek — Career Master & CVs" (claude.ai artifact LtMzMS5o713JJdfeyM8jmy).
- Use the SSD only in chats whose task needs it.

## Rules (every chat)
- **Doris makes every final decision.** Ask before adding photos or text, before deleting anything, and before publishing.
- **Never delete files. Never force-push.**
- **Publishing:** only a P chat publishes, only after Doris says "publish" and then "yes". Commit message: `Site update: <what> (YYYY-MM-DD)`.
- **Missing details** become blue to-confirm placeholders, so they can be found later:
  - in HTML, `<span class="tbc">…</span>`
  - in data, `T('…')`
- **Never print** keys, passwords, phone numbers or emails in replies or notes.
- **Committing:** commit notes and skills only after Doris approves. Keep replies short.
- **Status:** every chat writes one Status line below before closing (`/dq-handover`).
- **Keep chats light:** hand over and continue in a new chat with the next letter (e.g. `C.Grassspace b`) when (1) one to-do row or about 3 commits are done, (2) the chat has been summarised once, or (3) the work moves to a different page, topic or folder. Say which in one line and wait for Doris's OK. Then commit (only after OK; never publish unless she says "publish" + "yes"), write the Status line, tick the to-do row, and give the line to start the next chat (`/dq-start <name>`).
- **Saving tokens:**
  - Never read the big files whole: `project.html` (203 KB), `more.js` (175 KB), `index.html` (149 KB), `less.js` (114 KB). Use `grep -n`, then read only those lines.
  - Open images and videos only when choosing them.

## Folder map
Page addresses never change, because links to the site already exist.

| Folder | Holds | Chats |
|---|---|---|
| `/` | The real pages: `index`, `archive`, `about`, `research` (teaching), `colllab`, `grassspace`, `conversations`, `project.html?p=<id>`, the Doris Quek page | S, D |
| `data/` (S2 started, S3 next) | `projects.js` (the one project list, done), planned: `project-pages.js`, `teaching.js`, `awards.js`, `home.js` | C |
| `assets/` (planned, S4) | `site.css` (look), `site.js` (workings) | D for CSS, S for JS |
| `media/<project-id>/` | Photos and clips | C |
| `drafts/` (planned) | `new-home`, `atlas-keramat`, `clip-editor`: not linked from the site | S |
| `tools/`, `_reports/` | Helper scripts, site-check reports | S, P |

Until the planned folders exist, the content is in these places:
- Project pages: `more.js` (`window.MORE`) and `less.js` (`window.LESS`).
- The project list: `data/projects.js` (all 68 master rows; every page reads it). `project-list.js` is an empty pointer.
- Homepage choices: `index.html` (`FR`, `LIST`, `PICKS`).
- Awards: `conversations.html` (`C.awards`).
- Look: `paper.css`, plus a `<style>` block in each page.
- Workings: `paper.js`, `extra.js`, `dims.js`.

`window.BLOB` at the top of `more.js` is only for the old Claude artifact; pages ignore it here.

## File names
- Lowercase, with hyphens. No "final", "v2", "new" or "copy".
- Dates go first: YYMMDD for files, YYMM for folders.
- Project ids, used for folders and URLs: `pasal-pasar`, `sungai-lembing`.
- Media inside `media/<id>/`, numbered `01`, `02`:
  - `p01` photo, `d01` drawing, `k01` card
  - `c01` clip, `l01` homepage loop
  - `01`, `02` gallery
- Existing files keep their names.

## Media rules
- **Photos:** long side ≤ 2000 px, ≤ ~600 KB, lazy-loaded.
- **Clips:** ≤ 20 s, ~1–3 MB, silent unless the sound matters.
- **Films over 1 min:** put them on YouTube or Vimeo and link them, not store them.
- **Whole site:** keep it under 900 MB. It is 968 MB now; GitHub Pages' limit is 1 GB, and bigger means slow or failed deploys.

## Decisions
- **Three practices:** Colllab (blue `#29c5ff`), Grassspace (green `#52ff3d`), Doris Quek (black `#121212`). "Independent" is renamed Doris Quek.
- **Teaching:** UCSI (red `#ff3426`) is teaching, not a practice. Its studios live on the teaching page (`research.html`), not in the practice lists.
- **Shared projects:** Reflections of New Villages and Revisit Sungai Lembing are Grassspace.
- **Grassspace also includes:**
  - Curvi Coffee Bar, Rustic Bar, Modular Block Tittar
  - Rice Lightbox Noodle, Acrylic Tube Noodle
  - Casa Taynton, Forest School, Casa Sering, Tensile Flyship
- **Unfolding Daylight** is Teaching (Doris, 12 Dec 2026).
- **Symphony Pavilion** is Grassspace (Doris, 18 Dec 2026).
- **Eco-Material × Water Workshop** is Teaching (Doris, 18 Dec 2026).
- **Years kept as on the site** (Doris, 18 Dec 2026): Paper Reciprocal 2021, Bamboo Joinery 2022, Light-Up Sinderut 2024–25, Rustic Korean Bar 2016; Project Cosimo is 2022–23. The name is Light-Up Nyamok.
- **Codes:** use GS 2600 / CL 2400 as placeholders where no project code is set.
- **Master list:** one master project list in DQ Archive (`00 Master/02 Content`) becomes the source the site reads from.
- **Focus order:** Creative Archival · Art & Curatorial · Material & Tectonic · Participatory Build · Space Activation.
- **Copy:** avoid "I curate / I make" phrasing. Grassspace photos are always in full colour.
- **KongsiKL:** the year is 2018.

## Checking before publishing (P chat)
1. Serve locally and open every page and every `project.html?p=<id>`. Check for:
   - script errors
   - missing media
   - the layout at 390 px
   - leftovers: to-confirm text, links to the old Wix site
2. Use a fresh reviewer agent.
3. Save the report as `_reports/<YYMMDD> Site check.md`, starting with PASS or NOT READY.
4. Show Doris the list, and publish only on "publish" + "yes".

## Status
Format: `<YYMMDD> <chat> — Done: … / Left: … / Branch: …`

**To-do list of chats, in order.** C and D chats may run side by side once their "needs" are done.

| # | Chat | What it does | Needs | Done when |
|---|---|---|---|---|
| 1 ✓ | **S1 Merge** | Combines the open thread branches (teaching split, Doris Quek page, placeholders) into `design/paper-feel` and fixes the clashes. | Doris approves each branch | One draft branch, pages check clean |
| 2 ✓ | **P** | Checks the merged draft, shows the list, publishes. | S1 | Live site matches the draft |
| 3 ✓ | **S2 One list** | Builds `data/projects.js` from the approved master list. Archive, homepage and practice pages all read it. | S1, master list approved | No project list typed in any page |
| 4 | **S3 Data out** | Moves project text, awards and homepage choices out of the pages into `data/`. The artifact-only `BLOB` map goes to `tools/`. | S2 | Pages hold no content |
| 5 | **S4 Look & workings** | Gathers page styles into `assets/site.css` and scripts into `assets/site.js`, and moves drafts to `drafts/`. | S3 | Each page is layout only |
| 6 | **C.Grassspace** | Adds the missing Grassspace projects and checks the existing ones. | S2 | Every Grassspace project on the master list is online or marked "not online" |
| 7 | **C.Colllab** | The same for Colllab. | S2 | As above |
| 8 | **C.Doris Quek** | The same for Doris Quek. | S2 | As above |
| 9 | **C.Teaching** | The teaching page and UCSI studios (Symphony Pavilion and Unfolding Daylight are decided). | S1 | Studios complete, decision recorded |
| 10 | **C.About** | Bio, education, CV facts, awards and talks (About and Conversations). | none | No to-confirm text left there |
| 11 | **C.Films** | Moves long films to YouTube/Vimeo links and keeps short clips. | S1 | Site under 900 MB |
| 12 | **D1 Tidy** | Applies `DESIGN.md`: contrast, mobile 390 px, consistent spacing. | S4 | Design checks clean on every page |
| – | **H** | Questions only. Never changes anything. | none | – |

Status lines:
- 261212 Setup — Done: CLAUDE.md, DESIGN.md, dq-start, dq-handover / Left: open S1 / Branch: design/paper-feel
- 261212 S1 Merge — Done: merged teaching split, Doris Quek page, placeholders and master list notes into design/paper-feel; Independent→DorisQuek, KongsiKL 2018, Reflections of New Villages Grassspace, Unfolding Daylight teaching, Dualogue, Xiao En Memorial Park, Gap_Space.Pasar 2025–26, origami in the list; 54 pages checked clean / Left: none (open P; About portrait still awaits Doris's OK) / Branch: design/paper-feel
- 261212 P — Done: site check PASS (_reports/261212 Site check.md), About portrait OK, _reports kept off the live site (untracked, .gitignore), published 9925cab and live site confirmed / Left: none (next S2 One list once the master list is approved; site 968 MB, C.Films to bring under 900 MB) / Branch: design/paper-feel
- 261212 Main (review, threads, setup) — Done: answers relayed to the thread chats, S1 Merge and P opened, Keep-chats-light rule added, S1 and P ticked / Left: next S2 One list (master list is final on the SSD) / Branch: design/paper-feel
- 261216 Domain — Done: dorisq.work set as the Pages custom domain (CNAME on main), Wix www CNAME → dorisquek.github.io, HTTPS certificate approved / Left: optional GitHub domain verification (TXT); AAAA skipped (Wix has none) / Branch: design/paper-feel
- 261216 S2 One list — Done: data/projects.js (68 master rows, codes, status, online) read by Archive, homepage, teaching, project, Colllab, Grassspace and Doris Quek pages; report _reports/261216 S2 One list.md / Left: Doris to decide 5 master-vs-site differences (KongsiKL year, Eco-Material practice, Symphony Pavilion, 5 years, Nyamok spelling); homepage choices and Grassspace services lists still type names (S3) / Branch: design/paper-feel
- 261218 S2 One list b — Done: Doris's 5 answers in data/projects.js and Decisions (KongsiKL 2018, Eco-Material Teaching, Symphony Pavilion Grassspace, Project Cosimo 2022–23, other site years kept, Light-Up Nyamok); pages checked / Left: update the master list on the SSD to match (KongsiKL 2016→2018, Eco-Material Colllab→Teaching, 4 years); next S3 Data out / Branch: design/paper-feel
