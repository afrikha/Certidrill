Topic 2.3 asks you to **construct** a playbook. For Nexus switches, that means choosing how Ansible reaches the switch, picking the module that owns each part of the configuration, giving it the right `state`, and knowing which commands will leave the control node. This chapter covers the `cisco.nxos` collection on NX-OS 10.6(x). General playbook syntax, variables and Vault are assumed. Examples use `cisco.nxos` 14.1.0; failure symptoms are in the troubleshooting chapter.

<!-- section: connection | objectives: 2.3.1 -->
## Two connections, one network OS

NX-OS modules do not run on the switch. They run on the control node and use one of two persistent connections. Both need `ansible_network_os: cisco.nxos.nxos`.

| | `ansible.netcommon.network_cli` | `ansible.netcommon.httpapi` |
| --- | --- | --- |
| Transport | SSH and the CLI | NX-API over HTTP or HTTPS |
| Needed on the switch | SSH access | `feature nxapi` |
| Privilege escalation | `ansible_become: true`, `ansible_become_method: enable` | None: `become` has no effect |
| Authentication | Password or SSH key | User and password |
| Choose it when | NX-API is not allowed, or the switch has only its base configuration | NX-API is enabled and structured answers are wanted |

`ansible_connection: local` with a `provider` argument is the old method: it is deprecated. An inventory for NX-API:

```yaml
all:
  children:
    leafs:
      hosts:
        N9K-1: {ansible_host: 192.0.2.11}
        N9K-2: {ansible_host: 192.0.2.12}
      vars:
        ansible_connection: ansible.netcommon.httpapi
        ansible_network_os: cisco.nxos.nxos
        ansible_httpapi_use_ssl: true
        ansible_user: "{{ vault_nxos_user }}"
        ansible_password: "{{ vault_nxos_password }}"
```

The switch side is one command. If only SSH is available at first, a play using `network_cli` can enable NX-API with `cisco.nxos.nxos_nxapi`, and the following plays use `httpapi`. Write `http: false` and `https: true` in this task, because the defaults of the module are the opposite.

```text
N9K-1(config)# feature nxapi
```

> **Exam trap.** `ansible_httpapi_use_ssl` defaults to **false**, so Ansible tries HTTP on port 80, while NX-OS 10.6 offers NX-API on HTTPS port 443 and keeps HTTP disabled. Set it to `true`. Certificate validation, in contrast, is on by default (`ansible_httpapi_validate_certs: true`): the default self-signed certificate must be replaced by one that the control node trusts.

Pin the collection in `requirements.yml`, because its major versions change module arguments. Release 14.0.0 turned `nxos_vpc`, `nxos_vpc_interface` and `nxos_igmp_snooping` into resource modules: their former flat parameters and `state: present` are no longer accepted.

```yaml
collections:
  - name: cisco.nxos
    version: ">=14.1.0,<15.0.0"
```

<!-- section: choose-module | objectives: 2.3.1 -->
## Choosing the module

A **resource module** owns one part of the configuration, reads it from the switch, compares it with `config` and sends only the difference. Prefer it whenever one exists.

| Requirement | Module |
| --- | --- |
| Enable or disable an NX-OS feature | `nxos_feature` |
| VLANs and their VNI | `nxos_vlans` |
| Description, MTU, Layer 2 or Layer 3 mode, shutdown | `nxos_interfaces` |
| Access VLAN, trunk, allowed VLANs | `nxos_l2_interfaces` |
| IPv4 and IPv6 addresses | `nxos_l3_interfaces` |
| VRF definition, then VRF membership of interfaces | `nxos_vrf_global`, `nxos_vrf_interfaces` |
| vPC domain, then vPC number of a port channel | `nxos_vpc`, `nxos_vpc_interface` |
| OSPF, BGP | `nxos_ospfv2`, `nxos_ospf_interfaces`, `nxos_bgp_global` |
| Configuration that no module covers | `nxos_config` |
| A `show` command and a condition on its output | `nxos_command` |
| Structured state of the switch | `nxos_facts` with `gather_network_resources` |
| Checkpoint and rollback | `nxos_rollback` |

Three VRF names look alike. `nxos_vrf` and `nxos_vrf_interface` (singular) are deprecated; use `nxos_vrf_global` and `nxos_vrf_interfaces`.

