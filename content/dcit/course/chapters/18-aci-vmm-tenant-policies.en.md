A virtual machine that cannot reach its neighbor may be missing a VLAN on the leaf, an EPG in the right domain, or a contract. The three look the same from the guest. Access policies from VLAN pool to port are in chapter 17, endpoint learning in chapter 19, external EPGs in chapter 110.

<!-- section: order-of-checks | objectives: 1.4.3, 1.4.4 -->
## Four links, in order

Four links must hold. Check them in this order: each one depends on the previous one.

| Link | Normal state | First proof |
| --- | --- | --- |
| 1. APIC to vCenter | Controller online, recent inventory sync | `show vmware domain name` with the domain and `vcenter` |
| 2. Host to leaf | The APIC knows which leaf port each ESXi host uses | "Managed Hosts" in the same output |
| 3. EPG on the leaf port | The VLAN of the port group is active on the host-facing port | `show vlan encap-id` on the leaf |
| 4. Contract | A permit rule for the two class IDs | `show zoning-rule`, then the deny log |

ARP is permitted implicitly, so a missing contract never breaks ARP for the gateway. A VM that cannot resolve its gateway has a problem at links 1 to 3. A VM that resolves it but cannot reach another EPG points to link 4 or to routing.

<!-- section: vcenter-connection | objectives: 1.4.3 -->
## The APIC and vCenter

One APIC, the **leader** of the VMM domain, sends the configuration to vCenter and collects the inventory, so every connection test starts there. A full inventory sync runs every 24 hours and can be started by hand.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Controller offline, F0130 | Ping from the leader fails, or `nslookup` fails when vCenter was entered by name | Management route or DNS | Correct the out-of-band or in-band route, or DNS |
| Controller offline, F0130 | Ping works, `curl -v -k` to the HTTPS address does not connect | TCP 443 blocked between APIC and vCenter | Open the port on the firewall |
| Credential fault, or a VDS without its port groups | TCP 443 answers | Wrong password or too few privileges | Try the same operation in vCenter with this account |
| ESXi hosts cannot join the new VDS | The VDS version is higher than the hosts support | The default option creates the VDS at the vCenter version | Select a VDS version that all hosts support |
| F0133, unsupported remote operation | A port group or VDS setting was changed in vCenter | The APIC owns these objects | Undo the change in vCenter, then trigger a sync |
| F2842, vNIC operational issues | The APIC finds no EPG for the vNIC | No valid port group | Assign one to the vNIC |

<!-- section: host-discovery | objectives: 1.4.3 -->
## The host, the leaf port and the VLAN

The leaf and the host exchange LLDP or CDP. The host reports its neighbor to vCenter, where the APIC reads it. With resolution immediacy Immediate or On Demand, the VLAN is programmed only on ports with a known adjacency. On Demand also waits for a VM in the port group. Pre-provision needs neither.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| VMs of one host have no gateway, fault F606391 | Host absent from `show lldp neighbors`, VLAN absent from its port | Different protocols at each end, or LLDP disabled on one side | Same protocol on the leaf policy and the vSwitch policy |
| Same | Leaf settings good, but ESXi shows no neighbor for the adapter | The network adapter consumes the LLDP frames | Disable LLDP on the adapter |
| Hosts behind a blade switch are not located | The intermediate switch had its management address changed | The APIC keeps the old address | Trigger an inventory sync |
| Hosts located, VLAN active on the leaf, VMs still isolated | The VLAN is missing on the intermediate switch | The APIC does not program third-party switches | Create and trunk the VLAN there |
| Hosts lose management after moving it to the VDS | The EPG of the VMkernel port uses On Demand | Management waits for the adjacency that it must itself report | Pre-provision for that EPG |

**Worked case.** A regional hospital adds the host `esx-03` on Eth1/12 of Leaf101. Its VMs in EPG `App` do not resolve their gateway. The VMs of the same EPG on `esx-01`, port Eth1/11, work. Both ports use the same interface policy group.

