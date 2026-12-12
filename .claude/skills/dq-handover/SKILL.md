---
name: dq-handover
description: Close a DQ website chat. Saves the work on its branch, writes one Status line (done / left / branch) in CLAUDE.md and gives the name of the next part, for example C.Grassspace → C.Grassspace b. Use at the end of any S, C, D or P chat on dorisquek.github.io, or when a chat grows long.
---

# DQ handover

1. **Check what changed.**
   - Run `git status` in `/Users/dorisquek/Documents/GitHub/dorisquek.github.io`.
   - Make sure no `*.sb-*` temp files or other stray files are included.
   - Nothing is deleted unless Doris asked.
2. **Save on the branch.**
   - Commit this chat's approved work on its branch, never on `main`, with a short plain message.
   - Push the branch for backup. Never force-push.
   - If Doris hasn't approved something yet, leave it uncommitted and say so in "Left".
3. **Write one Status line** at the end of `## Status` in `CLAUDE.md`:
   `<YYMMDD> <chat name> — Done: … / Left: … / Branch: …`
   - Keep it to one line, in plain words.
   - "Left" is exactly what the next part should do first.
   - If the chat's whole task is done, say "Left: none".
   - Commit and push the Status line too.
4. **Name the next part.**
   - If work is left, the next part adds a letter: `C.Grassspace` → `C.Grassspace b` → `C.Grassspace c`.
   - If the task is done, name the next chat in the to-do table whose needs are now met.
5. **Tell Doris in two lines:** what is saved and where, then the line to type, for example `/dq-start C.Grassspace b`.

Never publish from a handover. Publishing happens only in a P chat.