`nxos_config` works on text. `lines` are sent under `parents` when they are missing from the running configuration, so write them exactly as `show running-config` prints them. `save_when` defaults to `never`; `changed` looks only at the task itself, `modified` at the whole running configuration. For an ACL that must be rebuilt when it differs, combine `match: exact` with `before: no ip access-list ...`. `diff_against: intended` compares the switch with the text of `intended_config`.

Give each setting one owner in the playbook. If `nxos_config` sets an MTU that a later resource module in state `replaced` doesn't mention, the two tasks undo each other at every run.

<!-- section: build-playbook | objectives: 2.3.1 -->
## Building the playbook in the right order

Tasks run in file order, and NX-OS rejects commands whose feature is disabled. The order is therefore: features, then VLANs, then interfaces, then addresses and protocols.

```yaml
- name: Tenant VLANs and server ports on the leafs
  hosts: leafs
  gather_facts: false
  vars:
    tenant_vlans:
      - {vlan_id: 110, name: WEB, mapped_vni: 10110}
      - {vlan_id: 120, name: APP, mapped_vni: 10120}
  tasks:
    - name: Features the later tasks depend on
      cisco.nxos.nxos_feature:
        feature: "{{ item }}"
        state: enabled
      loop:
        - interface-vlan
        - vn-segment-vlan-based

    - name: VLANs with their VNI
      cisco.nxos.nxos_vlans:
        config: "{{ tenant_vlans }}"
        state: merged

    - name: Physical settings of the server port
      cisco.nxos.nxos_interfaces:
        config:
          - name: Ethernet1/1
            description: srv-01 bond0
            mode: layer2
            mtu: "9216"
            enabled: true
        state: replaced

    - name: Trunk towards the server
      cisco.nxos.nxos_l2_interfaces:
        config:
          - name: Ethernet1/1
            mode: trunk
            cdp_enable: true
            trunk:
              allowed_vlans: 110,120
        state: replaced
```

`config` is always a **list**, even for one VLAN. The first run sends:

```text
feature interface-vlan
feature vn-segment-vlan-based
vlan 110
  name WEB
  vn-segment 10110
vlan 120
  name APP
  vn-segment 10120
interface Ethernet1/1
  description srv-01 bond0
  mtu 9216
  switchport
  no shutdown
interface Ethernet1/1
  switchport mode trunk
  switchport trunk allowed vlan 110,120
```

The second run reports `changed=0` and sends nothing: that is the idempotence to expect. `cdp_enable: true` is there for a reason: with `replaced` or `overridden`, `nxos_l2_interfaces` sends `no cdp enable` when the key is missing.

For a routed VLAN interface, one more order matters. NX-OS requires the VRF membership **before** the IP address, and moving an interface to another VRF removes the addresses it had. The tasks follow the same order: `nxos_vrf_global`, `nxos_interfaces` (creates `Vlan110`), `nxos_vrf_interfaces`, then `nxos_l3_interfaces`.

<!-- section: states | objectives: 2.3.1 -->
## The state decides what disappears

Suppose that the switch has VLANs 1, 110 (WEB, VNI 10110), 120 (APP) and 999 (OLD-LAB), and that the task gives this incomplete `config`:

```yaml
config:
  - vlan_id: 110
    mapped_vni: 10110
```

Only `state` changes between these runs:

| `state` | Commands generated | Effect |
| --- | --- | --- |
| `merged` (default) | none | Adds or updates, never removes an object |
| `replaced` | `vlan 110`, `no name` | Each **listed** VLAN becomes exactly what is written; the others are untouched |
| `overridden` | `no vlan 1`, `no vlan 999`, `vlan 110`, `no name`, `no vlan 120` | The **whole resource** becomes exactly the list |
| `deleted` | `no vlan 110` | Removes the listed VLANs; without `config`, all of them |

On a trunk, `merged` adds the VLANs to an explicit allowed list. If the port has no list, all VLANs are allowed, and the list of the task replaces this default. One module has a fifth state: `purged` in `nxos_bgp_global` removes the whole BGP process, address families included.

Three more states never change the switch:

- `gathered` reads the switch and returns its configuration in the format of `config`: ideal to start from an existing network.
- `rendered` turns `config` into commands without contacting the switch.
- `parsed` turns text given in `running_config` into structured data, also offline.

Choose from the wording of the question:

