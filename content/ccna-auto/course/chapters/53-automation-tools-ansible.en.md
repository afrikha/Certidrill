Ansible, Terraform and Cisco Network Services Orchestrator (NSO) all automate infrastructure, but they work differently: Ansible runs ordered tasks over SSH or APIs without agents, Terraform declares resources and tracks them in a state file, and NSO keeps a model of the whole network and changes it in transactions. The exam asks you to describe their capabilities and pick the right one, then to read an Ansible playbook and say what it does to a server: install packages, manage the users a service needs, configure the service and start or stop it.

<!-- section: tools-compared | objectives: 5.6.1 -->
## Ansible, Terraform and NSO compared

| Capability | Ansible | Terraform | Cisco NSO |
| --- | --- | --- | --- |
| Approach | Procedural playbooks (tasks run in order); most modules are idempotent and declare a state | Declarative: describe resources, Terraform computes the plan | Declarative, model-driven: service and device models in YANG |
| Language | YAML playbooks, Jinja2 templates | HCL (HashiCorp Configuration Language) | YANG models, templates in XML, service code in Python or Java |
| Agent on targets | None (agentless) | None: it calls the targets' APIs through providers | None: it talks to devices through NEDs |
| How it reaches targets | SSH (Linux), WinRM (Windows), `network_cli`, NETCONF or HTTP APIs (network devices) | Providers that call REST APIs (cloud, ACI, Meraki, Catalyst Center, IOS XE) | Network Element Drivers (NEDs): CLI, NETCONF, SNMP, generic (REST, other CLIs) |
| State | No state file: it checks the target at each run | State file `terraform.tfstate` maps the configuration to real resources | Configuration Database (CDB): NSO's copy of the whole network configuration |
| Preview | `--check --diff` | `terraform plan` | `commit dry-run` |
| Rollback | Write and run a playbook that restores the previous state | Apply the previous configuration | Built in: rollback files, atomic transactions across devices |
| Typical use | Configuration management, server and device tasks, orchestration of steps | Provisioning infrastructure and controller objects through APIs | Service provisioning across many multivendor devices (service providers, large enterprises) |
| Licensing | Open source (Red Hat Ansible Automation Platform for enterprise features) | Source-available, from HashiCorp | Commercial Cisco product |

| Requirement | Tool |
| --- | --- |
| Install a package and create a user on 50 Linux servers over SSH, no software on the servers | Ansible |
| Create ACI tenants, VRFs and bridge domains from code and know what already exists | Terraform |
| Provision an L3VPN across 200 routers from several vendors, all devices or none, with a dry run first | NSO |
| Run `show` commands on IOS XE switches every morning | Ansible |
| Show what will be created, changed or destroyed before applying | Terraform (`plan`) |

> **Exam trap.** All three are agentless toward network devices. What separates them: Ansible has no state file and runs tasks in order; Terraform keeps a state file; NSO keeps the full network configuration in its CDB and changes it in atomic transactions.

<!-- section: ansible-capabilities | objectives: 5.6.1 -->
## Ansible capabilities

Ansible runs on a **control node** (Linux or macOS) and pushes changes to **managed nodes** listed in an **inventory** (INI or YAML file, groups, variables). A **playbook** contains plays; a play maps a group of hosts to tasks; each task calls a **module** with parameters. Modules ship in **collections**: `ansible.builtin` for the core modules, `cisco.ios`, `cisco.nxos` or `cisco.aci` for Cisco platforms. **Roles** package tasks, handlers, templates and variables for reuse, and **Ansible Vault** encrypts secrets such as passwords.

```bash
ansible webservers -i inventory.ini -m ansible.builtin.ping
ansible-playbook -i inventory.ini site.yml --check --diff
ansible-playbook -i inventory.ini site.yml --limit web1
```

The first line is an ad hoc command (one module, no playbook). `--check` runs without changing anything and `--diff` shows what would change; `--limit` restricts the run to some hosts.

Each task reports `ok` (already in the requested state), `changed`, `skipped` or `failed`. A second run of an idempotent playbook reports only `ok`.

<!-- section: terraform-nso | objectives: 5.6.1 -->
## Terraform and Cisco NSO

**Terraform** reads `.tf` files written in HCL. A **provider** knows an API (Cisco publishes providers such as `CiscoDevNet/aci`, `CiscoDevNet/iosxe` and `CiscoDevNet/catalystcenter`; Meraki has `cisco-open/meraki`); a **resource** block declares an object that must exist.

