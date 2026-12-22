Topic 2.4 asks you to **construct a Terraform plan**. On the exam, that means completing HCL for a provider and its resources, and predicting what `terraform plan` will propose. This chapter covers the device side: the `CiscoDevNet/nxos` provider, which configures Nexus switches one by one through NX-API. The Terraform workflow and HCL basics are assumed. Examples use provider 0.24.2 and Terraform 1.17. HCL and plans are shown as `text` blocks.

<!-- section: provider | objectives: 2.4.1 -->
## The provider block

The provider uses **NX-API REST**: it reads and writes objects of the switch's data management engine (DME) over HTTPS. It needs no SSH and sends no CLI, with rare exceptions covered below. The switch prerequisite is one command:

```text
N9K-1(config)# feature nxapi
```

One provider block can hold a whole list of switches. Each resource then selects one with `device`.

```text
terraform {
  required_version = ">= 1.12"
  required_providers {
    nxos = {
      source  = "CiscoDevNet/nxos"
      version = "~> 0.24.0"
    }
  }
}

provider "nxos" {
  insecure = false
  devices = [
    { name = "N9K-1", url = "https://192.0.2.11" },
    { name = "N9K-2", url = "https://192.0.2.12" },
  ]
}
```

| Argument | Default | Environment variable |
| --- | --- | --- |
| `url`, for a single switch | none | `NXOS_URL` |
| `username`, `password` | none | `NXOS_USERNAME`, `NXOS_PASSWORD` |
| `insecure` | `true`: any certificate is accepted | `NXOS_INSECURE` |
| `retries` | `3` | `NXOS_RETRIES` |
| `deletion_policy` | `delete` | `NXOS_DELETION_POLICY` |
| `selected_devices` | all | `NXOS_SELECTED_DEVICES` |

Keep credentials out of the files: the pipeline exports `NXOS_USERNAME` and `NXOS_PASSWORD`. While the provider is at version 0.x, a minor release can change resources, so constrain it to the patch level (`~> 0.24.0`) and commit `.terraform.lock.hcl`.

Provider aliases (`provider = nxos.leaf1`) also work, but each switch needs its own block and its own copy of the resources, because `for_each` cannot choose an alias. With `devices`, one `for_each` covers the fabric. For a staged change, set `managed = false` on a device, or list only some names in `selected_devices`: the others are skipped and their state is frozen. `selected_devices` takes precedence: when it is set, the `managed` flags are ignored. Write `device` in every resource: without a `url`, the provider uses the first entry of `devices` as its default.

<!-- section: resources | objectives: 2.4.1 -->
## Resources that follow the switch model

Most resources cover one area of the switch and contain **maps**. The map key identifies the object, in the notation of the DME: `vlan-110`, `eth1/1`, `lo0`, `vlan110` for a VLAN interface.

| Object | Resource | Map and key |
| --- | --- | --- |
| Features | `nxos_feature` | None: one attribute per feature, value `"enabled"` |
| VLAN, name and VNI | `nxos_bridge_domain` | `bridge_domains`, `"vlan-110"` |
| VRF | `nxos_vrf` | `vrfs`, `"TENANT-A"` |
| Ethernet port | `nxos_physical_interface` | `physical_interfaces`, `"eth1/1"` |
| VLAN interface | `nxos_svi_interface` | `svi_interfaces`, `"vlan110"` |
| IPv4 addresses | `nxos_ipv4` | `vrfs`, then `interfaces`, then `addresses` |
| vPC, OSPF, BGP | `nxos_vpc`, `nxos_ospf`, `nxos_bgp` | According to the protocol |
| Any DME object | `nxos_dme` | `dn`, `class_name`, `content` |
| CLI without a DME object | `nxos_cli` | None |

There is no `nxos_vlan`: in the switch model, a VLAN is a bridge domain. `nxos_dme` reads the object back and detects drift. `nxos_cli` cannot, so it is the last resort.

