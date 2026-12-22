On an ACI fabric, Terraform does not configure switches. It creates objects on the APIC, and the APIC programs the leafs. Constructing a plan for a controller therefore means describing an object tree, letting references give the order, and bringing existing objects under management without recreating them. This chapter covers `CiscoDevNet/aci` 2.22 and shows where the Nexus Dashboard providers fit. The reading of plan symbols and state is the same as in the NX-OS chapter. Plans are those of Terraform 1.17, shortened where indicated.

<!-- section: provider | objectives: 2.4.2 -->
## The aci provider and its credentials

```text
terraform {
  required_providers {
    aci = {
      source  = "CiscoDevNet/aci"
      version = "~> 2.22"
    }
  }
}

provider "aci" {
  insecure = false
}
```

With empty credentials in the block, the provider reads the environment:

| Argument | Environment variable | Note |
| --- | --- | --- |
| `url` | `ACI_URL` | One APIC, with `https://` |
| `username` | `ACI_USERNAME` | |
| `password` | `ACI_PASSWORD` | A login request, then a token |
| `private_key`, `cert_name` | `ACI_PRIVATE_KEY`, `ACI_CERT_NAME` | Signature-based: no login request |
| `insecure` | `ACI_INSECURE` | Default `true`: certificate not verified |
| `annotation` | `ACI_ANNOTATION` | Default `orchestrator:terraform`, written on the objects |
| `allow_existing_on_create` | `ACI_ALLOW_EXISTING_ON_CREATE` | Default `true`, explained below |

The provider needs `password`, **or** `private_key` with `cert_name`. The APIC limits the login rate, so signature-based authentication is the better choice for pipelines that run often. A dedicated account with a role limited to its tenants also limits the damage of a wrong plan.

> **Exam tip.** Do not confuse the names. Terraform `aci` uses `cert_name`; the Ansible collection `cisco.aci` uses `certificate_name`. Ansible verifies certificates by default, the Terraform provider does not.

<!-- section: object-tree | objectives: 2.4.2 -->
## The object tree in HCL

The `id` of every `aci` resource is the **distinguished name** (DN) of the object. Most children name their parent with `parent_dn`. A few resources keep an older argument in 2.22: `aci_contract` and `aci_filter` require `tenant_dn`, and `aci_contract_subject` requires `contract_dn`. This configuration builds two VLANs in network-centric mode:

```text
variable "segments" {
  type = map(object({ gateway = string }))
  default = {
    "110" = { gateway = "10.1.110.1/24" }
    "120" = { gateway = "10.1.120.1/24" }
  }
}

resource "aci_tenant" "prod" {
  name = "PROD"
}

resource "aci_vrf" "prod" {
  parent_dn = aci_tenant.prod.id
  name      = "PROD-VRF"
}

resource "aci_bridge_domain" "seg" {
  for_each                    = var.segments
  parent_dn                   = aci_tenant.prod.id
  name                        = "VLAN${each.key}-BD"
  arp_flooding                = "yes"
  l2_unknown_unicast_flooding = "flood"
  relation_to_vrf = {
    vrf_name = aci_vrf.prod.name
  }
}

resource "aci_subnet" "gw" {
  for_each  = var.segments
  parent_dn = aci_bridge_domain.seg[each.key].id
  ip        = each.value.gateway
  scope     = ["public"]
}

resource "aci_application_profile" "network" {
  parent_dn = aci_tenant.prod.id
  name      = "NETWORK"
}

data "aci_physical_domain" "servers" {
  name = "PHYS-DOM"
}

resource "aci_application_epg" "seg" {
  for_each  = var.segments
  parent_dn = aci_application_profile.network.id
  name      = "VLAN${each.key}-EPG"
  relation_to_bridge_domain = {
    bridge_domain_name = aci_bridge_domain.seg[each.key].name
  }
}

resource "aci_relation_to_domain" "seg" {
  for_each  = var.segments
  parent_dn = aci_application_epg.seg[each.key].id
  target_dn = data.aci_physical_domain.servers.id
}

resource "aci_relation_to_static_path" "srv01" {
  for_each             = var.segments
  parent_dn            = aci_application_epg.seg[each.key].id
  target_dn            = "topology/pod-1/protpaths-101-102/pathep-[VPC-SRV01]"
  encapsulation        = "vlan-${each.key}"
  deployment_immediacy = "immediate"
  depends_on           = [aci_relation_to_domain.seg]
}
```

What to notice:

