Everything a workload uses in ACI lives under a tenant: the VRF that routes it, the bridge domain that carries its gateway, the application profile that groups it with its peers, and the contracts that let it talk. Access policies (chapter 13) prepare the ports; the tenant says what runs on them. This chapter covers DCACI objectives 1.6.1 (tenant), 1.6.2 (application profile) and 1.6.3 (VRF): what each object contains, which tenants exist from day one, how APIC resolves a name that is not in the current tenant, and which VRF settings change policy enforcement.

<!-- section: tenant-object-tree | objectives: 1.6.1, 1.6.2, 1.6.3 -->
## The tenant part of the object tree

A tenant (`fvTenant`) is a logical container for policies. It is a unit of isolation from a **policy and administration** point of view; it is not itself a private network. Address isolation comes from the VRFs inside it.

| Object | Class | Parent | Points to |
| --- | --- | --- | --- |
| Tenant | `fvTenant` | `uni` | Security domains, for role-based access |
| VRF | `fvCtx` | Tenant | Nothing below it: bridge domains point to it |
| Bridge domain | `fvBD` | Tenant | One VRF |
| Subnet | `fvSubnet` | Bridge domain (or EPG in special cases) | – |
| Application profile | `fvAp` | Tenant | – |
| Application EPG | `fvAEPg` | Application profile | One bridge domain, contracts, domains |
| Endpoint security group | `fvESg` | Application profile | One VRF, contracts |
| Contract, filter | `vzBrCP`, `vzFilter` | Tenant | A contract subject points to filters |
| Outside networks | `l3extOut`, `l2extOut` | Tenant | A VRF (L3Out), a bridge domain (L2Out) |

Two shapes coexist in this table. **Containment** gives the distinguished name: the EPG `web` of application profile `Store` in tenant `ExampleCorp` is `uni/tn-ExampleCorp/ap-Store/epg-web`. **Relations** give the forwarding design: the EPG points to a bridge domain, which points to a VRF. The application profile is in the first chain and absent from the second.

> **Exam trap.** "The EPG belongs to the application profile, the application profile belongs to the VRF" is wrong. An application profile has no relation to a VRF. An EPG reaches its VRF only through its bridge domain.

<!-- section: tenant-types | objectives: 1.6.1 -->
## The four kinds of tenants

| Tenant | Created by | Purpose |
| --- | --- | --- |
| User tenants | The administrator | Applications, databases, a customer, a business unit, an environment |
| `common` | The system | Policies and services shared by all tenants: firewalls, load balancers, intrusion detection, shared VRFs or L3Outs |
| `infra` | The system | Infrastructure: the fabric VXLAN overlay, and the policies that govern it |
| `mgmt` | The system | In-band and out-of-band access to the fabric nodes |

How many user tenants to create is a design decision: one per customer, per department or per environment, or a single one.

A tenant is created from **Tenants > Add Tenant**, with a name and optional security domains. A security domain is a tag on a subtree of the object model. A user whose role applies to that domain sees the tenants carrying the tag; objects inside a tenant cannot be tagged separately, so the tenant is the smallest unit of delegation by security domain.

> **Exam tip.** Keywords: "shared services for every tenant" is `common`, "VXLAN overlay" is `infra`, "in-band or out-of-band contract" is `mgmt`.

<!-- section: name-resolution | objectives: 1.6.1 -->
## Name resolution and the common tenant

Most relations between tenant objects store a **name**, not a full path: a bridge domain stores the VRF name, an EPG stores the bridge domain name. APIC resolves the name in a fixed order:

1. An object with that name in the current tenant.
2. An object with that name in tenant `common`.
3. For most policies, the object named `default` in the current tenant, then `default` in `common`.

Step 3 does **not** apply to bridge domains, VRFs and contracts: for these, a name that is found neither locally nor in `common` stays unresolved.

