Topic 2.5 shows a failed task, an unexpected plan or a run that ends green on a switch that is still wrong, and asks for the cause. Most items are solved by two questions: did the tool reach the device, and what does the tool compare its intent with? Ansible compares with the live device, task by task. Terraform compares three things: configuration, state and the live device. This chapter covers `cisco.nxos` and `cisco.aci` on the Ansible side, `CiscoDevNet/nxos` and `CiscoDevNet/aci` on the Terraform side; the messages are printed by current releases of ansible-core and Terraform.

<!-- section: failure-stage | objectives: 2.5.1 -->
## Locating the failing stage

Name the stage before you change anything: a correct fix at the wrong stage changes nothing.

| Stage | Ansible evidence | Terraform evidence |
| --- | --- | --- |
| Tool setup | `couldn't resolve module/action`: collection missing or name misspelled | `Failed to query available provider packages` at `init` |
| Syntax, names and types | Error on variables or arguments before any request leaves | `validate` or `plan` stops with file and line |
| Connection | `Connection refused`, TLS or SSH error | `connect: connection refused`, often only at `apply` |
| Credentials | `HTTP Error 401: Unauthorized` | Text `Authentication failed` inside a client error |
| Device or controller logic | Message of the switch or of the APIC | Same, quoted by the provider |
| Wrong result, no error | `changed` on every run, or `ok` on a wrong device | Unexpected `~`, `-` or `+`, or `No changes` on a wrong device |

> **Exam trap.** A clean `terraform plan` does not prove that the switch is reachable. When the state holds no resource yet, the `nxos` provider has nothing to refresh: the plan prints `1 to add` even with a wrong URL, and the connection error comes at `apply`. The `aci` provider contacts the APIC while it starts: it reads the class `topSystem` to find the release, so its plan fails at once. If the release is given in `apic_version` (`ACI_APIC_VERSION`), it skips this request.

<!-- section: ansible-connection | objectives: 2.5.1 -->
## Ansible: connection and credential failures

NX-OS modules use one of two persistent connections: `ansible.netcommon.network_cli` (SSH) or `ansible.netcommon.httpapi` (NX-API). Both need `ansible_network_os: cisco.nxos.nxos`. A working inventory for NX-API:

```yaml
leaf:
  hosts:
    N9K-1:
      ansible_host: 192.0.2.11
  vars:
    ansible_connection: ansible.netcommon.httpapi
    ansible_httpapi_use_ssl: true
    ansible_network_os: cisco.nxos.nxos
    ansible_user: "{{ vault_nxos_user }}"
    ansible_password: "{{ vault_nxos_password }}"
```

Changing one line of it at a time gives these messages:

| Message | Cause | Fix |
| --- | --- | --- |
| `Could not connect to https://192.0.2.11:443/ins: [Errno 111] Connection refused` | `feature nxapi` missing, or NX-API listens on another port or with the other protocol | Enable NX-API, then align `ansible_httpapi_port` and `ansible_httpapi_use_ssl` |
| `[SSL: WRONG_VERSION_NUMBER]` | HTTPS sent to a port that speaks HTTP | Correct the port or `ansible_httpapi_use_ssl` |
| `CERTIFICATE_VERIFY_FAILED ... self-signed certificate` | Certificate checking is on by default | Install a certificate from a trusted CA; `ansible_httpapi_validate_certs: false` is for labs |
| `HTTP Error 401: Unauthorized` | NX-API answered and refused the account | Correct the user, password or vault file |
| `Connection type ssh is not valid for this module` | `ansible_connection` missing: a Linux-style connection was used | Set `network_cli` or `httpapi` |
| `Unable to automatically determine host network os` | `ansible_network_os` missing with `network_cli` | Set it (with `httpapi`, the same mistake prints only `Method not found`) |

Privilege escalation works with `network_cli` only: `become` has no effect over `httpapi`. For the APIC, there is no device connection to configure. `cisco.aci` modules run on the control node, usually with `delegate_to: localhost`, and receive `host`, `username`, and `password` or `private_key` as module arguments. Without the delegation, Ansible tries to open a session to the APIC as if it were a managed server.

> **Exam trap.** `Connection refused` and `401` are opposite clues. Refused: nothing listens at that address and port, so credentials were never sent. `401`: the service works, so changing the port, the feature or the certificate is useless.

<!-- section: ansible-idempotence | objectives: 2.5.1 -->
## Ansible: data errors, idempotence and destructive states

Data errors stop the task before the device is contacted. `'vlan_id' is undefined` points to a missing variable: compare the variable name with `group_vars`, and the host's groups with `ansible-inventory --host N9K-1`. `missing required arguments: vlan_id found in config` points to a misspelled key. `value of state must be one of: absent, present, query, got: merged` means that a resource module state was given to a `cisco.aci` module.

