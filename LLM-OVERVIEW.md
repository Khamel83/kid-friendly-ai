# LLM-OVERVIEW — kid-friendly-ai
> Current compressed briefing. Updated 2026-10-04. Agent behavior is defined in `AGENTS.md`. This derived file is not an independent authority.

## What this repo is

A safe, interactive AI companion web app for children aged 6–12. Built as a Next.js 14 PWA with dual-mode AI (local Mac Mini via Ollama + cloud via OpenRouter), voice interaction (Web Speech API + Piper TTS), educational games, parental controls, and content filtering. Deployed via Docker Compose, Vercel, AWS, or homelab systemd. Repository is under active development with recent commits adding dual-mode AI, new games, and voice UX improvements.

## Machine & Host Ownership

This repo runs on multiple targets: a Mac Mini (local AI via Ollama + Piper TTS HTTP server), a Linux homelab host (systemd `buddy.service` + Docker Compose), Vercel (cloud deployment), and optionally AWS (CloudFormation/Terraform configs present). The homelab.yaml contract designates `kid-friendly-ai` as the systemd unit with homelab-api as the monitoring/observability sink. No single canonical production host is confirmed; deployment target is environment-dependent.

## What is actually built

### Core Application
- **Framework**: Next.js 14.0.4 (App Router), React 18, TypeScript, SWC minification
- **AI Backend**: Dual-mode — local Mac Mini (Ollama) and cloud (OpenRouter, default model `google/gemini-2.5-flash-lite`). OpenAI SDK (`^4.95.0`) used as client. Configurable via `DEFAULT_AI_MODEL`, `MAX_TOKENS` (default 500), `AI_TEMPERATURE` (default 0.8).
- **Voice Pipeline**: Web Speech API for speech-to-text; Piper TTS (`macmini/piper-server.py`) for local text-to-speech with CORS, voice caching, and multiple voice models. ElevenLabs TTS was added then removed (commit `941f9bb`); Piper is the current local TTS solution.
- **Audio Processing**: `public/enhanced-audio-processor.js` — AudioWorklet with noise reduction, voice activity detection (VAD), gain control, and silence auto-stop (commit `30ead69`).
- **Games**: Pattern Puzzle, Animal Quiz, Space Explorer, Emoji Detective — all feature-flagged via `NEXT_PUBLIC_ENABLE_*` env vars.
- **Parental Controls & Safety**: Content filtering, COPPA/GDPR compliance claims, feature-flagged via `NEXT_PUBLIC_ENABLE_PARENTAL_CONTROLS`.
- **PWA**: Service worker (`/sw.js`), web manifest (`/manifest.json`), offline mode support.

### API & Routes
- `/api/health` — health check endpoint (verified by `verify-deployment.js`)
- `/` — main application page
- Next.js API routes for AI chat inference (OpenRouter/OpenAI)

### Deployment Infrastructure
- **Docker**: Multi-stage `Dockerfile` (target: `runner`), `docker-compose.yml` with app service, healthcheck (`node healthcheck.js`), volume mounts for `./public` and `./logs`, network isolation
- **Vercel**: Primary cloud deployment target (`NEXT_PUBLIC_VERCEL_URL`)
- **AWS**: `aws/` directory with CloudFormation, Terraform, and deploy scripts
- **Homelab**: `homelab.yaml` project contract, `buddy.service` systemd unit, `docker/docker-compose.prod.yml`
- **Health Checks**: `healthcheck.js` (standalone HTTP), `docker/healthcheck.js` (comprehensive — includes Redis connectivity, memory/CPU thresholds), `verify-deployment.js` (post-deploy endpoint verification)

### Configuration & Feature Flags
- `NEXT_PUBLIC_ENABLE_VOICE_INPUT` (default: true)
- `NEXT_PUBLIC_ENABLE_PARENTAL_CONTROLS` (default: true)
- `NEXT_PUBLIC_ENABLE_SOUND_EFFECTS` (default: true)
- `NEXT_PUBLIC_ENABLE_PATTERN_PUZZLE` (default: true)
- `NEXT_PUBLIC_ENABLE_ANIMAL_QUIZ` (default: true)
- `OPENROUTER_API_KEY`, `OPENAI_API_KEY` — AI provider keys
- `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_VERCEL_URL` — deployment URLs

