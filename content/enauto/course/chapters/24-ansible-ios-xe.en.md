Topic 2.4 asks you to construct a solution to manage and monitor IOS XE configurations with Ansible. Inventories, the `network_cli` connection, check mode and the general role of resource modules are assumed knowledge. What the exam adds is judgement: which commands a given `state` really sends, how a playbook detects drift, backs up and restores a configuration, and how it stops before breaking the whole network. The command lists shown here come from the `cisco.ios` collection 12.0.0, for devices on IOS XE 17.18.x. Jinja templates are chapter 33; Ansible with controllers is chapter 34.

<!-- section: connections | objectives: 2.4.1 -->
## Choosing and hardening the connection

| `ansible_connection` | Transport | Modules |
| --- | --- | --- |
| `ansible.netcommon.network_cli` | CLI over SSH | All `cisco.ios` modules |
| `ansible.netcommon.netconf` | NETCONF, port 830, needs `ncclient` on the control node | `ansible.netcommon.netconf_config`, `netconf_get`, `netconf_rpc` |
| `ansible.netcommon.httpapi` with `ansible_network_os: ansible.netcommon.restconf` | RESTCONF over HTTPS | `ansible.netcommon.restconf_config`, `restconf_get` |

The `cisco.ios` modules never use NETCONF or RESTCONF: enabling `netconf-yang` changes nothing for them. `ansible_connection: local` is the obsolete form of old playbooks.

```yaml
ansible_connection: ansible.netcommon.network_cli
ansible_network_os: cisco.ios.ios
ansible_user: "{{ lookup('ansible.builtin.env', 'IOSXE_USER') }}"
ansible_password: "{{ vault_iosxe_password }}"
ansible_become: true
ansible_become_method: ansible.netcommon.enable
ansible_network_cli_ssh_type: libssh
ansible_command_timeout: 60
```

Three settings matter in production:

- **SSH library**: `libssh` needs the Python package `ansible-pylibssh`. The `paramiko` alternative is deprecated.
- **Command timeout**: 30 seconds by default. Long commands (copying a file, a large `show`) fail without a higher `ansible_command_timeout`.
- **Host keys**: the default depends on the library. With `paramiko`, `network_cli` adds **unknown keys automatically** (`host_key_auto_add` is true), so the first connection trusts whatever answers. `libssh` has its own option, `ANSIBLE_LIBSSH_HOST_KEY_AUTO_ADD`: unless you set it, an unknown key is refused. In production, distribute a `known_hosts` file and keep `host_key_checking` enabled.

> **Exam trap.** `gather_facts: true` does not fail on IOS XE. With `ansible_network_os: cisco.ios.ios`, Ansible runs `cisco.ios.ios_facts` instead of the module for servers. Playbooks set `gather_facts: false` to save time on each device, then call `ios_facts` only where they need it.

<!-- section: states-commands | objectives: 2.4.1 -->
## What each state really sends

Suppose the device has this configuration, and all three ports are up:

```text
interface GigabitEthernet0
 description Management
interface GigabitEthernet0/0/1
 description WAN ISP-A
 mtu 9000
interface GigabitEthernet0/0/2
 description LAN
```

The task lists one interface with one attribute:

```yaml
- name: Update the WAN description
  cisco.ios.ios_interfaces:
    config:
      - name: GigabitEthernet0/0/1
        description: WAN ISP-B
    state: merged
  register: wan
```

Only `state` changes between the rows:

| `state` | Content of `wan.commands` |
| --- | --- |
| `merged` | `interface GigabitEthernet0/0/1`, `description WAN ISP-B` |
| `replaced` | The same, plus `no mtu 9000` |
| `overridden` | On `GigabitEthernet0` **and** `GigabitEthernet0/0/2`: `no description ...`, `shutdown`. Then the `replaced` commands |
| `deleted` | On `GigabitEthernet0/0/1`: `no description WAN ISP-A`, `no mtu 9000`, `shutdown` |

