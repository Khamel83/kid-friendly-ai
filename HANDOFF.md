## Kids hub link to Buddy — November 25, 2026 UTC

Asked to fix Buddy's 503 for the Dada kids hub launch ([dada #48](https://github.com/Khamel83/dada/issues/48)). Findings from source and records only; this session had no OCI, Homelab or public-route access.

- Likely cause of the OCI 503, from records and not rechecked live here: [docs/RECOVERY.md](docs/RECOVERY.md) records OCI's private health at 503 with `memory=false` (September 29, 2026). PR #17 fixed that check in source, and [TODO.md](TODO.md) still lists its deploy and the exact-source prepare/install and parity gates as open. If that still holds, no source change can clear it; it needs the guarded OCI release run in [docs/RECOVERY.md](docs/RECOVERY.md#bounded-oci-release-helper). Read OCI's private health first to confirm the cause.
- Source mismatch fixed in this branch: health's api check accepted `OPENAI_API_KEY` alone, but `/api/ask` uses only `OPENROUTER_API_KEY`. Health and `/api/ask` now read the key through one helper (`src/utils/askApiKey.ts`), and the operator's runtime-env check requires the OpenRouter key. Keyless probe results are unchanged (`api=false`, health 503). If OCI's `.env.local` lacks `OPENROUTER_API_KEY`, install now refuses before mutation instead of rolling back.
- Separate from the 503: `buddy.khamel.com` has no working public route (see [INFRA.md](INFRA.md)).

Verification: `python3 -m unittest discover -s ops -p 'test_buddy*.py' -q` passes 65 tests (two new regressions, one through the install path); `npm ci` was not run here, so Node lint/type-check/build rely on native CI. Next: native CI and trusted review of this branch, then the owner-gated OCI release run.

## PR44 workflow context qualification — November 6, 2026 UTC

PR42 is now source-accepted: normal merge4f2968fa after exact7c3f3d50 trustedPASS5723168552/Node18+20 checks, canonical merge-c96ce6a1f4f44acb8a09e46729c74e48 independently verified. Subsequent main42187898266 SUCCESS, but actual Deploy to Vercel and success notification were SKIPPED; fallback ran. No live Vercel release or OCI acceptance follows. This candidate integrates that accepted main and preserves its source-status correction below.

