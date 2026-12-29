This chapter covers three ways to do more with one workflow file: run a database next to the tests, multiply a job over several versions, and reuse a block of YAML. The exam asks for the right host name, the exact number of jobs and the configuration that really applies.

<!-- section: service-containers | objectives: 1.2.4 -->
## Service containers

A service container is a Docker container that GitHub starts for one job and destroys when that job ends. It suits a database, a cache or a message queue needed by integration tests.

```yaml
name: Integration tests
on:
  pull_request:
jobs:
  test:
    runs-on: ubuntu-latest
    services:
      db:
        image: postgres:17
        env:
          POSTGRES_PASSWORD: test-only
        ports:
          - 5432:5432
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
    steps:
      - uses: actions/checkout@v6
      - run: ./integration.sh
        env:
          DB_HOST: localhost
          DB_PORT: 5432
```

The address depends on **where the steps run**:

| | Steps directly on the runner | Job with `container:` |
| --- | --- | --- |
| Host name of the service | `localhost` | The label of the service (`db`) |
| `ports` | Required | Not needed: containers of the same network see all ports |
| Port to use | The port mapped on the host | The port of the container |

| `ports` value | Result |
| --- | --- |
| `5432:5432` | Host port 5432 to container port 5432 |
| `8080:80` | Host port 8080 to container port 80: the steps use 8080 |
| `5432` | A random free host port, read with `job.services.db.ports['5432']` |
| `8080:80/udp` | The same mapping, in UDP |

> **Exam trap.** "Connection refused" has three usual causes: no `ports` in a job that runs on the runner, `localhost` used in a job that runs in a container, or no health check, so that the tests start before the database is ready.

Other keys and limits:

| Key | Use |
| --- | --- |
| `env` | Variables of the service, not of the steps |
| `options` | Options of `docker create`: health checks, memory... `--network` isn't supported |
| `credentials` | `username` and `password` for a private registry |
| `volumes` | Folders or named volumes |
| `command`, `entrypoint` | Replace those of the image, for example to pass flags to a database |

- Service containers, job containers and Docker container actions require a **Linux** runner: an Ubuntu image on GitHub-hosted runners, or a self-hosted Linux machine with Docker.
- A composite action can't create services. Two jobs can't share one: each job declares its own.
- In a job with `container:`, the default shell of `run` steps is `sh`, not `bash`.
- If `image` is an empty string, the service isn't started, which makes a service conditional.

<!-- section: matrix | objectives: 1.2.5 -->
## Building a matrix

A matrix creates one job per combination of its axes. The values are read from the `matrix` context, including in `runs-on`:

```yaml
name: Compatibility
on:
  pull_request:
jobs:
  test:
    strategy:
      fail-fast: false
      max-parallel: 3
      matrix:
        os: [ubuntu-24.04, windows-2025]
        node: [22, 24]
        exclude:
          - os: windows-2025
            node: 22
        include:
          - os: ubuntu-24.04
            node: 24
            coverage: true
          - os: macos-15
            node: 24
    runs-on: ${{ matrix.os }}
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v7
        with:
          node-version: ${{ matrix.node }}
      - run: npm ci && npm test
      - if: ${{ matrix.coverage }}
        run: npm run coverage
```

Count in this order:

1. **Multiply the axes**: 2 systems × 2 versions = 4.
2. **Remove `exclude`**: Windows with Node.js 22 disappears, 3 remain. A partial match is enough: `- os: windows-2025` alone would remove every Windows job.
3. **Apply `include`**, entry by entry:
   - if the entry can be added to existing combinations without changing an original value, it only **adds keys**: `coverage` goes to Ubuntu with Node.js 24;
   - otherwise, it **creates a new job**: macOS with Node.js 24.

Result: **4 jobs**. As `include` is processed after `exclude`, it can put back an excluded combination.

| `include` entry, with the axes `os` and `node` | Effect |
| --- | --- |
| `{color: green}` | Added to every original combination |
| `{node: 24, npm: 11}` | `npm` added to each combination that has Node.js 24 |
| `{os: ubuntu-24.04, node: 26}` | New job, because 26 isn't an original value |
| Only `include`, without any axis | One job per entry |

A later entry can overwrite a key that an earlier `include` added, never an original value of an axis.

> **Exam trap.** YAML reads `3.10` as the number 3.1. Put quotes around versions: `python: ['3.9', '3.10']`.