`replaced` limits its effect to the **listed** items, and resets what the task omits in them. `overridden` extends the reset to every item of the resource: here it shuts down the management interface, and the playbook loses the device. `deleted` ignores the values you give: only the names matter.

For global resources there is one item, the whole feature, so `replaced` and `overridden` behave alike. With NTP servers 10.1.1.10 and 10.1.1.11 on the device, and 10.1.1.10 and 10.1.1.12 in an `ios_ntp_global` task:

| `state` | Commands |
| --- | --- |
| `merged` | `ntp server 10.1.1.12` (three servers remain) |
| `replaced` or `overridden` | `no ntp server 10.1.1.11`, `ntp server 10.1.1.12` |

> **Exam trap.** "Make the device match the file, and remove what is not in it" is never `merged`. For a list of interfaces, VLANs or ACLs it is `overridden`, provided that the file lists **all** of them, management included.

> **Exam trap.** A resource module only manages its own resource. `ios_interfaces` does not remove an IP address: addresses belong to `ios_l3_interfaces`, VLAN membership to `ios_l2_interfaces`.

<!-- section: templates-config | objectives: 2.4.1 -->
## Configuration without a resource module

When no resource module covers a feature, `ios_config` sends CLI lines. For a rendered template, use `content`:

```yaml
- name: Apply the QoS template
  cisco.ios.ios_config:
    content: "{{ lookup('ansible.builtin.template', 'qos.j2') }}"
    save_when: changed
```

`content` cannot be combined with `src`, `lines` or `parents`. Passing a Jinja template directly to `src` still appears in older playbooks and is deprecated.

`ios_config` compares text: it sends the lines of the source that are missing from the running configuration. It follows that:

- lines must be written exactly as `show running-config` prints them. `int gi0/0/1` or `no shut` is sent, and reported as `changed`, on every run;
- it **never removes** a line because your file no longer contains it. Add the `no` form yourself, or use a resource module with `replaced`;
- the order inside a section matters only with `match: strict` or `match: exact`. For an ordered block, `replace: block` sends the whole block when one line differs, usually with a `before: no ...` line that removes the old version first.

<!-- section: backup-drift | objectives: 2.4.1 -->
## Backups and drift detection

```yaml
- name: Back up and audit IOS XE routers
  hosts: routers
  gather_facts: false
  tasks:
    - name: Save the running configuration on the control node
      cisco.ios.ios_config:
        backup: true
        backup_options:
          dir_path: "/srv/backups/{{ inventory_hostname }}"
          filename: "{{ inventory_hostname }}.cfg"

    - name: Compare with the approved configuration
      cisco.ios.ios_config:
        diff_against: intended
        intended_config: "{{ lookup('ansible.builtin.file', 'intended/' ~ inventory_hostname ~ '.cfg') }}"
        diff_ignore_lines:
          - Building configuration.*
          - Current configuration.*
          - ntp clock-period.*
```

Without `backup_options`, the file goes to a `backup` directory next to the playbook, with the host name, date and time in its name; the module returns `backup_path`. `backup_options` alone does nothing: `backup: true` is required.

| Question | Tool |
| --- | --- |
| Did someone change the device by hand, compared with the approved file? | `diff_against: intended` with `intended_config` |
| Was a change never saved? | `diff_against: startup` |
| Does one resource match its source of truth? | The resource module with `--check`: `changed` means drift, and `commands` is the correction |
| What is configured now, as structured data? | `state: gathered`, or `ios_facts` with `gather_network_resources` |
| Which model and software version run? | `ios_facts`: `ansible_net_model`, `ansible_net_version` |

> **Exam trap.** `diff_against` needs the `--diff` option on the command line. Without it, the second task compares nothing and reports `ok`: the audit is green and useless.

