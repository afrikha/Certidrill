Off-box automation runs on a server and manages many switches through their APIs or their CLI. DCCOR objective 4.2 asks you to **evaluate** automation and orchestration technologies; this chapter covers three of them, Ansible (4.2.a), Python (4.2.b) and the Terraform CLI (4.2.f), and the next chapter covers POAP, Nexus Dashboard, PowerShell and Intersight. "Evaluate" means choosing: what each tool is good at, what it needs on the switch, and how it behaves when you run it twice. Sources: docs.ansible.com (cisco.nxos collection 13.0.0 and the NX-OS platform options), the Nexus 9000 NX-OS Programmability Guide 10.6(x), developer.hashicorp.com (Terraform CLI) and the Cisco Terraform providers published under github.com/CiscoDevNet.

<!-- section: ansible | objectives: 4.2.1 -->
## Ansible

**Ansible** is an open-source automation engine. Its vocabulary:

| Term | Meaning |
| --- | --- |
| Control node | The system where Ansible is installed and from which it runs |
| Managed node | A device that Ansible controls (here, a Nexus or MDS switch) |
| Inventory | The list of managed nodes, organized in groups (an INI file by default, or YAML) |
| Playbook | A YAML file containing one or more **plays**; each play runs **tasks**, and each task calls a **module** |
| Collection | A package of modules and plugins, such as `cisco.nxos` (`ansible-galaxy collection install cisco.nxos`) |

Ansible is **agentless**: it uses SSH or HTTPS with the device's existing credentials, and nothing is installed on the switch. For network devices, the modules **execute on the control node**, because most network devices cannot run Python; the connection plugin carries the commands to the device.

| Connection (`ansible_connection`) | Transport on NX-OS | Notes |
| --- | --- | --- |
| `ansible.netcommon.network_cli` | CLI over SSH | Supports privilege escalation (`ansible_become`) |
| `ansible.netcommon.httpapi` | NX-API over HTTP(S) | Needs NX-API enabled first; no `become` |

Ansible also has a NETCONF connection (`ansible.netcommon.netconf`, XML over SSH), but the NX-OS platform page documents CLI and NX-API. `ansible_connection: local` is deprecated. `ansible_network_os` must be `cisco.nxos.nxos`. A typical group variables file and playbook:

```yaml
# group_vars/leaf_switches.yml
ansible_connection: ansible.netcommon.network_cli
ansible_network_os: cisco.nxos.nxos
ansible_user: netops
ansible_password: "{{ vault_nxos_password }}"
```

```yaml
- name: Data center VLANs
  hosts: leaf_switches
  gather_facts: false
  tasks:
    - name: Merge VLANs 10 and 20
      cisco.nxos.nxos_vlans:
        config:
          - vlan_id: 10
            name: WEB
          - vlan_id: 20
            name: APP
        state: merged
```

**Resource modules** such as `nxos_vlans`, `nxos_interfaces` and `nxos_l3_interfaces` describe a feature as structured data and take a `state`:

| State | Effect |
| --- | --- |
| `merged` (default) | Adds or updates the listed items; everything else is left alone |
| `replaced` | Replaces the configuration subsection of each listed item with the one in the task: attributes of a listed item that the task leaves out are removed (the Network Resource Modules example removes an omitted IP address). Other items are untouched |
| `overridden` | Makes the device match the task exactly: unlisted items are removed or reset (for `nxos_vlans`, all VLANs including VLAN 1). Use with caution |
| `deleted` | Removes the listed items |
| `gathered` | Reads the device configuration and returns it as structured data |
| `rendered` | Converts the task input into device commands and returns them (the `rendered` key) |
| `parsed` | Converts configuration text supplied in `running_config` into structured data |

Other common modules: `nxos_command` (runs show commands, can wait for a condition with `wait_for`), `nxos_config` (pushes configuration lines; `backup: yes` saves the running configuration first) and `nxos_nxapi` (enables NX-API through the CLI connection, to switch to `httpapi` afterwards).

