In network-centric mode, Cisco ACI reproduces the network you already have: one VLAN becomes one bridge domain and one endpoint group (EPG). The fabric runs with ACI policy, but nobody has to know the applications yet. This is the ACI mode of DCNAUTO, because it is a regular mapping that code can generate from a list of VLANs. The chapter covers objective 1.2.1: the objects, their classes on the APIC, the bridge domain settings of a migration, and the contracts that decide whether two former VLANs can talk.

<!-- section: two-designs | objectives: 1.2.1 -->
## Network-centric and application-centric designs

Cisco's design guide defines the network-centric design by one rule: **1 bridge domain = 1 EPG = 1 VLAN**.

| | Network-centric | Application-centric |
| --- | --- | --- |
| An EPG represents | A former VLAN | An application tier or a security zone |
| EPGs per bridge domain | One | Several, or endpoint security groups (ESGs) across the VRF |
| Input needed | The VLAN, subnet and port lists | Knowledge of the application flows |
| Contracts at the start | Open: everything talks, as before | Specific, between tiers |
| Typical use | Migration of an NX-OS network, first step in ACI | Segmentation |

Both are ways to use the same objects, not a setting of the fabric. No parameter turns "network-centric mode" on, and one tenant can mix both designs. Many projects start network-centric, then split some EPGs later.

A network-centric bridge domain exists in two variants:

- **Layer 2 only**: ACI bridges, and the default gateway stays outside, on a firewall or on the old switches.
- **Layer 3**: the bridge domain holds the subnet, and ACI is the default gateway of the servers.

> **Exam trap.** Network-centric mode isn't NX-OS mode. The leaf still runs ACI software, the APIC still holds the configuration, and traffic between two EPGs still needs a permission. "The VLANs are the same" doesn't mean "the default behavior is the same".

<!-- section: object-map | objectives: 1.2.1 -->
## From NX-OS objects to ACI objects

| NX-OS | ACI object | Class | Distinguished name |
| --- | --- | --- | --- |
| (none: administrative boundary) | Tenant | `fvTenant` | `uni/tn-PROD` |
| `vrf context PROD` | VRF | `fvCtx` | `uni/tn-PROD/ctx-PROD` |
| `vlan 10`: the broadcast domain | Bridge domain | `fvBD` | `uni/tn-PROD/BD-V10_WEB` |
| `interface Vlan10`, `ip address` | Subnet of the bridge domain | `fvSubnet` | `.../BD-V10_WEB/subnet-[10.1.10.1/24]` |
| `vlan 10`: the group of ports | EPG, in an application profile | `fvAEPg`, `fvAp` | `uni/tn-PROD/ap-NETWORK/epg-V10_WEB` |
| `switchport trunk allowed vlan 10` | Static path of the EPG | `fvRsPathAtt` | Child of the EPG |
| `ip access-list` between VLANs | Contract, subject, filter | `vzBrCP`, `vzSubj`, `vzFilter` | `uni/tn-PROD/brc-PERMIT-ALL` |

On NX-OS, a VLAN does three jobs. In ACI, the bridge domain takes the broadcast domain, the EPG takes the security group, and the VLAN ID keeps only the third: it is the **encapsulation** on a port, the tag that places a frame in its EPG. Between leaf switches, traffic travels in VXLAN.

Relations are objects too, with a name in `Rs`. `fvRsCtx` links a bridge domain to its VRF, `fvRsBd` an EPG to its bridge domain, `fvRsDomAtt` an EPG to a domain, `fvRsProv` and `fvRsCons` an EPG to a contract. In a payload, a missing relation is the usual reason for an object that is created and does nothing.

<!-- section: tenant-vrf | objectives: 1.2.1 -->
## Tenant and VRF

A **tenant** is an administrative container. Network-centric projects often use one user tenant for the whole former network. The tenant `common` is special: its objects can be used by the other tenants, and when a name isn't found in the current tenant, ACI looks for it in `common`. A local object therefore hides an object of `common` with the same name, such as a filter called `default`.

A **VRF** is a routing table and an address space. Points to remember:

- Every bridge domain must be linked to a VRF, **even a pure Layer 2 one**, because the object model requires it.
- Keep the VRFs of the source network: one VRF in, one VRF out. Two bridge domains of the same VRF can be routed to each other without any routing protocol.
- The property `pcEnfPref` says whether contracts apply in the VRF. Its default is `enforced`. The same property on an EPG (`fvAEPg`) has another meaning: `enforced` isolates the endpoints of the EPG from each other.