The more frequent exam case has no error. This task reports `changed` at **every** run:

```yaml
- name: Describe the server port
  cisco.nxos.nxos_config:
    parents: interface Ethernet1/1
    lines:
      - desc to-server2
```

`nxos_config` compares text lines with the running configuration, where the switch writes `description to-server2`. The abbreviated line is never found, so it is sent again. Write lines exactly as `show running-config` displays them, or use a resource module (`cisco.nxos.nxos_interfaces`), which compares values.

The reverse also exists: `ok` on a device that is not as you want. With `state: merged`, a module never removes anything, so a VLAN 99 created by hand stays and the task reports `ok`. `state: overridden` removes it, together with every VLAN that you forgot to list. Preview the commands first:

```bash
ansible-playbook vlans.yml --check -v
```

With VLANs 1, 10 and 20 in `config` and VLANs 30 and 99 also on the switch, the `commands` value of the result, here shown with a `debug` task, lists what would be sent:

```text
ok: [N9K-1] => {
    "r.commands": [
        "no vlan 30",
        "no vlan 99"
    ]
}
```

| Symptom | Likely cause |
| --- | --- |
| `changed` at every run | Abbreviated lines, a line the switch rewrites (`110,111,112` becomes `110-112`) or does not display |
| `ok`, extra objects remain | `merged` or `replaced` used where `overridden` was meant: `replaced` rewrites only the listed objects |
| Objects of another team vanish | `overridden` with a partial list |
| Correct until the next reload | Running configuration never saved (`save_when` of `nxos_config`) |
| `value of config parameter must not be empty for state merged` | Empty variable or wrong indentation under `config` |

<!-- section: terraform-init-plan | objectives: 2.5.1 -->
## Terraform: init, validation and provider errors

| Message | Cause and fix |
| --- | --- |
| `registry.terraform.io does not have a provider named registry.terraform.io/hashicorp/aci` | No `required_providers` entry, so Terraform assumed the `hashicorp` namespace. Declare `source = "CiscoDevNet/aci"` in **every** module that uses it |
| `Inconsistent dependency lock file` | Provider added or changed since the last `terraform init`: run it again |
| `An argument named "bridge_domainz" is not expected here` | Misspelled argument |
| `Reference to undeclared resource` | Wrong type or name in a reference |
| `Data for topSystem class could not be retrieved` | The APIC account may not read this class, for example with a role limited to one tenant: set `apic_version` |
| `Username must be provided for the ACI provider` | Credentials set neither in the provider block nor in `ACI_USERNAME`; the job may not export its secrets |
| `dial tcp 192.0.2.11:443: connect: connection refused` | On NX-OS: no `feature nxapi`, or wrong `url`. Terraform uses NX-API REST, not SSH |

`terraform validate` contacts no device, and it has a blind spot in the `nxos` provider, whose resources take maps of objects. A misspelled key **inside** such a map (`nam = "WEB"` in `bridge_domains`) passes validation without a message. Only the plan betrays it, with an empty entry:

```text
      + bridge_domains = {
          + "vlan-10" = {},
          + "vlan-20" = {
              + name = "APP"
            },
        }
```

> **Exam tip.** Both Cisco providers default to `insecure = true`: they accept any certificate. A self-signed certificate therefore breaks an Ansible run (validation on by default) and not the Terraform run against the same device. For production, set `insecure = false` and install a trusted certificate.

<!-- section: terraform-state-drift | objectives: 2.5.1 -->
## Terraform: state and drift

Before planning, Terraform refreshes the state from the device. If someone renamed VLAN 20 in the CLI, the next plan proposes to put it back:

```text
  ~ resource "nxos_bridge_domain" "leaf" {
      ~ bridge_domains = {
          ~ "vlan-20" = {
              ~ name = "APP-OLD" -> "APP"
            },
            # (1 unchanged element hidden)
        }
        id             = "sys/bd"
    }

Plan: 0 to add, 1 to change, 0 to destroy.
```

Two valid answers: `terraform apply` restores the intent, or you put `APP-OLD` in the configuration if the manual change was right. `terraform plan -refresh-only` shows the drift without proposing to undo it, and `apply -refresh-only` records it in the state: neither changes the device or your `.tf` files. A nightly drift job uses `terraform plan -detailed-exitcode`: 0 no change, 1 error, 2 changes present.