```text
Leaf101# show vlan encap-id 1035

 VLAN Name                             Status    Ports
 ---- -------------------------------- --------- -------------------------------
 12   Clinic:Portal:App                active    Eth1/11
```

VLAN 1035 exists, so the domain, the pool and the EPG association are good. The shared policy group excludes a missing AAEP link on Eth1/12. A contract is excluded because ARP itself fails. The adjacency is left: the EPG uses On Demand, and "Managed Hosts" gives a leaf interface for `esx-01` and none for `esx-03`. Both hosts share the VDS, which excludes its LLDP setting. On `esx-03`, `vim-cmd hostsvc/net/query_networkhint` shows no neighbor for the adapter: its own LLDP agent consumes the frames. Once this agent is disabled, the APIC learns the adjacency and Eth1/12 joins the port list.

If this cannot be done at once, **Pre-provision** puts the VLAN on every port whose AAEP contains the domain.

> **Exam trap.** The number in the first column (12) is an internal VLAN of this leaf. The VLAN on the wire is 1035.

<!-- section: teaming-mismatch | objectives: 1.4.3 -->
## Uplinks that disagree

The load balancing of the hypervisor and the port channel policy of the leaf must match. A mismatch causes intermittent drops and endpoints that move between ports.

| VMware teaming | ACI policy | Port channel on the leaf |
| --- | --- | --- |
| Originating virtual port | MAC Pinning | No |
| IP hash | Static Channel, mode on | Yes, mode on |
| LACP on a LAG | LACP active or passive | Yes, LACP (chapter 14) |

Two faults are typical: **F3083**, several MAC addresses use the same IP address, and **F1197**, learning disabled on a bridge domain. Behind UCS fabric interconnects, IP hash makes MAC addresses flap between the two: use MAC Pinning.

<!-- section: epg-domain | objectives: 1.4.4 -->
## An EPG without a usable domain

A static port needs an EPG associated with a domain that has both the VLAN and the interface. When one is missing, the APIC raises **F0467**. Read the reason inside the fault, not only the code. Chapter 17 gives the other reasons.

| Reason in F0467 | What the text says | Next check |
| --- | --- | --- |
| Invalid VLAN (`invalid-vlan`) | "Either the EpG is not associated with a domain or the domain does not have this vlan assigned to it" | `moquery -c fvRsDomAtt` for the EPG, then the VLAN pool |
| Invalid path (`invalid-path`) | The domain "does not have this interface assigned to it", or there is no domain | The same query, then AAEP, policy group, selector and profiles (chapter 17) |

The first text covers two faults. If `fvRsDomAtt` returns no line for the EPG, associate the domain. If the line is there, look at the pool: it lacks the VLAN, or is not linked to the domain. Adding the VLAN to the pool does nothing for an EPG without a domain.

<!-- section: contract-evidence | objectives: 1.4.4 -->
## Reading contract evidence

In an enforced VRF, unicast between two EPGs needs a permit rule. Rules exist on leaves only, and compare class IDs (pcTags). The ingress leaf applies them if it has learned the destination, otherwise the egress leaf does. Between two VRFs, the rules are in the consumer VRF: look on the consumer leaf.

Two proofs:

1. `show logging ip access-list internal packet-log deny` on the leaf prints the dropped flow: VRF, addresses, ports, protocol, source interface.
2. `show zoning-rule scope` with the VRF scope shows the rules, and `show zoning-filter filter` shows the ports of one filter. `contract_parser.py` on the leaf joins both, with names and hit counts.