- The access team owns the physical domain, so it is a **data source**: Terraform reads its DN and never changes it. The plan fails if the domain does not exist.
- `protpaths-101-102` is a vPC path; a single port is `paths-101/pathep-[eth1/5]`.
- `for_each` uses the VLAN as key. Removing `"110"` destroys only its objects. With `count` and a list, removing the first item would shift the indexes and touch the others.

The plan resolves the DNs before anything exists, which makes it easy to review. Shortened extract:

```text
  # aci_relation_to_static_path.srv01["110"] will be created
  + resource "aci_relation_to_static_path" "srv01" {
      + deployment_immediacy  = "immediate"
      + encapsulation         = "vlan-110"
      + parent_dn             = "uni/tn-PROD/ap-NETWORK/epg-VLAN110-EPG"
      + target_dn             = "topology/pod-1/protpaths-101-102/pathep-[VPC-SRV01]"
    }

Plan: 13 to add, 0 to change, 0 to destroy.
```

> **Exam trap.** Attribute names changed when resources moved to the current plugin framework. Older examples of `aci_vrf` or `aci_bridge_domain` use `tenant_dn` or `relation_fv_rs_ctx`; the current names are `parent_dn` and `relation_to_vrf`. For the resources that have moved, the old names still work in 2.x with a deprecation warning, and the next major version removes them. For `aci_contract` and `aci_filter`, `tenant_dn` is still the right name: check the page of the resource.

<!-- section: dependencies | objectives: 2.4.2 -->
## Dependencies: references first

Block order in the file is irrelevant. Terraform builds a graph from references, creates in parallel what is independent, and destroys in the reverse order. `terraform graph` shows the edges, here as an extract:

```text
  "aci_application_epg.seg" -> "aci_application_profile.network";
  "aci_application_epg.seg" -> "aci_bridge_domain.seg";
  "aci_bridge_domain.seg" -> "aci_vrf.prod";
  "aci_relation_to_static_path.srv01" -> "aci_relation_to_domain.seg";
  "aci_subnet.gw" -> "aci_bridge_domain.seg";
  "aci_vrf.prod" -> "aci_tenant.prod";
```

Replace `aci_tenant.prod.id` with the string `"uni/tn-PROD"` and `aci_vrf.prod.name` with `"PROD-VRF"`: the values are identical and `validate` succeeds, but the edges to the VRF and to the tenant disappear. Terraform may then create the VRF, the tenant and the bridge domain at the same time, or delete the tenant first during a destroy.

| Situation | What to write |
| --- | --- |
| Child and parent in the same configuration | `parent_dn = aci_tenant.prod.id` |
| Relation by name | `vrf_name = aci_vrf.prod.name` |
| Object managed elsewhere | A data source, and its `id` |
| Real order without any value to reference | `depends_on` |

The static path is the last case. The EPG must have its domain before the binding can be valid, yet no attribute of the path mentions the domain: `depends_on` states it.

> **Exam trap.** `depends_on` is not the first answer to "ensure that the VRF is created before the bridge domain". A reference to the VRF gives the order **and** the value. Keep `depends_on` for dependencies that Terraform cannot see.

<!-- section: one-owner | objectives: 2.4.2 -->
## One place for each relation

The provider offers two ways to attach a domain, a static path or a contract to an EPG: separate resources, as above, or lists inside `aci_application_epg` (`relation_to_domains`, `relation_to_static_paths`, `relation_to_provided_contracts`). Choose one per relation. An inline list is the complete list: with `relation_to_domains = []` in the EPG and separate `aci_relation_to_domain` resources, one apply removes the relations and the next one recreates them, without end. To move a relation from a separate resource to the inline list, first run `terraform state rm` on the separate resource. Otherwise the plan destroys the relation that the EPG now declares.

Separate resources suit several teams or modules that add bindings to the same EPG. The inline list suits a single owner that wants manual additions removed.

For a class without a resource, `aci_rest_managed` takes a DN, a class and its properties, and it reads the object back, so drift is detected. The older `aci_rest` does not support import. Here, two spines become BGP route reflectors of the fabric:

```text
resource "aci_rest_managed" "rr" {
  for_each   = toset(["201", "202"])
  dn         = "uni/fabric/bgpInstP-default/rr/node-${each.key}"
  class_name = "bgpRRNodePEp"
  content = {
    id = each.key
  }
}
```

<!-- section: plan-changes | objectives: 2.4.2 -->
## Changes, replacement and import

An `aci` object is identified by its DN, and the DN contains the name. Changing `arp_flooding` is therefore an update in place (`~`), while renaming the VRF forces a replacement (shortened):

