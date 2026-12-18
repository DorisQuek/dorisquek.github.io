# DQ website · design

A quiet "paper" look: off-white page, black text, hairline rules, and colour only where it carries meaning (practice, focus).

## Fonts
- **Crimson Text:** page titles and project names, including the homepage name (replaced IBM Plex Serif, 19 Dec 2026). Weights 400 / 600 / 700.
- **IBM Plex Mono:** section labels, years, quotes and small caps-style tags. Usually `500 11px/1.5`, uppercase, letter-spacing `.06em`.
- **Inter:** body and small text, `12–14px/1.5`. The bio's lead paragraph is larger (17 px on phones).
- **Raleway:** every other word on the homepage only (trial, 19 Dec 2026); other pages keep Plex Mono and Inter.
- **Chinese:** Noto Sans TC / Noto Serif TC.
- No other fonts (Fraunces is not used).

## Colours
- **Text:** `#121212`.
- **Greys:** secondary text `#666` (no lighter grey for text, for contrast). Hairlines `#cfcfca` / `#e4e4e4`.
- **Practices:** Colllab `#29c5ff` · Grassspace `#52ff3d` · Doris Quek `#121212` (white text on it).
- **Teaching:** UCSI `#ff3426`.
- **Highlighter:** neon yellow `#f3ff00`, behind focus dots, the Archive tab and the homepage "suggested" sweep.
- **To-confirm placeholders:** blue (`.tbc`).
- **Focus dots:** a main focus is a filled dot, a supporting focus is an open circle.

## Spacing and grid
- Page margin `--m`: `clamp(16px, 5vw, 40px)` on phones, wider on desktop.
- 12-column grid (`.g`) on desktop:
  - left label columns 1–3
  - main text columns 4–9
  - side column 10–12
- Below 1100 px everything stacks into one column.
- Rules are hairlines (`--hair: .5px solid #cfcfca`). Lists use a 1 px dark top rule and light row rules.
- Photo gap `--pm`: 7 px, or 5 px on phones.
- Gaps between sections are 32–40 px.

## Page layouts
- **Home:** the process line of the 5 study focuses, then one row per focus: title, methods, one looping film (or the PJ6 axonometrics) and a list of main-focus projects. Each project is listed once, with 2 suggested ones highlighted in yellow.
- **Archive:** practice filters and the focus diagram on top, then the project list (year, name, practice dots, focus dots).
- **Practice pages** (Colllab, Grassspace, Doris Quek): title in the practice colour, a short intro, then the projects.
- **Teaching page** (`research.html`): UCSI studios and workshops.
- **Project page** (`project.html?p=<id>`): hero, facts, method stages with photos, gallery, clips.
- **About:** name and title on the left, bio in the centre, then Education, with portrait and links on the right.

## Behaviour
- Lazy-load images. Videos play only when on screen, and respect reduced motion.
- Check every change at 390 px wide.
