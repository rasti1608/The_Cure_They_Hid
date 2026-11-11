# TheCureTheyHid.com v2.0

Everything below was verified against the code, the git log and the recovered CLI session files on 2026-11-10. Where older docs in `Docs/` disagree with this file, this file and the code win.

## RESUME HERE

The project was parked on 2026-11-10.

**The GitHub repo is public. Push only when Rasti says so.** Before any push, run `git ls-files v2.0` and check that nothing from `Knowleage*\`, `chroma_db\`, `.playwright-mcp\`, `Docs\_private\` or any `.env` is tracked, then run `gitleaks git --log-opts="--all"` from the repo root.

**This file overrides the older docs.** `Docs\_private\TheCureTheyHid_v2_CLI_Resume_Brief.md` and `Docs\_private\v2.0_Master_Handoff.md` were written from memory and contain the errors listed in the first 2026-11-10 session log entry (last work date, citation fix status, key location, URL format, routing/RTL status, React versions, DB size, port). Do not act on them where they differ from this file. `Docs\_private\v2.0_STATUS_Parked.md` is a short summary that agrees with this file.

**`Docs\_private\` is ignored by git and exists only on this machine.** It holds the resume brief, the master handoff, the parked-status note, Implementation Guide v1.7, session handouts 03 and 05, the regenerated chat handoffs (`New_Handouts\`), the recovered CLI session files (`Recovery\`) and the knowledge-base build scripts (`scripts\`: two Python scripts and two `.bat` files). Read it for background; never commit it.

**First job: make the chatbot's citations correct.** In this order:
1. Book labels: `rag_service.py:306-309` labels every book chunk with its parent folder name instead of the book. Return the real book title and chapter; extend the book map (`314-322`) to all ten books; fix the chapter regex (`326`); remove the hardcoded "Metabolical" example at `config.py:179`.
2. The 15 videos the URL regex misses: BB_06–10, MH_07–12, CMf_12, CMf_13, CMm_15, CMm_16. Widen the regexes at `rag_service.py:127,134` (no re-embed needed).
3. `openai_service.py:69` tells the model every source has a YouTube URL. Remove it, and clean the placeholder-looking text at `openai_service.py:71` and `config.py:121`.
4. Sources shape: the backend returns `{content, source, relevance_score}` (`schemas.py:35-42`), the frontend expects `{type, title, url, timestamp, chapter}` (`chatApi.ts:6-12`). Pick one shape and make both sides use it.
5. Clickable links: the chat renders answers as plain text (`AIChatPanel.tsx:318`).
6. Re-test "What does Lustig say about honey?", "What does Seyfried say about cancer and fasting?" and "Is sugar harmful?" in EN, SK, DE and AR. Book content must come back as a book citation with no link; video content with a real link.

To start: `cd backend` then `uvicorn app.main:app --reload --port 8002`; in a second terminal `cd React` then `npm run dev`.

Not in git, and needed to run anything: `Knowleage\`, `chroma_db\`, `backend\.env`, `React\.env`, `React\node_modules\`. They exist only on this machine. Back them up separately.

v1 note: four files in `..\Front_End\` (`data\text-to-speech.js`, `deposition-transcript.html`, `index.html`, `the-cure-memorandum.html`) carry read-aloud/TTS work from late 2025. It is committed as work in progress and is not deployed.

## Purpose

TheCureTheyHid.com is Rasti's (IronRUST) health-transformation testimony site, built around his protest song "The Cure They Hid" and framed as a legal deposition against the food industry. It holds the song transcript (11 sections), a memorandum (9 sections), four photo exhibits (A before 45, B after 32, C real food 958, D toxic foods 323; 1,358 photos) and 30+ languages.

- **v1.0** is the live site: static HTML/JS in `..\Front_End\`.
- **v2.0** (this folder) is a rebuild: a React frontend plus a FastAPI RAG chatbot that answers health questions in any language from an English knowledge base of the featured doctors' YouTube transcripts and books (Lustig, Hyman, Bikman, Seyfried, Casey & Calley Means) and the song.

v2.0 source and docs are on GitHub (`main`, pushed 2026-11-10). Nothing in v2.0 is deployed, and the knowledge base, vector DB and keys are not in git.

## Stack & hosting

| Part | Tech (as installed) | Run locally | Deploy plan |
|---|---|---|---|
| Frontend | Vite 7, React 19.2, TypeScript 5.9, Tailwind 4 (`@tailwindcss/vite`), react-router-dom 7.12, Node 24.11, npm | `cd React` then `npm run dev` → http://localhost:5173 | Vercel, auto-deploy from GitHub. No `vercel.json` yet |
| AI backend | Python 3.13, FastAPI, langchain-chroma 1.1, chromadb 1.4.1, openai 2.8 (gpt-4o-mini, text-embedding-3-small, whisper-1, tts-1 / nova) | `cd backend` then `uvicorn app.main:app --reload --port 8002` → Swagger at http://localhost:8002/docs | Railway. No Dockerfile, Procfile or railway config yet |
| Vector DB | ChromaDB, 19,706 chunks, 266 MB on disk (153 MB sqlite + 124 MB HNSW index) | `chroma_db\`, loaded by the backend at startup | Has to ship with the backend or be rebuilt there |
| Knowledge base | 747 markdown files, 13.3 MB | `Knowleage\` (misspelled on disk; keep it) | Needed at runtime too, see Hard-won rules |
| Old site | Static HTML, 31 language JSONs | `..\Front_End\` | Replaced by a DNS switch at launch |

Backend facts:

- Port 8002 is a convention, not a setting. It lives only in the uvicorn command, `React\.env` and `React\src\services\chatApi.ts:31`. `backend\app\main.py:120` and `backend\README.md` still say 8000.
- Settings come from `backend\.env`, read relative to the current directory (`config.py:34`), so uvicorn must be started from `backend\`.
- `backend\.env` holds its own copy of the OpenAI key (the same key as the takeoff-reader project). `vectorize_kb.py` and the scripts load the key from `C:\projects\GitHub\takeoff-reader-ai-private\app\engine\.env` instead.
- `RAG_TOP_K=8` and `max_context_length=10000` (`config.py:27-28`, `backend\.env`). `.env.example` and `backend\README.md` still show 5 and 8000.
- API: `POST /api/chat` takes `{message, language, response_type, conversation_history}` and returns `{response, sources:[{content, source, relevance_score}], tokens_used}`. `POST /api/voice` (Whisper, 25 MB limit), `POST /api/speak` (TTS, 4,096 chars, MP3), `GET /health`.
- CORS allows `*` with credentials (`main.py:66-80`). There is no env-driven origin list.

Rebuilding the vector DB: `python vectorize_kb.py` from `v2.0\`. It has hardcoded absolute paths, embeds every `.md` under `Knowleage\` (chunk 1000, overlap 200) and appends to whatever is in `chroma_db\`, so delete or move the old `chroma_db\` first.

Safe health check without touching the real DB: copy `chroma_db\` somewhere, set `CHROMA_DB_PATH` to the copy, start uvicorn, `GET /health` should return `document_count: 19706`.

## Repo layout

```
C:\projects\GitHub\The_Cure_They_Hid\        git repo, public on GitHub (rasti1608/The_Cure_They_Hid)
├── Front_End\          v1 live site. 1,599 of the repo's 1,693 tracked files. Images in Git LFS
├── shared\  logs\      v1 leftovers (logs\ ignored)
└── v2.0\               86 tracked files; the rest is ignored (see the list below the tree)
    ├── CLAUDE.md
    ├── Docs\           BRDs (v3_0 is current), older Implementation Guides, handouts 04 and 06, recovery playbook
    │   └── _private\   IGNORED: resume brief, master handoff, parked status, Implementation Guide v1.7,
    │                   handouts 03 and 05, New_Handouts\, Recovery\, scripts\ (knowledge-base build scripts)
    ├── Knowleage\      the knowledge base that is embedded (747 md)
    │   ├── YT\<Doctor>\            69 video transcripts (RL 15, MH 12, BB 10, TS 16, Means 16)
    │   ├── M4B_Books\<Book>\       411 chapter files, 10 books
    │   ├── Kindle_Books\<Book>\    265 files: recipes, summaries, page files
    │   └── the_cure_they_hid.md, TCHC_Transcript_Timestampt_Deposition.md   the song
    ├── Knowleage - Copy\      backup from before cross-referencing (745 md, Jan 18)
    ├── Knowleage - Copy (2)\  backup taken just before embedding (747 md, Jan 20)
    ├── Knowleage_Raw\         4.7 GB of source material
    ├── chroma_db\             vector DB built Jan 20, 2026
    ├── vectorize_kb.py        builds chroma_db from Knowleage
    ├── backend\app\           main.py, config.py (settings + SYSTEM_PROMPT), models\schemas.py,
    │                          routers\{chat,voice,speak}.py, services\{rag_service,openai_service}.py
    ├── React\src\             App.tsx (routes), context\LanguageContext.tsx, utils\{languages,rtl}.ts,
    │                          components\layout\*, components\ai\AIChatPanel.tsx, services\chatApi.ts, pages\*
    ├── scripts\               song scripts: transcribe_song.py, analyze_song.py and
    │                          transcribe_song_NEW.py (April 2026, music-video work)
    ├── .playwright-mcp\       source material, not for publication
    ├── .claude\               local CLI permissions (untracked)
    └── .gitignore             keeps source material and keys out of git