| Situation | Result |
| --- | --- |
| The VRF name exists only in `common` | The bridge domain uses the VRF in `common` |
| The same VRF name exists in both tenants | The local VRF wins |
| The local VRF is deleted, its homonym in `common` stays | The bridge domain now resolves to the VRF in `common` |
| The name exists nowhere | A fault is raised, and the policy stays incomplete |
| A bridge domain is created with no VRF at all | APIC associates it with the `default` VRF of `common`; whether it then bridges or routes depends on the Connectivity Instrumentation Policy of `common` |

A tenant never resolves a name in **another user tenant**. For a contract to be used by a second tenant, it is either created in `common` or exported (chapter 16).

Two naming consequences follow. Give objects of `common` names that no user tenant reuses. And plan names before deployment, because an object cannot be renamed: it must be deleted and created again, and only its alias can be changed. Cisco also advises against hyphens in names, since the DN already uses one after each class prefix (`epg-web`).

> **Exam trap.** Deleting a VRF in a user tenant does not always break its bridge domains visibly. If `common` holds a VRF of the same name, they are resolved there and the workloads change routing domain.

<!-- section: application-profile | objectives: 1.6.2 -->
## Application profiles

An application profile (`fvAp`) groups EPGs, and endpoint security groups (chapter 17), that are logically related. Cisco's typical example is a three-tier application: a web EPG, an application EPG and a database EPG in one profile, linked by contracts. The grouping principle is free: by application, function, data center zone such as a DMZ, or any other.

What the profile does and does not do:

| The application profile… | Yes or no |
| --- | --- |
| Is a mandatory parent of an application EPG or an ESG | Yes |
| Appears in the DN of its EPGs | Yes, so an EPG cannot be moved to another profile without being recreated |
| Can hold EPGs from different bridge domains | Yes |
| Lets its EPGs communicate because they are in the same profile | No, contracts are still required |
| Carries a VLAN, a subnet or a VRF association | No |
| Limits a contract | Only when the contract scope is **Application Profile** |

The last line is the one functional effect. When the same contract is provided and consumed in two profiles, the scope Application Profile keeps each application separate, while the default scope, VRF, lets the consumers of one profile reach the providers of the other (chapter 16).

Profiles are created under **Tenants > tenant > Application Profiles**.

> **Exam trap.** Two EPGs in the same application profile and in the same bridge domain still cannot exchange unicast traffic without a contract or an equivalent (preferred group, vzAny, same ESG, unenforced VRF).

<!-- section: vrf-role | objectives: 1.6.3 -->
## What a VRF is

A VRF (`fvCtx`) is a unique Layer 3 forwarding domain and the application policy domain of its endpoints. The object model and older screens also call it a **context** or a **private network**; the terms are equivalent.

- IP addresses must be unique inside a VRF. Two VRFs can use overlapping addresses, even in the same tenant.
- A tenant can contain several VRFs, and a VRF can be used by several bridge domains. A bridge domain references exactly one VRF.
- A bridge domain needs a VRF even when it is purely Layer 2, because the object model requires the relation.
- Each VRF receives a VXLAN network identifier (VNID). Routed traffic between leaf switches carries the VRF VNID; bridged traffic carries the bridge domain VNID.
- The VRF is also the default scope of a contract, and the implicit deny is programmed per VRF.

On a leaf, the VRF appears under the name `tenant:VRF`. The routing table shows the bridge domain subnets as pervasive routes that point to the spine proxy, and the gateway address as a local route:

```text
Leaf101# show ip route vrf ExampleCorp:Prod
<snip>
192.168.1.0/24, ubest/mbest: 1/0, attached, direct, pervasive
    *via 10.0.16.66%overlay-1, [1/0], 00:11:30, static, tag 4294967294
192.168.1.254/32, ubest/mbest: 1/0, attached, pervasive
    *via 192.168.1.254, vlan93, [0/0], 00:11:30, local, local
```

<!-- section: vrf-policy-settings | objectives: 1.6.3 -->
## VRF settings that change policy

VRFs are configured under **Tenants > tenant > Networking > VRFs**.

