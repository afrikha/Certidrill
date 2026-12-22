Topic 1.1 asks you to construct an Ansible solution that manages VLANs, OSPF, interface settings, ACLs and asset data on Cisco IOS XE devices. At the professional level that means choosing the right connection and module, writing the task data so that it matches the module's argument structure, picking the `state` that does what the requirement says (and nothing more), and proving the change with check mode, diff mode and a second idempotent run. This chapter uses the `cisco.ios` collection (version 11.7.1 in the documentation read for this course) and the Ansible documentation; Ansible basics (inventory, playbook, task, module) are assumed from CCNA Automation.

<!-- section: ansible-network-connection | objectives: 1.1.1 -->
## Connecting Ansible to IOS XE

Ansible runs on the control node and reaches network devices without an agent. For IOS XE CLI modules, the connection plugin is `ansible.netcommon.network_cli` (SSH to the CLI), and Ansible must be told which platform it is talking to with `ansible_network_os`. The older `ansible_connection: local` is deprecated.

| Connection plugin | Transport | Used by |
| --- | --- | --- |
| `ansible.netcommon.network_cli` | SSH to the device CLI | `cisco.ios` resource modules, `ios_config`, `ios_command`, `ios_facts` |
| `ansible.netcommon.netconf` | NETCONF over SSH (port 830) | `ansible.netcommon.netconf_config`, `netconf_get` |
| `ansible.netcommon.httpapi` | HTTP(S) API | Modules for controllers and HTTP APIs |

A YAML inventory with group variables, as the IOS platform guide documents them:

```yaml
all:
  children:
    ios:
      hosts:
        sw1:
          ansible_host: 192.0.2.11
        r1:
          ansible_host: 192.0.2.21
      vars:
        ansible_connection: ansible.netcommon.network_cli
        ansible_network_os: cisco.ios.ios
        ansible_user: netops
        ansible_password: "{{ vault_ios_password }}"
        ansible_become: true
        ansible_become_method: enable
        ansible_become_password: "{{ vault_enable_password }}"
```

`ansible_become: true` with `ansible_become_method: enable` enters privileged EXEC mode (Enable Mode). `vault_ios_password` lives in a file encrypted with Ansible Vault, never in clear text in the repository; SSH keys are preferred when the device supports them.

> **Exam trap.** A play against switches that sets no `ansible_network_os`, or still uses `ansible_connection: ssh` or `local`, is the wrong setup for `cisco.ios` modules. Network modules run on the control node and talk to the device over `network_cli`; they never copy Python code to IOS XE.

<!-- section: resource-modules-states | objectives: 1.1.1 -->
## Resource modules and their states

`cisco.ios` offers two families of configuration modules:

- **Resource modules** (`ios_vlans`, `ios_interfaces`, `ios_l2_interfaces`, `ios_l3_interfaces`, `ios_ospfv2`, `ios_acls`, `ios_acl_interfaces`...): you describe the desired configuration of one resource as structured data in `config`, and the module computes the commands. They return `before`, `after` and `commands`, which makes the change auditable.
- **`ios_config`**: you send CLI lines (`lines`, optionally under `parents`). Idempotence depends on writing the commands exactly as they appear in the running configuration.

The `state` argument of a resource module decides what happens to configuration you did not list:

| `state` | What it does | Touches the device? |
| --- | --- | --- |
| `merged` (default) | Adds or updates the listed attributes; everything else is left alone | Yes |
| `replaced` | Replaces the configuration of each listed item (for example one interface) with exactly what the task gives | Yes |
| `overridden` | Makes the whole resource on the device match the task: unlisted items are removed or reset | Yes |
| `deleted` | Removes the configuration of the listed items; with no `config`, of every item of that resource | Yes |
| `gathered` | Reads the device and returns the resource as structured data in `gathered` | Reads only |
| `rendered` | Converts `config` to device commands, returned in `rendered` | No (offline; `ios_vlans` is an exception, see below) |
| `parsed` | Converts text given in `running_config` to structured data, returned in `parsed` | No (offline) |

`ios_vlans` has two particularities. `deleted` resets the attributes of the listed VLANs, such as the name, but does not send `no vlan`; the extra state `purged` removes the VLANs themselves. And in `cisco.ios` 12.0.0 it opens a connection to the device even with `rendered`: other modules, such as `ios_l2_interfaces` or `ios_ospfv2`, do render offline.