### Testing
- **Unit/Integration**: Jest with Testing Library (`__tests__/components`, `__tests__/pages`), `jest.config.js`, `setup.ts`
- **E2E**: Playwright (`e2e`, `e2e:ci`, `e2e:ui` scripts)
- **Disabled tests**: `disabled-tests/performanceMonitor.ts`, `testHelpers.ts`

### Monitoring & Observability
- Homelab-api integration for event sink and observations
- `MONITORING_GUIDE.md` documentation
- Docker healthcheck with 30s interval, 10s timeout, 3 retries
- Redis dependency in comprehensive health check (configurable via `REDIS_HOST`, `REDIS_PORT`, `REDIS_PASSWORD`)

### Key Dependencies
- `next` 14.0.4, `react` ^18.2.0, `react-dom` ^18.2.0
- `openai` ^4.95.0 (AI API client)
- `@reduxjs/toolkit` ^2.9.0 (state management, devDep)
- Babel toolchain for Jest transpilation
- Piper TTS + FastAPI + Uvicorn (Mac Mini TTS server, Python)

## Canonical entry points

| Entry Point | Purpose |
|---|---|
| `npm run dev` | Local development server |
| `npm run build && npm start` | Production build and serve |
| `docker-compose up` | Containerized deployment |
| `deploy.sh` / `deploy-docker.sh` | Deployment scripts |
| `healthcheck.js` | Container health check |
| `verify-deployment.js` | Post-deployment verification |
| `macmini/piper-server.py` | Local TTS server (Mac Mini) |
| `buddy.service` | systemd unit (homelab) |
| `homelab.yaml` | Homelab project contract |
| `next.config.js` | Next.js configuration |
| `docker/docker-compose.prod.yml` | Production Docker Compose |
| `aws/deploy-aws.sh` | AWS deployment |
| `__tests__/` | Test suite root |

<!-- janitor:brief-provenance
{"body_sha256": "eee8d24a9a07b5be48bf2a45057b2cc009142e5773ed1dff26ac54a0f4e80d4e", "default_branch": "main", "generated_at": "2026-10-04T12:48:01+00:00", "input_dirty": false, "input_hashes": {"LLM-OVERVIEW.md": "b5056d609fe610b4baeda691d9448691850e2fb1e2d8afe31f9b7053b4e30008", "README.md": "38152a1a445301d776939c521aaf4c18997fc9e01aadade67ddbbff51e03582c", "docker-compose.yml": "87ba098afb7f6f92680ee9fea70c02daa878d4f737c443c8cc333ff782241b20", "docker/healthcheck.js": "0378a1756176167d2efd85cc9576f816ff7c55b89c9e2fab07cad4c5d8ba6189", "healthcheck.js": "8e4fdef63b4c59d22fee0a399d0d2ecdcb542d88b962e79c9ed7c4d2bbb2b215", "homelab.yaml": "5d6642d87cc7d94646096440ef21336516eb55ad56929c08201cbf2afa5631dd", "macmini/piper-server.py": "67f170720b45d89332d544e272915d71d04d6d426cedf9150e065937a446d0df", "next.config.js": "374857b8fbc0d5e708e295f9bfac6d9bbdb8789a229377141cf5adaa64a5aeee", "package.json": "e4d4b3dac514f1f154dfed52386c75cb08728b6bd50fac9ac94c55ffaff69607", "public/enhanced-audio-processor.js": "d04a4dd8f824739aafed7705b6230a35b48cd86b6c194054bcc6f255e6b8e1aa", "verify-deployment.js": "c5f7f4fb8502b6bf1a029e278770ec8dea81bf3a4f0435f9244942232927d09d"}, "lifecycle": "live_nonfork", "observed_default_branch_sha": "8947fc3ac0078b38bac5dea9c2ec7fc7e651f39e", "origin_repository": "Khamel83/kid-friendly-ai", "prompt_sha256": "2f0f82fd341cfa7706d33165ef86884db7c2fa5f189010338a3e1a4e8a0a8d1e", "repository": "Khamel83/kid-friendly-ai", "repository_id": "R_kgDOOXqybg", "schema": "janitor.brief/v1", "source_observed_at": "2026-10-04T12:47:06+00:00", "source_sha": "6278a9c8848e9f435a97b8ea20310710ec98855c", "source_status": "local_commit", "visibility": "public"}
-->
