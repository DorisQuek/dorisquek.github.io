---
name: dq-start
description: Start or continue a DQ website chat by name, for example /dq-start S1 Merge, /dq-start C.Grassspace b, or /dq-start H for a questions-only help chat. Reads CLAUDE.md, finds that chat's task or last Status line, checks the branch and says in two lines where it starts. Use at the start of any S, C, D, P or H chat on dorisquek.github.io.
---

# DQ start

The argument is the chat's name, for example `S1 Merge`, `C.Grassspace`, `C.Grassspace b`, `D1 Tidy`, `P` or `H`. If no name is given, ask for it. Keep the first reply to two lines.

**If the name is `H` (help):**
- Read `CLAUDE.md` and `DESIGN.md`, then answer Doris's questions by looking at the files.
- Change nothing: no edits, commits, pushes or downloads.
- If an answer needs a change, name the chat to open and the exact line to type.
- Skip steps 2–4 below.

1. **Read the notes.**
   - Read `CLAUDE.md` in full: sources, rules, folder map, file names, decisions and Status.
   - Read `DESIGN.md` too for D and S chats.
2. **Find the task.**
   - For a later part (a name ending in " b", " c"), carry on from the "Left:" of the earlier part's last Status line.
   - For a new chat, take its row in the to-do table under `## Status`.
   - If neither exists, ask Doris what this chat should do, and add its row once she agrees.
3. **Check that it can start.**
   - Look at the chat's "Needs" column and the Status lines.
   - If something it needs isn't done, say which chat to finish first, and stop.
4. **Check the files.**
   - In `/Users/dorisquek/Documents/GitHub/dorisquek.github.io`, switch to the branch named in the last Status line (normally `design/paper-feel`) and pull it.
   - `git status` must show nothing unexpected; if it does, report it and ask.
   - Never work on `main`.
   - Only if the task needs DQ Archive, check that `/Volumes/DQ Archive` is connected (read only).
5. **Say where you start**, in two lines: the task, then the first thing you'll do. Then begin.

**While working**
- Follow the rules in `CLAUDE.md`. Ask before adding photos or text, before deleting anything, and before publishing.
- Stay in this chat's area, as the folder map gives it:
  - C chats: content data and `media/`
  - D chats: styles
  - S chats: workings and structure
  - P chats: checks and publishing
- Missing details become to-confirm placeholders: `<span class="tbc">` in HTML, `T('…')` in data.
- Never print keys, passwords, phone numbers or emails.
- When the task is done or the chat grows long, run `/dq-handover`.
