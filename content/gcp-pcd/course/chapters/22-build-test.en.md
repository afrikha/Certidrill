Cloud Build turns source code into container images and packages, Artifact Registry stores them, and build provenance plus Binary Authorization prove that what runs in production came from your pipeline. Testing happens in two places: unit tests written (increasingly with an AI coding assistant) and run on every change, and integration tests executed as build steps against real or emulated dependencies. Exam questions show a `cloudbuild.yaml`, a failing build or a supply-chain requirement and ask for the field, flag, role or step that fixes it.

<!-- section: cloud-build | objectives: 2.2.1 -->
## Building containers from source with Cloud Build

A build runs a list of **steps**; each step is a container image (a "builder" such as `gcr.io/cloud-builders/docker`, `gcr.io/cloud-builders/gcloud`, or any public or private image) that runs with the shared `/workspace` directory holding the source.

Three ways to build a container:

| Command | What happens |
| --- | --- |
| `gcloud builds submit --tag IMAGE` | Uploads the source, builds with the `Dockerfile`, pushes the image |
| `gcloud builds submit --pack image=IMAGE` | Builds with Google Cloud buildpacks, no Dockerfile needed |
| `gcloud builds submit --config=cloudbuild.yaml` | Runs the steps of the build config file |

```yaml
steps:
- id: unit-tests
  name: python:3.12-slim
  entrypoint: bash
  args: ['-c', 'pip install -r requirements.txt && python -m pytest tests/unit']
- id: build
  name: gcr.io/cloud-builders/docker
  args: ['build', '-t', '${_REGION}-docker.pkg.dev/$PROJECT_ID/apps/orders:$SHORT_SHA', '.']
- id: deploy
  name: gcr.io/google.com/cloudsdktool/cloud-sdk
  entrypoint: gcloud
  args: ['run', 'deploy', 'orders', '--image', '${_REGION}-docker.pkg.dev/$PROJECT_ID/apps/orders:$SHORT_SHA', '--region', '${_REGION}']
  secretEnv: ['API_TOKEN']
images:
- '${_REGION}-docker.pkg.dev/$PROJECT_ID/apps/orders:$SHORT_SHA'
availableSecrets:
  secretManager:
  - versionName: projects/$PROJECT_ID/secrets/api-token/versions/latest
    env: API_TOKEN
substitutions:
  _REGION: europe-west1
options:
  machineType: E2_HIGHCPU_8
  logging: CLOUD_LOGGING_ONLY
timeout: 1200s
```

Fields to know:

