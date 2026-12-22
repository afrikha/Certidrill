A red pipeline is a question: which job failed, at which step, and why? Topic 2.2 names the three classic answers, **missing dependency**, **incompatible versions of components** and **failed tests**, and the exam shows a `.gitlab-ci.yml` with a job log and asks for the cause or the fix. This chapter gives a reading method, then the log signatures of each failure family in a network automation pipeline (Ansible, Terraform, Python, pyATS, Cisco Modeling Labs), and the fix that removes the cause rather than the symptom. The pipeline keywords themselves are in chapter 22.

<!-- section: reading-a-failure | objectives: 2.2.1 -->
## Reading a failed pipeline

Locate the failure before interpreting it. GitLab fails at four different moments, each with its own evidence:

| What you see | Moment | Typical causes |
| --- | --- | --- |
| The pipeline is not created; a **yaml invalid** badge, or an error such as `config contains unknown keys` | Pipeline creation | YAML syntax, misspelled keyword (`imag`, `path` instead of `paths`), wrong indentation, a job without `script`, a `needs` that points to a job excluded by `rules` |
| A job that should exist is absent | Pipeline creation | No `rules` entry matched (the job is not added), `workflow:rules` excluded the whole pipeline, `changes` did not match |
| The job stays **pending** | Waiting for a runner | No online runner has all the job's `tags` |
| The job is **failed** with a log | Job execution | A command returned a non-zero exit code: the last commands of the log tell which one and why |

In a failed job log, read from the bottom up: the runner's closing error line reports the failure and the exit code; the last command echoed above it (`$ command`), and that command's own error message, are the cause. A job marked with an orange warning failed but has `allow_failure: true`: the pipeline still passed.

Tools that save time:

- **CI Lint** and the **pipeline editor** validate `.gitlab-ci.yml` before you push; CI Lint can also simulate the creation of the full pipeline.
- Print versions in `before_script` (`python3 --version`, `ansible --version`, `terraform version`) so the log shows what actually ran.
- Keep test outputs as artifacts with `artifacts:when: always` (or `on_failure`), since with the default `on_success` the `artifacts:paths` of a failed job are not uploaded (`artifacts:reports` files always are).
- Run the job's commands locally in the same image to reproduce.

> **Exam tip.** Separate "the pipeline did not start" (configuration, read the error banner), "the job did not start" (rules, runner tags) and "the job failed" (read the log). The answer options often mix fixes from these three families.

<!-- section: missing-dependency | objectives: 2.2.1 -->
## Missing dependency

A job runs in a fresh container: only what the image contains, what the job installs and what it downloads as artifacts is there. Anything else is missing.

| Log signature | Cause | Fix |
| --- | --- | --- |
| `ModuleNotFoundError: No module named 'ncclient'` | Python package not installed in the job's image or environment | Add it to `requirements.txt` and install it in `before_script`, or build it into the image |
| `couldn't resolve module/action 'cisco.ios.ios_vlans'. This often indicates a misspelling, missing collection, or incorrect module path.` | Ansible collection not installed (ansible-core ships only `ansible.builtin`) | List `cisco.ios` (and `ansible.netcommon`) in `requirements.yml` and run `ansible-galaxy collection install -r requirements.yml` |
| The first task that connects over `network_cli` fails, reporting a missing SSH library | `ansible.netcommon.network_cli` needs `ansible-pylibssh` (libssh) or `paramiko` on the controller | Install the SSH library in the image |
| A file produced by an earlier job is absent (`No such file or directory: build/R1.cfg`, `tfplan` not found) | Artifact not passed | Add the path to `artifacts:paths` of the producing job; check `needs`/`dependencies` of the consuming job (a job with `needs` only receives artifacts of the listed jobs; `dependencies: []` receives none); check `expire_in` |
| `WARNING: Failed to pull image ...` then the job fails | The image cannot be pulled (wrong name or tag, registry access, job token allowlist) | Fix the image reference or grant the project access to the registry |
| `command not found` for a tool installed in `script`, inside `after_script` | `after_script` runs in a separate shell, without changes made by `script` outside the working tree | Install tools in the image or `before_script`, not in `script`, if `after_script` needs them |

Two log excerpts, from the build job and then the lint job:

```text
$ ansible-galaxy collection install -r requirements.yml -p ./collections
Starting galaxy collection install process
Nothing to do. All requested collections are already installed. If you want to reinstall them, consider using `--force`.
$ ansible-playbook site.yml -i inventory/production.yml --syntax-check
[ERROR]: couldn't resolve module/action 'cisco.ios.ios_vlans'. This often indicates a misspelling, missing collection, or incorrect module path.
```

