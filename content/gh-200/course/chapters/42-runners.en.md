A runner is the machine that executes a job. Exam questions describe a constraint, such as a private database, a fixed IP address, a large build or a job stuck in the queue, and ask which runner to choose or which setting to correct.

<!-- section: choose-hosted | objectives: 4.2.1 -->
## Choosing between standard, larger and self-hosted runners

| | Standard GitHub-hosted | Larger GitHub-hosted | Self-hosted |
| --- | --- | --- | --- |
| Plan | All | GitHub Team or GitHub Enterprise Cloud | All |
| Machine | New machine for each job | New machine for each job, more CPU, memory and disk, or a GPU | Yours, not necessarily clean between two jobs |
| Maintenance | GitHub | GitHub | You: system, tools, network, cleaning |
| Runner groups | No | Yes | Yes |
| Static IP addresses | No | Yes: Linux and Windows, GitHub Enterprise Cloud | Your own network |
| Azure private network | No | Yes: Linux and Windows | Your own network |
| Charge | Free in public repositories, included usage then per minute in private ones | Per minute, **also in public repositories**, only while jobs run; in private ones, the included usage of GitHub Team and Enterprise Cloud is used first | No charge for the runner software; you pay for the machines |
| Maximum time of a job | 6 hours | 6 hours | 5 days |

Standard runners are chosen with a label:

| Label | Points to know |
| --- | --- |
| `ubuntu-latest`, `windows-latest`, `macos-latest` | The latest **stable image of GitHub**, not always the newest version of the system. The label moves: name a version (`windows-2022`) if the build depends on it |
| `ubuntu-24.04-arm`, `windows-11-arm` | Arm64 machines |
| `ubuntu-slim` | 1 CPU, in a container without privileges, 15 minutes at most: for small automation, not for builds that use Docker |

A standard Linux or Windows runner has 4 CPUs and 16 GB of memory in a public repository, 2 CPUs and 8 GB in a private one. Jobs have administrator rights (`sudo` without a password on Linux and macOS).

To create a larger runner, an organization owner opens **Settings > Actions > Runners > New runner > New GitHub-hosted runner**, then chooses a name, a platform, an image, a size, the **maximum concurrency** and a runner group. The name becomes the label used in `runs-on`. One larger runner is a pool, not a single machine.

**Following their use:**

| Question | Where to look |
| --- | --- |
| Which workflows consume the most minutes? | Insights > **Actions Usage Metrics** |
| Which jobs are slow, wait long or fail often? | Insights > **Actions Performance Metrics** |
| How many jobs are running, and what is our limit? | Settings > Actions > Runners > **GitHub-hosted runners** |

Standard runners have a limit of concurrent jobs per plan: 20 with GitHub Free, 60 with Team, 500 with Enterprise. Further jobs wait in the queue.

> **Exam trap.** More memory doesn't require self-hosted runners. If the only constraint is size, a larger runner answers with less maintenance. Self-hosted wins when the stem requires special hardware, an on-premises location, or jobs of more than 6 hours.

<!-- section: self-hosted | objectives: 4.2.2 -->
## Registering and labeling self-hosted runners

A runner is added to a repository (repository admin), an organization (owner) or an enterprise. It opens outgoing HTTPS connections to GitHub on port 443: no incoming port is needed.

```bash
./config.sh --url https://github.com/my-org --token "$REGISTRATION_TOKEN" \
  --name build-07 --labels gpu,cuda --runnergroup ml-runners
sudo ./svc.sh install
sudo ./svc.sh start
```

- The registration token expires after **one hour**.
- `svc.sh` installs the runner as a service, so that it restarts with the machine. On Windows, the configuration script offers it.
- Each runner receives default labels: `self-hosted`, its system (`linux`, `windows`, `macOS`) and its architecture (`x64`, `ARM64`). `--no-default-labels` removes them. Custom labels are added by `--labels`, in the settings or by the REST API; labels aren't case-sensitive.

`runs-on` selects by labels, by group or by both. Every condition must be true:

```yaml
jobs:
  train:
    runs-on: [self-hosted, linux, x64, gpu]
    steps:
      - run: nvidia-smi
  package:
    runs-on:
      group: build-runners
      labels: windows-16core
    steps:
      - run: ./build.ps1
```

> **Exam trap.** An array in `runs-on` isn't a list of alternatives. `[self-hosted, linux, windows]` waits for one runner that has all three labels. To run on several systems, use a matrix.

Use self-hosted runners with **private repositories only**, as a rule. In a public repository, anyone can open a pull request from a fork and try to run code on your machine.

<!-- section: update-scale | objectives: 4.2.2 -->
## Updating, monitoring and scaling

