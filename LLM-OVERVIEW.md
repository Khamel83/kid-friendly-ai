# LLM-OVERVIEW — kid-friendly-ai
> Current compressed briefing. Updated 2026-09-19. Agent behavior is defined in `AGENTS.md`. This derived file is not an independent authority.

## What this repo is
Kid-Friendly AI Buddy (`kid-friendly-ai`) is a full-stack Next.js web application providing an interactive, educational, and safe AI companion for children aged 6–12. The application integrates real-time audio processing and Voice Activity Detection (VAD), dual-mode AI reasoning (local Ollama or cloud models via OpenRouter/OpenAI), multi-backend text-to-speech (local Piper TTS and cloud ElevenLabs streaming), educational mini-games (Space Explorer, Emoji Detective, Pattern Puzzles, Animal Quiz/Adventure), and COPPA/GDPR-aligned content filtering and parental controls.

## Machine & Host Ownership
- **Production Host:** Listed as `unknown` in `homelab.yaml` (`unit: kid-friendly-ai`, lifecycle: `development`, managed by: `unknown`, monitoring: `standby`).
- **Local Companion Host:** Mac Mini configured to run local Piper TTS (`macmini/piper-server.py` on FastAPI/Uvicorn) and Ollama for local model inference serving `buddy.khamel.com`.
- **Deployment Targets:** Vercel serverless platform (`https://kid-friendly-ai.vercel.app`), containerized Docker environments (`docker-compose.yml`, `docker/docker-compose.prod.yml`), AWS infrastructure (`aws/cloudformation`, `aws/terraform`), and Linux hosts running systemd (`buddy.service`).
- **Status Probe:** Disabled (`JANITOR_RUN_STATUS_PROBE=1` required); no `AGENTS.md` is present in the repository.

## What is actually built
- **Core Web Application:**
  - Built on Next.js 14.0.4, React 18.2.0, and TypeScript (`package.json`).
  - Next.js configuration (`next.config.js`) enforces `reactStrictMode`, SWC minification (`swcMinify: true`), response compression (`compress: true`), disabled `poweredByHeader`, `images.domains` set to `['localhost']`, and builds bypassing lint/typecheck errors (`ignoreDuringBuilds: true`, `ignoreBuildErrors: true`).
  - Bundle inspection supported via `@next/bundle-analyzer` triggered when `ANALYZE=true`.
  - Progressive Web App (PWA) support with Service Worker (`/sw.js`) and manifest (`/manifest.json`).
- **AI & Model Orchestration Subsystem:**
  - Uses the OpenAI Node SDK (`openai` ^4.95.0) supporting OpenAI and OpenRouter endpoints (`OPENROUTER_API_KEY`, `OPENAI_API_KEY`).
  - Configurable default model (`DEFAULT_AI_MODEL=google/gemini-2.5-flash-lite`), token cap (`MAX_TOKENS=500`), and temperature (`AI_TEMPERATURE=0.8`).
  - Dual-mode architecture supporting cloud routing or local model inference via Ollama on a Mac Mini.
  - Child-tailored system prompts calibrated for specific age profiles (including age 7).
- **Voice & Audio Pipeline:**
  - Custom AudioWorklet processor (`public/enhanced-audio-processor.js`): `EnhancedAudioProcessor` provides real-time `noiseReduction` (default 0.5), `voiceThreshold` (default 0.3), `gain` (default 1.0), Float32 1024-sample circular history buffering, and Voice Activity Detection (VAD).
  - Speech UI: Click-to-talk toggle, custom voice card styling, and silence-based auto-stop detection.
  - Multi-Backend Text-to-Speech (TTS):
    - Cloud ElevenLabs TTS (`elevenlabs-tts.ts`): Sentence-streaming integration using ElevenLabs flash models, kid-friendly voice profiles, and token/usage tracking.
    - Local Piper TTS (`macmini/piper-server.py`): FastAPI HTTP service with permissive CORS middleware (`*`), serving ONNX voice checkpoints from `voices/` (defaulting to `en_US-lessac-medium`) with in-memory model caching (`voice_cache`).