| Requirement | State |
| --- | --- |
| "Add VLAN 130 without affecting other VLANs" | `merged` |
| "This port must have only these settings" | `replaced` |
| "The switch must have only the VLANs of the Git repository" | `overridden` |
| "Export the current VLANs as YAML" | `gathered` |
| "Show the commands for a reviewer, with no switch available" | `rendered` |

> **Exam trap.** `overridden` covers every instance of the resource, including those you did not think about. `nxos_l3_interfaces` with `state: overridden` and only `Vlan110` in the list generates `interface mgmt0` and `no ip address 192.0.2.11/24`: the playbook cuts its own management access. List the management interface, or use `replaced`. For the same reason, never put `overridden` in a `loop`: each iteration removes what the previous one configured. Give the whole list to one task.

VLAN 1 needs the same attention. It is the default VLAN, which NX-OS does not let you create, modify or delete, yet the module generates `no vlan 1` when the list omits it. With `overridden`, add `vlan_id: 1` to `config`: the command disappears from the list.

<!-- section: check-verify | objectives: 2.3.1 -->
## Check mode, verification and rollback

Check mode reads the switch, computes the commands and sends none:

```bash
ansible-playbook -i inventory.yml leafs.yml --check --diff -v
```

With `-v`, each resource module shows its `commands` list. `changed` then means "would change". Two limits: a task that depends on an earlier change is evaluated against a switch where that change never happened, and a few modules do not support check mode. `nxos_rollback` and `nxos_rpm` are among them: their tasks are skipped.

`ok` or `changed` proves that commands were accepted, not that the network is healthy. `nxos_command` closes the gap: `wait_for` tests the output, with 9 retries one second apart by default. This play changes one vPC peer at a time and stops before the second if the first is unhealthy:

```yaml
- name: Change one vPC peer at a time
  hosts: leafs
  gather_facts: false
  serial: 1
  tasks:
    - name: Checkpoint, change, verify
      block:
        - name: Save a checkpoint on the switch
          cisco.nxos.nxos_rollback:
            checkpoint_file: pre-change.cfg

        - name: Uplink settings
          cisco.nxos.nxos_config:
            parents: interface Ethernet1/2
            lines:
              - description to-Spine201
              - mtu 9216

        - name: vPC peer still up
          cisco.nxos.nxos_command:
            commands:
              - command: show vpc
                output: json
            wait_for:
              - result[0]['vpc-peer-status'] eq peer-ok
            retries: 5
            interval: 10

        - name: Keep the change across a reload
          cisco.nxos.nxos_config:
            save_when: modified
      rescue:
        - name: Return to the checkpoint
          cisco.nxos.nxos_rollback:
            rollback_to: pre-change.cfg

        - name: Stop before the second peer
          ansible.builtin.fail:
            msg: "Rolled back {{ inventory_hostname }}"
```

When the check fails, the recap shows one host only, because the play never reached `N9K-2`:

```text
N9K-1 : ok=3  changed=3  unreachable=0  failed=1  skipped=0  rescued=1  ignored=0
```

Four choices make it safe: `serial: 1` limits the change to one peer, the checkpoint comes first, the configuration is saved only **after** the verification, and `fail` in `rescue` keeps the play from continuing. Without that last task, a successful rescue counts as a recovered host and Ansible moves on to the second switch.

> **Exam tip.** Resource modules change the running configuration only. If a scenario says that the change is lost after a reload, add a final `nxos_config` task with `save_when: modified`, which copies the running configuration to the startup configuration only when they differ.

<!-- section: key-points -->
## Key points

- `network_cli` is SSH, with `become`; `httpapi` is NX-API, with `feature nxapi`, `ansible_httpapi_use_ssl: true` and no `become`. Both need `ansible_network_os: cisco.nxos.nxos`.
- Use the resource module that owns the object; keep `nxos_config` for what has none, with lines written as in the running configuration.
- Order: features, VLANs and VRFs, interfaces, VRF membership, addresses.
- `merged` never removes; `replaced` resets the listed items; `overridden` also removes every item not listed; `deleted` removes.
- `gathered` reads; `rendered` and `parsed` work offline.
- `--check --diff -v` shows the commands; `nxos_rollback` does not support check mode.
- Checkpoint, change with `serial: 1`, verify with `wait_for`, save last, roll back in `rescue` and then `fail`.
- Pin the collection version: 14.0.0 changed the arguments of the vPC modules.
