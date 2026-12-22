In ACI, two endpoint groups cannot exchange unicast traffic until a policy allows it. That policy is the contract. This chapter covers DCACI objective 1.6.6 (contracts, filters, vzAny, preferred group) through four checks: which EPG provides and which consumes, what the filter matches in each direction, how far the scope reaches, and which rule wins. L3Out contracts are in chapter 34, service graphs in chapter 43.

<!-- section: allow-list-model | objectives: 1.6.6 -->
## The allow-list model

With a VRF in its default **Enforced** mode, unicast between two EPGs is dropped unless a contract permits it. Inside an EPG, everything is permitted. Some traffic passes without any contract:

- broadcast, unknown unicast and multicast, which contracts do not filter;
- protocols the fabric needs, permitted implicitly: ARP, DHCP, OSPF, EIGRP, PIM, IGMP, IPv6 neighbor discovery, ICMP to the ACI switches, and traffic sourced by the switches.

Contract rules are enforced on **leaf** switches, never on spines. They are stateless: return traffic needs its own rule.

> **Exam trap.** A successful ARP exchange proves nothing about the contract. ARP is permitted implicitly, so an endpoint can resolve its neighbor and still have every ping dropped.

<!-- section: contract-objects | objectives: 1.6.6 -->
## Contract, subject, filter, entry

| Object | Class | Role |
| --- | --- | --- |
| Contract | `vzBrCP` | Named policy with a **scope**; what EPGs provide and consume |
| Subject | `vzSubj` | Groups filters and sets how they apply: both directions, reverse ports, action, service graph, QoS |
| Filter | `vzFilter` | Reusable set of entries, separate from the contract |
| Entry | `vzEntry` | EtherType, IP protocol, source and destination ports, TCP flags, Stateful |

A subject references its filters through `vzRsSubjFiltAtt`. The EPG is linked to the contract as **provider** (`fvRsProv`) or **consumer** (`fvRsCons`). One EPG can provide and consume many contracts.

- The **provider** offers the service: the server side, whose port is the destination port of the filter.
- The **consumer** starts the connection: the client side.

The order in the GUI is filter first (**Tenants > tenant > Contracts > Filters**), then the contract with its subject (**Contracts > Standard**), then the association under the **Contracts** folder of each EPG. The filter and the contract in JSON, posted to `/api/mo/uni.json`:

```json
{
  "fvTenant": {
    "attributes": { "name": "ExampleCorp" },
    "children": [
      { "vzFilter": { "attributes": { "name": "https" }, "children": [
          { "vzEntry": { "attributes": { "name": "tcp443", "etherT": "ip",
              "prot": "tcp", "dFromPort": "443", "dToPort": "443" } } } ] } },
      { "vzBrCP": { "attributes": { "name": "Web_Access", "scope": "context" }, "children": [
          { "vzSubj": { "attributes": { "name": "https", "revFltPorts": "yes" }, "children": [
              { "vzRsSubjFiltAtt": { "attributes": { "tnVzFilterName": "https" } } } ] } } ] } }
    ]
  }
}
```

<!-- section: direction | objectives: 1.6.6 -->
## Direction: both directions and reverse filter ports

Two subject options decide which rules are created. Both are **on** by default. Take a filter with destination port 443:

| Apply Both Directions | Reverse Filter Ports | Consumer to provider | Provider to consumer |
| --- | --- | --- | --- |
| On | On | Destination port 443 | **Source** port 443: replies pass |
| On | Off | Destination port 443 | **Destination** port 443: replies do not match |
| Off | Not available | The filters chosen for this direction | The filters chosen separately for this direction |

With the defaults, one filter is enough for a client-server flow. With Apply Both Directions cleared, add a filter for the return traffic.

The defaults permit replies; they do not check that a session exists. The **Stateful** option of a TCP entry, off by default, tightens this: provider-to-consumer packets are then permitted only with the ACK flag set. It is not a stateful firewall.

> **Exam trap.** "Apply Both Directions" does not mean that both EPGs can start connections. With reverse ports on, the consumer reaches port 443 of the provider, not the other way round.

<!-- section: actions-options | objectives: 1.6.6 -->
## Actions, directives, labels and QoS

The action is set per filter in the subject.

