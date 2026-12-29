Every action in a workflow is someone else's code that runs with your token and your secrets. The first half of this chapter shows how to choose actions, freeze their version, enforce the choice for a whole organization and prove where a build comes from. The second half deals with the other daily question: how to make workflows faster and cheaper without breaking them.

<!-- section: judge-an-action | objectives: 5.1.2 -->
## Judging a Marketplace action

GitHub doesn't review actions before they appear on Marketplace: an action that meets the publishing requirements is listed immediately. Presence on Marketplace is therefore not a guarantee.

| Signal | What it proves | What it doesn't prove |
| --- | --- | --- |
| **Verified creator** badge | GitHub has verified the identity of the partner organization | That the code is safe, or that a tag won't move |
| Stars, number of users | Popularity | Safety |
| Recent releases, answered issues | The project is maintained | Safety |
| Published security advisories | Known problems, and how they were handled | That there is no unknown one |
| The source code | What the action really does | Nothing, if you then run another version |

Before adopting an action:

1. **Read the source** of the version you will use: does it send data to unexpected hosts, or print secrets?
2. Read `action.yml`: which inputs, which runtime, which other actions does it call?
3. Search the GitHub Advisory Database, which has a filter for actions.
4. Give the job the smallest `permissions` and only the secrets the action needs.
5. Ask whether an action is needed: two lines of shell or a command already present on the runner may be enough.

After adoption, the **dependency graph** lists the actions used by your workflows, **dependency review** shows in a pull request which ones change and whether they are vulnerable, and OpenSSF Scorecard reports risky practices such as unpinned actions.

> **Exam trap.** One compromised action is enough: it can reach the workflow's secrets and use the `GITHUB_TOKEN`. The Verified creator badge is a useful signal to accept a **tag**, but the strongest reference for a third-party action remains a full commit SHA.

<!-- section: pin-and-update | objectives: 5.1.6 -->
## Pinning to a full SHA and staying up to date

| Reference | Can the code change without you? | When it is justified |
| --- | --- | --- |
| `@main` | Yes, at every commit | Tests of your own action |
| `@v2` | Yes, at every compatible release, or if an attacker moves the tag | Creator you trust, updates wanted automatically |
| `@v2.3.1` | Yes, unless the release is immutable | Creator you trust, few changes wanted |
| `@` + 40-character SHA | **No** | Third-party actions, sensitive jobs |

```yaml
steps:
  - uses: example-org/scan-action@0123456789abcdef0123456789abcdef01234567 # v2.3.1
```

- The SHA must be **complete**. A short SHA isn't accepted as a pin.
- Check that the commit belongs to the action's repository, not to a fork.
- The comment on the same line tells readers the version, and Dependabot updates it together with the SHA.
- A pin freezes the action itself, not the other actions it calls with a tag. GitHub now offers lockfiles that also cover these indirect dependencies.
- An **immutable release** locks its tag and its files. It protects users of the exact tag, not those who follow a moving tag such as `v2`.

A frozen version doesn't receive security fixes. **Dependabot version updates** solve this: they open pull requests with the new SHA. The file is `.github/dependabot.yml`:

```yaml
version: 2
updates:
  - package-ecosystem: "github-actions"
    directory: "/"
    schedule:
      interval: "weekly"
```

`directory: "/"` is the value to use for workflows, even though they are in `.github/workflows`. Dependabot also updates calls to reusable workflows, but ignores local references (`./...`) and `docker://` images.

> **Exam trap.** Dependabot **alerts** aren't created for actions pinned to a SHA: they need a semantic version. With pins, rely on version updates, and on your own reading of the advisories.

**Justifying a moving reference.** A tag can be acceptable for an action you own, protected by the same reviews as your code, or for a trusted creator when quick fixes matter more than reproducibility. Write the reason down. "It's shorter to read" isn't one, since the comment gives the version.

<!-- section: enforce-allowed-actions | objectives: 5.1.7 -->
## Enforcing the choice for an organization

Advice isn't enough for two hundred repositories. Under **Settings > Actions > General > Policies**, an enterprise, an organization or a repository decides what may run. A lower level can't loosen what a higher level imposes.

| Policy | Effect |
| --- | --- |
| Allow all actions and reusable workflows | No restriction |
| Allow only those of the organization | Blocks everything else, **including `actions/checkout`** |
| Allow those of the organization and a selection | Adds up to three sources: actions created by GitHub, those of verified creators, and a list of patterns |
| Require actions to be pinned to a full-length commit SHA | Additional option: a workflow that uses a tag fails, even for the organization's own actions and GitHub's |