| Setting | Default | Effect |
| --- | --- | --- |
| Policy Control Enforcement Preference | Enforced | Contracts are required between EPGs. **Unenforced** permits everything inside the VRF, whatever contracts exist |
| Policy Control Enforcement Direction | Ingress | Where the policy between an internal EPG and an external EPG (L3Out) is applied |
| Preferred group | Disabled | Allows the EPGs marked as members to communicate without contracts (chapter 16) |
| BD Enforcement Status | Off | When on, an endpoint can ping only the gateways of its own bridge domain, not those of other bridge domains |
| IP data-plane learning | Enabled | Whether leaves learn IP addresses from data traffic, not only from ARP and ND (chapter 21) |

**Unenforced** is a permit-only mode. Contract features that need a rule do not work in it: no deny, no quality of service by contract, no redirection to a firewall by a service graph.

**Enforcement direction** concerns only the traffic between endpoints and an L3Out. EPG-to-EPG traffic is not affected.

| | Ingress (default) | Egress |
| --- | --- | --- |
| Where the filter applies | Leaf of the internal endpoint | Border leaf can also enforce |
| Border leaf policy TCAM | Saved: rules are spread over the compute leaves | Concentrated on the border leaves |
| Where external prefixes are programmed for classification | On the compute leaves too | On the border leaves only |
| Needed by | IP-based microsegmentation EPG, direct server return, GOLF | Quality of service on the L3Out set by contract, Cisco SD-Access integration |

> **Exam trap.** Changing the enforcement direction does not open or close traffic; it moves the place where the same contract is applied. The setting that removes the need for contracts is the enforcement **preference**.

<!-- section: sharing-designs | objectives: 1.6.1, 1.6.3 -->
## Where to put the VRF: user tenant or common

| Design | What user tenants hold | Consequence |
| --- | --- | --- |
| VRF, bridge domains and EPGs in the user tenant | Everything | Full isolation, overlapping addresses possible, one L3Out per VRF unless routes are shared |
| VRF and L3Out in `common`; bridge domains, subnets and EPGs in user tenants | Bridge domains, subnets, EPGs, usually contracts | One shared exit; each tenant sees only its own bridge domains and subnets. No overlapping addresses, since the VRF is shared |
| VRF, L3Out **and** bridge domains in `common`; EPGs in user tenants | EPGs only | Network team keeps all of the addressing; every bridge domain and subnet is visible to all tenants. No overlapping addresses |

A VRF in `common` does not open the tenants to each other: contracts still apply. But the contract scope "VRF" now covers several tenants.

A minimal tenant can be created in one REST call, posted to `/api/mo/uni.json`. The bridge domain names its VRF, and nothing links the application profile to it:

```json
{
  "fvTenant": {
    "attributes": { "name": "ExampleCorp" },
    "children": [
      { "fvCtx": { "attributes": { "name": "Prod", "pcEnfPref": "enforced" } } },
      { "fvBD": {
          "attributes": { "name": "BD_Web" },
          "children": [
            { "fvRsCtx": { "attributes": { "tnFvCtxName": "Prod" } } }
          ] } },
      { "fvAp": { "attributes": { "name": "Store" } } }
    ]
  }
}
```

<!-- section: key-points -->
## Key points

- A tenant isolates policy and administration; a VRF isolates addresses and routing. Address overlap needs separate VRFs, not separate tenants.
- System tenants: `common` for shared services, `infra` for the VXLAN overlay, `mgmt` for in-band and out-of-band access.
- Names resolve in the current tenant, then in `common`. Bridge domains, VRFs and contracts do not fall back to an object called `default`.
- A bridge domain created without a VRF goes to the `default` VRF of `common`.
- An application profile only groups EPGs and ESGs. It gives no connectivity, holds no VRF, and matters to contracts only with the scope Application Profile.
- A VRF is also called context or private network; every bridge domain references exactly one, and a leaf shows it as `tenant:VRF`.
- Enforcement preference: Enforced by default; Unenforced permits all and disables contract features.
- Enforcement direction: Ingress by default; it affects only EPG-to-L3Out traffic and saves border leaf TCAM.
