# Moving channel-os to a new PC

Written 16 December 2026, when the owner moved to a new computer. Follow the parts in order:
**A** on the old PC, **B**, **C** and **D** on the new one. Every command is PowerShell.

Where things stand on 16 December 2026:

- Work is on branch **`java-series`**: Java Under the Hood Lessons 1 to 3 are finished, which is
  15 videos and 3 notes PDFs. Next is Lesson 4, pass-by-value, opening on "why you can't write a
  swap method in Java".
- Every branch is pushed to GitHub. Nothing is merged into `main` yet, and the old pipelines stay
  on their branches (`look-v2`, `look-v3`, `look-v4`, `launch`).
- Secrets live in the GitHub repository secrets, so there's nothing secret to move.

---

## A. On the old PC, before you switch

Git already holds the code, scripts, video sources and notes. The files below are not in git, so
they have to travel by USB drive (or Google Drive or OneDrive). Together they're about 1.5 GB.

| What | Where on the old PC | Size | Why it's needed |
|---|---|---|---|
| Posting folders | `Desktop\StackNova Launch` | 501 MB | finished videos, covers, PDFs and WHAT TO POST notes |
| Claude's memory and past sessions | `.claude\projects\C--Users-PC-Desktop-channel-os` | 531 MB | what Claude knows about the project; old conversations |
| Claude plugin list | `.claude\settings.json` | 1 KB | Superpowers and document skills |
| Voice model | `channel-os\.local\kokoro-model` | 338 MB | the narration voice (it can also be downloaded again, see B8) |
| Narration and sound files | `channel-os\studio-v4\public` | 126 MB | git skips `.wav` files; they're only needed to re-render an existing video |
| Your own untracked files | `GROWTH_KICKOFF_PROMPT.md`, `config\growth.yaml`, `docs\GROWTH_PLAN.md`, `skills-new\` | small | they were never committed |
| Old 3D film files | `channel-os\studio\public\local` | 11 MB | only for the old film pipeline |

1. Finish and close every Claude conversation, then quit the Claude app. That way the current
   conversation is saved in full before it's copied.
2. Plug in the USB drive and note its drive letter.
3. Paste this into PowerShell. If the drive letter isn't `E`, change it in the first line.

```powershell
$to = "E:\stacknova-move"
$repo = "C:\Users\PC\Desktop\channel-os"
robocopy "C:\Users\PC\Desktop\StackNova Launch" "$to\StackNova Launch" /E
robocopy "C:\Users\PC\.claude\projects\C--Users-PC-Desktop-channel-os" "$to\claude-project" /E
Copy-Item "C:\Users\PC\.claude\settings.json" "$to\claude-settings.json"
robocopy "$repo\.local\kokoro-model" "$to\repo\.local\kokoro-model" /E
robocopy "$repo\studio-v4\public" "$to\repo\studio-v4\public" /E
robocopy "$repo\studio\public\local" "$to\repo\studio\public\local" /E
robocopy "$repo\skills-new" "$to\repo\skills-new" /E
New-Item -ItemType Directory -Force "$to\repo\config", "$to\repo\docs" | Out-Null
Copy-Item "$repo\GROWTH_KICKOFF_PROMPT.md" "$to\repo\"
Copy-Item "$repo\config\growth.yaml" "$to\repo\config\"
Copy-Item "$repo\docs\GROWTH_PLAN.md" "$to\repo\docs\"
```

4. Optional: `Desktop\claude-specs` (222 MB) holds your original mastery notes. A copy is already
   in the `stacknova-content` repo under `mastery/`, so take it only if you want the original.

```powershell
robocopy "C:\Users\PC\Desktop\claude-specs" "E:\stacknova-move\claude-specs" /E
```

5. Check that `E:\stacknova-move` is about 1.5 GB.

**Leave these behind:**

- `.venv`, `node_modules`, `out\` and `studio-v4\out` (643 MB of draft renders; the finished
  videos are in `StackNova Launch`). These are rebuilt or not needed.
- `.claude\.credentials.json`. You sign in again on the new PC instead.
- The old ReplyKaro reminder task, which was for 28 October.
- `Documents\New folder` is your own reference books. Move it if you like, but never put it in
  either repo.

---

## B. On the new PC: tools, clone, files

1. Find your Windows user name with `$env:USERNAME`. The commands below use `$HOME`, so they work
   whatever the name is.
2. Install the tools, one line at a time. Then close and reopen PowerShell.

```powershell
winget install --id Git.Git -e
```
```powershell
winget install --id GitHub.cli -e
```
```powershell
winget install --id astral-sh.uv -e
```
```powershell
winget install --id OpenJS.NodeJS.LTS -e
```
```powershell
winget install --id Gyan.FFmpeg -e
```
```powershell
winget install --id EclipseAdoptium.Temurin.17.JDK -e
```

   Notes on the tools:

   - JDK 17 is what the Java series' outputs were checked on (`javac`, `javap`,
     `-XX:+PrintCompilation`).
   - Go (`winget install --id GoLang.Go -e`) is only needed for the old look v4 demos.
   - Docker Desktop is only needed for their throwaway Postgres.
   - Edge comes with Windows. The PDF builder draws pages in it.

3. Install the Claude desktop app from https://claude.ai/download and sign in. Connectors such as
   Claude Docs and vidIQ belong to your account, so they come back when you sign in.
4. Sign in to GitHub. Choose GitHub.com, then HTTPS, then log in with a web browser.

```powershell
gh auth login
```
```powershell
gh auth setup-git
```

5. Clone both repos side by side on the Desktop.
   - The folder names must be exactly `channel-os` and `stacknova-content`. Claude's memory and
     past sessions are filed under the path `Desktop\channel-os`.
   - Never put `stacknova-content` inside `channel-os`: that repo is public.
   - If OneDrive backs up your Desktop, still use `$HOME\Desktop` as written. The first line
     below creates it if it's missing. Keeping the repos out of OneDrive matters: otherwise it
     would sync gigabytes of packages and renders.

```powershell
New-Item -ItemType Directory -Force "$HOME\Desktop" | Out-Null
cd "$HOME\Desktop"
git clone https://github.com/Nakshatra6350/stacknova-pipeline.git channel-os
git clone https://github.com/Nakshatra6350/stacknova-content.git stacknova-content
```

6. Switch to the working branch, and set the no-reply commit identity in both repos. Your
   personal email then never appears in public commits.

```powershell
cd "$HOME\Desktop\channel-os"
git switch java-series
git config user.name "Nakshatra6350"
git config user.email "76101097+Nakshatra6350@users.noreply.github.com"
cd "$HOME\Desktop\stacknova-content"
git config user.name "Nakshatra6350"
git config user.email "76101097+Nakshatra6350@users.noreply.github.com"
```

7. Put the copied files back. If the drive letter isn't `E`, change it in the first line.

```powershell
$from = "E:\stacknova-move"
robocopy "$from\repo" "$HOME\Desktop\channel-os" /E
robocopy "$from\StackNova Launch" "$HOME\Desktop\StackNova Launch" /E
```

8. Do this only if you didn't copy the voice model: download it again, about 350 MB.

```powershell
cd "$HOME\Desktop\channel-os"
New-Item -ItemType Directory -Force .local\kokoro-model | Out-Null
curl.exe -L -o .local\kokoro-model\kokoro-v1.0.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
curl.exe -L -o .local\kokoro-model\voices-v1.0.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin
```

9. Install the project's own packages: Python 3.12 and the PDF builder's packages, then the video
   studio.

```powershell
cd "$HOME\Desktop\channel-os"
uv python install 3.12
uv sync --group scenes
cd studio-v4
npm ci
```

   The first video render downloads Remotion's own headless browser, and the first pronunciation
   check downloads the speech model. Both happen once and need nothing from you.

   The old 3D film pipeline needs `npm ci` in `studio\` too, but only if you go back to it.

---

## C. On the new PC: bring back Claude's memory and past sessions

Claude files a project's memory and conversations under `.claude\projects\<the folder's path
with every symbol turned into ->`. On the old PC that was `C--Users-PC-Desktop-channel-os`. This
command works out the new name from your user name and copies everything into it.

1. Make sure the Claude app is closed.
2. Paste this:

```powershell
$from = "E:\stacknova-move"
$key = "$HOME\Desktop\channel-os" -replace '[^A-Za-z0-9]', '-'
robocopy "$from\claude-project" "$HOME\.claude\projects\$key" /E
Copy-Item "$from\claude-settings.json" "$HOME\.claude\settings.json"
```

3. Open the Claude app, go to the Code tab and choose the folder `Desktop\channel-os`.
   - Every new conversation there loads the memory, so Claude knows the project, your rules and
     where we stopped.
   - Old conversations: if the app's sidebar doesn't list them, they're still on disk. Install
     the Claude Code command-line tool and run `claude --resume` in the `channel-os` folder to
     open one. You won't need to for normal work.
4. If Superpowers and the document skills don't show up, ask Claude to install them. The
   commands are in `docs/SKILLS.md`.

---

## D. On the new PC: the first conversation

Send this as your first message in the `channel-os` folder:

> I've moved to a new PC and followed docs/NEW_DEVICE_SETUP.md. Check the setup, then we continue
> with Lesson 4.

Claude then checks:

- The tool versions and the free disk space.
- That the branch is `java-series` and up to date with GitHub.
- The tests: `uv run pytest`.
- A cover still from the studio, `npx remotion still Java3-5Cover`, which proves the video tools
  work.
- A short narration with the voice model, plus the pronunciation check
  `studio-v4/scripts/hear.py`.
- That the Lesson 3 notes PDF builds again with `studio/scripts/pack.py`.

Claude also updates the notes it keeps about this machine, because the old PC's quirks (a nearly
full C: drive, a path fix for `uv` inside the app) may not apply any more.