The pinning rule doesn't cover reusable workflows, which can still be called by tag.

Patterns are separated by commas, `*` is a wildcard and `!` **blocks**:

| Pattern list | Result |
| --- | --- |
| `docker/*` | Every action of the `docker` organization |
| `example-org/scan-action@v2.3.1` | This tag only |
| `docker/*, !docker/login-action@*` | The whole organization except one action |
| `*, !bad-org/*` | Everything except one organization |

Through the REST API, two calls are needed: the first chooses the policy, the second fills the selection. The second only works if `allowed_actions` is `selected`.

```bash
gh api --method PUT /orgs/example-org/actions/permissions \
  -f enabled_repositories=all -f allowed_actions=selected \
  -F sha_pinning_required=true

gh api --method PUT /orgs/example-org/actions/permissions/selected-actions \
  -F github_owned_allowed=true -F verified_allowed=false \
  -f 'patterns_allowed[]=docker/*' -f 'patterns_allowed[]=!docker/login-action@*'
```

> **Exam trap.** An allow list says **who** may be used; mandatory pinning says **how**. "Only approved publishers, and never a tag that can move" requires both.

<!-- section: attestations | objectives: 5.1.8 -->
## Proving where a build comes from

An **artifact attestation** is a signed statement that links a file or an image, through its digest, to the workflow, repository, commit and event that produced it. GitHub signs with Sigstore and the job's OpenID Connect identity: you have no key to manage.

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      id-token: write
      attestations: write
    steps:
      - uses: actions/checkout@v6
      - run: make dist/app.tar.gz
      - uses: actions/attest@v4
        with:
          subject-path: dist/app.tar.gz
```

| Case | What changes |
| --- | --- |
| Container image | `subject-name` (image name **without a tag**) and `subject-digest` instead of `subject-path`; `push-to-registry: true`; permission `packages: write` |
| Software bill of materials (SBOM) | Add `sbom-path`; the SBOM must be created by an earlier step |
| Public repository | The signature is also written to a public transparency log |
| Private repository | GitHub's own Sigstore instance, with no public log |

**Without verification, an attestation protects nobody.** Verify before the deployment, and stop if the command fails:

```bash
gh attestation verify dist/app.tar.gz --repo example-org/shop

# Image: sign in to the registry first
gh attestation verify oci://ghcr.io/example-org/shop:1.4 --repo example-org/shop

# Require the build to come from the approved reusable workflow
gh attestation verify dist/app.tar.gz --owner example-org \
  --signer-workflow example-org/pipelines/.github/workflows/build.yml
```

`--repo` or `--owner` is mandatory. If a reusable workflow signs, it is the *signer*: add `--signer-workflow` or `--signer-repo`. For an SBOM, name its type with `--predicate-type`.

**SLSA levels.** Attestations alone reach SLSA v1.0 Build Level **2**. Level **3** requires the build and the signature to take place in a vetted **reusable workflow**, isolated from the caller. Caller and called workflow both need the permissions above.

> **Exam trap.** A valid attestation says "this file was built there, from this commit". It doesn't say that the code has no vulnerability. Nor is it useful to sign every test build: sign what other people will run or download.

<!-- section: caches-retention | objectives: 5.2.1 -->
## Caches and retention periods

A **cache** saves time: it avoids downloading the same dependencies again. An **artifact** keeps a result. Both take storage, with different rules.

| | Cache | Artifact |
| --- | --- | --- |
| Removed | After 7 days **without access**, or when the repository exceeds its limit (oldest access first) | At the end of its retention period: 90 days by default |
| Default storage | 10 GB per repository | An allowance for the account, shared with GitHub Packages |
| Main setting | Quality of the `key` | `retention-days`, repository or organization setting |

Choices that make a cache useful:

- Put the **hash of the lock file** in the key: `npm-${{ runner.os }}-${{ hashFiles('**/package-lock.json') }}`. With a fixed key, the cache never changes, because an existing cache can't be modified.
- Add `restore-keys` to start from the most recent similar cache rather than from nothing.
- Prefer the built-in cache of `setup-node`, `setup-python`, `setup-java` and similar actions, which needs one line.
- Fill the cache on the **default branch**: all branches can read it. A cache created by a pull request serves only that pull request.
- Don't use `github.sha` or `github.run_id` as the whole key: every run saves a new cache and none is an exact match. With large caches, the repository then exceeds its limit and useful entries are evicted.
- Never cache a secret: anyone who can open a pull request may be able to read it.

Retention of artifacts and logs can be set at several places. The shortest useful period costs least.

```yaml
- uses: actions/upload-artifact@v4
  with:
    name: test-report
    path: reports/
    retention-days: 5
