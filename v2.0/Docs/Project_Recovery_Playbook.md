# Project Recovery Playbook

How to bring a Claude Code project back after a gap, and how to make sure it never needs recovering again.
Proven on PASC_Region_J, October 2026.

---

## The three layers

| Layer | Where | Lifetime | Role |
|---|---|---|---|
| 1. Repo | `CLAUDE.md` + docs + git log in the project folder | Forever, follows the code anywhere | **The memory.** Source of truth. |
| 2. Claude.ai project | Sessions, summaries, attached files | Until you delete it | Planning, images, back-and-forth, session history |
| 3. CLI transcript | `%USERPROFILE%\.claude\projects\` | 30 days by default | Scratchpad. Disposable. |

Rule: anything worth knowing next month goes in layer 1 before the session ends. Layer 2 is backup. Layer 3 is nothing.

---

## One-time setup (do once per machine)

1. **Retention.** `%USERPROFILE%\.claude\settings.json`, top-level key: `"cleanupPeriodDays": 36500`
   Verify: `claude --resume` from anywhere still lists sessions older than 30 days.
2. **Backup.** Task Scheduler, nightly:
   `robocopy "%USERPROFILE%\.claude\projects" "D:\Backups\claude-sessions" /E /XO`
   Never use `/MIR` — it would copy deletions.
3. **Name sessions.** Inside a session: `/rename <project-name>`. Then `claude --resume <project-name>` from anywhere.

---

## Per-project setup (do once per project)

Add a `CLAUDE.md` at the repo root with these sections:

- **Purpose** — what it is, who it's for, why it exists
- **Stack & hosting** — every runtime, database, host, how to run each part locally, how to deploy
- **Repo layout** — what each top-level folder is for
- **Hard-won rules** — things that cost hours to learn and must never be relearned
- **Open items** — what's unfinished or planned
- **Session log** — dated entries, newest last

Add this line to the end of the file so the CLI maintains it:

> At the end of every session, append a dated entry to the Session log: what was done, what was decided and why, what is next. Update Open items and Hard-won rules if anything changed.

---

## Recovery (when transcripts are gone and CLAUDE.md doesn't exist)

### Step 1 — In the Claude.ai project

Ask Claude to review the project's session history and produce a resume brief with:

- what the project is
- stack and hosting
- timeline of sessions and what each built
- decisions and lessons that must not be relearned
- open or possible next work
- a paste-in prompt for the CLI (template below)
- housekeeping reminders

Save it as `<Project>_CLI_Resume_Brief.md` in the repo.

### Step 2 — In the CLI, from the project folder

Paste the prompt. Template:

```
This project has no CLAUDE.md and previous Claude Code transcripts were deleted, so you are starting cold. Rebuild context before doing anything else.

1. Read every .md file at the project root, plus <list any key docs or specs>.
2. Read the full git log with dates and messages. Note the last commit date and whether there are uncommitted changes.
3. Map the folder structure.
4. <If MCPs are configured: use them to verify the live state — database tables, deployed version, etc.>

Then report, in plain English:
- what the project is and its current state
- how each part runs locally and how it deploys
- whether the last recorded change requests or plans were completed, with evidence from code or git log
- anything that looks unfinished, half-migrated or inconsistent
- the three most likely next pieces of work

Finally, write a CLAUDE.md at the project root with: Purpose, Stack & hosting, Repo layout, Hard-won rules, Open items, and a Session log. From now on, at the end of every session, append a dated entry to the Session log with what was done, what was decided and why, and what is next.
```

### Step 3 — Correct the brief

The CLI reads the real code; the brief was written from memory and summaries. Where they disagree, the CLI is right. Tell it to fix `CLAUDE.md` wherever it copied a wrong assumption from the brief.

### Step 4 — Commit

Commit `CLAUDE.md` and the brief. The next session starts warm.

---

## Lessons from the PASC recovery

- The claude.ai project plus the git log reconstructed roughly 70% of "where we were and why." The missing 30% lived only in chat.
- The CLI caught two errors in the brief (a wrong rule about web.config, three tables that never existed). A good reconstruction challenges its input.
- Running `git ls-files` beat remembering: files believed to be excluded from the repo were tracked for a year.
- Session summaries in Claude.ai were enough to rebuild the timeline; the attached docs were enough to rebuild the intent.