> **Exam trap.** `overridden` is the dangerous one. The Ansible guide warns that overriding the interfaces resource with only one interface listed would remove the configuration of every other interface, including the management interface. Use `replaced` to change one item completely, `merged` to add to it.

> **Exam trap.** `ios_acls` with `state: merged` refuses to change an existing entry: the play fails with "Cannot update existing sequence 10 of ACLs 100 with state merged. Please use state replaced or overridden." Adding a new sequence number works with `merged`; changing one needs `replaced`.

<!-- section: vlans-interfaces | objectives: 1.1.1 -->
## VLANs and interface settings

The four resource modules below split the work by configuration area. Note their key names: they are not the CLI keywords.

```yaml
- name: Access layer baseline
  hosts: ios
  gather_facts: false
  tasks:
    - name: VLANs exist with their names
      cisco.ios.ios_vlans:
        config:
          - vlan_id: 10
            name: USERS
          - vlan_id: 20
            name: VOICE
        state: merged

    - name: Interface descriptions and admin state
      cisco.ios.ios_interfaces:
        config:
          - name: GigabitEthernet1/0/1
            description: Desk 4.12
            enabled: true
          - name: GigabitEthernet1/0/48
            description: Uplink to DS1
            enabled: true
        state: merged

    - name: Access port and trunk
      cisco.ios.ios_l2_interfaces:
        config:
          - name: GigabitEthernet1/0/1
            mode: access
            access:
              vlan: 10
            voice:
              vlan: 20
          - name: GigabitEthernet1/0/48
            mode: trunk
            trunk:
              allowed_vlans: 10,20
              native_vlan: 999
        state: merged

    - name: Routed interface address
      cisco.ios.ios_l3_interfaces:
        config:
          - name: Vlan10
            ipv4:
              - address: 10.10.10.1/24
        state: merged
```

| Requirement | Module and key |
| --- | --- |
| Create VLAN 30 named PRINTERS | `ios_vlans`: `vlan_id: 30`, `name: PRINTERS` |
| Description, speed, duplex, MTU, shut or no shut | `ios_interfaces`: `description`, `speed`, `duplex`, `mtu`, `enabled` |
| Access VLAN, voice VLAN, trunk allowed or native VLAN | `ios_l2_interfaces`: `mode`, `access.vlan`, `voice.vlan`, `trunk.allowed_vlans`, `trunk.native_vlan` |
| IPv4 or IPv6 address | `ios_l3_interfaces`: `ipv4[].address` in `address/prefix` form (`10.10.10.1/24`), `ipv6[].address` |

`ios_l3_interfaces` takes the mask as a prefix length after a slash, and generates `ip address 10.10.10.1 255.255.255.0`. In `ios_vlans`, the VLAN `name` cannot contain `default`, which is reserved, and `vlan_id` is required (1–4094). VLAN `mtu` in `ios_vlans` is deprecated in favour of `ios_interfaces`.

> **Exam trap.** `enabled` (in `ios_interfaces`) is the interface's administrative state: `false` generates `shutdown`. `shutdown: enabled` in `ios_vlans` is different: it shuts down the VLAN itself. Read which module a key belongs to before answering.

<!-- section: ospf-acls | objectives: 1.1.1 -->
## OSPF and ACLs

`ios_ospfv2` describes OSPF processes as a list under `config.processes`. Areas are strings, router IDs are dotted strings.

```yaml
- name: OSPF on the distribution routers
  cisco.ios.ios_ospfv2:
    config:
      processes:
        - process_id: 1
          router_id: 10.255.0.1
          network:
            - address: 10.10.0.0
              wildcard_bits: 0.0.255.255
              area: "0"
          passive_interfaces:
            default: true
            interface:
              name:
                - GigabitEthernet0/0/1
              set_interface: false
    state: merged
```

This generates `router ospf 1`, `router-id 10.255.0.1`, `network 10.10.0.0 0.0.255.255 area 0`, `passive-interface default` and `no passive-interface GigabitEthernet0/0/1`: the uplink stays active while every other interface is passive. The older string option `passive_interface` is deprecated in favour of `passive_interfaces`. Per-interface OSPF settings (cost, network type, `ip ospf` area) belong to `ios_ospf_interfaces`, not to `ios_ospfv2`.