```

```bash
# Artifacts and logs of the repository (GET on the same path reads the setting)
gh api --method PUT /repos/example-org/shop/actions/permissions/artifact-and-log-retention -F days=14

# Caches: retention, then the size limit
gh api --method PUT /repos/example-org/shop/actions/cache/retention-limit -F max_cache_retention_days=3
gh api --method PUT /repos/example-org/shop/actions/cache/storage-limit -F max_cache_size_gb=10

# Delete one cache by key
gh api --method DELETE "/repos/example-org/shop/actions/caches?key=npm-Linux-abc123"
```

- Limits for artifacts and logs: 1 to 90 days for a public repository, 1 to 400 days for a private one. Cache settings are optional and require a payment method or a paid plan. An organization or enterprise can set a lower maximum, which neither the repository nor `retention-days` can exceed.
- A new value applies only to **new** objects. To free space now, delete the old artifacts.
- Since October 2026, the same setting also covers workflow runs, checks and commit statuses.
- Storage is counted by the hour: deleting an artifact stops future consumption, but doesn't erase what the month has already recorded.

<!-- section: scale-and-speed | objectives: 5.2.2 -->
## Faster and cheaper workflows

Start from the cause, then choose the lever.

| Observation | Recommendation |
| --- | --- |
| Five quick pushes start five complete runs | `concurrency` with `cancel-in-progress: true` |
| Tests run when only the documentation changes | `paths` or `paths-ignore` filters |
| One test job of 40 minutes | Split it with a matrix, so that the parts run in parallel |
| Independent jobs linked by `needs` | Remove the unnecessary `needs` |
| The matrix floods a shared test service | `max-parallel` |
| A blocked job runs for hours | `timeout-minutes`; the default is 360 |
| Dependencies are downloaded in each run | Cache |
| Compilation limited by processor or memory | Larger runner: more expensive per minute, but fewer minutes |
| Tools installed in each job | Container image or custom image |
| Same steps copied into thirty repositories | Reusable workflow |
| Jobs on macOS or Windows without need | Linux, which costs less per minute |

```yaml
name: CI
on:
  pull_request:
    paths:
      - 'src/**'
      - 'package-lock.json'
      - '.github/workflows/ci.yml'
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    timeout-minutes: 15
    strategy:
      matrix:
        shard: [1, 2, 3, 4]
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm test -- --shard=${{ matrix.shard }}/4
```

**Concurrency.** A group has at most one running member and, by default, one waiting member. A newcomer replaces the one that waits. `cancel-in-progress: true` also stops the one that runs: right for tests, **dangerous for a deployment**, which could stop halfway. For deployments, use a group for each environment and leave `cancel-in-progress` at `false`. Include `github.workflow` in the group name, or two workflows will cancel each other.

**Parallelism has a price.** Four parallel jobs of 10 minutes use the same 40 minutes as one long job, plus four times the preparation. The duration of **each job** is rounded up to the next minute, so many jobs of a few seconds are wasteful. The number of simultaneous jobs also depends on the plan: beyond it, jobs wait in the queue.

**Who pays?** Standard hosted runners are free for public repositories. Private repositories consume the plan's included usage. Larger runners are never free, even for a public repository: they need a valid payment method, and only their use in private repositories can draw from the included usage of GitHub Team or Enterprise Cloud. Minutes on self-hosted runners aren't billed by GitHub, but the machines and their maintenance are yours.

> **Exam trap.** A workflow skipped by a `paths` filter leaves its checks in the *Pending* state. If one of them is **required**, the pull request can't be merged. Start the workflow every time and put the condition on the job instead: a job skipped by `if` reports success.

<!-- section: key-points -->
## Key points

- Marketplace doesn't mean reviewed; the Verified creator badge proves an identity, not safety.
- Third-party action: full SHA + version comment + Dependabot version updates.
- Allow lists choose publishers, `!` blocks, and the pinning policy makes the SHA mandatory for everyone.
- `actions/attest` needs `id-token: write` and `attestations: write`; the benefit comes from `gh attestation verify`. Level 2 alone, level 3 with a reusable workflow.
- Cache: key from the lock file, 7 days without access, 10 GB. Artifacts: 90 days by default, `retention-days` or REST to shorten.
- `cancel-in-progress` for tests, not for deployments; path filters and required checks don't mix well.