[Engage96](https://github.com/Khamel83/engage/issues/96) integrates original0a040dab with fetched mainc91ca417. The prior review was blocked by unavailable full workflow context, rather than an established contract bug. Engage independently read the complete native workflow and verified existing deploy-vercel ID/configured output in the same job; [exact source context](docs/evidence/2026-11-06-deployment-receipt-context.md) preserves the baseline/hash/unchanged step. Seven provider-free receipt tests pass; no implementation correction or weakened tests.

Candidate source only; new exact-head nativeCI/trusted review and normal merge remain pending. This metadata-only artifact does not establish independent remote release identity, health, OCI installed parity, representative answer, recovery, fencing, client path or return. Existing provider/credential/runtime holds remain. No live Vercel deployment/endpoint call, paid API or production route operation. Reused clean `.worktrees/pub-row77-buddy-deployment-producer-20261103` on fix/dot-tested-pr-repairs-20261106; prior branch0a040dab, protected primary6278a9c/OCI edits and all rollback anchors retained; no cleanup.

Next: native PR44 source gates, then independently inspect the ordinary metadata artifact after the existing authorized main workflow runs; source merge is not runtime acceptance.

## Current source-status correction — October 31, 2026

[PR #26](https://github.com/Khamel83/kid-friendly-ai/pull/26) merged as `4dcb3a4b6dfa8f5e2735c78c6ebedde2dabd6da0`. Its final head `8f56b0c8642b96e447708428b107f2f96005d592` received the [trusted OCI reviewer Bot PASS](https://github.com/Khamel83/kid-friendly-ai/pull/26#pullrequestreview-5398202479) and passed [Node 18/20 CI](https://github.com/Khamel83/kid-friendly-ai/actions/runs/37083390156). Generated-file guard source review and merge are no longer pending; exact-source preparation, installation and runtime acceptance remain separate, unresolved gates.

[PR #39](https://github.com/Khamel83/kid-friendly-ai/pull/39) merged as `a360de8a8dbd5543011aafa9203a4848d0228f6b`. Its final head `88dc3460c058a89cb9b2af7a70bbb6f2536d07c1` received the [trusted OCI reviewer Bot PASS](https://github.com/Khamel83/kid-friendly-ai/pull/39#pullrequestreview-5553164046) and passed [Node 18/20 CI](https://github.com/Khamel83/kid-friendly-ai/actions/runs/38959502201). Vercel adapter publication, source review and merge are no longer pending. Both PR deployment jobs were skipped; these checks do not establish a production release or deployed health.

This corrects only the two source statuses. Earlier dated checkpoints below remain historical evidence; their pending PR #26/#39 source steps are superseded by this correction, not current instructions. All unchecked acceptance tasks remain open. Preserve the protected staged/unstaged owner patch and independently establish installed-artifact parity, private health, scoped credentials, explicit no-spend or bounded-spend approval, a private representative answer, inactive recovery installation, cold-swap evidence, fencing, client path, rollback and return. No runtime, credential, provider, route or deployment action was performed by this correction.

## Current repository-plan checkpoint — October 11, 2026

The owner requested one owning plan for every open TODO, issue and PR. [docs/REPO_PLAN.md](docs/REPO_PLAN.md) maps 5 unchecked source references and 2 open native records observed from `9c473aa42697b8ff5f92a9bc900e953d605262c0`. G2K is the executor; coordinator34 tracks project-owned acceptance. Previous source prose below is retained as dated evidence, not refreshed runtime attestation.

This source proposal requires trusted exact-head review, native CI and normal merge before audit35 is closed or finite sequencing is applied. Source, installation, ordinary receipt and downstream effect remain separate. Next: verify this PR’s current head and accepted native merge, then update the existing coordinator; resolve the explicitly listed next review/receipt/decision in plan order. No busy worker, host service, access policy or retry state was changed.

# Managed rule repair handoff — 2026-10-05

PR [#29](https://github.com/Khamel83/kid-friendly-ai/pull/29) started from
source candidate `7a89622027db8c8268cd76bcd55b8ab90a375cd9`. The repair changes
only managed working documentation: the Janitor rule now requires the latest
trusted, non-dismissed OCI reviewer Bot PASS for the exact current commit, and
stale, superseded or contradictory PASS does not qualify. All-PR eligibility,
catalog exclusions, normal GitHub protections, and the single PASS gate remain
as authorized.

Source scope is `AGENTS.md`, `TODO.md`, `CONTEXT.md`, and this handoff only.
No runtime, provider, or deployment operation was performed by this repair.
Durable receipt and downstream effect are not established by this source-only
change; verify them separately after merge.

Next: push the existing PR branch without force, let the natural webhook review
the new head, then inspect native current-head reviews and recheck PR state.

# Current Buddy release state — October 3, 00:31 UTC

PR26 is the current generated-file repair; its final exact-head trusted review
remains open. Node18/20 CI passed for26a74a3, but current local source now
includes post-review fixes for the generated-file guard. Local
`python3 -m unittest discover -s ops -p 'test_buddy*.py' -q` passes54 tests,
and `python3 -m py_compile ops/buddy_release_git.py
ops/test_buddy_release_prepare.py ops/buddy_release_test_support.py` passes.
The latest two regressions cover dependency-location mismatch refusal and
multi-chunk short reads; earlier added methods cover root-copy mutation, copied
presence mismatch and missing safe open flags. Compilation and diff checks pass.

The exact Next14.0.4 declaration is validated after build and after root copy,
before manifest/publication. The guard now requires Next14.0.4 in dependencies
in both package.json and the package-lock root; devDependencies are not accepted
as fallback. Expected presence is preserved; other ignored files, unsafe leaves,
unsupported safe-open flags and replacement races refuse. The unit test compares
independent literal fixture bytes. Separately, parent executed the installed
Next14.0.4 generator on OCI in private disposable scratch at00:31 UTC:201 output
bytes matched SHA9269d492 exactly. Generator source hash48d0f69a is recorded in
[the generator evidence](docs/NEXT_GENERATOR_EVIDENCE.md). No app files,
provider, active service or route changed; scratch was removed.

Historical PR25 is accepted: merge08ceda61 after exact5b417ef8 trusted PASS
and Node18/20 CI, with the four-module root-readonly operator installed under
/opt/buddy-release-operators/08ceda61a3d670d2e417e409eadf57406857414e/ops/.
Its hash manifest SHAe7bc3f7b matches all four modules. Prepare passed build and
keyless probe, then refused generated next-env.d.ts before publication.
Owned staging is empty; activePID1204 and the protected dirty checkout remain.
Those PR25 gates do not imply PR26 review, merged source or app installation.

Next: trusted PASS and CI for the final PR26 head, merge, stage all four exact
merged production modules, run guarded prepare and independently verify its
manifest/probe, then CAS install and check Buddy-only runtime/health.
[Operator contract](docs/RECOVERY.md#bounded-oci-release-helper).

## Historical September 29 checkpoint

# Current checkpoint — 2026-09-29

**Source:** Buddy [PR #19](https://github.com/Khamel83/kid-friendly-ai/pull/19) merged as `cab8cfb` after exact-head Janitor PASS and Node 18/20 CI PASS on `16c6f1e`. The candidate preserves child-facing cloud restrictions and local/TTS controls, and repairs SSE errors, current history, and local-to-cloud fallback. The final protected OCI app-file SHA-256 prefixes are index `1986b521`, ask `03aa9b31`, mode `1ef15e1a`; no OCI file was reset. Current OCI active checkout remains `30ead698` with staged/unstaged edits, so this reviewed source is not proven identical to the running artifact.

**Deployed runtime:** OCI system `buddy.service` was active at `30ead698` on the 2026-09-29 recheck; private health remained 503. An exact `16c6f1e` tracked-source archive built on Homelab with package lock SHA-256 `1d95e372…`; keyless loopback probe gave home 200, health 503 (`memory=true`, `api=false`), and empty-question 400. Probe process, port, and scratch were removed; Homelab recovery unit stayed inactive. No production route or active OCI runtime changed.

**Durable receipt:** Private Homelab `/mnt/main-drive/backups/project-state/buddy/recovery-drills/20260929T232428Z.json`, SHA-256 `d6f718166731108c00097f26c40f2598b99226f843a0a5c6662cc6fd3d5ba73a`, records the isolated probe. No scheduled backup is required for the inspected stateless server routes; no active deployment or cold-swap packet exists.

**Downstream effect:** No provider call, AI response, client route change, or failback was tested. No spend was incurred by the probe.

**Checks:** Focused SSE tests 2/2, changed-file ESLint, production build, exact-head Janitor review, and Node 18/20 CI passed. Repository-wide lint/type checks still fail in unrelated pre-existing files (`ContentUpdates.tsx`, `disabled-tests/*.ts`); CI treats those two checks as nonblocking. The keyless probe made no provider request and did not prove an AI answer.

Next: establish exact running-artifact/source parity without discarding the protected OCI patch; then deploy the reviewed health fix to the active service. Install a persistent inactive Homelab release with scoped provider credentials, verify a bounded real operation, and prove route fencing and return under the Homelab recovery contract. Recheck OCI with `systemctl show buddy.service -p ActiveState -p WorkingDirectory`, `git -C /home/ubuntu/github/kid-friendly-ai status --short`, and `curl http://127.0.0.1:3000/api/health` without printing credentials.
## Fleet CI cancellation - source checkpoint (October 16, 2026)

Prepared source on `feat/fleet-ci-cancellation-20261016` adds PR-only concurrency cancellation to `.github/workflows/ci-cd.yml`. Historical: merged in [PR #38](https://github.com/Khamel83/kid-friendly-ai/pull/38) (see TODO.md). No runtime or deployment change is claimed.

## Vercel release adapter checkpoint — October 16, 2026

Candidate source: exact `main` `1402c0b14945636aa1f8b5d09bdc715e46c3c963`. The workflow now uses an explicit `${{ github.sha }}` release checkout and pinned `vercel@64.4.0` with `vercel pull --yes --environment=production`, `vercel build --prod`, and `vercel deploy --prebuilt --prod`; the production environment, main-only release condition, existing Vercel secret/variable names, and unconfigured fallback remain. Native checks passed: `actionlint`, YAML parse, extracted deployment-shell `bash -n`, empty-token guard, and CLI `64.4.0` version check. No deployment or credential mutation occurred.

Next: publish a normal PR from a fresh main readback, wait for native CI/trusted review, then let the normal main path release and separately verify the exact SHA, release result, and `/api/health`. Recheck source with `gh api repos/Khamel83/kid-friendly-ai/git/ref/heads/main --jq .object.sha` before publication; regenerate if it is no longer `1402c0b14945636aa1f8b5d09bdc715e46c3c963`. No Vercel values are currently visible in read-only Actions metadata, so configured deployment is an owner gate.

## November 25 session status

The health and release-operator key check merged. Source merge does not prove the service was released or that a real request succeeds. Verify the deployment and its normal acceptance checks separately.

GitHub readback November 25: [#55](https://github.com/Khamel83/kid-friendly-ai/pull/55): merged. Recheck before action.