```text
  # aci_vrf.prod must be replaced
-/+ resource "aci_vrf" "prod" {
      ~ id                                        = "uni/tn-PROD/ctx-PROD-VRF" -> "uni/tn-PROD/ctx-PROD-VRF2"
      ~ name                                      = "PROD-VRF" -> "PROD-VRF2" # forces replacement
    }

Plan: 1 to add, 2 to change, 1 to destroy.
```

The two changes are the bridge domains, which must point to the new name: traffic stops during the operation. Use `name_alias` when only the displayed name matters. The DN of a subnet contains its IP address, so a new gateway is a replacement too. The DN of a child contains that of its parent: a new name for a bridge domain also replaces its subnets.

Protect tenants and VRFs with `lifecycle { prevent_destroy = true }`: a plan that would destroy them ends with an error. The protection is in the block, so it disappears if somebody removes the whole block from the code.

Fabrics usually exist before Terraform does. The import ID is the DN:

```text
import {
  to = aci_bridge_domain.legacy
  id = "uni/tn-PROD/BD-VLAN130-BD"
}

resource "aci_bridge_domain" "legacy" {
  parent_dn    = "uni/tn-PROD"
  name         = "VLAN130-BD"
  arp_flooding = "yes"
  relation_to_vrf = {
    vrf_name = "PROD-VRF"
  }
}
```

The plan ends with `Plan: 1 to import, 0 to add, 1 to change, 0 to destroy.` Here, the change is the annotation, from an empty value to `orchestrator:terraform`. Any other line marked `~` with two known values is a difference between your code and the fabric: correct the code before you apply. `terraform plan -generate-config-out=legacy.tf` writes a first version of the resource block when you have none (Terraform still calls this experimental, so review the file), and `terraform import aci_bridge_domain.legacy uni/tn-PROD/BD-VLAN130-BD` does the same import from the command line, without a preview.

> **Exam trap.** Forgetting the import does not cause an error by default. The plan shows `1 to add`, and because `allow_existing_on_create` is `true`, the apply **takes over** the existing object and overwrites the properties that you declared. A later `terraform destroy` then deletes this object. Set it to `false` and the plan stops with `Object Already Exists`, or the apply does if the DN isn't known during the plan.

<!-- section: nexus-dashboard | objectives: 2.4.2 -->
## Providers for Nexus Dashboard

| Requirement | Provider | Status in December 2026 |
| --- | --- | --- |
| Objects of one ACI fabric | `CiscoDevNet/aci` | Maintained |
| Schemas, templates and sites of the Orchestrator function | `CiscoDevNet/mso` | Maintained |
| NX-OS fabrics of the Fabric Controller function: fabric, inventory, VRF, network, interfaces | `CiscoDevNet/ndfc` | Version 0.x: pin the exact version and test |
| The same, for the former DCNM | `CiscoDevNet/dcnm` | No release since 2022: do not choose it for new work |
| The Nexus Dashboard platform | `CiscoDevNet/nd` | Developed on GitHub, not on the Registry |
| One NX-OS switch without controller | `CiscoDevNet/nxos` | Maintained |

The `ndfc` provider shows a dependency that ACI does not have. Its documentation gives the order: fabric, inventory, vPC pairs, then interfaces and VRFs, then port channels, with `depends_on` where no reference exists. Saving the intent and **deploying** it to the switches are also two steps, so check that the configuration includes the deployment. `ndfc_configuration_deploy` comes last and depends on everything it sends. It runs once, unless `always_execute` is `true`. For the Orchestrator function, `mso_schema_template_deploy_ndo` has the same role.

A gap in a provider is not a reason to configure managed switches behind the controller. Use the Ansible collection (`cisco.dcnm` for the Fabric Controller function, `cisco.nd` for the platform) or the REST API of Nexus Dashboard, and keep one tool as the owner of each object.

<!-- section: key-points -->
## Key points

- `CiscoDevNet/aci` authenticates with `password`, or with `private_key` and `cert_name`; signatures avoid the login limit. `insecure` defaults to `true`.
- `id` is the DN; most children use `parent_dn = <parent>.id`, written as a reference, while contracts and filters use `tenant_dn`.
- References create the order. A literal DN hides it; `depends_on` is for order without a value.
- Data sources read what another team owns.
- Do not mix inline relation lists and separate relation resources for the same relation.
- Renaming an object replaces it, because the name is part of the DN.
- Import by DN; without import, the provider silently adopts existing objects unless `allow_existing_on_create` is `false`.
- Orchestrator: `mso`. Fabric Controller function: `ndfc`, still in version 0.x. `dcnm` is dormant.
