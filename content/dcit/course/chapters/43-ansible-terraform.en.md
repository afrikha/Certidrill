Ansible compares each task with the live device. The Terraform CLI compares three things: your files, its state, and the live device. The first question is always *how far did the run get?* A message before the login, a refusal by the device, a green run on a wrong device and a plan full of surprises have different causes. NX-API itself is in chapter 42, Intersight in chapter 44.

<!-- section: ansible-connection | objectives: 4.2.5 -->
## Ansible: the task never reaches the switch

**Normal state.** For NX-OS, `ansible_network_os` is `cisco.nxos.nxos`, and `ansible_connection` is `ansible.netcommon.network_cli` (SSH) or `ansible.netcommon.httpapi` (NX-API). The modules run on the control node. The connection stays open between tasks.

| Message | Cause | Fix |
| --- | --- | --- |
| `Connection type ssh is not valid for this module` | `ansible_connection` is missing for this host | Set it in the group variables; check the host's group |
| `[Errno -2] Name or service not known` | The name of the host cannot be resolved | Inventory (`ansible_host`) or DNS |
| `Could not connect to https://…/ins: [Errno 111] Connection refused` | NX-API disabled, or another port or protocol | `feature nxapi`, port, `ansible_httpapi_use_ssl` |
| `HTTP Error 401: Unauthorized` | NX-API answers and refuses the account | User, password, vault |
| `Authentication failed` over SSH, with a password that is right | The SSH library may use the SSH **keys** of the control node and ignore the password | `look_for_keys = False` in `[paramiko_connection]` |
| `No authentication methods available` | Neither password nor key was supplied | Supply one |
| Timeout, and only a jump host reaches the switch | `delegate_to` does not carry the network connection | Proxy command in the inventory (`ansible_paramiko_proxy_command`) |
| `unable to open shell` | "Catch all" message, generally an authentication problem | Turn on the log and find the real one |

