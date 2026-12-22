Topic 1.2 asks you to construct a Terraform solution for the same configuration objects as Ansible: VLANs, OSPF, interface settings, ACLs and asset data. Terraform is declarative: you describe the end state in HCL, Terraform compares it with its state file and the device, shows a plan, and applies only the difference. The exam checks that you can write the provider and resource blocks, read a plan, and handle state: what happens when a resource is removed from the code, when someone changes the device by hand, or when existing configuration must be brought under Terraform. This chapter uses Terraform 1.x and the Cisco IOS XE provider `CiscoDevNet/iosxe` (release 1.3.0, December 2026). HCL has no dedicated code fence in this course, so Terraform files appear as `text` blocks.

<!-- section: iosxe-provider | objectives: 1.2.1 -->
## The IOS XE provider: NETCONF underneath

A provider is the plugin that turns resource blocks into API calls. The `iosxe` provider talks to each device with **NETCONF over SSH**: since provider 1.0.0, RESTCONF support has been removed, together with the `url` and `protocol` provider attributes. The device therefore needs `netconf-yang`, and the provider connects to port 830 unless `host` gives another port.

```text
R1(config)# netconf-yang
R1(config)# netconf-yang feature candidate-datastore
```

The second command is optional. With the candidate datastore, the provider locks the datastores, edits the candidate configuration and commits it; without it, the provider edits the running configuration directly.

```text
terraform {
  required_providers {
    iosxe = {
      source  = "CiscoDevNet/iosxe"
      version = "~> 1.3"
    }
  }
}

provider "iosxe" {
  host = "192.0.2.21"
}
```

Credentials stay out of the files: the provider reads `IOSXE_USERNAME` and `IOSXE_PASSWORD` from the environment when `username` and `password` are omitted (`IOSXE_HOST` works the same way).

| Provider attribute | Default | Meaning |
| --- | --- | --- |
| `host` | none | Device address, optionally `:port`; NETCONF port 830 by default |
| `insecure` | `true` | Skips SSH host key verification |
| `retries` | `3` | Retries of a NETCONF operation |
| `auto_commit` | `true` | Commits after each resource operation; `false` stages changes in the candidate datastore until an `iosxe_commit` resource commits them (requires `reuse_connection = true`) |
| `reuse_connection` | `true` | Keeps the NETCONF session open between operations |
| `devices` | none | List of devices (name, host, `managed`) driven by one provider block |

> **Exam trap.** Current `iosxe` provider releases do not use RESTCONF. If a plan fails to connect to a switch that has `restconf` and `ip http secure-server` but no `netconf-yang`, the fix is on the device: enable NETCONF. A `protocol = "restconf"` line in the provider block is an attribute that no longer exists.

> **Exam tip.** `insecure` defaults to `true`. For production, set it to `false` so that the SSH host key of the device is verified.

Other Cisco providers on the Terraform Registry follow the same pattern against controller APIs, for example `CiscoDevNet/catalystcenter` for Catalyst Center and `CiscoDevNet/aci` for the APIC.

<!-- section: resources-data-sources | objectives: 1.2.1 -->
## Resources and data sources for the configuration objects

A `resource` block declares an object Terraform creates, updates and destroys; a `data` block only reads an existing object, and its attributes are referenced as `data.<type>.<label>.<attribute>`. Each resource of the `iosxe` provider maps to one YANG path of the native IOS XE model.

```text
resource "iosxe_vlan" "users" {
  vlan_id = 10
  name    = "USERS"
}

resource "iosxe_interface_ethernet" "uplink" {
  type              = "GigabitEthernet"
  name              = "0/0/1"
  description       = "Uplink to DS1"
  shutdown          = false
  ipv4_address      = "10.0.12.1"
  ipv4_address_mask = "255.255.255.252"
}

resource "iosxe_ospf" "core" {
  process_id = 1
  router_id  = "10.255.0.1"
  networks = [
    {
      ip       = "10.0.12.0"
      wildcard = "0.0.0.3"
      area     = "0"
    }
  ]
  passive_interface_default = true
  passive_interface_disable_gigabit_ethernets = [
    { name = "0/0/1" }
  ]
}

resource "iosxe_access_list_extended" "web_in" {
  name = "WEB-IN"
  entries = [
    {
      sequence               = 10
      ace_rule_action        = "permit"
      ace_rule_protocol      = "tcp"
      source_any             = true
      destination_host       = "192.0.2.80"
      destination_port_equal = "443"
    }
  ]
}
```