ACLs need two modules: `ios_acls` defines the list, `ios_acl_interfaces` applies it to an interface in a direction.

```yaml
- name: Define the web ACL
  cisco.ios.ios_acls:
    config:
      - afi: ipv4
        acls:
          - name: WEB-IN
            acl_type: extended
            aces:
              - sequence: 10
                grant: permit
                protocol: tcp
                source:
                  any: true
                destination:
                  host: 192.0.2.80
                  port_protocol:
                    eq: www
              - sequence: 20
                grant: deny
                protocol: ip
                source:
                  any: true
                destination:
                  any: true
                log:
                  set: true
    state: merged

- name: Apply it inbound
  cisco.ios.ios_acl_interfaces:
    config:
      - name: GigabitEthernet0/0/2
        access_groups:
          - afi: ipv4
            acls:
              - name: WEB-IN
                direction: in
    state: merged
```

`afi` is `ipv4` or `ipv6`; `acl_type` is `standard` or `extended` (required for named ACLs); `grant` is `permit` or `deny`; source and destination take `address` with `wildcard_bits`, `host`, or `any: true`; ports go under `port_protocol` with `eq`, `gt`, `lt`, `neq` or `range`. TCP flags go under `protocol_options.tcp` (for example `established: true`).

> **Exam tip.** "Define the ACL" and "apply the ACL" are two tasks with two modules. A playbook that only runs `ios_acls` creates the list but filters nothing.

<!-- section: asset-management | objectives: 1.1.1 -->
## Asset management with facts

`cisco.ios.ios_facts` collects device data. `gather_subset` controls the legacy facts (`all`, `min`, `default`, `hardware`, `config`, `interfaces`; the default is `min`; prefix with `!` to exclude), and `gather_network_resources` returns resource data in the same structure as the resource modules (`vlans`, `interfaces`, `ospfv2`, `acls`...). The `min` subset always returns `ansible_net_hostname`, `ansible_net_model`, `ansible_net_serialnum`, `ansible_net_version` and `ansible_net_image`; on a stack, `ansible_net_stacked_models` and `ansible_net_stacked_serialnums` list every member.

```yaml
- name: Hardware and software inventory
  hosts: ios
  gather_facts: false
  tasks:
    - name: Collect minimal facts and the VLAN resource
      cisco.ios.ios_facts:
        gather_subset: min
        gather_network_resources:
          - vlans

    - name: Write one inventory record per device
      ansible.builtin.copy:
        content: |
          hostname: {{ ansible_net_hostname }}
          model: {{ ansible_net_model }}
          serial: {{ ansible_net_serialnum }}
          version: {{ ansible_net_version }}
          vlans: {{ ansible_network_resources.vlans | length }}
        dest: "inventory/{{ inventory_hostname }}.yml"
      delegate_to: localhost
```

The file is written on the control node, not on the switch. With `network_cli`, `ansible.builtin.copy` already runs there, so `delegate_to: localhost` is not required; it makes the intention explicit. The same `ansible_network_resources` data can feed a resource module (`config: "{{ ansible_network_resources.vlans }}"`) or be stored in `host_vars` as the starting point of a source of truth (chapter 26).

> **Exam trap.** Resource facts are under `ansible_network_resources` only when `gather_network_resources` asks for them. `gather_subset: min` alone returns the serial number and version, not the VLAN list.

<!-- section: idempotence-check-diff | objectives: 1.1.1 -->
## Idempotence, check mode and diff mode

An idempotent task reports `ok` when the device already matches, and `changed` only when it sent commands. Running the playbook twice is the simplest test: the second run must report `changed=0`.

```bash
ansible-playbook -i inventory.yml site.yml --syntax-check
ansible-playbook -i inventory.yml site.yml --check --diff --limit sw1
ansible-playbook -i inventory.yml site.yml
```