```text
locals {
  leafs = toset(["N9K-1", "N9K-2"])
}

resource "nxos_feature" "leaf" {
  for_each       = local.leafs
  device         = each.key
  interface_vlan = "enabled"
  vn_segment     = "enabled"
}

resource "nxos_bridge_domain" "leaf" {
  for_each = local.leafs
  device   = each.key
  bridge_domains = {
    "vlan-110" = { name = "WEB", access_encap = "vxlan-10110" }
    "vlan-120" = { name = "APP", access_encap = "vxlan-10120" }
  }
  depends_on = [nxos_feature.leaf]
}

resource "nxos_vrf" "leaf" {
  for_each = local.leafs
  device   = each.key
  vrfs = {
    "TENANT-A" = { description = "Tenant A" }
  }
}

resource "nxos_svi_interface" "leaf" {
  for_each = local.leafs
  device   = each.key
  svi_interfaces = {
    "vlan110" = {
      admin_state = "up"
      description = "WEB gateway"
      vrf_dn      = "sys/inst-TENANT-A"
    }
  }
  depends_on = [nxos_feature.leaf, nxos_vrf.leaf]
}

resource "nxos_physical_interface" "leaf" {
  for_each = local.leafs
  device   = each.key
  physical_interfaces = {
    "eth1/1" = {
      layer                 = "Layer2"
      mode                  = "trunk"
      trunk_vlans           = "110,120"
      mtu                   = 9216
      description           = "srv-01"
      admin_state           = "up"
      user_configured_flags = "admin_layer,admin_mtu,admin_state"
    }
  }
}
```

Values are those of the DME, not of the CLI: `Layer2` instead of `switchport`, `admin_state = "up"` instead of `no shutdown`, `vxlan-10110` for a VNI, a distinguished name for the VRF.

`depends_on` appears more often here than with other providers. Terraform finds an order by following references, and nothing in `nxos_bridge_domain` refers to the feature that it needs. The same applies to `vrf_dn`: it is a literal string, so Terraform cannot see the VRF behind it. The same dependencies give the reverse order on destroy: the VLAN interface goes first, then the VRF and the feature.

<!-- section: read-plan | objectives: 2.4.1 -->
## Reading the plan

```bash
terraform init
terraform validate
terraform plan -out=leafs.tfplan
terraform apply leafs.tfplan
```

Applying the **saved** plan executes what was reviewed, without computing a new one. For the first run, the plan ends with:

```text
  # nxos_vrf.leaf["N9K-2"] will be created
  + resource "nxos_vrf" "leaf" {
      + device = "N9K-2"
      + id     = (known after apply)
      + vrfs   = {
          + "TENANT-A" = {
              + description = "Tenant A"
            },
        }
    }

Plan: 10 to add, 0 to change, 0 to destroy.
```

Ten, for five resource blocks on two switches: Terraform counts resource **instances**, not VLANs or commands. The two VLANs of a leaf are one instance.

| Symbol | Meaning |
| --- | --- |
| `+` | Create |
| `~` | Update in place |
| `-` | Destroy |
| `-/+` | Destroy, then create: look for `# forces replacement` |
| `+/-` | Create, then destroy (`create_before_destroy`) |
| `<=` | Read a data source during apply |

Now remove the `vlan-120` line and plan again. For one leaf:

```text
  # nxos_bridge_domain.leaf["N9K-2"] will be updated in-place
  ~ resource "nxos_bridge_domain" "leaf" {
      ~ bridge_domains = {
          - "vlan-120" = {
              - access_encap = "vxlan-10120" -> null
              - name         = "APP" -> null
            },
            # (1 unchanged element hidden)
        }
        id             = "sys/bd"
        # (1 unchanged attribute hidden)
    }

Plan: 0 to add, 2 to change, 0 to destroy.
```

Renaming a resource block changes its address, so the plan destroys the old instances and creates new ones. A `moved` block, with `from` and `to`, renames them in the state instead, and nothing changes on the switch.

> **Exam trap.** `0 to destroy` does not mean that nothing is deleted. The resource is updated, but the VLAN inside its map **is removed** from both switches. Read the lines marked `-` inside a `~` resource before you approve.

<!-- section: ownership | objectives: 2.4.1 -->
## What the provider owns