- **Educational Mini-Games & Features:**
  - Interactive educational mini-games: Space Explorer and Emoji Detective.
  - Pattern Puzzle module controlled via `NEXT_PUBLIC_ENABLE_PATTERN_PUZZLE`.
  - Animal Quiz / Adventure module controlled via `NEXT_PUBLIC_ENABLE_ANIMAL_QUIZ`.
  - Reward and engagement system using sticker collections.
  - Sound effects toggleable via `NEXT_PUBLIC_ENABLE_SOUND_EFFECTS`.
- **Safety, Privacy & Parental Controls:**
  - Privacy safeguards and content safety filters designed for COPPA and GDPR compliance.
  - Parental controls suite toggled via `NEXT_PUBLIC_ENABLE_PARENTAL_CONTROLS`.
- **Health Checks & Observability:**
  - Root standalone health probe (`healthcheck.js`): Node.js HTTP/HTTPS ping against local host and port with configurable retries.
  - Docker health probe (`docker/healthcheck.js`): Validates HTTP/HTTPS API status, Redis connectivity (`REDIS_HOST:REDIS_PORT`), memory threshold (<500MB), and CPU utilization threshold (<80%).
  - Deployment verification script (`verify-deployment.js`): Validates HTTP 200 responses for `/`, `/api/health`, `/sw.js`, and `/manifest.json`.
  - Homelab project contract (`homelab.yaml`): Schema `homelab.project/v1`, lifecycle `development`, monitoring state `standby`, event sink `homelab-api:/observations`.

## Canonical entry points
- **Next.js Web Application:**
  - `npm run dev` — Starts Next.js development server on `http://localhost:3000`.
  - `npm run build` — Compiles production Next.js application using SWC.
  - `npm run start` — Runs the compiled production Next.js server.
  - `npm run export` — Runs `next build && next export` for static HTML export.
- **Docker Container Services:**
  - `docker-compose.yml` — Runs service `app` (`kid-friendly-ai-app`) on port 3000 using Dockerfile target `runner`, mounting `./public` and `./logs`.
  - `docker/docker-compose.prod.yml` & `docker/entrypoint.sh` — Production Docker compose configuration and container entrypoint script.
- **Local Audio / TTS Service:**
  - `python3 macmini/piper-server.py` — Runs the FastAPI Piper TTS HTTP server for local voice synthesis on `buddy.khamel.com`.
- **System Service Daemon:**
  - `buddy.service` — Linux systemd service unit file for managing companion host processes.
- **Deployment & Verification Scripts:**
  - `deploy.sh` / `deploy-docker.sh` — Host and container deployment scripts.
  - `verify-deployment.js` — Post-deployment verification targeting `/`, `/api/health`, `/sw.js`, and `/manifest.json`.
  - `healthcheck.js` / `docker/healthcheck.js` — Health check probes used by Docker container healthchecks.
  - `aws/deploy-aws.sh` — AWS deployment automation across CloudFormation and Terraform templates (`aws/`).
- **Test & Quality Verification:**
  - `npm test` (`jest`) / `npm run test:ci` — Runs unit and component test suites via Jest.
  - `npm run e2e` (`playwright test`) — Runs end-to-end browser test suites.
  - `npm run type-check` (`tsc --noEmit`) — Runs TypeScript static type checking.
  - `npm run lint` / `npm run lint:fix` — Next.js ESLint linting and auto-fixing.
  - `npm run audit` — Runs Lighthouse performance and accessibility audits against `http://localhost:3000`.
  - `npm run security-audit` — Runs moderate-level dependency vulnerability audits via `npm audit`.
  - `npm run bundle-analyzer` — Runs Next.js build with bundle visualizer analysis.
