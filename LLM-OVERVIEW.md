# LLM-OVERVIEW — kid-friendly-ai
> Current compressed briefing. Updated 2026-09-27. Agent behavior is defined in `AGENTS.md`. This derived file is not an independent authority.

## What this repo is
Kid-Friendly AI Buddy (`kid-friendly-ai`) is a web-based educational and conversational AI companion tailored for children aged 6–12. It provides dual-mode AI conversation (cloud via OpenRouter/OpenAI and local via Ollama), browser-based speech recognition, client-side AudioWorklet audio filtering, text-to-speech synthesis (ElevenLabs streaming and local Piper TTS), interactive mini-games (Space Explorer, Emoji Detective, Pattern Puzzle, Animal Quiz), and parental control mechanisms. Tracked under the `homelab.project/v1` specification as a development-lifecycle service owned by `homelab`.

## Machine & Host Ownership
- **Homelab Project Registry (`homelab.yaml`)**: Specifies runtime host as `unknown` (`managed_by: unknown`, systemd unit `kid-friendly-ai`, monitoring state `standby`).
- **Local Mac Mini (`macmini/piper-server.py`)**: Designated host for local offline inference running Ollama and a Python FastAPI Piper TTS service serving `buddy.khamel.com`.
- **Host Systemd (`buddy.service`)**: System service definition configured to manage the application unit on a local Linux host.
- **Container Environment (`docker-compose.yml`)**: Local/containerized deployment running `kid-friendly-ai-app` exposing port `3000`.
- **Cloud Targets**: Vercel (`https://kid-friendly-ai.vercel.app` referenced in `verify-deployment.js` and `NEXT_PUBLIC_VERCEL_URL`) and AWS (`aws/` CloudFormation, Terraform, and `deploy-aws.sh`).
- **Live Status Probe**: Status probe disabled during briefing generation (`JANITOR_RUN_STATUS_PROBE=1` not set).

## What is actually built
- **Core Web Application (Next.js & React)**:
  - Built on Next.js `14.0.4`, React `18.2.0`, React-DOM `18.2.0`, Redux Toolkit `^2.9.0`, and TypeScript.
  - Configured in `next.config.js` with SWC minification, React Strict Mode, gzip/brotli compression, image domain configuration (`localhost`), and bundle analyzer integration (`@next/bundle-analyzer`).
- **Dual-Mode AI Engine**:
  - **Cloud Mode**: Uses the official `openai` SDK (`^4.95.0`) routed through OpenRouter (`OPENROUTER_API_KEY`) or direct OpenAI (`OPENAI_API_KEY`). Defaults to model `google/gemini-2.5-flash-lite`, temperature `0.8`, and max token limit `500` via environment configuration.
  - **Local Mode**: Configured for local inference via Ollama and localized TTS on a Mac Mini node.
- **Audio & Speech Pipeline**:
  - **Audio Worklet (`public/enhanced-audio-processor.js`)**: Real-time client-side DSP implementing `noiseReduction`, `voiceThreshold`, and `gain` parameter descriptors, Voice Activity Detection (VAD) with silence frame detection, and a 1024-sample circular history buffer.
  - **Speech-to-Text**: Web Speech API input with click-to-talk toggle and auto-stop on silence detection.
  - **Cloud TTS (`elevenlabs-tts.ts`)**: ElevenLabs flash model sentence-streaming text-to-speech with kid-friendly voice profiles and client-side usage tracking.
  - **Local TTS Server (`macmini/piper-server.py`)**: Standalone FastAPI service with CORS middleware loading Piper ONNX voice models (e.g., `en_US-lessac-medium`) cached in memory from `./voices/`.
- **Educational Games & Activities**:
  - Mini-games: Space Explorer and Emoji Detective question-and-answer engines.
  - Feature-flagged components: Pattern Puzzle (`NEXT_PUBLIC_ENABLE_PATTERN_PUZZLE`), Animal Quiz/Adventure (`NEXT_PUBLIC_ENABLE_ANIMAL_QUIZ`), and Sticker Collection reward system.
- **Safety, Governance & Offline Support**:
  - System prompts calibrated for age 7 readability, content filtering, and safety compliance (COPPA/GDPR aligned).
  - Parental controls toggle (`NEXT_PUBLIC_ENABLE_PARENTAL_CONTROLS`) and sound effect toggles (`NEXT_PUBLIC_ENABLE_SOUND_EFFECTS`).
  - Progressive Web App support via service worker (`/sw.js`) and web app manifest (`/manifest.json`).
- **Operational Health & Infrastructure Monitoring**:
  - `healthcheck.js`: Standalone Node.js HTTP health check probe for Docker container lifecycle.
  - `docker/healthcheck.js`: Comprehensive health check validating HTTP endpoint `/api/health`, Redis connectivity (`REDIS_HOST:6379`), memory limit thresholds (500MB), and CPU thresholds (80%).
  - `verify-deployment.js`: Node.js deployment verification suite testing `/`, `/api/health`, `/sw.js`, and `/manifest.json`.
  - Multi-stage `Dockerfile` (runner stage targeting Node.js production runtime), `docker-compose.yml`, and `docker/docker-compose.prod.yml`.

## Canonical entry points
- **Next.js Development Server**: `npm run dev` (`next dev`, runs on `http://localhost:3000`).
- **Next.js Production Server**: `npm run start` (`next start`, requires `npm run build`).
- **HTTP & API Endpoints**:
  - `/` : Core web client interface, chat buddy, and game dashboard.
  - `/api/health` : Application status and health check endpoint.
  - `/manifest.json` : Progressive Web App manifest.
  - `/sw.js` : Progressive Web App service worker.
- **Local TTS Server**: `python3 macmini/piper-server.py` (FastAPI / Uvicorn server on Mac Mini).
- **Container Entrypoint**: `docker compose up -d` using `docker-compose.yml` (service `app`, container `kid-friendly-ai-app`).
- **Systemd Service**: `systemctl start buddy.service` (`buddy.service` unit).
- **Verification & Testing**:
  - `npm test` / `npm run test:ci` : Jest test runner (`jest.config.js`, `__tests__/`).
  - `npm run e2e` / `npm run e2e:ui` : Playwright end-to-end testing suite.
  - `node verify-deployment.js [BASE_URL]` : Automated deployment smoke testing.
  - `node healthcheck.js` : Standalone container health check.
- **Quality & Static Analysis**:
  - `npm run type-check` : TypeScript validation (`tsc --noEmit`).
  - `npm run lint` / `npm run lint:fix` : Next.js ESLint linting.
  - `npm run format:check` / `npm run format` : Prettier formatting.