```text
terraform {
  required_providers {
    aci = {
      source = "CiscoDevNet/aci"
    }
  }
}

provider "aci" {
  url      = "https://apic.example.com"
  username = "admin"
  password = var.apic_password
}

resource "aci_tenant" "finance" {
  name        = "FINANCE"
  description = "Managed by Terraform"
}
```

| Command | What it does |
| --- | --- |
| `terraform init` | Prepares the working directory and downloads the providers |
| `terraform validate` | Checks the syntax and internal consistency of the files |
| `terraform plan` | Refreshes the state from the real infrastructure and shows what would be created, changed or destroyed |
| `terraform apply` | Shows the plan and, after confirmation, makes the changes and updates the state |
| `terraform destroy` | Removes every resource the configuration manages |

By default the state is a local file named `terraform.tfstate` (with a backup `terraform.tfstate.backup`); teams store it remotely so that everyone works from the same state. Removing a resource block and applying again deletes the object: the files are the desired state.

**Cisco NSO** sits between the people or systems that request services and the network. Its core is the **CDB**, which always holds NSO's view of the complete network configuration. **NEDs** translate NSO's device models to each device's language: CLI NEDs for IOS-like and IOS XR-like CLIs, NETCONF for model-driven devices, SNMP, and generic NEDs for REST or other proprietary interfaces. **Service models** written in YANG describe a service (a VPN, a VLAN across a campus); NSO maps the service to device configuration with **FASTMAP**: the developer writes only the create logic, and NSO derives modifications and deletion from it.

Changes are made in **transactions**: the change is applied to all devices in parallel, and if one device fails, the whole change is rolled back. NSO also offers a dry run that shows the effect of a change before it is committed, configuration audits (is each device in sync with the CDB? `check-sync`, `sync-from`), and rollback of earlier commits. Northbound, it offers a network-wide CLI, a web UI, NETCONF, RESTCONF, JSON-RPC and Python, Java and Erlang bindings.

> **Exam tip.** "Transaction across devices", "NED", "CDB", "service model in YANG", "multivendor service orchestration": NSO. "State file", "provider", "plan and apply", "HCL": Terraform. "Agentless", "playbook", "inventory", "module", "YAML tasks over SSH": Ansible.

<!-- section: playbook-anatomy | objectives: 5.8.1 -->
## Reading a playbook: the building blocks

To interpret a playbook, read it from top to bottom: which hosts, with which privileges, which modules in which order, and what triggers what.

| Keyword | Meaning |
| --- | --- |
| `hosts` | Inventory group or host the play targets |
| `become: true` | Run tasks with privilege escalation (`sudo` by default) |
| `vars` | Variables used as `{{ name }}` in tasks and templates |
| `tasks` | Ordered list; each task calls one module |
| `notify` | Queues a handler when the task reports `changed` |
| `handlers` | Tasks that run at the end of the play, once, only if notified |
| `register` | Saves a task's result in a variable |
| `when` | Runs the task only if the condition is true |
| `loop` | Repeats the task for each item (`{{ item }}`) |

The modules that the exam's four workflows use:

| Workflow | Module | Key parameters and values |
| --- | --- | --- |
| Management packages | `ansible.builtin.apt` (Debian, Ubuntu), `ansible.builtin.dnf` (RHEL, Fedora), `ansible.builtin.package` (generic) | `name`; `state`: `present` (default for `apt`), `latest`, `absent`; `update_cache: true` for `apt` (like `apt-get update`). `package` requires `state` |
| User management | `ansible.builtin.user`, `ansible.builtin.group` | `name`, `state: present` (default) or `absent`, `groups` with `append: true`, `shell`, `system: true` for a service account, `create_home` (default true), `password` as a hash on Linux, `remove: true` with `absent` to delete the home directory |
| Basic service configuration | `ansible.builtin.template`, `ansible.builtin.copy`, `ansible.builtin.lineinfile`, `ansible.builtin.file` | `src`, `dest`, `owner`, `group`, `mode`; `template` renders a Jinja2 file; `lineinfile` ensures one line with `path`, `regexp`, `line`; `file` creates directories with `state: directory` |
| Start and stop | `ansible.builtin.service`, `ansible.builtin.systemd_service` | `name`; `state`: `started`, `stopped`, `restarted`, `reloaded`; `enabled: true` or `false` (start at boot) |