| Object | Resource | Key arguments |
| --- | --- | --- |
| VLAN | `iosxe_vlan` | `vlan_id` (required, 1–4094), `name`, `shutdown` |
| Physical interface | `iosxe_interface_ethernet` | `type` (`GigabitEthernet`, `TenGigabitEthernet`...) and `name` (`0/0/1`), both required; `description`, `shutdown`, `ipv4_address` with `ipv4_address_mask` (dotted mask), `ip_access_group_in` with `ip_access_group_in_enable` |
| SVI and loopback | `iosxe_interface_vlan`, `iosxe_interface_loopback` | `name` plus the same address attributes |
| OSPF process | `iosxe_ospf` | `process_id` (required), `router_id`, `networks` (`ip`, `wildcard`, `area`), `areas`, `passive_interface_default`, `auto_cost_reference_bandwidth` |
| OSPF on an interface | `iosxe_interface_ospf` | Cost, network type and other `ip ospf` settings of one interface |
| Extended ACL | `iosxe_access_list_extended` | `name`, `entries` with `sequence`, `ace_rule_action` (`permit` or `deny`), `ace_rule_protocol`, `source_any` / `source_host` / `source_prefix` + `source_prefix_mask` (wildcard), the same for `destination_`, ports such as `destination_port_equal` |

With `passive_interface_default = true` alone, the uplink would be passive too and no adjacency would form: `passive_interface_disable_gigabit_ethernets` (IOS XE 17.16.1 or later) is the equivalent of `no passive-interface`.

Unlike Ansible, the interface type and number are two attributes, the mask is dotted, and the ACL is applied by an attribute of the interface (`ip_access_group_in`).

Data sources read what Terraform does not manage, for example the description of an interface configured by another team:

```text
data "iosxe_interface_ethernet" "wan" {
  type = "GigabitEthernet"
  name = "0/0/0"
}

output "wan_description" {
  value = data.iosxe_interface_ethernet.wan.description
}
```

> **Exam trap.** A data source never creates or changes anything, and the object it reads must already exist. If the requirement says "ensure VLAN 30 exists", the answer is `resource "iosxe_vlan"`; `data "iosxe_vlan"` only reads VLAN 30.

<!-- section: plan-apply | objectives: 1.2.1 -->
## The workflow: init, plan, apply, destroy

```bash
terraform init
terraform fmt -check
terraform validate
terraform plan -out=tfplan
terraform apply tfplan
```

`init` downloads the providers and records their versions and checksums in `.terraform.lock.hcl`, which you commit to version control (`terraform init -upgrade` moves to newer allowed versions). `validate` checks syntax and internal consistency without contacting the device. `plan` refreshes the state from the real devices, compares it with the configuration and proposes actions; `-out` saves that plan, and `apply tfplan` applies exactly the saved plan without asking again, which is what a pipeline does. Plain `terraform apply` creates a new plan and asks for `yes`.

```text
Terraform will perform the following actions:

  # iosxe_vlan.guest will be created
  + resource "iosxe_vlan" "guest" {
      + name    = "GUEST"
      + vlan_id = 40
    }

  # iosxe_interface_ethernet.uplink will be updated in-place
  ~ resource "iosxe_interface_ethernet" "uplink" {
      ~ description = "Uplink" -> "Uplink to DS1"
        # (6 unchanged attributes hidden)
    }

Plan: 1 to add, 1 to change, 0 to destroy.
```

