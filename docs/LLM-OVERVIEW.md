# LLM Overview — kid-friendly-ai
- **Repository Visibility:** Public (free access)
- **Repository URL:** [https://github.com/Khamel83/kid-friendly-ai](https://github.com/Khamel83/kid-friendly-ai) (External LLMs can view full source code and history at this URL)
- **Assigned Tier:** standard
- **Update Cadence:** Auto-updated (daily cron)

## What This Repo Is
A safe, interactive, and educational AI companion designed specifically for children aged 6-12. Built with modern web technologies and child-friendly interfaces.

## Why It Exists
This repo exists to package the project's main workflow into a reusable code or operations surface.

## Source of Truth
- Canonical files are repo-local docs such as README, AGENTS, CLAUDE, and docs/ when present.
- This overview is generated from local evidence and should be treated as a compressed briefing, not the sole authority.
- Highest-signal local docs discovered: `README.md`, `LLM-OVERVIEW.md`

## Current State
*Status: 🟢 active from local git history*

**Active work:**
- 30ead69 fix: click-to-talk toggle + voice card styles + silence auto-stop
- f690640 feat: add dual-mode AI — local (Mac Mini) + free cloud (OpenRouter)
- a155268 feat: improve Space & Emoji games with more questions and better UX
- 064f923 Add Space Explorer and Emoji Detective games to make it less boring
- 941f9bb feat: remove TTS, add icons, update prompt for age 7
- 49ad0a5 feat: sentence-streaming TTS with ElevenLabs flash model

**Known issues:**
- No known issue found in recent commit subjects or local TODO/BLOCKERS docs.

**Recent changes (7 days):**
- No commits in the last 7 days.

## Architecture Surface
- Stack marker: Node/JavaScript
- Stack marker: Docker Compose service
- Stack marker: Vercel deployment
- Stack marker: systemd service
- Top-level entry: `__tests__/`
- Top-level entry: `API_REFERENCE.md`
- Top-level entry: `ARCHITECTURE.md`
- Top-level entry: `aws/`

## Key Commands
- `npm run dev  # next dev`
- `npm run build  # next build`
- `npm run start  # next start`
- `npm run lint  # next lint`
- `npm run lint:fix  # next lint --fix`
- `npm run type-check  # tsc --noEmit`
- `npm run format  # prettier --write .`
- `npm run format:check  # prettier --check .`
- `npm run test  # jest`
- `npm run test:watch  # jest --watch`

## Interfaces and Dependencies
- **Runs on:** Not declared in local repo evidence.
- **Calls out to:** See repo docs and config files.
- **Called by:** Not declared in local repo evidence.
- **Env vars required:** `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_VERCEL_URL`, `NODE_ENV`, `OPENAI_API_KEY`, `OPENROUTER_API_KEY`

## Important Docs
| File | What It Does |
|---|---|
| `README.md` | Local project documentation |
| `docs/LLM-OVERVIEW.md` | Local project documentation |

## Critical Rules
- Preserve repo-local instructions in `AGENTS.md`, `CLAUDE.md`, or README when present.
- Do not infer behavior from the repository name alone; verify against local docs and source.

## Open Questions / What To Critique
- Are the architecture boundaries obvious from the current docs and top-level structure?
- Are the key commands and entry points sufficient for a new contributor or another model to get traction quickly?
- Are there missing interface, API, job, or service surfaces that should be named explicitly here?

## What To Change Next
- Tighten any vague architecture or dependency descriptions that still require repo spelunking.
- Promote the most important missing operational or API docs into explicit source-of-truth files.

## Gotchas
- Tiering changes depth, not section shape.
- This file is a briefing artifact, not the only source of truth.

## Generation Notes
- Generated from local evidence only: git history, top-level structure, candidate docs, and env examples.
- Some descriptions are inference; verify against source-of-truth docs before making exact claims.