Most modules are **idempotent**: they check whether the desired state is already there, so running a playbook twice gives the same result and reports no change the second time. `ansible-playbook --check` (`-C`) runs in check mode without changing anything, `--diff` shows the differences, `--syntax-check` validates the file. Store passwords with **Ansible Vault**, or use SSH keys.

> **Exam trap.** Ansible does not keep a state file. `merged` never removes anything: to delete VLANs that are not in the playbook you need `overridden` (or `deleted`). And `nxos_vlans` is documented as unsupported on Cisco MDS, although the NX-OS platform support matrix includes MDS 8.4(1) and later for other modules.

<!-- section: python-off-box | objectives: 4.2.2 -->
## Python for off-box automation

**Python** is a general-purpose language: a script on a server can call NX-API, NX-API REST, NETCONF or RESTCONF, the APIC REST API or Nexus Dashboard, parse the replies and decide what to do next. The Programmability Guide uses the `requests` library for NX-API:

```python
import json
import requests

url = 'https://192.0.2.53/ins'
headers = {'content-type': 'application/json-rpc'}
payload = [
    {"jsonrpc": "2.0", "method": "cli",
     "params": {"cmd": "show clock", "version": 1}, "id": 1}
]
response = requests.post(url, data=json.dumps(payload), headers=headers,
                         auth=('netops', 'example-password'),
                         verify='ca.pem').json()
print(response)
```

For NETCONF (agent enabled with `feature netconf`, port 830), the guide uses the **ncclient** library:

```python
from ncclient import manager

with manager.connect(host='192.0.2.53', port=830, username='netops',
                     password='example-password', hostkey_verify=False) as m:
    pass  # NETCONF operations go here
```

Evaluating Python:

- **Strengths**: unlimited flexibility (loops, conditions, data from any source, calls to several APIs in one workflow), huge library ecosystem, the same language on-box (NX-OS `python3`, Guest Shell) and off-box.
- **Costs**: Python is **imperative**: the script states each step. Idempotency, error handling, retries, inventory, secrets and concurrency are the author's job, and the script is software that must be tested and maintained.
- **Typical use**: custom workflows, data collection and reporting, glue between systems, and tooling that the other tools call (Ansible modules and Terraform providers are themselves programs that call the same APIs).

> **Exam tip.** When a requirement says "no programming", "declarative" or "the team already writes YAML playbooks", Python is not the answer; when it says "custom logic across several APIs" or "parse the output and decide", it is.

<!-- section: terraform-cli | objectives: 4.2.6 -->
## Terraform CLI

**Terraform** describes infrastructure **declaratively** in configuration files (HashiCorp Configuration Language) and makes the real infrastructure match them. **Providers** are plugins that talk to each platform's API. Cisco publishes several on the Terraform Registry, including `CiscoDevNet/nxos` (NX-OS devices through **NX-API REST**, which needs `feature nxapi`) and `CiscoDevNet/aci` (APIC objects, with resources such as `aci_tenant` and `aci_application_profile`).

```text
terraform {
  required_providers {
    nxos = {
      source = "CiscoDevNet/nxos"
    }
  }
}

provider "nxos" {
  username = "netops"
  url      = "https://192.0.2.53"
}

resource "nxos_dme" "eth1_1" {
  dn         = "sys/intf/phys-[eth1/1]"
  class_name = "l1PhysIf"
  content = {
    id   = "eth1/1"
    mode = "trunk"
  }
}
```

The password comes from the `NXOS_PASSWORD` environment variable rather than the file. `nxos_dme` manages any DME object by its DN and class; the provider also has feature resources (`nxos_vrf`, `nxos_vpc`, `nxos_ospf`, `nxos_physical_interface` and others).

The CLI workflow:

```bash
terraform init
terraform validate
terraform plan -out=tfplan
terraform apply tfplan
terraform destroy
```

