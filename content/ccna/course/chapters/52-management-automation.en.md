A network can be managed one device at a time, from a controller, from the cloud, by automation that pushes changes to many devices, or from code that describes the desired network. The exam asks you to describe these five approaches and to pick the one that fits a requirement, then to use Ansible, the configuration management tool named by the exam topics, to run commands on Cisco IOS XE devices. Expect questions that show a short playbook and ask which module, parameter or connection setting is right, or what the playbook does.

<!-- section: management-approaches | objectives: 5.3.1 -->
## Five ways to manage a network

| Approach | Where the configuration is made | How it reaches the devices | Cisco examples |
| --- | --- | --- | --- |
| Device-based | On each device, by an engineer | CLI over SSH or the console, or the device's own web interface | `configure terminal` on R1, then on R2, then on SW1 |
| Controller-based | On a central controller on premises | The controller configures and monitors the devices it manages | Cisco Catalyst Center for campus and branch; Catalyst 9800 wireless controllers for access points |
| Cloud-based | In a cloud dashboard operated by the vendor | Devices connect out to the cloud and receive their configuration | Cisco Meraki dashboard |
| Automation-based | In scripts or playbooks run by an engineer or a scheduler | The tool connects to many devices (SSH, APIs) and pushes the same change | Ansible playbooks with the `cisco.ios` collection, Python scripts |
| Infrastructure as code (IaC) | In text files that declare the desired state, kept under version control | A tool compares desired and actual state and applies the difference, often from a CI/CD pipeline | Ansible playbooks or Terraform configurations in a Git repository |

**Device-based** management is the baseline: full control of every command and nothing else to install, but it does not scale. Every change is repeated by hand, typing errors and configuration drift between devices are common, and there is no central view.

**Controller-based** management moves the management plane to a controller: the engineer expresses policy once (VLANs, SSIDs, templates, software images) and the controller pushes it to the devices it manages, collects telemetry and gives a network-wide view. The data plane stays on the devices: traffic does not flow through the controller to be switched or routed. Cisco Catalyst Center (formerly Cisco DNA Center) manages Catalyst switches, routers and wireless; a Catalyst 9800 wireless controller manages its access points.

**Cloud-based** management is the same idea with the controller hosted and operated by the vendor: the devices build an outbound connection to the cloud, so there is no controller to install, patch or back up, and remote sites can be deployed by plugging in a device. Management needs Internet access; user traffic still flows locally. Cisco Meraki devices are managed from the Meraki dashboard.

**Automation-based** management keeps the devices (or the controller) as they are but replaces the engineer's keyboard with a tool: the same tasks run identically on 2 or 2,000 devices, faster and with fewer errors. Ansible is agentless and pushes changes over SSH.

**Infrastructure as code** goes one step further: the source of truth is a set of files that **declare** the desired network, stored in Git. A change is a commit, reviewed by a colleague (pull request), tested, then applied by the tool; the history shows who changed what and why, and an earlier state can be restored. Declarative tools describe *what* the end state is and work out *how* to reach it; the same file applied twice changes nothing the second time (idempotency).

| Requirement | Best fit |
| --- | --- |
| Fix one switch tonight, no tooling available | Device-based (CLI over SSH) |
| 300 retail sites, no IT staff on site, no on-premises server wanted | Cloud-based |
| Central policy, assurance and software image management for an on-premises campus | Controller-based (Catalyst Center) |
| Run the same `show` commands on 200 switches every morning and save the output | Automation-based (Ansible) |
| Every change peer-reviewed, versioned, reproducible and rolled back from a Git history | Infrastructure as code |

> **Exam trap.** Controller-based and cloud-based approaches centralize the **management** plane, not the forwarding of user traffic. And infrastructure as code is defined by declarative files under version control, not by the fact that a script exists: a script run by hand from a laptop is automation-based, not IaC.

<!-- section: ansible-model | objectives: 5.5.1 -->
## How Ansible works with Cisco IOS XE

Ansible runs on a **control node** (a Linux or macOS machine) and manages **managed nodes**. It is **agentless**: nothing is installed on the switches or routers; for IOS XE it opens an SSH session and talks to the CLI, like an engineer would.

| Term | Meaning |
| --- | --- |
| Inventory | The list of managed devices, in groups, with their variables (address, platform, connection) |
| Playbook | A YAML file with one or more plays |
| Play | Maps a group of hosts to a list of tasks |
| Task | One call to a module with its parameters |
| Module | The unit of work, for example `cisco.ios.ios_command` or `cisco.ios.ios_config` |
| Collection | A package of modules and plugins for a platform; `cisco.ios` for IOS and IOS XE |
| Variable | A value set in the inventory, `group_vars`, the play or at run time |

Network devices use a dedicated connection plugin. For IOS XE the connection is `ansible.netcommon.network_cli` (SSH to the CLI), the platform is `ansible_network_os: cisco.ios.ios`, and privileged EXEC mode is reached with `ansible_become: true` and `ansible_become_method: enable`. The older `ansible_connection: local` is deprecated.

```yaml
# inventory.yml
all:
  children:
    access:
      hosts:
        sw1:
          ansible_host: 10.0.50.11
        sw2:
          ansible_host: 10.0.50.12
      vars:
        ansible_connection: ansible.netcommon.network_cli
        ansible_network_os: cisco.ios.ios
        ansible_user: netops
        ansible_password: "{{ vault_netops_password }}"
        ansible_become: true
        ansible_become_method: enable
        ansible_become_password: "{{ vault_enable_password }}"
```