An application profile (`fvAp`) is only a folder for EPGs. In this design, one profile such as `NETWORK` holds all of them.

<!-- section: bridge-domain-settings | objectives: 1.2.1 -->
## Bridge domain settings for a migration

The defaults of a bridge domain suit a fabric that knows its endpoints. During a migration, hosts still live behind external switches and ACI may not have learned them. The design guide recommends flooding, so that unknown hosts are still reached:

| Property | API attribute | Default | Layer 2 phase | Gateway moved to ACI |
| --- | --- | --- | --- | --- |
| L2 unknown unicast | `unkMacUcastAct` | `proxy` | `flood` | `flood` while external switches remain |
| ARP flooding | `arpFlood` | `no` | `yes` | `yes` |
| Clear remote MAC entries | `epClear` | `no` | `yes` | `yes` |
| Unicast routing | `unicastRoute` | `yes` | `no` | `yes` |
| Subnet | `fvSubnet` | None | None | The gateway address |

With `proxy` (hardware proxy), a leaf sends a frame for an unknown MAC address to the spine, which drops it if it doesn't know the address either. A silent host behind the old switches then disappears. `flood` behaves like a classic VLAN. The ARP flooding option applies only if unicast routing is enabled on the bridge domain: without routing, ACI floods ARP requests whatever its value.

The usual order is:

1. Create the VRF, the bridge domains and the EPGs, in Layer 2.
2. Connect the fabric to the old network, preferably with one vPC that carries the VLANs. Each VLAN is a static path of its own EPG.
3. Move the servers.
4. Move the gateway: remove the interface VLAN from the old switches, add the subnet and enable unicast routing on the bridge domain.
5. When no external switch remains in the bridge domain, hardware proxy becomes possible.

Because one bridge domain matches exactly one external VLAN, the design doesn't merge two outside Layer 2 domains, which lowers the risk of a loop.

> **Exam trap.** A subnet on the bridge domain isn't enough to route: `unicastRoute` must be `yes` too. In the other direction, unicast routing left enabled "for later" also enables IP address learning, while the gateway is still elsewhere.

<!-- section: epg-vlan | objectives: 1.2.1 -->
## EPGs and their VLANs

An EPG reaches a port when the tenant side and the access side meet:

1. The EPG is linked to a physical domain (`fvRsDomAtt`, target `uni/phys-LEGACY`).
2. The domain uses a VLAN pool that contains the VLAN.
3. The attachable access entity profile (AAEP) of the port contains this domain.
4. A binding names the port and the VLAN: a static path (`fvRsPathAtt`), a static leaf, or an EPG attached to the AAEP.

The `mode` of a static path has three values: `regular` (tagged, the default), `native` (802.1P) and `untagged`. The binding uses the same VLAN number as the old network, so the servers change nothing.

If the EPG has no domain, or if the VLAN is missing from the pool, the APIC still accepts the static path and raises a **fault** on the EPG. A script must therefore read the faults after a push; the HTTP code isn't enough.

<!-- section: contracts | objectives: 1.2.1 -->
## Contracts: open first, then tighten

On the old network, two VLANs of one VRF exchanged traffic freely once they had a gateway. In an enforced VRF, unicast traffic between two EPGs is dropped until a contract permits it. Inside one EPG, traffic is allowed. Three methods restore the former behavior:

| Method | Configuration | Scope | What you can do later |
| --- | --- | --- | --- |
| Unenforced VRF | `pcEnfPref` = `unenforced` on `fvCtx` | All EPGs of the VRF | Little: contract features don't apply in this VRF, so filtering means changing the whole VRF |
| Preferred group | Enable it on the VRF, then include each EPG (`prefGrMemb` = `include`) | The included EPGs | Take an EPG out of the group and give it contracts |
| vzAny | The VRF's EPG collection provides **and** consumes a permit-all contract | All EPGs of the VRF, present and future | Add specific EPG-to-EPG contracts or a redirection to a firewall |

The design guide finds the last two more flexible. With vzAny, more specific rules win over the general one, so you can add an allow list and then a deny for one pair of EPGs without touching the others. vzAny also uses few entries in the policy TCAM.