| Command | What it does |
| --- | --- |
| `terraform init` | Initializes the working directory: downloads and installs the providers the configuration references, records their versions in the dependency lock file; `-upgrade` ignores the lock file and installs the newest versions the constraints allow |
| `terraform validate` | Checks that the configuration is syntactically valid and consistent, without contacting the provider APIs or remote state |
| `terraform fmt` | Rewrites the files in the canonical format; `-check` only reports unformatted files (non-zero exit status) without rewriting them |
| `terraform plan` | Compares the configuration with the **state** and the real objects and shows the changes, without making any; `-out=FILE` saves the plan; `-destroy` previews what `terraform destroy` would remove |
| `terraform apply` | Makes the changes after asking for confirmation (unless `-auto-approve`); with a saved plan file it applies that plan without prompting |
| `terraform destroy` | Removes every resource the configuration manages (alias of `terraform apply -destroy`), after confirmation |
| `terraform show` | Displays a state or saved plan file in human-readable form (`-json` for machine-readable output) |

**State** maps the resources in the configuration to real objects. By default it is a local file, **`terraform.tfstate`** (previous version in `terraform.tfstate.backup`); a team stores it in a shared backend. Before an operation, Terraform refreshes the state from the real infrastructure, so `plan` reveals **drift**: a change made by hand on the switch appears as a difference to correct.

> **Exam trap.** Terraform knows only what is in its state: an object created by hand is invisible to it until imported (an `import` block gives the object's ID and the resource address, with a matching resource block), and `terraform destroy` deletes everything that the state lists. Running `apply` twice with unchanged files makes no change: the plan is empty. And Terraform does not roll back a partially completed `apply`: fix the error and apply again.

<!-- section: evaluate | objectives: 4.2.1, 4.2.2, 4.2.6 -->
## Choosing between Ansible, Python and Terraform

| Criterion | Ansible | Python | Terraform CLI |
| --- | --- | --- | --- |
| Style | Procedural playbook of tasks, mostly idempotent modules | Imperative code | Declarative desired state |
| Language | YAML (Jinja2 templates) | Python | HCL |
| Agent on the switch | None (SSH or NX-API) | None (APIs called by the script) | None (provider calls the API) |
| State tracking | None: modules compare with the live device at each run | Whatever the script implements | State file; plan shows drift |
| Deletion of unlisted objects | Only with `overridden` or `deleted` | Must be coded | Automatic for objects in state but removed from the files |
| Strong at | Configuration of existing devices, multi-vendor tasks, ordered operational procedures (upgrade steps, backups, checks) | Custom logic, data processing, integration | Provisioning and lifecycle of objects (ACI tenants, VRFs, interfaces), review of changes before applying |
| Weak at | Complex logic and data manipulation | Maintenance effort, no built-in idempotency | One-off operational commands (show, reload, file copy) |

| Requirement | Best fit |
| --- | --- |
| Push the same VLAN set to 40 leaf switches, safe to rerun, team knows YAML | Ansible, `nxos_vlans` with `merged` |
| Show the exact changes before approving, and detect manual changes later | Terraform (`plan`, state, drift) |
| Compare interface counters with a CMDB and open a ticket when they diverge | Python |
| Take a configuration backup, then run show commands in order on each switch | Ansible (`nxos_config` backup, `nxos_command`) |
| Build ACI tenants, application profiles and EPGs as code and remove them cleanly | Terraform with the `CiscoDevNet/aci` provider |

<!-- section: key-points -->
## Key points

- Ansible: agentless, control node, inventory, YAML playbooks of tasks calling modules; network modules run on the control node; NX-OS connections `network_cli` (SSH) and `httpapi` (NX-API); `ansible_network_os: cisco.nxos.nxos`.
- Resource module states: `merged` (default, additive), `replaced`, `overridden` (removes everything unlisted), `deleted`, `gathered`, `rendered`, `parsed`. `--check` and `--diff` preview changes.
- Python: imperative and flexible (`requests` for NX-API, `ncclient` for NETCONF on port 830); idempotency and error handling are your code.
- Terraform: declarative HCL, providers (`CiscoDevNet/nxos` over NX-API REST, `CiscoDevNet/aci`), `init`, `validate`, `plan`, `apply`, `destroy`; state in `terraform.tfstate`; `plan` shows drift; `-auto-approve` skips confirmation.