The galaxy command had nothing to install: every collection listed in `requirements.yml` was already present, and `cisco.ios` is not among them. The playbook references a collection that the build never installs, and the syntax check exits non-zero (4 with ansible-core 2.22, whose messages start with `[ERROR]:`). Adding the collection to `requirements.yml` fixes every job at once; adding `ansible-galaxy collection install cisco.ios` to one job only fixes that job.

> **Exam trap.** "It works on my laptop" means the laptop has the dependency. The fix is to declare it in the repository (`requirements.txt`, `requirements.yml`, the image definition), not to rerun the job or install it by hand on the runner host.

<!-- section: incompatible-versions | objectives: 2.2.1 -->
## Incompatible versions of components

The job finds every component, but two of them do not work together. Version problems often appear **without any change to your code**, because something floating moved underneath.

| Log signature | Cause | Fix |
| --- | --- | --- |
| `ERROR: Cannot install ... because these package versions have conflicting dependencies.` then `ERROR: ResolutionImpossible` | Two pins in `requirements.txt` that pip cannot satisfy together (a library requires a range that excludes the pinned version of another) | Loosen or align the pins, using the "conflict is caused by" lines pip prints |
| `ERROR: Could not find a version that satisfies the requirement ...` | The pinned version does not exist, or not for the job's Python version | Use a published version; use an image with a supported Python |
| `InitializationError: Unsupported minor version (only last 3 minor versions are supported). Client 2.11.0, controller 2.8.1.` | `virl2_client` (CML Python client) too new for the CML controller | Install the client that matches the controller (`pip3 install "virl2-client<2.9.0"` pattern, or the wheel offered by the controller) |
| Terraform refuses to run and names the version constraint | The `terraform` CLI in the image does not satisfy `required_version` | Use an image with an allowed Terraform version, or update the constraint deliberately |
| Provider version different from the one reviewed | `.terraform.lock.hcl` not committed, or `terraform init -upgrade` in the pipeline | Commit the lock file; upgrade providers in a reviewed commit, not in CI |
| A job that passed last week fails today, same commit | Floating references: `image: python:latest`, unpinned packages, a collection without a version | Pin the image tag and dependency versions |

The `virl2_client` check is a good model of a component that enforces compatibility: client 2.11 accepts controllers 2.9, 2.10 and 2.11, warns when the controller is newer in the same major version, and raises `InitializationError` for older ones. Python itself is a component too: `virl2_client` 2.11 requires Python 3.11 or newer, so a job on an image with Python 3.10 cannot install it.

GitLab's own debugging guide recommends pinning:

```yaml
variables:
  PYTHON_IMAGE: "python:3.12-slim"

prevalidate:
  image: $PYTHON_IMAGE
  before_script:
    - python3 --version
    - python3 -m pip install -r requirements.txt
    - ansible --version
  script:
    - ansible-playbook site.yml --syntax-check -i inventory/production.yml
```

Pinning trades surprise breakages for planned upgrades: you still update images and packages regularly, in a commit that the pipeline tests.

> **Exam trap.** When a pipeline fails on an unchanged commit, the cause is outside the commit: a moved `latest` tag, a new package release, an upgraded controller, a different runner. Reverting the last commit does not help.

<!-- section: failed-tests | objectives: 2.2.1 -->
## Failed tests

A failed test is the pipeline **working**: a check found a defect. The diagnosis is to read which test failed and why, not to make the job green.

How each tool reports failure to GitLab, always through its exit code:

| Tool | Exit code that fails the job | Where to read the detail |
| --- | --- | --- |
| `pytest` | Non-zero when a test fails | Log; `--junitxml=report.xml` with `artifacts:reports:junit` shows failures in the merge request and pipeline |
| `pyats run job` | 1 when the success rate is below 100 %, 2 bad arguments, 3 plugin errors, 4 other exceptions | Job log, archive and `--html-logs` directory kept as artifacts |
| `ansible-playbook` | Non-zero when a host failed or was unreachable | `fatal: [R1]: FAILED!` lines and the `PLAY RECAP` (`failed=1`, `unreachable=1`) |
| `terraform plan -detailed-exitcode` | 2 when changes are present, 1 on error | Plan output: the resources with pending changes |
| `ansible-lint`, `terraform validate`, `terraform fmt -check` | Non-zero on a violation | Rule name and file line in the log |

A post-validation log:

```text
$ pyats run job tests/ospf_job.py --testbed-file testbed/production.yaml
+------------------------------------------------------------------------------+
|                             Task Result Summary                              |
+------------------------------------------------------------------------------+
Task-1: ospf_check.common_setup                                           PASSED
Task-1: ospf_check.OspfNeighborsFull                                      FAILED
Task-1: ospf_check.common_cleanup                                         PASSED
```