To leave an unenforced VRF without an interruption, prepare the permit-all contract on vzAny first, set the VRF to `enforced`, check the traffic, then add the specific contracts.

The vocabulary of a contract:

- The **provider** offers the service (the server side), the **consumer** opens the connection.
- A contract contains **subjects**, which refer to **filters**. The filter `default` of the tenant `common` matches all traffic.
- By default, a subject applies in both directions and reverses the ports for the replies.
- The **scope** is the VRF by default (API value `context`).

Traffic that leaves the fabric follows the same logic. An external EPG on an L3Out represents outside prefixes, and it needs a contract with the EPGs. vzAny includes the external EPGs of the VRF.

> **Exam trap.** ARP resolves but ping fails between two EPGs of one VRF: this is the signature of a missing contract. Contracts filter unicast traffic between EPGs, and ARP is permitted implicitly. Check the contract before the subnet or the VLAN.

<!-- section: payload | objectives: 1.2.1 -->
## The whole model in one payload

This body creates one former VLAN, with its gateway, in an open VRF. It is sent with `POST` to `/api/mo/uni.json`:

```json
{"fvTenant": {"attributes": {"name": "PROD"}, "children": [
  {"fvCtx": {"attributes": {"name": "PROD", "pcEnfPref": "enforced"}, "children": [
    {"vzAny": {"attributes": {}, "children": [
      {"vzRsAnyToProv": {"attributes": {"tnVzBrCPName": "PERMIT-ALL"}}},
      {"vzRsAnyToCons": {"attributes": {"tnVzBrCPName": "PERMIT-ALL"}}}]}}]}},
  {"vzBrCP": {"attributes": {"name": "PERMIT-ALL", "scope": "context"}, "children": [
    {"vzSubj": {"attributes": {"name": "ANY"}, "children": [
      {"vzRsSubjFiltAtt": {"attributes": {"tnVzFilterName": "default"}}}]}}]}},
  {"fvBD": {"attributes": {"name": "V10_WEB", "unicastRoute": "yes",
      "unkMacUcastAct": "flood", "arpFlood": "yes", "epClear": "yes"}, "children": [
    {"fvRsCtx": {"attributes": {"tnFvCtxName": "PROD"}}},
    {"fvSubnet": {"attributes": {"ip": "10.1.10.1/24", "scope": "private"}}}]}},
  {"fvAp": {"attributes": {"name": "NETWORK"}, "children": [
    {"fvAEPg": {"attributes": {"name": "V10_WEB"}, "children": [
      {"fvRsBd": {"attributes": {"tnFvBDName": "V10_WEB"}}},
      {"fvRsDomAtt": {"attributes": {"tDn": "uni/phys-LEGACY"}}}]}}]}}]}}
```

Read it from the relations. The EPG points to the bridge domain, the bridge domain points to the VRF, and the VRF opens traffic through vzAny. Only the last block and the `fvBD` block change from one VLAN to the next, so a loop on a table (VLAN, name, gateway, ports) generates the rest. That is what the playbooks of chapter 24 and the Terraform files of chapter 26 do. To check the result, read the objects back:

```text
GET /api/mo/uni/tn-PROD.json?query-target=subtree&target-subtree-class=fvBD,fvAEPg,faultInst
```

> **Exam tip.** To find the error in a payload or a playbook, follow the chain port, EPG, bridge domain, VRF, contract. The missing link gives the symptom: no domain, a fault; no bridge domain relation, no forwarding; no contract, no traffic between EPGs.

<!-- section: key-points -->
## Key points

- Network-centric: 1 bridge domain = 1 EPG = 1 VLAN. It is a design, not a fabric setting, and it can coexist with an application-centric design.
- The VLAN ID becomes a port encapsulation. The bridge domain holds the broadcast domain and the subnet; the EPG is the security group.
- Every bridge domain needs a VRF, even in Layer 2 only.
- Migration settings: unknown unicast `flood`, ARP flooding, clear remote MAC entries. The gateway in ACI needs a subnet and unicast routing.
- An enforced VRF drops unicast between EPGs without a contract. Open it with vzAny or a preferred group, and keep the unenforced VRF for cases where no filtering is planned.
- Provider and consumer, subject, filter: the scope is the VRF by default.
- A binding needs a domain, a VLAN pool and an AAEP. The APIC accepts an incomplete binding and raises a fault.