```

Tracked in git under `v2.0\`: `backend\`, `React\` (without `node_modules`, `dist`, `.env`), `scripts\` (song scripts only), `Docs\` (without `_private\`), `vectorize_kb.py`, `CLAUDE.md`, `.gitignore`. Everything else is ignored or deliberately left untracked.

## Hard-won rules

Architecture and product
- OpenAI for all AI, one key. No ElevenLabs. Static narration (memorandum, transcript, EN/SK) is pre-generated once; chat read-aloud goes live through `/api/speak`, on by default with a mute option.
- The knowledge base stays English only. The model answers in the user's language. Never translate the knowledge base.
- Static JSON at launch, no MySQL until an admin panel exists.
- Docs say "30+ languages", never a fixed number. RTL codes: ar, eg, he, ir, pk.
- The chat sends the site language from `LanguageContext`. Never hardcode "en".
- Every AI answer ends with the medical disclaimer.
- Branches: `main` = prod, `dev` = staging (`dev` does not exist yet).

Frontend design
- Homepage is three columns: left "Evidence in Motion" (doctor MP4 clips + `clips.json`, English only, click opens the YouTube original), center (hero, Exhibit A–D cards, Memorandum and Transcript buttons, multilingual), right "The Truth You Can Hear" (pre-generated quote MP3s, English only).
- Theme `#0d0d1a` / `#1a1a2e`, orange `#e67e22`. Rasti makes the background art himself.
- Intro is the "Heart Attack" Sora video: 5–7 seconds, skippable, localStorage flag for returning visitors. Prompt is in `Docs\_private\New_Handouts\06…`.

