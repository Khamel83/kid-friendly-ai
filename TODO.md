## PR44 workflow context qualification — November 6, 2026 UTC

PR42 is now source-accepted: normal merge4f2968fa after exact7c3f3d50 trustedPASS5723168552/Node18+20 checks, canonical merge-c96ce6a1f4f44acb8a09e46729c74e48 independently verified. Subsequent main42187898266 SUCCESS, but actual Deploy to Vercel and success notification were SKIPPED; fallback ran. No live Vercel release or OCI acceptance follows. This candidate integrates that accepted main and preserves its source-status correction below.

[Engage96](https://github.com/Khamel83/engage/issues/96) integrates original0a040dab with fetched mainc91ca417. The prior review was blocked by unavailable full workflow context, rather than an established contract bug. Engage independently read the complete native workflow and verified existing deploy-vercel ID/configured output in the same job; [exact source context](docs/evidence/2026-11-06-deployment-receipt-context.md) preserves the baseline/hash/unchanged step. Seven provider-free receipt tests pass; no implementation correction or weakened tests.

Candidate source only; new exact-head nativeCI/trusted review and normal merge remain pending. This metadata-only artifact does not establish independent remote release identity, health, OCI installed parity, representative answer, recovery, fencing, client path or return. Existing provider/credential/runtime holds remain. No live Vercel deployment/endpoint call, paid API or production route operation. Reused clean `.worktrees/pub-row77-buddy-deployment-producer-20261103` on fix/dot-tested-pr-repairs-20261106; prior branch0a040dab, protected primary6278a9c/OCI edits and all rollback anchors retained; no cleanup.

Next: native PR44 source gates, then independently inspect the ordinary metadata artifact after the existing authorized main workflow runs; source merge is not runtime acceptance.

<!-- janitor:begin:todo -->
- [x] 2026-10-05: Repair PR #29's managed merge rule to require the latest
  trusted, non-dismissed OCI reviewer Bot PASS for the exact current commit;
  stale, superseded or contradictory PASS does not qualify. This is a
  source-only documentation repair; no runtime, provider, or deployment
  operation was performed by this repair, and downstream effect remains to be
  verified separately.
Local generated-file source candidate passes54 ops tests after PR26 review
findings: generated next-env.d.ts now requires Next14.0.4 in dependencies in
both package.json and the package-lock root, and its bounded reader tolerates
short reads while retaining the1024-byte refusal. The exact canonical
Next14.0.4 declaration is still checked both after build and after the root
copy, before manifest/publication. Expected presence is preserved; races,
unsafe leaves and unsupported safe-open flags refuse without publishing a
release. Source review and merge are complete: [PR #26](https://github.com/Khamel83/kid-friendly-ai/pull/26)
merged as `4dcb3a4b6dfa8f5e2735c78c6ebedde2dabd6da0` after exact-head
trusted PASS and Node 18/20 CI for `8f56b0c8642b96e447708428b107f2f96005d592`.
Next: repeat guarded prepare/install only after the existing parity and owner gates. Existing servicePID1204 and dirty checkout
remain.
# Current work

- [x] Merge PR25 as08ceda61 after exact5b417ef8 trusted PASS/Node18/20 CI.
  The four-module root-owned operator capsule is installed on OCI.
- [x] Repair the generated next-env.d.ts build-output gate locally: canonical
  Next 14.0.4 bytes, after-build-only allowance, safe regular/single-link
  bounded leaf read and root-copy revalidation pass in the final54-test ops
  suite. Earlier49 tests preceded three copied-file/open-flag regression
  methods; two latest regressions cover dependency-location mismatch refusal
  and multi-chunk short reads.
- [ ] Repeat exact-source prepare/install after the existing parity and owner
  gates. Generated-file guard [PR #26](https://github.com/Khamel83/kid-friendly-ai/pull/26)
  is merged as `4dcb3a4b6dfa8f5e2735c78c6ebedde2dabd6da0`; source completion
  does not establish installation or runtime acceptance. The first prepare passed the keyless probe but refused
  publication; servicePID1204/dirty checkout are unchanged.

- [x] Prepare guarded Buddy-only release source: root copied-tree verification,
  manifest binding, exact failed-stage cleanup, native unit modes and
  systemd255 environment-file flags.40 tests/independent review pass.
- [x] Obtain exact PR25 trusted PASS/Node18/20 CI and merge08ceda61.
  The generated-file repair passed its own final-head review/CI in PR #26;
  its preparation, installation and runtime gates remain open above.

- [x] Reconcile the protected OCI app edits in reviewed source without resetting the active checkout: [PR #19](https://github.com/Khamel83/kid-friendly-ai/pull/19) merged as `cab8cfb` after exact-head review and Node 18/20 CI. The keyless exact-source Homelab drill passed home 200, memory=true, and invalid ask 400; health 503 reflects deliberately absent provider credentials. See [HANDOFF.md](HANDOFF.md).
- [ ] Compare the exact reviewed release to the OCI running artifact and preserve the staged/unstaged patch before any active deployment. A Git HEAD alone is not parity evidence.
- [ ] Deploy and verify the reviewed `/api/health` memory calculation fix on the active app after source parity is resolved. The live OCI endpoint still returns 503; the database and Redis checks are placeholders, not dependency proof.
- [ ] Declare scoped provider credentials on Homelab without copying or printing the OCI secret. Then prove a private, safe representative response with an explicit no-spend or bounded-spend decision.
- [ ] Install the reviewed release as an inactive private Homelab service, then prove route fencing, client path, rollback, and return under the [Homelab recovery contract](https://github.com/Khamel83/homelab/blob/main/docs/operations/OCI_HOMELAB_RECOVERY_CONTRACT.md).

The clean source rebuild and no-provider loopback probe are recorded in [HANDOFF.md](HANDOFF.md); they do not close these gates.
<!-- janitor:end:todo -->

## Kids hub link to Buddy — November 25, 2026

- [x] Make `/api/health`'s api check and the release operator require `OPENROUTER_API_KEY`, the only key `/api/ask` uses. Before this change an OpenAI key alone made health report that Buddy could answer while every question returned 500. Source: [PR #55](https://github.com/Khamel83/kid-friendly-ai/pull/55); OCI deploy still open.
- [ ] (Paused by owner, see [docs/PAUSED.md](docs/PAUSED.md); no route work in flight until an owner decision.) Give `buddy.khamel.com` a working public route after an owner decision on exposure and provider spend. Its DNS points at a retired OCI address and the OCI tunnel has no Buddy ingress, so Dada's kids hub "Talk to Buddy" link fails even after the health fix is deployed. See [INFRA.md](INFRA.md).

## Owning repository plan

Use [the ordered reconciliation](docs/REPO_PLAN.md) and [coordinator #34](https://github.com/Khamel83/kid-friendly-ai/issues/34). It maps every observed open source record. Existing incomplete acceptance and holds remain in force.

## Vercel release adapter repair — October 16, 2026

- [x] Prepare the exact `main` source at `1402c0b14945636aa1f8b5d09bdc715e46c3c963`: replace unresolved `vercel/action@v1` with pinned Vercel CLI `64.4.0` (`pull` production, `build --prod`, `deploy --prebuilt --prod`), and make the release checkout explicit at `${{ github.sha }}`. Retain the production environment, main-only release gate, existing `secrets.VERCEL_TOKEN` and `vars.VERCEL_*` names, and the existing unconfigured fallback. No credential or runtime change was made.
- [x] Verify the exact release run and deployed `/api/health` after the existing Vercel configuration and owner gates. [PR #39](https://github.com/Khamel83/kid-friendly-ai/pull/39) merged as `a360de8a8dbd5543011aafa9203a4848d0228f6b` after exact-head trusted PASS and Node 18/20 CI for `88dc3460c058a89cb9b2af7a70bbb6f2536d07c1`. Its PR deployment job was skipped; source completion does not establish a live production release. Done: https://github.com/Khamel83/kid-friendly-ai/pull/39
## Fleet CI cancellation - source checkpoint (October 16, 2026)

- [x] `.github/workflows/ci-cd.yml` has a prepared PR-only concurrency cancellation change on `feat/fleet-ci-cancellation-20261016`; native CI, review, and normal merge remain pending. No runtime change is claimed. Done (model-matched): https://github.com/Khamel83/kid-friendly-ai/pull/38

## Stack fit

- [ ] Stack fit: Model calls from code, bulk or background LLM work — .env.example:13 uses another tool; estate default is G2K model gateway, model auto (https://github.com/Khamel83/infra/blob/main/docs/reference/USING_SHARED_SERVICES.md). Switch, or record why in CONTEXT.md with `stack-exception: g2k`. <!-- janitor:stack-fit:g2k -->
- [ ] Stack fit: Notify the owner (non-critical) — src/utils/alertManager.ts:492 uses another tool; estate default is Drop ([drop-slack skill](https://github.com/Khamel83/infra/blob/main/skills/drop-slack/SKILL.md) for authorized Slack threads) (https://github.com/Khamel83/infra/blob/main/docs/reference/USING_SHARED_SERVICES.md). Switch, or record why in CONTEXT.md with `stack-exception: drop`. <!-- janitor:stack-fit:drop -->