| Option | Use | Watch for |
| --- | --- | --- |
| Permit | Default | – |
| Deny | An exception inside a wider permission, such as a vzAny permit | At the default level, it wins over a permit for the same pair. Highest, Medium and Lowest place it at the level of EPG-to-EPG, vzAny-to-EPG and vzAny-to-vzAny rules |
| Directive Log | Logs the matching packets | Rate limited |
| Directive Enable Policy Compression | Shares TCAM entries between identical rules | Permit only; per-rule statistics are lost |

A **taboo** contract (`vzTaboo`) is the older deny tool: it denies traffic toward the EPG that provides it.

**Labels** restrict which providers and consumers of one contract, or which subjects, match each other. The default rule is "at least one label in common". A QoS class can be set at several levels; the subject wins over the contract, which wins over the EPG.

<!-- section: scope | objectives: 1.6.6 -->
## Contract scope

The scope says where a consumer and a provider of the **same contract** must be for the contract to join them.

| Scope | Provider and consumer must share | API value |
| --- | --- | --- |
| Application Profile | The application profile | `application-profile` |
| VRF (default) | The VRF | `context` |
| Tenant | The tenant; VRFs may differ | `tenant` |
| Global | Nothing: any tenant, any VRF | `global` |

Example: application profiles `Store1` and `Store2` share a VRF; each has EPGs `Web` and `App` joined by contract `C_App`. With scope VRF, `Web` of `Store1` can reach `App` of `Store2`. With scope Application Profile, each store reaches only its own `App`.

Sharing traps:

- A contract defined in `common` with scope **Global** and used by several tenants opens those tenants to one another. If tenants only reuse it separately, use the scope Tenant or VRF.
- A contract created in a user tenant is invisible to other tenants. It must be **exported**; the consumer tenant then sees a contract interface (`vzCPIf`), which its EPG consumes.

Scope is necessary between two VRFs, but not sufficient: the subnets must also be leaked. For EPGs, that means Shared between VRFs on the consumer's bridge domain subnet, and a shared subnet under the provider EPG with No Default SVI Gateway.

> **Exam tip.** The default scope, VRF, never crosses a VRF boundary, even inside one tenant. Check it first when an inter-VRF contract does nothing.

<!-- section: vzany | objectives: 1.6.6 -->
## vzAny: one relation for the whole VRF

vzAny represents all EPGs, all endpoint security groups and all external EPGs of a VRF, present and future. It is configured under **Tenants > tenant > Networking > VRFs > VRF > EPG Collection for VRF**, with provided and consumed contracts like an EPG.

| Configuration | Result |
| --- | --- |
| vzAny consumes, one EPG provides | A shared service (DNS, backup) open to the whole VRF with one relation |
| vzAny provides, one EPG consumes | A monitoring server reaches every EPG |
| vzAny provides and consumes the same contract | Every EPG to every EPG, limited to the filter |

The benefit is TCAM: one rule with a wildcard replaces a rule per EPG pair. Limits to know:

- vzAny can **consume** an inter-VRF contract but cannot **provide** one.
- Do not combine vzAny with the scope Application Profile. A vzAny-to-EPG contract is expanded into individual rules, which cancels the TCAM saving, and a vzAny-to-vzAny contract is not implemented with this scope.
- It includes the external EPGs of L3Outs, so an open vzAny contract also opens the VRF to the outside prefixes they classify.

<!-- section: preferred-group | objectives: 1.6.6 -->
## Preferred group

A preferred group is a set of EPGs in a VRF that communicate freely without contracts. There is **one per VRF**. It takes two settings: enable the group on the VRF (Disabled by default), then set **Preferred Group Member** to Include on each EPG (Exclude by default). The VRF must stay Enforced.

| Traffic | Contract needed? |
| --- | --- |
| Member to member | No |
| Any traffic with an excluded EPG | Yes |

An external EPG that classifies `0.0.0.0/0` cannot be a member; Cisco's workaround is to classify `0.0.0.0/1` and `128.0.0.0/1`. The group is not a TCAM saving in itself: ACI programs one permit for the whole VRF, and then deny rules to and from **each excluded** EPG. A vzAny-to-vzAny contract with a specific filter still wins over these denies; with the `default` filter, it comes after them.

Three ways to open a VRF:

| | Unenforced VRF | Preferred group | vzAny with permit-all |
| --- | --- | --- | --- |
| Who is open | Everyone | Included EPGs only | Everyone |
| Contracts still useful | No | Yes, for excluded EPGs | Yes, more specific rules and denies win |