| Situation | What Terraform does | Action |
| --- | --- | --- |
| VLAN 99 added by hand, not in the configuration | `No changes`: undeclared entries are not tracked | Declare it, or remove it outside Terraform |
| State file lost, objects still on the device | Plans `+ create` for everything | Restore the state from the backend, otherwise import |
| Object exists, never managed | Plans `+ create` | `terraform import` or an `import` block, then align the configuration until the plan is empty |
| `Error acquiring the state lock` | Another run holds the lock | Wait or use `-lock-timeout`; `terraform force-unlock` with the lock ID only if that run is dead |
| Commands sent by `nxos_cli` | No drift ever detected: the resource cannot read them back | Use a modelled resource, or `nxos_dme` |
| Resource block deleted from the file | Plans `- destroy` | To stop managing without deleting: a `removed` block with `lifecycle { destroy = false }`, which the plan shows, or `terraform state rm` |

An `nxos` resource often covers a whole branch: `nxos_bgp` owns the BGP configuration. With the default `deletion_policy = "delete"`, destroying it also removes neighbors that Terraform never declared. `reset` removes only what the resource created, and `retain` leaves the switch untouched.

> **Exam trap.** The same extra VLAN 99 gives three results. Ansible `merged`: `ok`, it stays. Ansible `overridden`: `changed`, it is deleted. Terraform `nxos_bridge_domain`: `No changes`, it stays.

> **Exam trap.** Two owners make endless drift. If a nightly playbook and a Terraform run both set the description of the same port, each run reports a change and undoes the other. On ACI, the annotation is enough: `orchestrator:ansible` against `orchestrator:terraform`. Give every object one owner; increasing the run frequency or deleting the state does not help.

<!-- section: terraform-dependencies | objectives: 2.5.1 -->
## Terraform: ordering and dependencies

Terraform creates resources in parallel (10 operations at a time by default) unless a reference orders them. The order of the blocks in the file means nothing. Typical symptom: the first `apply` fails because a parent object or a feature is missing, and the second one succeeds. Terraform does not roll back: what was created stays, in the state too, and the next plan contains only the rest.

```text
resource "nxos_feature" "leaf" {
  ospf = "enabled"
}

resource "nxos_ospf" "underlay" {
  depends_on = [nxos_feature.leaf]
  instances = {
    "UNDERLAY" = {}
  }
}
```

No attribute of `nxos_ospf` refers to the feature, so without `depends_on` both start together. On ACI, a reference is normally enough: `parent_dn = aci_tenant.prod.id` creates the dependency, while the literal `parent_dn = "uni/tn-PROD"` hides it. Prefer the reference; HashiCorp presents `depends_on` as a last resort, because it makes plans more conservative.

`terraform graph` prints the edges Terraform knows. `Error: Cycle:` followed by resource names means that they refer to each other: remove one of the references. `-target` is for recovery, not for repairing an order problem in every run.

Ansible has the opposite model: tasks run in file order, so a VLAN task placed after the interface task that uses it is corrected by moving it. A handler runs at the end of the play, and not at all on a host where a later task failed, unless `--force-handlers` is set. At the next run, the first task reports `ok` and notifies nothing, so the handler, for example a save, never runs.

<!-- section: debug-tools | objectives: 2.5.1 -->
## Collecting more evidence

| Need | Ansible | Terraform |
| --- | --- | --- |
| Preview | `--check --diff` | `terraform plan` |
| One device only | `--limit N9K-1` | `selected_devices` in the `nxos` provider |
| Detailed log | `-vvvv`, with `ANSIBLE_LOG_PATH` | `TF_LOG=DEBUG`, with `TF_LOG_PATH` |
| Provider or device exchange | `ansible_persistent_log_messages: true` | `TF_LOG_PROVIDER=TRACE` |
| Resolved data | `ansible-inventory --host N9K-1` | `terraform console`, `terraform state show` |

These logs, saved plan files and the state can hold passwords in clear text: restrict access and delete them after use. On the switch, `show accounting log` tells which account changed the configuration and when, which separates drift made by a person from drift made by another tool.

<!-- section: key-points -->
## Key points

- Refused: service, port or `feature nxapi`. `401`: account. `CERTIFICATE_VERIFY_FAILED`: trust. `Connection type ssh is not valid`: missing `ansible_connection`.
- `changed` at every run usually means that `nxos_config` lines differ from the running configuration text; use full keywords or resource modules.
- `merged` never removes, `overridden` removes everything not listed: check mode with `-v` shows the commands.
- `validate` contacts no device and misses misspelled keys inside `nxos` maps: read the plan.
- `~` on an untouched configuration is drift: apply, or accept it in the configuration. `-refresh-only` updates the state only.
- `+ create` for objects that exist means that they are missing from the state: restore or import.
- A resource that fails at the first run and works at the second lacks a dependency: reference first, `depends_on` when no attribute links them.
- One object, one owner.