> **Exam trap.** In `ansible.builtin.service`, `started` and `stopped` are idempotent (nothing happens if the service is already in that state), but `restarted` and `reloaded` act on every run. And `enabled` only controls the start at boot: `enabled: true` alone does not start the service now.

> **Exam trap.** In `ansible.builtin.user`, `groups` without `append: true` removes the user from every other supplementary group. The `password` parameter expects an encrypted hash on Linux, not the clear-text password.

<!-- section: playbook-workflows | objectives: 5.8.1 -->
## Interpreting a complete playbook

```yaml
- name: Deploy the internal web portal
  hosts: webservers
  become: true
  vars:
    portal_port: 8080
  tasks:
    - name: Install nginx
      ansible.builtin.apt:
        name: nginx
        state: present
        update_cache: true

    - name: Create the service group
      ansible.builtin.group:
        name: portal
        system: true

    - name: Create the service account
      ansible.builtin.user:
        name: portal
        group: portal
        system: true
        shell: /usr/sbin/nologin
        create_home: false

    - name: Add the operator to the portal group
      ansible.builtin.user:
        name: alice
        groups: portal
        append: true

    - name: Create the content directory
      ansible.builtin.file:
        path: /srv/portal
        state: directory
        owner: portal
        group: portal
        mode: "0755"

    - name: Deploy the site configuration
      ansible.builtin.template:
        src: portal.conf.j2
        dest: /etc/nginx/conf.d/portal.conf
        mode: "0644"
      notify: Restart nginx

    - name: Start nginx now and at boot
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: true

  handlers:
    - name: Restart nginx
      ansible.builtin.service:
        name: nginx
        state: restarted
```

What it does, on every host of the `webservers` group, with `sudo`:

1. Refreshes the apt cache and installs nginx if it is missing (package management).
2. Creates a system group `portal`, then a system account `portal` in that group that cannot log in and has no home directory: the identity the service runs as (user management related to the service).
3. Adds the existing user `alice` to the `portal` group without removing her other groups.
4. Creates `/srv/portal`, owned by `portal`, permissions `0755`.
5. Renders `portal.conf.j2` (where `{{ portal_port }}` becomes 8080) to the nginx configuration directory (basic service configuration). If the file changes, the handler is queued.
6. Ensures nginx is running and enabled at boot (start).
7. At the end of the play, if step 5 changed the file, restarts nginx once so that it reads the new configuration.

On a second run nothing changes: every task reports `ok`, and the handler does not run.

The reverse workflow, to stop and remove a service:

```yaml
- name: Decommission the legacy FTP service
  hosts: legacy
  become: true
  tasks:
    - name: Stop vsftpd and disable it at boot
      ansible.builtin.service:
        name: vsftpd
        state: stopped
        enabled: false

    - name: Remove the package
      ansible.builtin.package:
        name: vsftpd
        state: absent

    - name: Delete the service account and its home directory
      ansible.builtin.user:
        name: ftpsvc
        state: absent
        remove: true
```

> **Exam tip.** Questions often ask "what happens if the template is unchanged?" (the handler does not run), "when does the handler run?" (at the end of the play, once), or "what is the effect of `enabled: false`?" (the service will not start at the next boot; it is still running unless `state: stopped` is set).

<!-- section: key-points -->
## Key points

- Ansible: agentless, push, YAML playbooks of ordered tasks, idempotent modules, no state file, inventory, collections, roles, Vault; `--check --diff` to preview.
- Terraform: declarative HCL, providers (`CiscoDevNet/aci`, `CiscoDevNet/iosxe`, `cisco-open/meraki`…), state file `terraform.tfstate`, `init`, `validate`, `plan`, `apply`, `destroy`.
- NSO: CDB holds the whole network configuration, NEDs (CLI, NETCONF, SNMP, generic), YANG service models with FASTMAP, atomic transactions across devices, dry run, rollback, sync checks, northbound CLI, web UI, NETCONF, RESTCONF, JSON-RPC.
- Playbook reading: `hosts`, `become`, `vars`, `tasks` in order, `notify` and `handlers` (end of play, once, only on change), `when`, `loop`, `register`.
- Packages: `apt`, `dnf`, `package` with `state` `present`, `latest`, `absent`. Users: `user` with `system`, `shell`, `groups` plus `append: true`, `state: absent` plus `remove: true`. Configuration: `template`, `copy`, `lineinfile`, `file`. Services: `service` with `started`, `stopped`, `restarted`, `reloaded` and `enabled`.