- **Order**: steps run in sequence; a step with `waitFor` runs as soon as the listed step IDs finish (`waitFor: ['-']` starts it at the beginning of the build), which parallelizes independent work. A failing step fails the build unless `allowFailure: true` or its exit code is listed in `allowExitCodes`.
- **Timeouts**: the build defaults to **60 minutes** (maximum 24 hours); a step `timeout` caps one step. Up to 300 steps per build.
- **Substitutions**: built-in `$PROJECT_ID`, `$BUILD_ID`, `$PROJECT_NUMBER`, `$LOCATION`; for trigger builds also `$TRIGGER_NAME`, `$COMMIT_SHA`, `$SHORT_SHA`, `$BRANCH_NAME`, `$TAG_NAME`, `$REF_NAME`, `$REPO_NAME`, `$SERVICE_ACCOUNT_EMAIL`, and for pull request triggers `$_HEAD_BRANCH`, `$_BASE_BRANCH`, `$_PR_NUMBER`. User-defined substitutions start with an underscore (`_REGION`). Trigger builds always use `ALLOW_LOOSE` (a missing substitution isn't an error) and `dynamicSubstitutions: true`; a manual build fails on a missing substitution by default and needs `dynamicSubstitutions: true` for bash-style expansions.
- **Secrets**: `availableSecrets.secretManager` maps a Secret Manager version to a variable, and a step lists it in `secretEnv`; inside `args` with a shell entrypoint, reference it as `$$API_TOKEN`. Never put secrets in substitutions or in the file.
- **`images`**: images listed here are pushed after all steps succeed, appear in the build results and get provenance. The build fails if a listed image wasn't produced.
- **`options`**: `machineType` (default `e2-standard-2`, larger high-CPU machines for faster builds), `logging`, `pool` (private pool), `requestedVerifyOption`.
- **`serviceAccount`**: the identity that runs the build. Google recommends a dedicated, user-specified service account with only the roles the build needs (Artifact Registry Writer on the repository, Cloud Run Developer and Service Account User on the runtime account to deploy, Logs Writer).

**Triggers** start builds automatically: on a push to a branch or tag, on a pull request (comment control: "Required" waits for an owner or collaborator to comment `/gcbrun` on every pull request, "Required except for owners and collaborators" applies that only to external contributors, "Not required" builds every pull request), from a Pub/Sub message, a webhook, or manually. GitHub, GitHub Enterprise, GitLab and Bitbucket repositories connect through repository connections. A trigger can require **approval** before the build runs (granted by a user with the Cloud Build Approver role), and **private pools** run builds on dedicated workers with access to private networks.

> **Exam trap.** A step that runs `docker push` itself works, but the image then has no build provenance and does not appear in the build's image list. List the image in `images` and let Cloud Build push it.

<!-- section: artifact-registry | objectives: 2.2.1 -->
## Storing containers and packages in Artifact Registry

Artifact Registry stores container images and language packages (Maven, npm, Python, Go, apt, yum and others) in **repositories** that have a format, a location (region or multi-region) and a mode:

| Mode | Use |
| --- | --- |
| Standard | Your own images and packages |
| Remote | Caching proxy for an upstream source (Docker Hub, Maven Central, PyPI): faster, controlled access to public dependencies |
| Virtual | One endpoint that aggregates several standard and remote repositories with priorities |

Container image path: `LOCATION-docker.pkg.dev/PROJECT/REPOSITORY/IMAGE:TAG` (or `@sha256:DIGEST`). Container Registry (`gcr.io` storage) has been shut down; `gcr.io` builder images on the Cloud Build side are still valid builders.

```bash
gcloud artifacts repositories create apps --repository-format=docker \
  --location=europe-west1 --description="Application images" --immutable-tags
gcloud auth configure-docker europe-west1-docker.pkg.dev
gcloud builds submit --tag europe-west1-docker.pkg.dev/example-prod/apps/orders:1.4.0
gcloud artifacts repositories add-iam-policy-binding apps --location=europe-west1 \
  --member=serviceAccount:orders-run@example-prod.iam.gserviceaccount.com \
  --role=roles/artifactregistry.reader
```

- **IAM**: Artifact Registry Reader to pull (runtime service accounts, GKE nodes), Writer to push (build service account), Repository Administrator to manage; grant them on the repository, not the project.
- **Immutable tags** prevent a tag such as `1.4.0` from being moved to another image; deploy by **digest** for absolute certainty.
- **Cleanup policies** delete or keep versions by age, count or tag prefix to control storage cost.
- **Vulnerability scanning**: with the Container Scanning API enabled, Artifact Analysis scans images automatically when pushed; findings appear with the image and can be gated in the pipeline. Automatic scanning is off by default for Maven, npm and Python repositories, and continuous analysis of an image stops 30 days after its last push or pull.

> **Exam trap.** A GKE or Cloud Run deployment in another project fails with a permission error pulling the image: grant Artifact Registry Reader on the repository to the runtime identity of that project (Cloud Run service agent or the node or workload service account), not Editor on the registry project.

<!-- section: provenance | objectives: 2.2.2 -->
## Configuring build provenance and Binary Authorization

**Build provenance** is signed metadata describing how an artifact was built: the builder, source repository and commit, build config and entry point. Cloud Build generates provenance meeting **SLSA level 3** for container images (and Maven, npm, Python, Go packages) stored in **Artifact Registry**.

To get provenance:

1. Push the image through the `images` field (not a `docker push` step) to an Artifact Registry repository.
2. Set `options.requestedVerifyOption: VERIFIED`. The build is then marked `SUCCESS` only if attestations and provenance were generated. This option is also what makes builds that specify a location produce attestations.

```yaml
images:
- 'europe-west1-docker.pkg.dev/$PROJECT_ID/apps/orders:$SHORT_SHA'
options:
  requestedVerifyOption: VERIFIED
```

```bash
gcloud artifacts docker images describe \
  europe-west1-docker.pkg.dev/example-prod/apps/orders:1a2b3c4 \
  --show-provenance --format=json > provenance.json
slsa-verifier verify-image "$IMAGE" --provenance-path provenance.json \
  --source-uri github.com/example/orders --builder-id="$BUILDER_ID"
```

The console shows provenance in the build's **Security insights** panel. Provenance enables `slsa-verifier` checks and policy decisions.

**Binary Authorization** enforces at deploy time, on GKE and Cloud Run, that images carry the attestations required by a policy.

- Cloud Build automatically creates the **`built-by-cloud-build` attestor** in the project and, after a successful build, signs the images and creates attestations for them. A policy that requires this attestor allows only images built by your Cloud Build.
- Custom attestors (signed with Cloud KMS keys) represent other checks: "vulnerability scan passed", "QA approved". A build step can create such an attestation; the build service account then needs Binary Authorization Attestor Viewer, Cloud KMS Signer/Verifier and Artifact Analysis Notes Attacher.
- Enforcement modes: `ENFORCED_BLOCK_AND_AUDIT_LOG`, or **dry run** that only logs violations, to roll out a policy safely. Break-glass deployment is possible for emergencies and is audited.

```yaml
defaultAdmissionRule:
  evaluationMode: REQUIRE_ATTESTATION
  enforcementMode: ENFORCED_BLOCK_AND_AUDIT_LOG
  requireAttestationsBy:
  - projects/example-prod/attestors/built-by-cloud-build
globalPolicyEvaluationMode: ENABLE
```

```bash
gcloud container binauthz policy import policy.yaml
gcloud run deploy orders --image=europe-west1-docker.pkg.dev/example-prod/apps/orders@sha256:DIGEST \
  --binary-authorization=default --region=europe-west1
```

> **Exam trap.** Provenance and Binary Authorization are different layers: provenance records how the image was built; Binary Authorization blocks deployments that lack the required attestation. "Only images built by our pipeline may run on Cloud Run" needs both the attestation (Cloud Build) and an enforced policy on the service.

<!-- section: ai-unit-tests | objectives: 2.3.1 -->
## Writing unit tests with AI coding assistants

A unit test checks one unit of code in isolation: dependencies (Google Cloud client libraries, HTTP calls, the clock) are replaced by mocks or fakes, so tests are fast, deterministic and need no credentials. AI coding assistants speed up writing them.

How assistants help:

- **Generate tests** for selected code: in Gemini Code Assist (Standard and Enterprise subscriptions; the individual tiers stopped being served on 2026-06-18), select a function and use the smart action "Generate unit tests" (VS Code code actions or the IntelliJ context menu) or a chat prompt; agentic tools (Antigravity, agent mode) can generate tests, run them and iterate on failures.
- **Suggest edge cases** the developer missed: empty input, pagination boundaries, retries on `429` and `503`, malformed Pub/Sub messages, time zones.
- **Create mocks and fixtures** for client library interfaces, and convert ad hoc scripts into a test framework (pytest, JUnit, Jest, Go `testing`).

Good practice the exam rewards:

| Practice | Why |
| --- | --- |
| Give context: the function, its contract, the test framework, existing test style | Generated tests follow the project's conventions |
| Review and run every generated test; check that it fails when the code is broken | Generated assertions can simply mirror current (buggy) behavior |
| Keep tests deterministic: mock clients and time, no calls to real projects | Unit tests must run anywhere, including CI, without credentials |
| Never paste secrets, keys or customer data into prompts; exclude sensitive files (`.aiexclude`) | Prompt context leaves the developer's machine |
| Measure coverage and add tests for uncovered branches the assistant proposes | Coverage gaps show missing cases, not just missing lines |
| Commit tests with the code and run them in Cloud Build on every change | The assistant is an author, the pipeline is the gate |

> **Exam trap.** "Use the AI assistant to generate tests, then merge them without running them because the assistant validated the code" is wrong. Generated tests are code like any other: reviewed, executed and maintained by the team.

<!-- section: integration-tests | objectives: 2.3.2 -->
## Running automated integration tests in Cloud Build

Integration tests check that components work together: the service with its database, a publisher with a subscriber, the deployed revision with its API. In Cloud Build they are build steps, so a failing test (non-zero exit code) stops the pipeline before the image is promoted.

Patterns:

- **Dependencies as containers in the build.** Each step's container is attached to the local Docker network named `cloudbuild`. A step can start a database or an emulator with `docker run -d --network=cloudbuild --name=db ...`, and a later test step reaches it by that name. The `cloudbuild` network also exposes Application Default Credentials to nested containers.
- **Emulators** (Firestore, Spanner, Pub/Sub, Bigtable) inside a step for tests that don't need IAM or production performance.
- **Ephemeral real resources**: deploy the new image as a Cloud Run revision with a tag and no traffic, run the tests against the tag URL, then shift traffic only if they pass.
- **Separate test project**: tests against real services (IAM, quotas, network) run with a dedicated build service account that has rights only in that project.

```yaml
steps:
- id: start-db
  name: gcr.io/cloud-builders/docker
  args: ['run', '-d', '--network=cloudbuild', '--name=testdb', '-e', 'POSTGRES_PASSWORD=test', 'postgres:16']
- id: integration-tests
  name: python:3.12-slim
  entrypoint: bash
  env: ['DB_HOST=testdb', 'DB_PASSWORD=test']
  args: ['-c', 'pip install -r requirements.txt && python -m pytest tests/integration']
- id: deploy-candidate
  name: gcr.io/google.com/cloudsdktool/cloud-sdk
  entrypoint: gcloud
  args: ['run', 'deploy', 'orders', '--image', 'europe-west1-docker.pkg.dev/$PROJECT_ID/apps/orders:$SHORT_SHA', '--tag', 'candidate', '--no-traffic', '--region', 'europe-west1']
- id: smoke-tests
  name: gcr.io/google.com/cloudsdktool/cloud-sdk
  entrypoint: bash
  args: ['-c', './tests/smoke.sh https://candidate---orders-HASH-ew.a.run.app']
```

The test password here belongs to a throwaway container; real credentials come from Secret Manager through `availableSecrets`. Store test reports as `artifacts` (for example `artifacts.objects` to a Cloud Storage bucket) so they survive the build.

| Requirement | Answer |
| --- | --- |
| Tests need a PostgreSQL instance only for the build's duration | Container started with `--network=cloudbuild` in an earlier step |
| Run unit and lint steps in parallel to shorten the build | `waitFor: ['-']` on independent steps |
| A flaky non-blocking report step must not fail the build | `allowFailure: true` on that step only |
| Promote only if tests against the deployed revision pass | Deploy with `--tag` and `--no-traffic`, test the tag URL, then `update-traffic` |
| Keep JUnit XML reports after the build | `artifacts` section to Cloud Storage |

> **Exam trap.** `localhost` inside one build step is that step's own container: a later step can't reach a database started in a previous step through `localhost`. Use the `cloudbuild` network and the container name.

<!-- section: key-points -->
## Key points

- `gcloud builds submit` with `--tag` (Dockerfile), `--pack` (buildpacks) or `--config`; build timeout 60 minutes by default, up to 300 steps, `waitFor` for parallelism.
- Secrets through `availableSecrets` and `secretEnv`; a dedicated build service account with minimal roles.
- Artifact Registry: `LOCATION-docker.pkg.dev/PROJECT/REPO/IMAGE`, standard, remote and virtual repositories, repository-level Reader and Writer roles, immutable tags, cleanup policies, automatic scanning.
- Provenance (SLSA level 3) requires images in Artifact Registry pushed through `images`; `requestedVerifyOption: VERIFIED` makes the build fail without it.
- Binary Authorization on GKE and Cloud Run: the `built-by-cloud-build` attestor, enforced or dry-run policies.
- AI-generated unit tests are reviewed, run and kept deterministic with mocks; no secrets in prompts.
- Integration tests are build steps: dependencies on the `cloudbuild` network, emulators, or a tagged no-traffic Cloud Run revision.