If the hits of the permit rule increase, and neither the rule for the replies nor the implicit deny moves, the contract works and the server doesn't answer.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| No traffic between two EPGs | No rule with the two class IDs; the implicit deny counts hits | Contract absent, or on one side only | One EPG provides, the other consumes the same contract |
| Ping works, the application does not | Rule present; the filter lists only ICMP | Entry missing | Add the port to the filter |
| Requests never match although the port is right | The filter toward the server has a *source* port | Provider and consumer reversed | Swap the roles |
| The replies are dropped | Rule toward the server only, or the reverse rule without a source port | **Apply Both Directions** or **Reverse Filter Ports** cleared | Select them, or add a return filter |
| Contract on both EPGs, no rule | Scope Application Profile between two profiles, or VRF between two VRFs | Scope too small | Scope VRF; Tenant or Global between VRFs |
| Contract not in the list of another tenant | It was not exported, whatever its scope | Only contracts of `common` are visible everywhere | Export it, then **Add Consumed Contract Interface** |
| The master EPG lacks a contract of the EPG that inherits | Contract added to the inheriting EPG | Inheritance goes from the master only | Add it to the master |
| One endpoint is denied, the others of its EPG are not | Its class ID differs | Wrong port group or VLAN, so another EPG | Correct it |
| Endpoints of one EPG can't reach each other | Intra-EPG isolation is enforced | Normal with this setting | Clear it if needed |
| New flows denied on one leaf, contracts correct | Policy entries at their maximum | Policy CAM full: rules are not programmed | Fewer rules on this leaf |
| Two VRFs, scope Global, no traffic | No route to the other subnet | Subnets not shared between VRFs | Correct the subnet scopes |
| One EPG blocked in a VRF with a preferred group | Denies with priorities 18 and 19 for its class ID | EPG excluded from the group | Include it, or give it a contract |
| A vzAny service works for nobody | No rule between class 0 and the provider | Contract missing on the VRF or on the provider | Consume it on vzAny, provide it on the EPG |

> **Exam trap.** The deny log is rate limited: a flow absent from the log is not proof of a permit.

<!-- section: reversed-contract | objectives: 1.4.4 -->
## Worked case: a contract that exists and does not work

A logistics company opens TCP 5432 between `Web` (class 32771, host 10.20.1.11) and `DB` (class 32772, host 10.20.2.21), both in VRF `Prod:VRF1`. The contract is on both EPGs, without a fault. The application times out. On the leaf of `Web`:

```text
+---------+--------+--------+----------+----------------+---------+---------+---------------+--------+--------------+
| Rule ID | SrcEPG | DstEPG | FilterID |      Dir       |  operSt |  Scope  |      Name     | Action |   Priority   |
+---------+--------+--------+----------+----------------+---------+---------+---------------+--------+--------------+
|   4301  | 32772  | 32771  |    71    |     bi-dir     | enabled | 2654209 | Prod:Postgres | permit | fully_qual(7)|
|   4302  | 32771  | 32772  |    72    | uni-dir-ignore | enabled | 2654209 | Prod:Postgres | permit | fully_qual(7)|
+---------+--------+--------+----------+----------------+---------+---------+---------------+--------+--------------+
```

`show zoning-filter` gives destination port 5432 for filter 71 and source port 5432 for filter 72. The deny log lists SIP 10.20.1.11, DIP 10.20.2.21, DPort 5432, Proto 6.

The request goes from 32771 to 32772, so only rule 4302 can match. That rule expects *source* port 5432, and the request has 5432 as its destination: implicit deny.

The scope is good and both sides are attached, or there would be no rules. The cause is the roles. `Web` was set as provider. The side that owns the listening port, `DB`, must **provide**, and `Web` must **consume**.

<!-- section: key-points -->
## Key points

- ARP fails: vCenter, adjacency, VLAN. ARP works, unicast fails between EPGs: the contract.
- Test vCenter from the leader APIC. For F0130, TCP 443 separates the network from the credentials.
- F0133: a change made in vCenter. F606391: no adjacency. F3083 and F1197: suspect teaming.
- The provider owns the listening port. A rule with the port on the source side of the request shows reversed roles.
