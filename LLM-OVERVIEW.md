# LLM-OVERVIEW — kid-friendly-ai
> Current compressed briefing. Updated 2026-09-13. Agent behavior is defined in `AGENTS.md`. This derived file is not an independent authority.

## What this repo is
Kid-Friendly AI Buddy (`kid-friendly-ai`) is a safe, interactive, educational web application and AI companion designed for children aged 6–12. Built with Next.js 14, React 18, and Web Audio APIs, it provides speech-to-text voice interaction, local/cloud dual-mode text-to-speech (ElevenLabs / Piper TTS), LLM options (OpenAI, OpenRouter with Gemini 2.5 Flash Lite, local Ollama on Mac Mini), educational mini-games (Pattern Puzzle, Animal Adventure, Space Explorer, Emoji Detective), and parental safety controls.

## Machine & Host Ownership
- **Homelab Contract**: Registered in `homelab.yaml` as service `kid-friendly-ai` (owner: `homelab`, lifecycle: `development`, state: `standby`).
- **Production / Host Targets**:
  - Cloud deployment targeted at Vercel (`https://kid-friendly-ai.vercel.app`) and static export (`next export`).
  - Container deployment via Docker (`Dockerfile`, `docker-compose.yml`, service `kid-friendly-ai-app` on port 3000).
  - Local systemd service via `buddy.service`.
  - Local host companion running on Mac Mini running Piper TTS HTTP server (`macmini/piper-server.py` on FastAPI/Uvicorn) alongside local Ollama inference server.

## What is actually built
- **Core App Framework**: Next.js 14 (`14.0.4`), React 18 (`18.2.0`), TypeScript, Tailwind CSS, Jest, Playwright, Lighthouse.
- **AI & Model Integration**:
  - Multi-provider support using `openai` client library (`^4.95.0`).
  - Dual-mode architecture supporting local inference (Mac Mini via Ollama) and free cloud fallback (OpenRouter targeting `google/gemini-2.5-flash-lite`, OpenAI API).
- **Voice & Audio Infrastructure**:
  - `public/enhanced-audio-processor.js`: `AudioWorkletProcessor` subclass handling noise reduction, voice threshold filtering, and gain control.
  - Sentence-streaming TTS using ElevenLabs flash model and free tier integration.
  - Local fallback TTS: Python FastAPI server in `macmini/piper-server.py` exposing CORS-enabled endpoints for Piper TTS ONNX models (`en_US-lessac-medium`).
  - Click-to-talk toggle, silence auto-stop, and voice card selection.
- **Educational Mini-Games & Features**:
  - Pattern Puzzles, Animal Adventure / Quiz, Space Explorer, and Emoji Detective.
  - Sticker collection reward system and multi-language support (English, Spanish, French, German, Chinese).
- **Operations, Monitoring & Health**:
  - Container health check scripts in `healthcheck.js` and `docker/healthcheck.js` checking HTTP accessibility, Redis connectivity, and CPU/memory bounds.
  - Deployment verification tool `verify-deployment.js` testing `/`, `/api/health`, `/sw.js`, and `/manifest.json`.
  - Infrastructure automation under `aws/` (Terraform, CloudFormation) and bash deployment scripts (`deploy.sh`, `deploy-docker.sh`).

## Canonical entry points
- `package.json`: Contains primary scripts (`npm run dev`, `npm run build`, `npm run start`, `npm run test`, `npm run lint`, `npm run e2e`).
- `docker-compose.yml`: Standard container orchestration definition mapping port 3000.
- `macmini/piper-server.py`: Entry point for local Mac Mini Piper TTS FastAPI server.
- `healthcheck.js` & `verify-deployment.js`: Node.js system and web endpoint validation scripts.
- `homelab.yaml`: Central Homelab project contract metadata file.