| Mode | What it does |
| --- | --- |
| `--check` | Simulation: modules that support check mode report what they would change and change nothing; modules that do not support it do nothing |
| `--diff` | Before-and-after comparison from modules that support it; alone, the changes are made and shown |
| `--check --diff` | Shows what would change without changing it |
| `check_mode: true` on a task | Always simulated, even without `--check` |
| `check_mode: false` on a task | Always runs for real, even with `--check` |
| `diff: false` on a task | Hides that task's diff, for example one that renders secrets |

The magic variable `ansible_check_mode` is true during a check run, so a task can be skipped with `when: not ansible_check_mode`. Check mode cannot predict tasks that depend on the registered result of an earlier task.

`ios_config` needs more care. Its `lines` must be written exactly as the running configuration shows them, or the task reports `changed` on every run. Useful arguments:

| Argument | Default | Effect |
| --- | --- | --- |
| `parents` | none | Section the `lines` belong to (`interface GigabitEthernet0/0/1`) |
| `match` | `line` | `line`, `strict` (order matters), `exact`, or `none` (no comparison: always pushes) |
| `replace` | `line` | `block` pushes the whole block if any line differs |
| `save_when` | `never` | `always`, `modified`, `changed`: copy running to startup configuration |
| `backup` | `false` | Saves the running configuration before changing it |
| `diff_against` | none | With `--diff`: compare with `running`, `startup` or `intended` |

> **Exam trap.** Changes made by Ansible are in the running configuration only. Neither the resource modules nor `ios_config` save to startup by default: use `save_when` (for example `modified` or `changed`) on `ios_config`, or a final save task.

> **Exam trap.** `match: none` makes `ios_config` push its lines on every run, so it always reports `changed`: the task is no longer idempotent.

<!-- section: variables-secrets | objectives: 1.1.1 -->
## Variables, precedence and secrets

A solution for many devices keeps the data out of the tasks: VLAN lists in `group_vars/access.yml`, the router ID in `host_vars/r1.yml`, and tasks that loop over them. When the same variable is defined in several places, the more specific and more explicit definition wins. From least to greatest, the main levels are:

1. Role defaults
2. Inventory group variables, `group_vars/all`, then `group_vars/<group>`
3. Inventory host variables and `host_vars/<host>`
4. Host facts
5. Play `vars`, `vars_prompt`, `vars_files`
6. Role `vars`, block vars, task vars
7. `include_vars`, registered variables and `set_fact`
8. Role and include parameters
9. Extra vars (`-e`), which always win

Command-line options such as `-u` are not variables and sit below all of these.

```yaml
# group_vars/access.yml
access_vlans:
  - vlan_id: 10
    name: USERS
  - vlan_id: 20
    name: VOICE
```

```yaml
- name: VLANs from group variables
  cisco.ios.ios_vlans:
    config: "{{ access_vlans }}"
    state: merged
```

Secrets: encrypt variable files with `ansible-vault encrypt group_vars/ios/vault.yml` (or a single value with `ansible-vault encrypt_string`) and supply the password at run time with `--ask-vault-pass` or a vault password file kept out of the repository. Add `no_log: true` to a task whose output would show a secret.

> **Exam trap.** A value in `host_vars/sw1.yml` overrides the same variable in `group_vars/access.yml`, and `-e` on the command line overrides both. If a run uses an unexpected VLAN list, look for an extra var or a more specific host variable first.

<!-- section: key-points -->
## Key points

- IOS XE CLI modules need `ansible_connection: ansible.netcommon.network_cli` and `ansible_network_os: cisco.ios.ios`; `ansible_become_method: enable` for privileged mode.
- Pick the module by configuration area: `ios_vlans`, `ios_interfaces`, `ios_l2_interfaces`, `ios_l3_interfaces`, `ios_ospfv2`, `ios_acls` plus `ios_acl_interfaces`; `ios_facts` for inventory.
- `merged` is the default; `replaced` rewrites the listed items; `overridden` rewrites the whole resource and can remove the management interface; `rendered` and `parsed` work offline (except `rendered` with `ios_vlans`), `gathered` reads.
- `ios_acls` will not update an existing sequence with `merged`.
- `--check` simulates, `--diff` shows changes, `--check --diff` shows what would change; a second run with `changed=0` proves idempotence.
- Nothing is saved to startup unless you ask (`save_when`).
- Extra vars beat everything; host variables beat group variables; secrets go in Ansible Vault.