| Symbol | Action |
| --- | --- |
| `+` | Create |
| `~` | Update in place |
| `-` | Destroy |
| `-/+` | Destroy, then create a replacement (an argument cannot be changed in place) |

| Option | Use |
| --- | --- |
| `plan -detailed-exitcode` | Exit code 0 = no changes, 1 = error, 2 = changes present: a scheduled drift check |
| `plan -refresh-only` | Updates the state to match changes made outside Terraform, without proposing configuration changes |
| `plan -replace=ADDRESS` | Forces replacement of one resource instance |
| `plan -target=ADDRESS` | Plans only one resource and its dependencies; for exceptional recovery only, not routine use |
| `plan -destroy` or `terraform destroy` | Destroys everything the configuration manages |
| `-var` / `-var-file` | Sets input variables |

Removing a resource block and applying again **destroys** the object on the device: the configuration is the desired state. For the `iosxe` provider, what "destroy" removes depends on `delete_mode`. With `all` (the default where the attribute exists, for example on `iosxe_ospf` and `iosxe_snmp_server`), the whole YANG container is deleted, such as the entire `router ospf 1`; with `attributes`, only the attributes Terraform configured are removed.

> **Exam trap.** A team manages only the SNMP location with `iosxe_snmp_server` and later deletes the block. With the default `delete_mode = "all"`, the apply removes the whole `snmp-server` configuration. Set `delete_mode = "attributes"` when Terraform owns only part of a container.

> **Exam trap.** Configuration that the device changes must be saved separately: the `iosxe_save_config` resource does the equivalent of `copy running-config startup-config`, and `iosxe_commit` (with `save_config = true`) commits a staged candidate and saves. Give `iosxe_commit` a `depends_on` that lists every staged resource; otherwise Terraform may run the commit before some changes are staged.

<!-- section: state | objectives: 1.2.1 -->
## State, drift and secrets

Terraform's state maps each resource address (`iosxe_vlan.users`) to the real object. By default it is the local file `terraform.tfstate`, with the previous version in `terraform.tfstate.backup`. A team stores state in a **remote backend** that supports locking: Terraform then locks the state for every operation that could write it, so two pipelines cannot apply at the same time; `terraform force-unlock` exists for a lock left behind, and should only release your own lock.

| Situation | What Terraform does |
| --- | --- |
| Someone changes the VLAN name on the CLI | The next `plan` refreshes, sees the difference and proposes to set the name back (drift correction) |
| You accept the manual change | You must update the code to the new value. Applying a `-refresh-only` plan records the change in state only: the next normal plan still proposes to revert it |
| The state file is lost | Terraform no longer knows it manages the objects: it plans to create them again; import them back |
| Two people apply with local state copies | Conflicting states and lost updates: use a remote backend with locking |

State is JSON, but you never edit it by hand: use `terraform state` subcommands, `import` blocks and `removed` blocks. Do not commit state to Git: it can contain secrets, and Git offers no locking.

```text
variable "snmp_community" {
  type      = string
  sensitive = true
}
```

`sensitive = true` hides the value in plan and apply output, but Terraform still stores it in state. Supply it through `TF_VAR_snmp_community` from the CI secret store, not in a committed `.tfvars` file. When the same variable has several values, `-var` and `-var-file` on the command line win, then `*.auto.tfvars` files, then `terraform.tfvars.json`, then `terraform.tfvars`, then environment variables, and finally the `default` of the variable block.

> **Exam trap.** `sensitive` is a display setting, not encryption of the state. Protect the state itself: encrypted remote backend, restricted access.

<!-- section: import-removed | objectives: 1.2.1 -->
## Bringing existing configuration under Terraform

Brownfield devices already have VLANs, OSPF and ACLs. Without import, Terraform plans to create objects that already exist. Importing writes the existing object into state; afterwards a plan shows only real differences between the code and the device.