The last message is not a diagnosis. The log is ([network debug guide](https://docs.ansible.com/projects/ansible/latest/network/user_guide/network_debug_troubleshooting.html)):

```bash
export ANSIBLE_LOG_PATH=~/ansible.log
export ANSIBLE_DEBUG=True
ansible-playbook save.yml --limit N9K-1 -vvvv
```

Worked case. The task that saves the configuration fails on one large switch; the same playbook works on the others:

```text
p=28990 u=netops |  creating new control socket for host 192.0.2.11:22 as user netops
p=28990 u=netops |  using connection plugin network_cli
p=28990 u=netops |  ssh connection has completed successfully
p=28990 u=netops |  connection established to 192.0.2.11 in 0:00:02.580626
p=28990 u=netops |  command timeout triggered, timeout value is 30 secs
```

- Name, port, account and key are right: the SSH connection "has completed successfully".
- The plugin is the expected one, `network_cli`.
- The **command** timeout expired: the switch needs more than 30 seconds, the default, to answer this command.

Raise it for this task only, with the variable `ansible_command_timeout: 60`. A new password or a longer *connection* timeout would change nothing. `persistent connection idle timeout triggered` is another timer: the session stayed unused for more than 30 seconds, the default of `connect_timeout` in `[persistent_connection]`.

An accepted command reported as an error, because its output looks like one, is a matter of pattern: `ansible_terminal_stderr_re`. A command that asks a question needs `prompt` and `answer`.

> **Exam trap.** `ansible_persistent_log_messages` records the exchange with the device, **passwords included**, in plain text. Turn it on for one task, then delete the log.

<!-- section: ansible-results | objectives: 4.2.5 -->
## Ansible: the task runs, the result is wrong

**Normal state.** The first run reports `changed`, the second one `ok`: the modules are idempotent.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| `nxos_config` reports `changed` at every run | The task says `desc web`, the switch shows `description web` | It compares **text** with the running configuration | Write the lines as the switch displays them |
| `ok`, but VLAN 99 is still there | `state: merged` | `merged` never removes | `overridden` with the **complete** list (VLAN 1 too), or `deleted` for this VLAN |
| VLANs of another team vanished | `state: overridden`, partial list | Everything that is not listed is removed | Restore them, complete the list, preview with `--check` |
| The change is gone after a reload | No save task | Modules change the running configuration | `save_when: modified` with `nxos_config` |
| `--check` was clean, the real run changes something | Module without check mode support | Such a module "reports nothing and does nothing" in check mode | Read the support table of the module |
| `--check` changed a switch | `check_mode: false` on the task | This task always runs normally | Remove it |
| `ignore_errors: true`, and the play still stops for a switch | `unreachable=1` in the recap | It covers failed tasks only, not connection failures | `ignore_unreachable`, or repair the connection |
| Some switches are changed, others not | The play recap shows `failed=1` for some | By default, Ansible stops for the **failed host** and continues with the others | Correct, then run again; `any_errors_fatal` stops all |
| `max_fail_percentage: 50`, 2 of 4 fail, and the play goes on | | The value must be **exceeded** | 49 |
| A `run_once` task runs several times | `serial` in the play | Once per batch | Condition on the first host |

Modules for controllers give the error of the controller. `cisco.aci` prints two distinct prefixes:

```text
Authentication failed: 401 Username or password is incorrect - FAILED local authentication
```

`Authentication failed` comes from the login. `APIC Error 400: …` or `APIC Error 801: …` comes from the object, after a successful login: use the table of chapter 42. With `aci_rest`, a payload with `status="created"` succeeds once and fails at the second run, because the object exists: remove this attribute or use `modified`.

> **Exam trap.** *Unreachable* and *failed* are not synonyms. Unreachable: no session with the device. Failed: a task ran and did not succeed. Yet a network module that cannot connect often reports `FAILED`, as its connection opens inside the task. Read the message, not only the word.

<!-- section: terraform-start | objectives: 4.2.6 -->
## Terraform CLI: it stops before the plan

**Normal state.** `terraform init` installs the providers and records their versions in `.terraform.lock.hcl`. `validate` checks the files alone. `plan` reads the state and the devices, and `apply` changes them.

| Message | Cause | Fix |
| --- | --- | --- |
| `Required plugins are not installed` | New clone or new CI job: `.terraform` is not in the repository | `terraform init` |
| `Inconsistent dependency lock file` … `doesn't match the updated version constraints` | Someone changed the version constraint, not the lock file | `terraform init -upgrade`, review and commit the lock file |
| Checksum error on another operating system | The lock file has the checksums of one platform | `terraform providers lock` for each platform |
| Backend changed, `init` refuses | It wants a decision | `-migrate-state` copies the state, `-reconfigure` ignores the old one |
| `Error acquiring the state lock` | Another run is using the state | See below |
| `Failed to retrieve object` … `connect: connection refused` | Nothing listens at the `url` of the provider: with `CiscoDevNet/nxos`, NX-API is needed, not SSH | `feature nxapi`, address, port |

A plain `terraform init` does not repair the second case: it selects again the version recorded in the lock file, and stops. That is the purpose of the file: everyone gets the same provider.

The **state lock** message contains its own evidence:

```text
Error: Error acquiring the state lock
Lock Info:
  ID:        96f56b4a-c22b-d59a-2869-7e042f9082d5
  Operation: OperationTypeApply
  Who:       netops@ci-runner-2
  Created:   2026-12-23 01:18:06.664009278 +0000 UTC
```

`Who`, `Operation` and `Created` tell you whom to ask. If the run is alive, wait: `-lock-timeout=5m` retries, whereas the default gives up at once. If the runner is dead, `terraform force-unlock` with the ID releases the lock without touching the infrastructure (on a shared backend: a local state file cannot be unlocked by another process). `-lock=false` is the wrong answer: two writers can corrupt the state.

<!-- section: terraform-plan | objectives: 4.2.6 -->
## Terraform CLI: a surprising plan

**Normal state.** Files unchanged, device unchanged: "No changes. Your infrastructure matches the configuration."

| Plan | Cause | Action |
| --- | --- | --- |
| `~` on a resource whose files did not change | **Drift**: the device was changed outside Terraform | Apply to restore the intent, or put the new value in the files |
| `+` for objects that already exist | They are not in the **state**: lost state, wrong backend or **workspace**, or never imported | Recover the state, or import |
| `-` for a resource | Its block was removed from the files | Put it back; a `removed` block stops managing without deleting |
| `-/+` | An argument that cannot be changed in place, or an object marked **tainted** after a failed creation | Check whether the outage is acceptable; `terraform untaint` if the object is good |
| No changes, yet an object is on the switch | It was never declared | Declare and import it, or remove it by hand |
| No changes, and the drift is real | `-refresh=false` was used | Plan again without it |
| An unexpected value | A stronger source: `-var` and `-var-file` win over `*.auto.tfvars`, then `terraform.tfvars`, then `TF_VAR_…` | Correct the winner |

Worked case. The nightly job runs `terraform plan -detailed-exitcode` on files whose last apply was followed by an empty plan. This morning, the exit code is 2:

```text
  ~ resource "nxos_physical_interface" "leaf" {
      ~ physical_interfaces = {
          ~ "eth1/1" = {
              ~ mtu = 1500 -> 9216
                # (2 unchanged attributes hidden)
            },
        }
    }

Plan: 0 to add, 1 to change, 0 to destroy.
```

- Code 2 means "changes present". It is not an error, which would be 1.
- The arrow goes from the device to the files: the switch now has 1500, the files want 9216.
- The state is not lost, or the plan would show `+`. The files did not change, so the switch did: `show accounting log` on it gives the account and the time.

`terraform apply` puts 9216 back. If 1500 was the right correction of an incident, change the file. `apply -refresh-only` alone is a trap: it records 1500 in the *state*, but the file still says 9216, and the next normal plan proposes the same change.

<!-- section: terraform-apply | objectives: 4.2.6 -->
## Terraform CLI: apply fails or applies something else

| Symptom | Cause | Fix |
| --- | --- | --- |
| `Saved plan is stale` | The state changed after the plan was made | New plan, new review |
| Apply stops in the middle | An API error on one resource. There is **no rollback**: what was created stays, in the state too | Correct the cause, apply again: only the rest remains |
| Works at the second run only | Missing dependency between two resources | A reference, or `depends_on` |
| `state rm` was used "to clean up", then the plan shows `+` | The object still exists, but Terraform forgot it | Import it again; the block must go if it is no longer managed |
| Every later plan shows other changes after `-target` | Only a part was applied | Plan and apply everything |
| `state push` is refused | The remote state has a higher serial, or another lineage | Your copy is old: do not use `-force` |

Worked case. A plan was saved and approved on Monday. On Tuesday, a colleague applied an urgent change from the same state. On Wednesday:

```text
Error: Saved plan is stale

The given plan file can no longer be applied because the state was changed by
another operation after the plan was created.
```

This is a protection, not a fault. Make a new plan, read it, approve it, apply it. `terraform apply -auto-approve` without the file would also work, and would apply changes that nobody has read.

For everything else, set `TF_LOG=DEBUG` **and** `TF_LOG_PATH`: without the first variable, the second one alone logs nothing. `TF_LOG_PROVIDER` limits the log to the provider, where the API exchange is ([Terraform debugging](https://developer.hashicorp.com/terraform/internals/debugging)).

> **Exam tip.** A pipeline that treats every non-zero exit code as a crash reports each drift as a failure of `plan -detailed-exitcode`. Test for 2 separately.

<!-- section: key-points -->
## Key points

- `unable to open shell` hides the real error: read the log. "Command timeout" after a successful connection concerns the command, not the account.
- `changed` at every run: abbreviated lines. `merged` never removes, `overridden` removes what is not listed.
- `cisco.aci`: `Authentication failed` is the login, `APIC Error` is the object.
- Lock file: `init -upgrade` after a new version constraint. State lock: wait first, `force-unlock` only for a dead run.
- `~` without a change in the files is drift; `+` for existing objects is a state problem; exit code 2 means changes, 1 an error.
- A stale plan is replaced, never forced. A failed apply is not rolled back.