> **Exam trap.** Enabling the preferred group on the VRF alone changes nothing: each EPG is excluded until it is included explicitly.

<!-- section: intra-epg-inheritance | objectives: 1.6.6 -->
## Intra-EPG contracts and inheritance

| Need | Tool |
| --- | --- |
| Block all traffic between endpoints of one EPG | Intra EPG Isolation set to Enforced |
| Allow only some protocols inside an EPG | Intra-EPG contract: the filter is permitted, the rest is implicitly denied |
| Give a new EPG the same contracts as an existing one | Contract inheritance: the existing EPG becomes the **EPG Contract Master** |

Inheritance works inside a tenant, between EPGs of the same type, and over a single level: a master cannot itself inherit for others. It saves configuration, not TCAM. Contracts on vzAny and taboo contracts are not inherited.

<!-- section: priority | objectives: 1.6.6 -->
## Which rule wins

Each rule has a priority; the **lower** number wins. The main levels, from first to last:

| Priority | Rule |
| --- | --- |
| 1 to 3 | Intra-EPG contract, intra-EPG isolation, default intra-EPG permit |
| 5 | Taboo |
| 7 | EPG to EPG, with a specific filter |
| 9 | EPG to EPG, with the `default` (permit-all) filter |
| 13, 14 | EPG to vzAny, vzAny to EPG, with a specific filter |
| 17 | vzAny to vzAny, with a specific filter |
| 18 to 20 | Preferred group denies, then its permit |
| 21 | vzAny to vzAny with the `default` filter; implicit deny |

At equal priority, **deny wins over permit**, and redirect wins over permit for the same filter. So a VRF opened by vzAny can still contain a deny between two EPGs.

<!-- section: zoning-rules | objectives: 1.6.6 -->
## Reading the rules on a leaf

EPGs are compared by class ID (pcTag). The source class travels in the VXLAN header, so the policy is applied at the ingress leaf when the destination class is known there, and otherwise at the egress leaf. In this output, 32775 is the consumer `Web`, 32774 the provider `App`, and `Contract1` permits SSH:

```text
Leaf101# show zoning-rule scope 2850817
+---------+--------+--------+----------+----------------+---------+---------+-------------------+----------+----------------------+
| Rule ID | SrcEPG | DstEPG | FilterID |      Dir       |  operSt |  Scope  |        Name       |  Action  |       Priority       |
+---------+--------+--------+----------+----------------+---------+---------+-------------------+----------+----------------------+
|   4250  |   0    |   0    | implicit |    uni-dir     | enabled | 2850817 |                   | deny,log |   any_any_any(21)    |
|   4208  |   0    |   0    | implarp  |    uni-dir     | enabled | 2850817 |                   |  permit  |  any_any_filter(17)  |
|   4247  | 32775  | 32774  |    67    |     bi-dir     | enabled | 2850817 | tenant1:Contract1 |  permit  |    fully_qual(7)     |
|   4246  | 32774  | 32775  |    68    | uni-dir-ignore | enabled | 2850817 | tenant1:Contract1 |  permit  |    fully_qual(7)     |
+---------+--------+--------+----------+----------------+---------+---------+-------------------+----------+----------------------+
```

- The scope is the VRF; class 0 means any EPG of that VRF.
- 4247 and 4246 are the two directions of the contract; `show zoning-filter filter 67` shows the ports.
- 4208 is the implicit ARP permit, 4250 the implicit deny.

No line with the two class IDs means that no contract joins these EPGs on this leaf. The IDs are listed under the tenant, in **Operational > Resource IDs > EPGs**.

<!-- section: key-points -->
## Key points

- Enforced VRF: unicast between EPGs needs a contract; ARP, BUM and some control protocols do not.
- The provider owns the service port, the consumer opens the connection.
- Apply Both Directions and Reverse Filter Ports are on by default; without the reverse option, replies do not match.
- Scope is VRF by default; Tenant or Global is needed between VRFs, and Global in `common` can join tenants.
- vzAny covers all EPGs, ESGs and external EPGs of the VRF, saves TCAM, and can consume but not provide inter-VRF contracts.
- One preferred group per VRF: enable it on the VRF, then include each EPG. Excluded EPGs still need contracts.
- Lower priority number wins; specific beats vzAny; at equal priority, deny wins.
- Verify on the leaf with `show zoning-rule scope <VRF scope>` and class IDs.