```text
import {
  to = iosxe_ospf.core
  id = "1"
}

resource "iosxe_ospf" "core" {
  process_id = 1
  router_id  = "10.255.0.1"
}
```

`terraform plan` shows "will be imported" and `terraform apply` writes it to state. The older command imports immediately, without a plan:

```bash
terraform import iosxe_vlan.users "10"
terraform import iosxe_interface_ethernet.uplink "GigabitEthernet,0/0/1"
terraform plan -generate-config-out=generated.tf
```

| Resource | Import ID |
| --- | --- |
| `iosxe_vlan` | `<vlan_id>` |
| `iosxe_interface_ethernet` | `<type>,<name>` |
| `iosxe_ospf` | `<process_id>` |
| `iosxe_access_list_extended` | `<name>` |
| Any of them on a named device | the same ID followed by `,<device name>` |

`-generate-config-out` writes resource blocks for import blocks that have no matching resource yet; the file must not exist, and the feature is marked experimental. Review the generated file before applying. Import each object to one address only.

The reverse operation is the `removed` block: Terraform forgets a resource without touching the device.

```text
removed {
  from = iosxe_vlan.legacy

  lifecycle {
    destroy = false
  }
}
```

> **Exam trap.** Deleting the resource block destroys the VLAN on the next apply. A `removed` block with `destroy = false` (or `terraform state rm`) stops managing it and leaves it configured.

<!-- section: many-devices-assets | objectives: 1.2.1 -->
## Many devices and asset data

Two patterns manage a fleet. Provider aliases (`provider "iosxe" { alias = "r1" ... }` and `provider = iosxe.r1` in each resource) work, but the `provider` argument cannot be dynamic, so it does not combine with `for_each`. The `iosxe` provider's own pattern is one provider block with a `devices` list and the `device` argument in each resource; every device must use the same credentials.

```text
locals {
  switches = {
    "sw1" = { host = "192.0.2.11", location = "Building A, room 012" }
    "sw2" = { host = "192.0.2.12", location = "Building B, room 104" }
  }
}

provider "iosxe" {
  devices = [for name, sw in local.switches : { name = name, host = sw.host }]
}

resource "iosxe_system" "hostname" {
  for_each = local.switches
  device   = each.key
  hostname = upper(each.key)
}

resource "iosxe_snmp_server" "asset" {
  for_each    = local.switches
  device      = each.key
  location    = each.value.location
  contact     = "noc@example.com"
  delete_mode = "attributes"
}
```

Asset attributes such as hostname (`iosxe_system`), SNMP `location` and `contact` (`iosxe_snmp_server`) and interface descriptions then come from one data structure, often read from a source of truth (chapter 26). In the `devices` list, `managed = false` freezes a device (state kept, no changes applied, for example during maintenance), and the provider attribute `selected_devices` applies changes to a subset only.

> **Exam tip.** Terraform versus Ansible on the exam: Terraform keeps a state and shows a plan of creates, updates and destroys, and removing code removes configuration. Ansible has no state file; it applies tasks in order, and removing a task changes nothing on the device.

<!-- section: key-points -->
## Key points

- `CiscoDevNet/iosxe` uses NETCONF over SSH (port 830): enable `netconf-yang`; RESTCONF support and the `url`/`protocol` attributes were removed in 1.0.0.
- Resources create and manage; data sources only read existing objects.
- `iosxe_interface_ethernet` needs `type` and `name`; IPv4 masks are dotted; ACLs are applied with `ip_access_group_in` on the interface.
- `plan -out` then `apply <planfile>` in pipelines; `+`, `~`, `-`, `-/+`; `-detailed-exitcode` 2 means changes.
- Deleting a block destroys the object; `delete_mode = "all"` (default) removes the whole container; `removed` with `destroy = false` only forgets it.
- State is the source of Terraform's memory: remote backend with locking, never in Git, never edited by hand; `sensitive` values are still in state.
- Brownfield: `import` blocks (or `terraform import`), IDs from the provider documentation, `-generate-config-out` to draft the code.