**Restoring.** Sending a backup with `ios_config` adds the missing lines but leaves everything that was added since the backup. A true restore makes the device replace its running configuration, with the IOS XE command `configure replace`, which needs a **complete** configuration file on the device:

```yaml
- name: Return to the configuration saved before the change
  cisco.ios.ios_command:
    commands:
      - "configure replace flash:pre-{{ change_id }}.cfg force"
```

<!-- section: safe-change | objectives: 2.4.1 -->
## A change that validates itself

```yaml
- name: Change the WAN description and verify routing
  hosts: routers
  gather_facts: false
  serial: [1, "20%"]
  max_fail_percentage: 0
  tasks:
    - name: Keep a restore point on the device
      cisco.ios.ios_command:
        commands:
          - command: "copy running-config flash:pre-{{ change_id }}.cfg"
            prompt: Destination filename
            answer: "\r"

    - name: Change, then verify
      block:
        - name: Apply the interface data
          cisco.ios.ios_interfaces:
            config: "{{ wan_interfaces }}"
            state: replaced

        - name: Wait until the OSPF neighbor is FULL
          cisco.ios.ios_command:
            commands: show ip ospf neighbor
            wait_for: result[0] contains FULL
            retries: 10
            interval: 6

        - name: Save the configuration
          cisco.ios.ios_config:
            save_when: modified
      rescue:
        - name: Restore the previous configuration
          cisco.ios.ios_command:
            commands: "configure replace flash:pre-{{ change_id }}.cfg force"

        - name: Mark the host as failed
          ansible.builtin.fail:
            msg: "Change {{ change_id }} rolled back on {{ inventory_hostname }}"
```

| Element | Effect |
| --- | --- |
| `serial: [1, "20%"]` | One router first, then batches of 20 % |
| `max_fail_percentage: 0` | One failed host stops the play before the next batch |
| `wait_for`, `retries`, `interval` | Repeats the `show` until the text appears, and **fails** if it never does. Defaults: 9 retries, 1 second |
| `rescue` | Runs when a task of the block fails |
| Final `fail` | A successful `rescue` clears the failure. Without this task the host counts as successful, and the rollout continues |
| Save at the end | `save_when: modified` saves if running and startup differ, whichever task made the change |

`save_when: changed` would not work here: it looks only at the changes made by **its own** task, and that task changes nothing.

> **Exam trap.** `rescue` does not run for an **unreachable** host. If the change cuts the management path, Ansible cannot restore anything: keep that path out of the change, or use a rollback that the device performs itself, such as a NETCONF confirmed commit (`confirm` in `netconf_config`, or chapter 22).

`ios_command` runs exec commands only. It is right for `show` checks and always reports `ok`; it does not enter configuration mode, and in check mode it skips everything that is not a `show` command.

> **Exam tip.** Match the verb of the requirement to the module: **configure** a known resource, a resource module; **push** a rendered template, `ios_config` with `content`; **verify** a state, `ios_command` with `wait_for`; **collect** inventory, `ios_facts`; **compare** with a file, `diff_against: intended`.

<!-- section: key-points -->
## Key points

- `cisco.ios` modules use `network_cli`; NETCONF and RESTCONF need the `netconf` or `httpapi` connection and the `ansible.netcommon` modules.
- `merged` adds, `replaced` resets the omitted attributes of the listed items, `overridden` also resets the items not listed, `deleted` resets the listed items.
- `ios_config` compares text, needs full-form commands and never removes lines on its own; render templates with `content`.
- `backup: true` stores the running configuration on the control node; `diff_against: intended` finds drift, but only with `--diff`.
- Pushing a backup is not a restore: use `configure replace` with a complete file.
- Roll out with `serial` and `max_fail_percentage`, verify with `wait_for`, restore in `rescue`, then `fail`, and save last with `save_when: modified`.
- Unknown SSH host keys: added automatically with `paramiko`, refused by default with `libssh`. Manage `known_hosts` in both cases.