The success rate is below 100 %, so `pyats run job` exits with code 1 and the job fails. The job did its job: after the deployment, the test case that checks that every OSPF neighbor is FULL failed; its details in the log and the archive name the device and the neighbor. The next step is the network (the deployed configuration, the area or the authentication on R2), then the decision to roll back by reverting the commit and running the pipeline again.

Two GitLab details matter here:

- **The JUnit report does not set the job status.** GitLab displays the parsed results, but the job fails only if the script exits non-zero. A script that ends with `pytest ... || true` hides every failure, whatever the report shows.
- **`allow_failure` and `allow_failure:exit_codes`** let a pipeline continue after a failed job. Use them for a known non-blocking check, never to silence a failed validation.

> **Exam trap.** A drift check written `terraform plan -detailed-exitcode` fails its job when the plan has changes (exit code 2 is non-zero). That is intended in post-validation; in a prevalidation job that is expected to show the proposed change, use plain `terraform plan -out=tfplan`.

<!-- section: configuration-failures | objectives: 2.2.1 -->
## When the pipeline configuration is the cause

Some failures come from the pipeline definition or the project settings rather than from the automation code.

| Symptom | Cause | Fix |
| --- | --- | --- |
| Deploy job authenticates on `main` but fails with an authentication error on a feature branch, or the variable is empty | The credential is a **protected** variable: only pipelines on protected branches and tags receive it | Expected behaviour for production credentials; use separate lab credentials for branch pipelines |
| Pipeline creation fails after adding `rules` to a job | Another job `needs` it, and the job is now excluded from some pipelines | Add the same rules to the dependent job, or `needs: [{job: ..., optional: true}]` |
| Post-validation ran although nobody deployed | Job-level `when: manual` is optional (`allow_failure: true`) | Put `when: manual` inside `rules`, or set `allow_failure: false` |
| A later job cannot find a file the previous job wrote | The file was in a `cache` instead of `artifacts`, or outside the project directory | Use `artifacts:paths` (relative to the project directory) |
| Job fails after exactly the same duration each time | The job `timeout` (or the runner's, which caps it) is reached | Raise the job timeout within the runner limit, or speed the job up (lab boot waits are a common cause) |
| Every job is pending | No runner with the requested `tags` is online | Fix the tags or register a runner with them |
| `config contains unknown keys` | Typo or indentation of a keyword | Fix the key; validate with CI Lint |

<!-- section: diagnosis-workflow | objectives: 2.2.1 -->
## A diagnosis workflow

1. Identify the moment: pipeline not created, job absent, job pending, job failed.
2. For a failed job, read the last command and its message above the runner's closing error line.
3. Classify: not found (missing dependency), found but rejected or conflicting (incompatible versions), ran and reported a defect (failed test), or a configuration or settings issue.
4. Check what changed: the commit diff, but also image tags, package releases, controller versions, variables and runner.
5. Fix the cause in the repository (declare, pin, correct the code or the network), then let the pipeline prove it.
6. Never "fix" a failed test by removing the test, adding `|| true` or `allow_failure: true`.

| Requirement in the stem | Answer |
| --- | --- |
| Job fails with `ModuleNotFoundError` | Add the package to the dependency file installed by the job |
| Ansible cannot resolve a module | Install the collection through `requirements.yml` |
| Pip reports `ResolutionImpossible` | Align the conflicting version pins |
| Same commit passed yesterday, fails today with an API or schema error | Pin the image and package versions; match client and server versions |
| pyATS job exits 1 after deploy | A post-validation test failed: investigate the device state, roll back if needed |
| Tests fail but the job is green | The script masks the exit code (`\|\| true`) or `allow_failure` is set |

<!-- section: key-points -->
## Key points

- Locate first: pipeline creation (YAML, keys, `needs`), job not added (rules), pending (runner tags), failed (log, exit code).
- Read the job log bottom up; the last command echoed before the runner's closing error line is the culprit.
- Missing dependency: `ModuleNotFoundError`, `couldn't resolve module/action`, missing artifact, image pull failure; fix by declaring dependencies in the repository and passing artifacts.
- Incompatible versions: pip `ResolutionImpossible`, Terraform `required_version`, lock file, `virl2_client` vs controller (last 3 minor versions), Python version; fix by pinning and aligning versions.
- Failed tests: exit code decides (pytest non-zero, `pyats run job` 1 below 100 %, `ansible-playbook` failed hosts, `plan -detailed-exitcode` 2); the JUnit report never changes the job status.
- Protected variables reach only protected branches and tags; job-level `when: manual` does not block later stages.
- Keep evidence with `artifacts:when: always`; never silence a validation.
