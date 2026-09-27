<!-- janitor:begin:overview -->
<!-- janitor:fingerprint:overview sha256=9d8a42a000ed08a31f596fac47b1c84b5671aaefe5ae31b3336f495082f9b2e0 managed=5b450fd3739a69205ffa8c823f713562589febc3215245b38463aeed2a7357a6 -->
# LLM-OVERVIEW — kid-friendly-ai
> Current compressed briefing. Updated 2026-09-25. Agent behavior is defined in `AGENTS.md`. This derived file is not an independent authority.

## What this repo is
Kid-Friendly AI Buddy is a Next.js 14 web application designed as an educational, interactive, and safe AI companion ("Buddy") for children aged 6–12 (specifically optimized for smart 6-year-old reading comprehension). It features voice interaction (speech-to-text and text-to-speech), AI chat streaming, educational mini-games, and LLM-based safety prompts with zero PII retention and ephemeral session management.

## Machine & Host Ownership
- **Checkout Path**: `/Volumes/2TB_SSD/GitHub/kid-friendly-ai`
- **Host Platform**: Linux 6.17.0-1020-oracle arm64 (Ubuntu SMP)
- **Git Origin**: `https://github.com/Khamel83/kid-friendly-ai.git` (`origin/main` at commit `65f0d43bbe6cd332fb8a060b91709922d3492ea4`)
- **Hosting Targets Documented**: Vercel (primary), Docker Compose (multi-stage Next.js build, Nginx reverse proxy, Redis caching, Prometheus/Grafana monitoring), and AWS (ECS Fargate, RDS PostgreSQL, CloudFront, ALB via Terraform and CloudFormation). No deployment is verified as live.

## What is actually built
- **Frontend Core**: Next.js 14 application using TypeScript and Tailwind CSS. The root orchestrator is `src/pages/index.tsx`, supported by `src/pages/_app.tsx`.
- **UI Components**:
  - `CharacterCompanion`: Animated robot buddy managing expressions and interaction states.
  - `SpeechControls`: Audio interaction interface for speech recognition and TTS playback.
  - `Fixed Action Bar` (`UX-001.1`): Bottom-fixed action bar with 48x48px tap targets (Talk, Read Aloud, Mute, Back) with keyboard navigation and audio state management (completed).
  - Games: `MiniGame`, `AnimalGame` (guessing game with emoji rewards), and `PatternPuzzleGame`.
  - Auxiliary UI: `SoundControls`, `OfflineIndicator`, and `ErrorBoundary`.
- **API Routes**:
  - `/api/ask` (`POST`): Proxies chat requests to OpenRouter (`google/gemini-2.5-flash-lite`) with Server-Sent Events (SSE) streaming.
  - `/api/tts` (`POST`): Converts text to speech audio buffers (supports multiple languages and voices).
  - `/api/transcribe` (`POST`): Audio transcription from microphone capture.
  - `/api/health` (`GET`): Service health checks, uptime, and system metric reporting.
  - `/api/analytics` (`POST`): Anonymous, privacy-focused interaction tracking.
- **Safety & Prompting**:
  - System-prompt-driven safety guardrails (`SAFE-001.1`) and kid-safe prompt templates (`SAFE-001.2`) in `src/utils/aiPrompt.ts` (avoiding brittle keyword/regex filtering).
- **Client Storage & Audio Pipeline**:
  - Web Audio API integration and sound library under `public/sounds/`.
  - Local state persistence using `localStorage`, `sessionStorage`, and IndexedDB schemas (`src/utils/offlineManager.ts`).
- **Feature Status (from Verification Matrix)**:
  - Completed: `SAFE-001.1` (Content Safety Filter), `SAFE-001.2` (Kid-Safe Prompt Templates), `UX-001.1` (Fixed Action Bar).
  - Pending: `UX-003.1` (Sticker Book Foundation), `GAME-002.1` (Enhanced Math Game), `PWA-001.1` (Service Worker), `A11Y-001.1` (Core Accessibility), `PARENTAL-001.1` (Parental Controls), `TEST-001.1`/`TEST-003.1` (Testing Infrastructure), and additional infrastructure tasks.

## Canonical entry points
- **Development Server**: `npm run dev` (starts local development on `http://localhost:3000`)
- **Production Build & Run**: `npm run build` followed by `npm start`
- **Code Quality & Testing**:
  - Type checking: `npm run type-check`
  - Linting: `npm run lint`
  - Unit/Integration tests: `npm test` (`npm run test:watch`, `npm run test:coverage`)
  - Performance & Security: `npm run audit`, `npm run bundle-analyzer`, `npm run security-audit`
- **Application Routing**:
  - Main UI: `src/pages/index.tsx`
  - Backend API: `src/pages/api/ask.ts`, `src/pages/api/tts.ts`, `src/pages/api/transcribe.ts`, `src/pages/api/health.ts`, `src/pages/api/analytics.ts`
- **Container & Cloud Orchestration**:
  - Docker Compose: `docker-compose up -d` (development stack) or `docker-compose -f docker/docker-compose.prod.yml up -d` (production stack)
  - AWS Deployment: `./aws/deploy-aws.sh [environment] [region]`
  - Vercel Deployment: `vercel` or `vercel --prod`
<!-- janitor:end:overview -->