**Updates.** The runner application updates itself. The operating system and the tools don't: they are your responsibility. With `--disableupdate`, useful when the runner is part of a container image, you must install a new version within **63 days** of its availability, or GitHub stops sending jobs to the runner.

**Removal.** A runner that hasn't connected for more than 14 days is removed automatically, an ephemeral one after 1 day. To pause a runner, stop its application: it appears offline.

**Scaling.** GitHub recommends autoscaling with **ephemeral** runners, which take one job and are then unregistered:

| Method | Use it when |
| --- | --- |
| `./config.sh ... --ephemeral` | You automate the creation and the cleaning of the machines yourself |
| Just-in-time runner (REST API, then `./run.sh --jitconfig`) | Same, with a configuration created by the API for one job |
| **Actions Runner Controller** (ARC) | You have Kubernetes. It creates runner scale sets |
| `workflow_job` webhook | Your own automation reacts to `queued` and `completed` jobs |

With ARC, the installation name of the scale set is the value of `runs-on`; recent versions also accept labels, set in `scaleSetLabels`. `minRunners` keeps idle runners ready and `maxRunners` limits the growth; if neither is set, the scale set goes down to zero. Container jobs and Docker actions need `containerMode` set to `dind` or `kubernetes`.

An ephemeral runner removes the registration, not the data: your automation must delete or reset the machine. Send its logs to external storage, because they vanish with it.

Two hooks run your scripts on a self-hosted runner: `ACTIONS_RUNNER_HOOK_JOB_STARTED` before the job, where a nonzero exit code fails the job, and `ACTIONS_RUNNER_HOOK_JOB_COMPLETED` at its end.

<!-- section: networking | objectives: 4.2.3 -->
## Restricted networks

| Requirement | Answer |
| --- | --- |
| The organization has an **IP allow list**, and jobs can't clone | Self-hosted runners, or larger runners with static IP addresses; add their addresses to the list |
| A partner's firewall accepts one small address range | Larger runners with static IP addresses |
| GitHub-managed runners must reach a database in an Azure virtual network, without a public endpoint | Larger runners with **Azure private networking** |
| Runners must stay on premises | Self-hosted runners |
| Runners reach the internet only through a proxy | `https_proxy`, `http_proxy`, `no_proxy` on the runner |

**Static addresses** are an option of a larger runner (Linux or Windows) with GitHub Enterprise Cloud. All jobs of the pool share its range. By default, up to 10 pools can have one.

**Azure private networking** places the network interface of the runner in your subnet. Your network rules and routes then apply to it. It needs GitHub Team or Enterprise Cloud, a subnet in a supported region, and larger runners of 2 to 64 vCPUs on Ubuntu or Windows. It can't be combined with the static addresses of GitHub: if you also need an allow list, give your virtual network a stable outgoing address. Plan 30% more IP addresses than the maximum concurrency.

> **Exam trap.** The address ranges of standard runners, published by `GET /meta` under `actions`, aren't a solution for an allow list. They are broad, they change, and unrelated cloud customers use them.

**Domains** a self-hosted runner must reach:

| Function | Domains |
| --- | --- |
| Essential operations, OIDC tokens | `github.com`, `api.github.com`, `*.actions.githubusercontent.com` |
| Downloading actions | `codeload.github.com` |
| Logs, summaries, artifacts, caches | `results-receiver.actions.githubusercontent.com`, `*.blob.core.windows.net` |
| Updates of the runner | `objects.githubusercontent.com`, `github-releases.githubusercontent.com`, among others |
| GitHub Packages | `*.pkg.github.com`, `pkg-containers.githubusercontent.com`, `ghcr.io` |

**Proxy.** The runner reads the variables when it **starts**. For a service, put them in a `.env` file in the runner's folder, then restart it. On Linux, prefer lowercase names: they win over uppercase ones. `no_proxy` doesn't accept IP ranges. Docker has its own proxy configuration.

<!-- section: groups-queue | objectives: 4.2.4 -->
## Runner groups, queued jobs and offline runners

A **runner group** is an access boundary around larger or self-hosted runners. A runner belongs to one group at a time, and to the default group unless you say otherwise. Every organization has a default group; creating others requires GitHub Team or Enterprise Cloud.

| Access rule | Notes |
| --- | --- |
| Repositories | All or selected. **Public repositories are excluded by default** |
| Organizations | For a group of the enterprise |
| Workflows (GitHub Enterprise Cloud) | Only selected workflow files, with a reference, for example `my-org/flows/.github/workflows/deploy.yml@refs/heads/main` |

A group of the enterprise needs two decisions: the enterprise opens it to the organization, then an organization owner opens it to repositories. Without the second, no repository has access.

**A job stays queued.** GitHub looks for an online, idle runner that matches every label and the group. If there is none, the job waits, without an error, for up to 24 hours. Check:

1. Does one runner have **all** the labels of `runs-on`? A typing error is enough.
2. Can the repository use the group (selected repositories, public repository, workflow rule)?
3. Is a matching runner **Idle**? "Active" means busy, "Offline" means disconnected.
4. For a larger runner: is the maximum concurrency reached, is a payment method on file, is the budget above zero?
5. For a standard runner: is the concurrent job limit of the plan reached?

**A runner is offline.** The machine is stopped, the application isn't running, or it can't reach GitHub.

| Check | Command or file |
| --- | --- |
| Is the service running? | `sudo ./svc.sh status` |
| Can it reach all the services of GitHub? | `./config.sh --check --url <url> --pat <token>`, which answers PASS or FAIL for each |
| What did the application do? | `Runner_*.log` in the `_diag` folder |
| What happened in one job? | `Worker_*.log` in the `_diag` folder |

> **Exam trap.** A wrong label doesn't fail the job at once: it waits. "The job has been queued for an hour and the runner is idle" means that a label or the access to the group is wrong, not that the runner is broken.

<!-- section: preinstalled | objectives: 4.2.5 -->
## Software already on the image

GitHub updates its images every week, so the version of a tool can change without a change in your repository. To know what a job had:

- Open the log of the job, **Set up job > Runner Image**, and follow the **Included Software** link: it describes the exact image of that run.
- The `actions/runner-images` repository lists the content of each image and announces major changes. A software bill of materials (SBOM) is available for the Ubuntu and Windows images.

The **tool cache** holds several versions of languages such as Node.js and Python. Its path is in `RUNNER_TOOL_CACHE` (`runner.tool_cache`), for example `/opt/hostedtoolcache` on Linux and `C:\hostedtoolcache\windows` on Windows. A `setup-*` action looks there first, adds the version you ask for to `PATH`, and downloads it only if it is missing.

> **Exam trap.** The tool cache isn't the dependency cache. The first contains tools and belongs to the machine; the second contains your packages, is stored by GitHub and is managed with `actions/cache`.

A self-hosted runner starts with what you installed. The `setup-*` actions can fill its tool cache, if it has access to the download sites. Without internet access, prepare the cache in advance from a machine with the same system and architecture.

<!-- section: add-software | objectives: 4.2.6 -->
## Adding missing software

| Method | Best for | Limit |
| --- | --- | --- |
| `setup-node`, `setup-python`, `setup-java`... | A precise version of a language | Languages and tools that have such an action |
| Package manager: `apt-get`, `brew`, `choco` | One or two extra packages | Installed again in every job |
| `container:` on the job | A complete, versioned environment for all steps | Linux runners with Docker |
| Custom image | Heavy tools used by many jobs | Larger runners only (Linux x64, Linux ARM64, Windows x64) |
| Self-hosted machine or image | Licensed tools or special hardware | You maintain it |

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: actions/setup-node@v7
        with:
          node-version: '24'
      - run: |
          sudo apt-get update
          sudo apt-get install -y graphviz
  report:
    runs-on: ubuntu-latest
    container:
      image: ghcr.io/my-org/report-tools:3.2
      credentials:
        username: ${{ github.actor }}
        password: ${{ secrets.GITHUB_TOKEN }}
    steps:
      - uses: actions/checkout@v6
      - run: ./make-report.sh
        shell: bash
```

Always run `apt-get update` before `apt-get install`: the package index of the image may be old. In a job container, the default shell is `sh`, not `bash`.

A **custom image** is built by a workflow. Create a larger runner with the option that lets it generate images, then run a job with the `snapshot` key on it:

```yaml
jobs:
  image:
    runs-on: image-builder
    snapshot:
      image-name: build-tools
      version: 2.*
    steps:
      - run: ./install-tools.sh
```

Each successful job with `snapshot` creates a new version of the image; a failed job creates none. You then create a larger runner that uses it, either pinned to a version or set to **Latest**. Rebuild it every week for security fixes. Keep image builders in their own runner group, closed to public repositories: whoever can write to a repository with access can change the image.

> **Exam tip.** Twenty jobs lose six minutes each to the same installation: choose a custom image (larger runners) or a job container. One job needs one small package: choose the package manager.

<!-- section: key-points -->
## Key points

- Size only: larger runner. Fixed address or Azure network without machines to maintain: larger runner. Special hardware, on premises, more than 6 hours: self-hosted.
- `runs-on` labels are cumulative, and combine with `group`.
- Registration tokens last one hour; without automatic updates, you have 63 days to update.
- Scale with ephemeral runners; on Kubernetes, use Actions Runner Controller.
- An IP allow list requires self-hosted runners or larger runners with static addresses.
- A job without a matching runner stays queued for up to 24 hours. Check labels, group access, then status and limits.
- The job log links to the exact list of tools; `setup-*` actions fix the version.