A matrix can also be computed. A first job writes a JSON list to an output, and the next one defines the axis with `version: ${{ fromJSON(needs.plan.outputs.versions) }}`. The `strategy` key can read `github`, `needs`, `vars` and `inputs`, but not `env` or `secrets`.

<!-- section: matrix-failures | objectives: 1.2.5 -->
## Failures and parallelism in a matrix

| Setting | Default | Effect |
| --- | --- | --- |
| `strategy.fail-fast` | `true` | A failed job cancels the matrix jobs that are queued or in progress |
| `strategy.max-parallel` | As many as possible | Maximum number of matrix jobs at the same time |
| `continue-on-error` on the job | `false` | The failure of this job neither cancels the others nor fails the run |

| Need | Setting |
| --- | --- |
| See the result of every version, even after a failure | `fail-fast: false` |
| Stop early to save minutes | Keep `fail-fast: true` |
| Tolerate the failure of a beta version only | `continue-on-error: ${{ matrix.experimental }}` |
| Not overload a shared test server or a license | `max-parallel` |

```yaml
jobs:
  test:
    runs-on: ubuntu-latest
    continue-on-error: ${{ matrix.experimental }}
    strategy:
      matrix:
        version: ['3.12', '3.13']
        experimental: [false]
        include:
          - version: '3.14'
            experimental: true
    steps:
      - uses: actions/checkout@v6
      - run: ./test.sh "${{ matrix.version }}"
```

Three jobs start. If 3.14 fails, the others continue and the run can succeed. If 3.12 fails, `fail-fast` cancels what isn't finished.

> **Exam trap.** `fail-fast: false` lets the other jobs finish, but the run still **fails**. To let the run succeed, you need `continue-on-error`.

`max-parallel: 1` runs the jobs one at a time, but it isn't a substitute for `needs` between different jobs.

<!-- section: matrix-size | objectives: 1.2.6 -->
## Keeping the matrix affordable

A matrix can create at most **256 jobs per workflow run**, on hosted and self-hosted runners alike. Cost usually becomes a problem much earlier:

- In private repositories, the time of each job on a GitHub-hosted runner is **rounded up to a whole minute**. Forty jobs of 20 seconds count as 40 minutes.
- A minute costs more on Windows than on Linux, and much more on macOS.
- The number of simultaneous jobs depends on the plan, with a separate and lower limit for macOS. A large matrix makes other workflows wait.

| Situation | Answer |
| --- | --- |
| Three systems × five versions, but only Linux runs in production | All versions on Linux, one version on the other systems, with `include` |
| Combinations that no user has | `exclude` |
| Pull requests wait too long | Small matrix on `pull_request`, full matrix on `schedule` or before a release |
| Changes in the documentation start the tests | `paths` or `paths-ignore` |
| Many jobs of a few seconds | Group these checks in one job |
| The first failure is enough to reject the change | `fail-fast: true` |

One way to obtain two sizes with one file is to compute the list according to the event:

```yaml
name: Tests
on:
  pull_request:
  schedule:
    - cron: '40 2 * * *'
jobs:
  plan:
    runs-on: ubuntu-latest
    outputs:
      systems: ${{ steps.pick.outputs.systems }}
    steps:
      - id: pick
        run: |
          list='["ubuntu-24.04"]'
          if [ "$GITHUB_EVENT_NAME" = "schedule" ]; then
            list='["ubuntu-24.04", "windows-2025", "macos-15"]'
          fi
          echo "systems=$list" >> "$GITHUB_OUTPUT"
  test:
    needs: plan
    strategy:
      matrix:
        os: ${{ fromJSON(needs.plan.outputs.systems) }}
    runs-on: ${{ matrix.os }}
    steps:
      - uses: actions/checkout@v6
      - run: npm ci && npm test
```

> **Exam tip.** Reducing `max-parallel` spreads the jobs over time. It doesn't reduce the number of jobs or of minutes.

<!-- section: runner-images | objectives: 1.2.6 -->
## Planning for runner image changes

The name in `runs-on` is a promise of a different nature depending on its form:

| Label | Behavior | Risk |
| --- | --- | --- |
| `ubuntu-latest`, `windows-latest`, `macos-latest` | Moves to a newer image when GitHub decides | Tools or versions change without a commit |
| `ubuntu-24.04`, `windows-2025`... | Stays on that system version; its tools are still updated regularly | Fails once the image is retired |