Copyright and privacy
- Never use audio from books. Short YouTube clips re-hosted as MP4 with a link back: accepted. Book quotes as text or read by TTS: accepted. Podcast clips need permission.
- The GitHub repo is public. The ignored folders (`Knowleage*\`, `chroma_db\`, `.playwright-mcp\`, `Docs\_private\`) contain source material, not for publication. Never commit them.
- Private correspondence with any of the featured doctors stays private. Never quote, cite or paraphrase it anywhere that can be published: the site, the knowledge base, tracked docs, commit messages. Only their public statements are citable.
- `Docs\_private\` and `.claude\settings.local.json` are ignored and must stay that way.

Backend and RAG
- Start uvicorn from `backend\`, on port 8002. Port 8000 is taken by another process on this machine.
- Run `npm run dev` from `React\`, not `v2.0\`.
- Chroma stores each chunk's source as an absolute Windows path (`C:\projects\...\Knowleage\...`). `rag_service.py` re-opens the original `.md` under `Knowleage\` to find the YouTube URL and parses the path to build source labels. So the backend needs `Knowleage\` next to it at runtime, and none of this works unchanged on Linux.
- YouTube URLs are found only by two regexes on the first 50 lines (`rag_service.py:127,134`): `**YouTube URL** | https://…` (table) and `**YouTube:** https://…` (inline). The knowledge base is not uniform: 51 video files use the inline form, 3 use the table, and 15 use other forms that match neither.
- Doctor detection is a plain substring match on the question (`rag_service.py:59-65`), so the alias "means" fires on any question containing the word "means".
- Changing anything in `Knowleage\` means re-embedding. Batch content changes and rebuild once. The DB and the knowledge base are currently in sync (last KB edit Jan 19–20, embedded Jan 20).
- Cross-referencing appends sections to knowledge files. Never rewrite their content. When reading them, the first 150–200 lines (metadata and key takeaways) are enough.
- langchain imports that work here: `langchain_chroma.Chroma`, `langchain_text_splitters`. Windows console is cp1252: no ✓ or emoji in `print()`.
- The summary of the Jan 21 session describes an older backend (port 8000/8001, k=5, a `VIDEO_ID_MAP` hardcoding one video ID). All of that was replaced by Jan 28. Trust the code.

Git
- `..\.gitattributes` sends every `*.png`, `*.jpg`, `*.mp4` in the repo to LFS, including anything under `v2.0\`.
- Run `git ls-files` instead of trusting memory about what is tracked.

Working style
- Rasti wants ready-to-paste prompts and complete fixes, not "later".
- Start the CLI from `v2.0\` so `Docs\` and `Knowleage\` are readable.
- Current specs: `Docs\TheCureTheyHid_BRD_v3_0.md` and `Docs\_private\TheCureTheyHid_Implementation_Guide_v1.7.md` (dot, not underscore, in the guide's file name; untracked).

## Open items

Decide first (these change the knowledge base, so settle them before re-embedding)
- The "selling supplements" lyric is an open content decision.
- Seed oils: the tone for Exhibit D and the AI is an open content decision.
- Memorandum still says "turning 51" (`Front_End\languages\en.json:146`); footer says © 2025 (`en.json:14`).
- Whether the knowledge base and vector DB go into a private repo, or stay out of git and are deployed another way.

Backend
- Book vs video citations are fixed only in the prompt (`config.py:153-194`) and untested. Still wrong in code:
  - `rag_service.py:306-309` takes the first path part containing "Book", which is the parent folder, so every book source is labelled with the parent folder name. The book title never reaches the model.
  - `config.py:179` hardcodes one book title as the example for that folder label.
  - `openai_service.py:69` tells the model every source has a YouTube URL.
  - The chapter regex (`rag_service.py:326`) does not match file names like `05_2._A_Calorie_Is…`; the book map (`314-322`) lacks five of the ten books.
- 15 video files never get their URL extracted: BB_06–10, MH_07–12, CMf_12, CMf_13, CMm_15, CMm_16. Fix by widening the regex (no re-embed needed) or by normalising the files (re-embed needed).
- `VIDEO_ID` is gone from `Knowleage\` (0 files). The literal still appears as example text in `config.py:121`, and `openai_service.py:71` has `ACTUAL_ID_FROM_SOURCE&t=CALCULATED_SECONDS`.
- Re-test "What does Lustig say about honey?", "What does Seyfried say about cancer and fasting?", "Is sugar harmful?" in EN, SK, DE, AR.
- Language: the frontend sends site codes that are partly country codes (kr, vn, ir, pk, eg, bd, ph, ng, ke), and the prompt both says "respond in the user's language (code)" and "respond in the language the user writes in". Pick one rule and send a language name.
- Cross-referencing: Phase 1 (song) section exists in 422 files, short of the 480 video and book-chapter files. Phase 3 (across doctors) not started.
- 70 raw `page_XXX.md` files are embedded alongside the cleaned recipes and summaries.
- Hardening before deploy: own OpenAI key (rotate the shared one), CORS limited to the domain, rate limiting, Linux-safe source paths, a deploy config.
- `.env.example`, `backend\README.md` and `main.py:120` still carry the old port and RAG values.

Frontend
- Chat sources: `chatApi.ts:6-12` expects `{type, title, url, timestamp, chapter}` but the backend sends `{content, source, relevance_score}`. The collapsible sources list renders rows with no text.
- Chat answers are plain text (`AIChatPanel.tsx:318`), so links are not clickable.
- Mic button is a placeholder (`AIChatPanel.tsx:418-427`); no call to `/api/voice` or `/api/speak`; `conversation_history` is never sent.
- No translations are loaded. Every page string is hardcoded English; there is no i18n folder and the 31 v1 JSONs have not been brought over. `languages.ts` lists 30 languages, v1 has 31.
- Memorandum, Transcript and Exhibit pages are placeholder shells. No photos, audio or video in `React\public`. No audio player, gallery, lightbox or pagination.
- Homepage columns show hardcoded placeholder cards. No `clips.json`, MP4s, quote MP3s, background art or intro video.
- `React\dist` is a stale build from Jan 18, older than the chat wiring.

Ship
- Pushing waits for Rasti's explicit OK each time; see RESUME HERE for the pre-push check.
- The knowledge base and vector DB are ignored by git and exist only on this machine. Decide how they are backed up and how they reach Railway.
- The v1 read-aloud/TTS work (four `Front_End\` files, mostly `data\text-to-speech.js`) is committed but, per Rasti, not deployed. The live site still runs the 2025-11-05 version.
- Railway for the backend, Vercel for the frontend, then the DNS switch, then monitoring.

Housekeeping
- `Docs\_private\Recovery\` holds `sessions-index.json` and `summary.md` (key prefix redacted in this copy). The two-session index under `%USERPROFILE%\.claude\projects\C--projects-GitHub-The-Cure-They-Hid-v2-0-Knowleage\` was not copied.
- Rotate the OpenAI key before any deploy; it is shared with the takeoff-reader project.
- Nightly backup of `%USERPROFILE%\.claude\projects` is not confirmed. `cleanupPeriodDays` is already 36500.

## Session log

### 2026-11-10: cold-start recovery
Done
- Read the resume brief, master handoff, BRD v3.0, Implementation Guide v1.7, the January and regenerated handouts, the 38-entry session index (Jan 2–24, 2026) and the Jan 21 session summary.
- Checked git: 3 commits, last 2025-11-05; 1,607 tracked files, none under `v2.0\`; four modified v1 files; the GitHub repo is public.
- Read the whole backend and the React app, counted the knowledge base, ran the backend's URL regexes over every knowledge file.
- Started the backend on port 8002 against a scratch copy of `chroma_db`; `/health` returned healthy with 19,706 documents; stopped it. The real DB was not opened.
- Wrote this file. No code was changed.

Found (differences from the brief and master handoff)
- Backend work continued to Jan 28 and two song scripts date from April 2026, so "last work Jan 24" is wrong.
- The book-vs-video fix was applied, but only as prompt text; the source labels that would make it work are broken.
- The chat panel, API wiring, response-type selector, language from context, routing, LanguageContext, RTL, browser detection and saved preference all exist. The handoffs list them as unverified or not done.
- The frontend and backend disagree on the shape of `sources`.
- The backend reads its key from `backend\.env`, not from the takeoff project path.
- Most video files use the inline `**YouTube:**` format, not the table row; 15 files match neither regex.
- `chroma_db` is 266 MB, not 153 MB. `Knowleage` is 13.3 MB; 12.7 MB is the older backup. A third copy, `Knowleage - Copy (2)`, exists.
- The recovery files were not in `Docs\Recovery\`; copying them from the Claude profile folder was blocked by the permission system.

Next
1. Finish the backend citation work: correct source labels, URL extraction for the 15 files, clean prompt, then the four-language re-test.
2. Align the chat `sources` contract and render links in the chat panel.
3. Settle the content questions and the public-repo question, write `.gitignore`, and make the first v2.0 commit.

### 2026-11-10 (later): parked
Done
- Wrote `v2.0\.gitignore`: all `Knowleage*` folders, `chroma_db`, `.playwright-mcp`, every `.env` except `.env.example`, `node_modules`, `dist`, `venv`, `__pycache__`, `*.pyc`, `nul`.
- Deleted the stray zero-byte `v2.0\nul`.
- Scanned every file to be committed for secrets. No full key anywhere. `Docs\Recovery\summary.md` had the first characters of the real key twice; redacted in that copy.
- First local commit of v2.0 on `main`: "v2.0: first commit, project parked (recovery Nov 2026)". 102 files, about 1.3 MB: backend, React source and config, scripts, `vectorize_kb.py`, Docs, this file, `.gitignore`. Not pushed.
- Added the RESUME HERE section. No app code was changed.

Decided
- Commit locally, never push for now. The repo is public; Rasti chose to commit locally and review before any push.
- `.claude\settings.local.json` stays untracked (machine-local permissions).
- The four modified v1 files in `Front_End\` were left exactly as they were.

Next
- See RESUME HERE: the citation fix, then the sources shape, clickable links and the four-language re-test.

### 2026-11-10 (closing): made safe to publish
Done
- The local commit described in the previous entry was undone (`git reset --soft`) before anything was pushed, and redone without the private files. The "102 files" commit no longer exists.
- Moved into `Docs\_private\` (ignored via `v2.0\.gitignore`): `Recovery\`, `New_Handouts\`, the master handoff, the resume brief, the parked-status note, Implementation Guide v1.7, session handouts 03 and 05, and four knowledge-base build scripts from `scripts\`.
- Root `.gitignore` now ignores `.claude/settings.local.json` at any depth.
- Reworded this file so nothing in it comes from private correspondence, and so it describes the ignored folders only as source material. The seed-oil tone and the "selling supplements" lyric are kept as unattributed open decisions.
- Two local commits on `main`: "v2.0: first commit, project parked (recovery Nov 2026)" (86 files under `v2.0\` plus the root `.gitignore`) and "v1: read-aloud/TTS work in progress (late 2025, not deployed)" (the four `Front_End\` files, with the ElevenLabs API key in `data\text-to-speech.js` replaced by the placeholder `YOUR_ELEVENLABS_API_KEY`).
- Re-ran the secret scan and searched both commits for sensitive terms; results were shown to Rasti before any push.

Decided
- Private notes live in `Docs\_private\`, untracked, because the repo is public. They exist only on this machine.
- The v1 TTS edits are committed as work in progress so the working tree is clean; they are not deployed.
- No push without Rasti's explicit OK.

Next
- Push when Rasti approves, then confirm `v2.0\` is visible on GitHub.
- On return: RESUME HERE.

### 2026-11-10 (final): published
Done
- Reworded five lines in three tracked docs (`06_SESSION_HANDOUT_ReactFrontend.md`, `BRD_Section_8_UPDATE_v2.9.md`, `TheCureTheyHid_BRD_v3_0.md`) to say "book chapters", and folded the change into the v2.0 commit. No app code was changed.
- Removed the earlier unpushed local commits from this machine's git history (`git reflog expire --expire=now --all`, `git gc --prune=now`). `git log --all` shows five commits and `git fsck` reports nothing unreachable.
- Path check on `git ls-files` and `git log --all --name-only`: nothing from the ignored folders, no `.env` other than the two `.env.example` files, no audio, PDF or database files. Largest pushed file is `React\package-lock.json` (135 KB).
- Secret scan of the full history, including the three 2025 commits: gitleaks 8.30.1 (`gitleaks git --log-opts="--all"`) found no leaks; a manual pattern search of every added line found only placeholders (`YOUR_ELEVENLABS_API_KEY`, `OPENAI_API_KEY=sk-...`, `sk-your-key-here`, `DB_PASS=your_db_password`) and code that reads the key from settings.
- Pushed to `origin main`: `fd09cde` "v2.0: first commit, project parked (recovery Nov 2026)" (87 files) and `2f2f0eb` "v1: read-aloud/TTS work in progress (late 2025, not deployed)" (4 files). Confirmed without a login that `v2.0/` is on GitHub with `.gitignore`, `CLAUDE.md`, `Docs`, `React`, `backend`, `scripts`, `vectorize_kb.py` and nothing else.

Decided
- The three docs stay public with reworded lines rather than moving to `Docs\_private\`, so the current BRD stays in the repo.
- The parked-status note stays in `Docs\_private\`.
- gitleaks is now installed on this machine (winget). Run it over `--all` before every push.

Next
- Revoke the old ElevenLabs key in the ElevenLabs account if that has not been done; it was never pushed, but it sat in a working file.
- Back up `Knowleage\`, `chroma_db\`, the `.env` files and `Docs\_private\`; they exist only on this machine.
- On return: RESUME HERE.

At the end of every session, append a dated entry to the Session log: what was done, what was decided and why, what is next. Update Open items and Hard-won rules if anything changed.
