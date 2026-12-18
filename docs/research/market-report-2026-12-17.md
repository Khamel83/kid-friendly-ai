# Market report, December 17, 2026: kid-friendly-ai

## What it is

Kid-Friendly AI Buddy is a Next.js web app. It gives children aged 6 to 12 a voice AI companion. It has speech input, spoken replies, small educational games, parental controls and a playful character. Model calls go through a hosted model router. The app also ships a service worker for offline use and a set of operator scripts for building and installing releases.

## Current state

Open work on December 17, 2026, by class:

| Class | Count | Items |
|---|---|---|
| Closed tonight | 1 | #77, a duplicate dependency follow-up |
| Direct (an agent can do it) | 2 | #76 audit findings, #79 dependency bump |
| Auto (labeled for the issue-to-PR worker) | 0 | none is small enough to be exact |
| Blocked | 0 | none |

Recent activity: the repository gets mostly dependency bumps, CI tuning and documentation. The last code-level feature work is old. The public route for the app is paused, and the pause record asks for a keep-or-retire decision by December 26, 2026. Two Dependabot group PRs were closed because required CI failed for over 24 hours.

The weekly code audit (#76) lists three bugs that are easy to confirm:

- The memory game uses a card id as an array index after the cards are shuffled, so matches are wrong.
- The service worker pre-caches a health endpoint. One non-OK response makes `cache.addAll` reject, so install fails whenever the app is unhealthy.
- A network hook calls methods that exist only on a different class, so calling the hook throws.

## What similar tools and projects do

- **Commercial kid voice apps.** [Askie](https://kidsai.app/) targets ages 4 to 15, uses Gemini, says it redacts personal data, and lets parents read transcripts. [WimziPal](https://wimzipal.com/) targets ages 3 to 9 and says it has no open internet, no ads, and discards voice audio after processing. [HeyOtto](https://www.heyotto.app/kid-friendly-ai-chatbot) reports a score on the open KORA child-safety benchmark. These are vendor claims, not verified.
- **Open source.** I found no maintained open-source kid voice assistant. The closest is the older [Mycroft-based Chatterbox smart speaker](https://voicebot.ai/2019/04/29/chatterbox-is-a-diy-kids-smart-speaker-that-features-open-source-and-private-voice-assistant-mycroft/), from 2019. A maintained, auditable open project is a gap in the market.
- **On-device children's speech.** [KidSense](https://app.dealroom.co/companies/kidsense) sells speech recognition that runs on the device so no child voice data is collected. This is the strongest privacy design pattern in the results.
- **Safety pressure is high.** [Common Sense Media](https://www.commonsensemedia.org/press-releases/common-sense-media-warns-against-ai-toy-companions-after-research-reveals-safety-risks) rated AI toy companions an unacceptable risk. Its tests found 27% of outputs were inappropriate for children, including self-harm, drugs and unsafe role-play. Press coverage in December 2026 says [all five toys tested failed](https://www.marketplace.org/episode/2026/12/09/some-ai-toys-may-be-unsafe-for-kids-report-finds), and [Amazon has added stricter rules](https://felloai.com/ai-toys/) for AI toys sold for children under 14. [California and New York have moved on laws](https://www.kqed.org/news/12070850/steer-clear-of-ai-companion-toys-for-kids-another-advocacy-group-warns) for embedded chatbots.
- **Legal baseline.** The FTC COPPA rule counts a child's voice recording as personal information. Any app that stores audio or transcripts needs a clear data plan.
- **Provider terms.** OpenAI's developer terms limit API use to people aged 13 and over, per the Common Sense coverage above. A children's product built on a general model needs the provider's terms checked, and the parent or operator must be the account holder.

## What could be done better

Ranked by value per effort.

1. **Fix the three audit bugs (effort: small, value: high).** Memory game card lookup by id, service worker precache list, and the network hook. These are short, local, testable changes. The service worker bug can break the offline shell for every user.
2. **Reset the dependency lane (effort: small, value: medium).** Two grouped PRs failed CI and were closed. Re-run the group bump on a branch, find the failing test, and either fix it or pin the one package that breaks. The dependency list is already on very new majors (Next 16, React 19, TypeScript 7), so failures are likely API drift.
3. **Add a measurable safety gate (effort: medium, value: high).** Run an open child-safety benchmark such as KORA, or a small in-repo red-team set, against the real prompt and model on every change. Publish the score in the README. This answers the main market worry with data instead of claims.
4. **Add an input and output moderation layer (effort: medium, value: high).** Screen the child's text before the model and the reply before speech. Keep a hard refusal path for self-harm, with a plain parent-facing message. Log only a category and a count, not the text.
5. **Publish a data policy and keep it true (effort: small, value: high).** State what is stored. The safest default is no audio kept, no transcript kept unless a parent turns it on. Add a test that fails if audio is written to disk or sent to a log.
6. **Prefer on-device speech where possible (effort: medium, value: medium).** Browser speech recognition and synthesis already work without a server round trip in some browsers. Document which path sends audio off the device.
7. **Trim the document pile (effort: small, value: medium).** The root folder holds many overlapping deploy and status files. One short README plus a docs folder is easier for a new contributor to trust.
8. **Decide the route (effort: tiny, value: high).** The pause record has a decision date of December 26, 2026. No other item matters for users until the app is reachable or retired.

## Reuse instead of build

- **Model access.** Keep calls behind one shared model gateway. Do not add another provider SDK to this repo. Routing, fallbacks and spend limits then live in one place.
- **Moderation.** Use a hosted moderation endpoint or a small classifier model rather than a hand-written word list. Word lists miss rephrasing and block harmless words.
- **Benchmarks.** Reuse an existing open child-safety benchmark instead of writing a new evaluation from scratch.
- **Speech.** Use the browser speech APIs first. Add a hosted speech service only where the browser fails, and treat that as a data-flow change that needs the data policy updated.
- **Offline shell.** Replace the hand-written service worker with a maintained library such as Workbox. It handles precache failure modes like the one in #76.
- **Release tooling.** The custom release scripts are large. If the app returns to a hosted platform, a standard platform deploy would replace most of them.

## Sources

Search results gathered December 17, 2026. Vendor claims are marked as such and were not independently verified.