The state records what you declared, and the provider compares only that with the switch.

- A VLAN 130 created by hand and absent from the code produces `No changes`. Terraform does not remove it.
- A declared value changed by hand appears as `~` with both values, and `apply` restores the declared one.
- An entry removed from a map is deleted from the switch, whatever the `deletion_policy`: this policy concerns only the destruction of the resource.

The difference matters most on **destroy**, or when a resource block is deleted from the code. `deletion_policy`, on the provider or on one resource, decides:

| `deletion_policy` | On destroy |
| --- | --- |
| `delete` (default) | Deletes the managed objects, including configuration below them that Terraform never declared |
| `reset` | Deletes the objects that the resource created, and resets the managed attributes of those that existed before |
| `retain` | Leaves the switch unchanged and only forgets the resource |

> **Exam trap.** With the default policy, destroying an `nxos_bgp` resource removes the BGP instance and **all** its neighbors, including the ones added by hand. For a trial on a production switch, use `reset` or `retain`, and if you set it on the resource itself, run `apply` **before** removing the block: the policy recorded in the state is the one used.

<!-- section: import-save | objectives: 2.4.1 -->
## Existing switches and the startup configuration

To take over a configured switch, import before you apply. These resources cover a whole area, so there is no object name to give: the identity is only the device. It is empty with a single-device provider:

```text
import {
  to       = nxos_bridge_domain.leaf
  identity = {}
}
```

The equivalent command is `terraform import nxos_bridge_domain.leaf ""`. With a `devices` list, the identity names the device, and a resource with `for_each` also needs the key of the instance:

```text
import {
  to       = nxos_bridge_domain.leaf["N9K-2"]
  identity = { device = "N9K-2" }
}
```

`id = "N9K-2"` is the equivalent import ID. The following plan can be alarming: every VLAN that you did not declare is marked `-`. The provider prints the explanation:

```text
Plan: 1 to import, 0 to add, 1 to change, 0 to destroy.

Warning: Import leniency in effect

This resource was recently imported. If the plan shows entries or attributes
disappearing, that's expected: Terraform will stop tracking anything not
declared in your configuration, but nothing will change on the device. This
notice won't appear again after your next apply.
```

The provider changes the **running** configuration. To survive a reload, it must be saved. The `nxos_save_config` resource runs `copy running-config startup-config`, but proposes a change at every plan. The action of the same name (Terraform 1.14 or later) does not disturb the plan:

```text
action "nxos_save_config" "leaf" {
  for_each = local.leafs
  config {
    device = each.key
  }
}
```

Run it alone with `terraform apply -invoke='action.nxos_save_config.leaf["N9K-1"]'`, or attach it to a resource with a `lifecycle` block containing `action_trigger`, with `events = [after_create, after_update]`.

<!-- section: ansible-or-terraform | objectives: 2.4.1 -->
## Terraform or Ansible for a switch

| Requirement | Better choice |
| --- | --- |
| Reviewable plan file, deletion of what leaves the code | Terraform |
| Remove configuration that nobody declared | Ansible, `state: overridden` |
| Ordered procedure: checkpoint, change, test, roll back | Ansible |
| No state file to store, lock and protect | Ansible |

The state contains the configuration in clear text and possibly secrets. Store it in a remote backend with locking and encryption, never in Git.

<!-- section: key-points -->
## Key points

- `CiscoDevNet/nxos` uses NX-API REST: `feature nxapi` on the switch, `NXOS_USERNAME` and `NXOS_PASSWORD` in the environment, `insecure = false` in production.
- One provider with `devices` plus `for_each` and `device` replaces one alias per switch.
- Resources cover an area and hold maps; a VLAN is an entry of `nxos_bridge_domain`, keyed `"vlan-110"`.
- `depends_on` orders features and VRFs, because no reference exists.
- The plan counts instances. A `-` line inside a `~` resource deletes configuration.
- Undeclared configuration is ignored during updates, but `deletion_policy = "delete"` can remove it on destroy.
- `nxos_dme` detects drift; `nxos_cli` does not.
- Import first, then plan; save the running configuration explicitly.