Passwords do not belong in clear text in the inventory: they are stored encrypted with Ansible Vault and referenced as variables. The devices must already accept SSH with a local or AAA user, as for any SSH login.

> **Exam trap.** Ansible does not need an agent on the device, and it does not need NETCONF or RESTCONF to manage IOS XE with `cisco.ios` modules: `network_cli` uses SSH and the CLI. A distractor that says "install the Ansible agent on each switch" is wrong.

<!-- section: ansible-commands | objectives: 5.5.1 -->
## Running commands with ios_command

`cisco.ios.ios_command` sends commands to the device and returns their output. It is meant for EXEC commands (`show`, `ping`, `traceroute`); it **does not support configuration mode**.

```yaml
# show-checks.yml
- name: Collect interface and OSPF state
  hosts: access
  gather_facts: false
  tasks:
    - name: Run show commands
      cisco.ios.ios_command:
        commands:
          - show ip interface brief
          - show ip ospf neighbor
      register: result

    - name: Display the output of the first command
      ansible.builtin.debug:
        var: result.stdout_lines[0]
```

```bash
ansible-playbook -i inventory.yml show-checks.yml
ansible-playbook -i inventory.yml show-checks.yml --limit sw1
```

| Element | Role |
| --- | --- |
| `hosts: access` | The inventory group the play targets |
| `gather_facts: false` | Skips the generic fact gathering, which targets servers |
| `commands` | The list of commands, run in order |
| `register: result` | Stores the module's return values in a variable |
| `stdout` / `stdout_lines` | The output of each command, as one string or split into lines; `[0]` is the first command |
| `wait_for` | Conditions on the output, for example `result[0] contains IOS`; the task fails if they are not met after `retries` (default 9) attempts, `interval` (default 1 second) apart |
| `match` | `all` (default) or `any` of the `wait_for` conditions |

```yaml
- name: Fail unless Loopback0 is present
  cisco.ios.ios_command:
    commands:
      - show interfaces
    wait_for:
      - result[0] contains Loopback0
```

When a condition is not met, the task fails and returns `failed_conditions`.

<!-- section: ansible-config | objectives: 5.5.1 -->
## Changing the configuration with ios_config

`cisco.ios.ios_config` manages configuration sections. `lines` lists the commands; `parents` gives the section they belong to (omit it for global commands). The module compares the lines with the running configuration and sends only what is missing, so running the playbook twice changes nothing the second time.

```yaml
# access-ports.yml
- name: Standard access port configuration
  hosts: access
  gather_facts: false
  tasks:
    - name: Configure Gi1/0/10 for VLAN 10
      cisco.ios.ios_config:
        parents: interface GigabitEthernet1/0/10
        lines:
          - description Users VLAN 10
          - switchport mode access
          - switchport access vlan 10
        save_when: modified

    - name: Send logs to the syslog server
      cisco.ios.ios_config:
        lines:
          - logging host 10.0.50.20
```

| Parameter | Values and default |
| --- | --- |
| `lines` | Ordered commands, written exactly as they appear in the running configuration |
| `parents` | The parent section, such as `interface GigabitEthernet1/0/10` |
| `before` / `after` | Commands sent before or after the changes |
| `match` | `line` (default), `strict`, `exact` or `none` |
| `replace` | `line` (default) or `block` (resend the whole block if one line differs) |
| `save_when` | `never` (default), `always`, `modified` or `changed`: when to copy the running configuration to the startup configuration |
| `backup` | `false` by default; `true` saves the running configuration before changes |

The task's return values `commands` and `updates` list the commands sent to the device.

> **Exam trap.** With the default `save_when: never`, the changes stay in the running configuration only and are lost at the next reload. And abbreviated commands (`sw mo acc`) never match the running configuration, so the task reports a change on every run: write `lines` in full.

> **Exam tip.** Show commands go through `ios_command`, configuration through `ios_config`. If a question puts `configure terminal` or `interface ...` lines into `ios_command`, the playbook is wrong; if it uses `ios_config` to collect `show` output, it is wrong too.

<!-- section: key-points -->
## Key points

- Device-based: CLI per device, simple but does not scale. Controller-based: on-premises controller (Catalyst Center, Catalyst 9800). Cloud-based: vendor-hosted dashboard (Meraki). Automation-based: tools push the same change to many devices. IaC: declarative files under version control, reviewed and applied by a tool.
- Controllers and cloud dashboards centralize management, not user traffic forwarding.
- Ansible: agentless, control node, inventory, playbook, play, task, module, collection; IOS XE through SSH with `ansible.netcommon.network_cli` and `ansible_network_os: cisco.ios.ios`; enable mode with `ansible_become_method: enable`.
- `cisco.ios.ios_command`: EXEC commands, `register`, `stdout_lines`, `wait_for`; no configuration mode.
- `cisco.ios.ios_config`: `lines` and `parents`, idempotent comparison with the running configuration, `save_when` default `never`, `backup`.
- Run with `ansible-playbook -i inventory.yml playbook.yml`; protect credentials with Ansible Vault.
