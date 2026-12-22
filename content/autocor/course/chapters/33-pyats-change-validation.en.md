AUTOCOR topic 3.4 asks you to **implement change validation** for an automation solution with the **pyATS CLI tools**. The idea is simple: before a change, save a structured snapshot of the network state; after the change, save a second one; compare them and decide whether every difference was expected. On the exam you complete a `pyats` command, read a testbed file, pick `learn` or `parse` for a requirement, interpret a `pyats diff` output, or place the validation in a pipeline. Every command and option below comes from the pyATS and Genie documentation on `pubhub.devnetcloud.com` (pyATS 26.x, where the Genie commands are subcommands of `pyats`).

<!-- section: validation-workflow | objectives: 3.4.1 -->
## The change validation workflow and the pyATS CLI

**pyATS** is Cisco's test framework; the **pyATS library (Genie)** adds the parsers, the feature models (Ops) and the snapshot tools. Installed together, they give one command, `pyats`, whose subcommands cover the whole workflow:

| Step | Command | What it does |
| --- | --- | --- |
| Describe the devices | `pyats create testbed interactive --output testbed.yaml` (or `create testbed file --path devices.xls`) | Builds a testbed YAML file from prompts or from a spreadsheet |
| Check the inventory | `pyats validate testbed testbed.yaml` | Checks syntax and content; `--connect` also tries `device.connect()` on each device |
| Pre-change snapshot | `pyats learn ...` or `pyats parse ...` with `--output pre` | Connects, runs the commands, saves structured JSON per device and feature or command |
| Apply the change | Ansible, Terraform, RESTCONF, Python (not pyATS's job) | — |
| Post-change snapshot | the same command with `--output post` | Same files, new content |
| Compare | `pyats diff pre post --output diff` | Writes one diff file per snapshot file that changed |
| Assert | `pyats run job job.py --testbed-file testbed.yaml` | Runs AEtest test scripts that pass or fail on explicit conditions |
| Explore | `pyats shell --testbed-file testbed.yaml` | Python shell with the testbed loaded |

The other subcommands you may meet: `pyats secret` (encode passwords), `pyats logs` (view run archives in a browser), `pyats clean` (device clean files), `pyats version` (installed packages). The help page of `pyats` notes that the subcommand list depends on the installed packages: `learn`, `parse` and `diff` come with the library (`pip install "pyats[library]"`), and `pip install pyats` alone provides none of them; older material writes them `genie learn`, `genie parse` and `genie diff`.

> **Exam trap.** Snapshots are taken **twice with the same command and scope**. A `pyats learn ospf` before the change and a `pyats learn all` after it produce different file sets: the diff then reports files present on one side only instead of the changes you care about.

<!-- section: testbed-file | objectives: 3.4.1 -->
## The testbed file and its credentials

Every `learn`, `parse` and `run job` command needs `--testbed-file`. The topology schema requires `type` and `connections` for each device; `os` (for example `iosxe`, `nxos`, `iosxr`) tells pyATS which connection plugin and which parsers to use, and it appears in the snapshot file names.

```yaml
testbed:
  name: branch-lab
  credentials:
    default:
      username: "%ENV{PYATS_USERNAME}"
      password: "%ENV{PYATS_PASSWORD}"
devices:
  R1:
    os: iosxe
    type: router
    connections:
      cli:
        protocol: ssh
        ip: 192.0.2.11
  R2:
    os: iosxe
    type: router
    connections:
      cli:
        protocol: ssh
        ip: 192.0.2.12
```

Device-level credentials fall back to the `default` credential when a device has none. The YAML file markups keep secrets out of the file:

| Markup | Effect | Typical use |
| --- | --- | --- |
| `%ENV{PYATS_PASSWORD}` | Replaced by the environment variable's value | CI/CD job where the runner injects a masked variable |
| `%ASK{Your password}` | Prompts the user when the file is loaded | Interactive run on a laptop |
| `%ENC{...}` | Replaced by the decoded string (a secret string) | Value produced by `pyats secret encode`; `pyats create testbed interactive --encode-password` also obfuscates the passwords it writes |
| `%CALLABLE{mylib.get_value}` | Replaced by the return value of a Python callable | Values computed from a source of truth |

By default, `%ENC{}` values are **not cryptographically secure**: any pyATS installation can decode them. To secure them, set `string.representer` to the Fernet representer in the `[secrets]` section of the pyATS configuration, add the key that `pyats secret keygen` generates as `string.key`, and restrict the permissions of that file: whoever reads the key can decode the passwords. Once the testbed is loaded, a password is a **secret string**: printing it gives asterisks, but `to_plaintext()` returns the real value, so never log its result.

> **Exam tip.** `pyats validate testbed` is the cheap first check of a pipeline: it catches YAML errors and reports warnings (a device without interfaces, a missing platform) before any device is touched. Add `--connect` to test reachability and credentials as well.

<!-- section: learn-parse | objectives: 3.4.1 -->
## Taking snapshots: learn or parse

Both commands connect to the devices, send commands and save structured data, but they do not produce the same kind of data.

| | `pyats learn` | `pyats parse` |
| --- | --- | --- |
| Input | One or more **features** (`ospf`, `bgp`, `interface`, `platform`, `config`…) or `all` | One or more **show commands** in quotes, or `all` |
| What runs | A series of commands per feature, chosen for the device's OS | Exactly the command given |
| Output structure | The feature model (Ops): the **same keys on every OS**, so one check works on IOS XE and NX-OS | The parser schema of that command on that OS: structures differ between devices |
| Files with `--output dir` | `connection_R1.txt`, `ospf_iosxe_R1_ops.txt` (JSON), `ospf_iosxe_R1_console.txt`; `<feature>_<os>_<device>_exception.txt` when a feature is not supported | Connection log, `R1_show-ip-ospf-neighbor_parsed.txt` (JSON) and `R1_show-ip-ospf-neighbor_console.txt` |
| Without `--output` | Files in the current directory | Parsed JSON printed on screen |

```bash
pyats learn ospf interface config --testbed-file testbed.yaml --devices R1 R2 --output pre
pyats parse "show ip ospf neighbor" "show ip route" --testbed-file testbed.yaml --devices R1 --output pre_parse
```

Useful options common to both: `--devices` (space-separated; all devices if omitted), `--via R1:cli` (which connection to use), `--archive-dir` (also store a .zip of the output). `learn` adds `--single-process` (one device at a time instead of in parallel); `parse` adds `--raw` (store the output of a command that pyATS knows without parsing it), `--fuzzy` (regular-expression command matching) and `--timeout`.

How to choose:

| Requirement | Answer |
| --- | --- |
| Compare the OSPF state of IOS XE and NX-OS devices with one check | `pyats learn ospf` (OS-independent model) |
| Check one value that only one show command displays | `pyats parse "<command>"` |
| Record what changed in the running configuration | `pyats learn config` |
| Broad baseline before a maintenance window | `pyats learn all` (slow: every feature, every device) |
| The summary says that the feature could not be learned ("Feature not yet developed for this os", or `NotImplementedError` in the exception file) | That feature has no model for this OS: use `parse` on the relevant commands |

> **Exam trap.** `learn` takes feature names, `parse` takes commands. `pyats learn "show ip ospf neighbor"` and `pyats parse ospf` are both wrong. And a parser exists per command and per OS: `parse` fails on a command that has no parser for that OS ("Could not find parser"), and `--raw` does not change that: no output is saved for such a command.

<!-- section: diff-snapshots | objectives: 3.4.1 -->
## Comparing snapshots with pyats diff

```bash
pyats diff pre post --output diff
```

The two positional arguments are the pre-snapshot and the post-snapshot (two files or two directories). For directories, the command pairs files by name, prints a summary (`Identical`, or the path of the diff file), and writes `diff/diff_<snapshot file name>` for each pair that differs. A diff file reads like a unified diff of the JSON structure:

```text
--- pre/ospf_iosxe_R1_ops.txt
+++ post/ospf_iosxe_R1_ops.txt
 info:
  vrf:
   default:
    address_family:
     ipv4:
      instance:
       1:
        areas:
         0.0.0.0:
          interfaces:
           GigabitEthernet2:
-           cost: 10
+           cost: 100
```

A line with `-` is a value of the pre-snapshot that is gone, `+` a value that appeared; a `-` and `+` pair on the same key is a **changed value**. Indentation gives the path: here the OSPF cost of Gi2 in area 0 on R1 went from 10 to 100. If the change request said "set cost 100 on R1 Gi2", this difference is expected; any other difference (a neighbor gone, a route missing) is a finding.

Volatile keys would make every diff noisy, so the tool **excludes some keys by default**: for `learn` snapshots the list comes from `pts_datafile.yaml` (under `$VIRTUAL_ENV/genie_yamls/`), for `parse` snapshots from the verification datafile of each command.

In pyATS 26.11, `pyats learn` also writes an `_exclude` list in each `_ops.txt` file, and `pyats diff` ignores those keys. For OSPF on IOS XE, the list contains `state`: a neighbor that goes from FULL to INIT does not appear in the default diff, while a neighbor that disappears does. Use `--no-default-exclusion`, or check the state explicitly (next section).

| Option | Effect |
| --- | --- |
| `--exclude "age" "uptime"` | Adds keys to ignore, on top of the default list |
| `--no-default-exclusion` | Drops the default list (only the keys given with `--exclude` are ignored) |
| `--list-order` | Compares lists regardless of their order |
| `--output diff` | Directory for the diff files (default: current directory) |

The same comparison is available in Python, which is how a script turns a diff into a decision:

```python
from genie.utils.diff import Diff

diff = Diff(pre_ospf.info, post_ospf.info, exclude=["dead_timer"])
diff.findDiff()
print(diff)
```

> **Exam trap.** `pyats diff` reports differences; it does not judge them. An empty diff after a change means the change did nothing visible in the learned features (wrong device, wrong feature, or the change failed); a non-empty diff is not a failure by itself. With pyATS 26.11 the command ends with status 0 whether the files differ or not, so a pipeline must not rely on it to fail a job.

<!-- section: pipeline-validation | objectives: 3.4.1 -->
## Turning validation into a pipeline gate

The verdict comes from **AEtest** test scripts, launched by a job file with `pyats run job`. A test passes by default, fails on a failed `assert` or `self.failed()`, and is errored on an unhandled exception. The script below fails if any OSPF neighbor of the devices is not FULL, using the IOS XE parser schema of `show ip ospf neighbor` (`interfaces` → `neighbors` → `state`).

```python
from pyats import aetest


class CommonSetup(aetest.CommonSetup):
    @aetest.subsection
    def connect(self, testbed):
        testbed.connect()


class OspfNeighbors(aetest.Testcase):
    @aetest.test
    def all_full(self, testbed):
        not_full = []
        for name, device in testbed.devices.items():
            parsed = device.parse("show ip ospf neighbor")
            for intf, data in parsed["interfaces"].items():
                for nbr, info in data["neighbors"].items():
                    if not info["state"].startswith("FULL"):
                        not_full.append(f"{name} {intf} {nbr} {info['state']}")
        if not_full:
            self.failed("Neighbors not FULL: " + ", ".join(not_full))
```

```python
from pyats.easypy import run


def main(runtime):
    run(testscript="ospf_checks.py", runtime=runtime)
```

The loops visit only the neighbors that the device still lists, so a neighbor that has **disappeared** is never examined and the test passes. Complete it with an expectation from outside the current output: the neighbor count of the pre-change snapshot, or the neighbor IDs of the source of truth.

Easypy passes the testbed given with `--testbed-file` to each task as its `testbed` parameter. Its exit codes make it a gate: **0** only at a 100 % success rate (Passed, Passx and Skipped results count as success) with no plugin error, **1** for a success rate below 100 %, 2 for wrong command-line arguments, 3 for plugin errors, 4 for other unhandled exceptions. A CI job that runs `pyats run job` therefore fails when a check fails.

In a GitLab CE pipeline (chapter 22), the snapshots and the checks map onto the prevalidation and post-validation stages:

```yaml
stages:
  - prevalidation
  - deploy
  - post-validation

pre_snapshot:
  stage: prevalidation
  script:
    - pyats validate testbed testbed.yaml
    - pyats learn ospf interface config --testbed-file testbed.yaml --output pre
  artifacts:
    paths:
      - pre/

deploy_change:
  stage: deploy
  script:
    - ansible-playbook -i inventory.yml ospf_cost.yml

post_validation:
  stage: post-validation
  script:
    - pyats learn ospf interface config --testbed-file testbed.yaml --output post
    - pyats diff pre post --output diff
    - pyats run job ospf_job.py --testbed-file testbed.yaml --no-mail
  artifacts:
    when: always
    paths:
      - post/
      - diff/
```

| Design point | Why |
| --- | --- |
| `pre/` saved as an artifact | Jobs of later stages download the artifacts of earlier stages, so `post_validation` finds the baseline |
| `when: always` on the post artifacts | The diff and the snapshots are kept even when `pyats run job` fails the job: they are the evidence |
| Same feature list before and after | Pairs every snapshot file with its counterpart |
| Credentials through `%ENV{}` | The runner provides masked, protected CI/CD variables; nothing secret is committed |
| Checks written as AEtest tests | `pyats diff` informs, the job's exit code decides |

> **Exam tip.** If a post-validation test fails, the usual next step is a rollback job or a manual decision, not "re-run the diff". Read the failure: the AEtest result names the section and the reason passed to `self.failed()`, and the diff files show what changed.

<!-- section: key-points -->
## Key points

- Change validation = snapshot before, change, snapshot after with the same scope, `pyats diff`, then explicit checks.
- Testbed: `devices` with `os`, `type`, `connections`; credentials through `%ENV{}`, `%ASK{}` or `%ENC{}` (from `pyats secret encode`); check it with `pyats validate testbed` (`--connect` to test logins).
- `pyats learn <features>`: OS-independent feature models (`ospf`, `bgp`, `interface`, `config`, `all`); `pyats parse "<show command>"`: OS-specific parser schema; both write JSON files with `--output`.
- `pyats diff pre post --output diff`: `-` old value, `+` new value; default exclusions from `pts_datafile.yaml` and the `_exclude` list of the snapshot (learn) or the verification datafile (parse), which can hide the OSPF `state`; `--exclude`, `--no-default-exclusion`, `--list-order`.
- A loop over the listed neighbors misses one that disappeared: compare with an expected list or count.
- The diff informs; AEtest tests run by `pyats run job` decide, and their exit code (0 only at 100 % success) fails the CI job.