`-latest` means the latest stable image that GitHub offers, not the latest version of the operating system. The change reaches the workflows gradually, over a few weeks: one run of a workflow can use the old image, and the next one the new image.

Two examples named by the outline:

- **Ubuntu 20.04**: GitHub announced the end, made the jobs fail during short periods called *brownouts*, then retired the image in April 2025. The solution was to move to `ubuntu-22.04` or `ubuntu-24.04`.
- **`windows-latest`**: it moved from Windows Server 2022 to Windows Server 2025 in September 2025. Workflows that needed a tool of the old image had to install it, or use `windows-2022` for a while.

| Symptom | Action |
| --- | --- |
| Nothing changed in the repository, but a `-latest` job fails | Compare the image named in **Set up job** with that of the last successful run |
| A numbered label fails at certain hours only | Brownout: migrate before the retirement date |
| An important build must not change by surprise | Numbered label, and tool versions chosen with `setup-*` actions |
| You want to prepare the next image | Add it to the matrix with `continue-on-error`, then switch |

> **Exam trap.** A numbered label freezes the operating system version, not the preinstalled software. To fix the version of a language, use its `setup-*` action.

<!-- section: anchors | objectives: 1.2.7 -->
## Anchors and aliases

An **anchor** (`&name`) names a block of YAML, and an **alias** (`*name`) repeats it elsewhere in the same file:

```yaml
name: Checks
on:
  pull_request:
jobs:
  unit:
    runs-on: ubuntu-latest
    env: &test_env
      NODE_ENV: test
      LOG_LEVEL: warn
    steps:
      - &checkout
        uses: actions/checkout@v6
      - run: npm ci && npm test
  e2e:
    runs-on: ubuntu-latest
    env: *test_env
    steps:
      - *checkout
      - run: npm ci && npm run e2e
```

The job `e2e` receives exactly the two variables and the same checkout step, as if you had copied them.

- The anchor must come **before** the alias in the file: define it where the content is first used.
- The alias copies the whole block. You can't change one key at the place of the alias.
- An alias to a list replaces the list; it doesn't insert its elements in another list. To reuse some steps only, put an anchor on each step.
- Anchors work inside **one file**. Another workflow can't see them.
- Expressions such as `${{ matrix.os }}` in the block are evaluated where the block is used, because the copy is made when the YAML is read.

| Need | Solution |
| --- | --- |
| Same `env` or same step twice in a file | Anchor and alias |
| Same steps in several workflows or repositories | Composite action |
| Same jobs in several repositories | Reusable workflow |
| Same job with other versions | Matrix |

<!-- section: merge-keys | objectives: 1.2.7 -->
## Merge keys and their limits

In general YAML tools, the merge key `<<` copies the keys of a mapping into another one, where some can be changed:

```yaml
base: &base
  timeout-minutes: 20
  env:
    LOG_LEVEL: warn
    REGION: north
nightly:
  <<: *base
  env:
    LOG_LEVEL: debug
```

To expand it by hand:

1. Copy the keys of `base` into `nightly`.
2. If `nightly` writes a key itself, **its own value wins**.
3. The merge is shallow: `env` is replaced as a whole, not combined.

```yaml
nightly:
  timeout-minutes: 20
  env:
    LOG_LEVEL: debug
```

`REGION` has disappeared, which is the usual question.

> **Exam trap.** The exam outline lists `<<`, but GitHub documents only anchors and aliases for its workflows. Know how to read a merged mapping, and don't rely on `<<` in a real workflow file: use an alias for the whole block, or write the differences in full.

<!-- section: key-points -->
## Key points

- Steps on the runner reach a service with `localhost` and a mapped port; a job in a container uses the service label.
- Health check options make the job wait until the service is ready. Services need a Linux runner.
- Number of matrix jobs: multiply the axes, subtract `exclude`, then add the `include` entries that create a new combination.
- `fail-fast` is `true` by default; `continue-on-error` decides whether a failure counts for the run.
- 256 jobs at most per run, and each job is rounded up to a whole minute.
- `-latest` labels move, numbered labels are retired one day.
- An alias copies a whole block inside one file. A merge key is shallow, and GitHub doesn't document it for workflows.
