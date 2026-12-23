Two groups of ACI tickets come before any tenant problem. In the first, a switch or a controller doesn't join the fabric. In the second, the fabric is healthy, but a leaf port refuses the VLAN of an EPG. In both cases, the process has a fixed order, and the APIC or the switch says where it stopped. The release is APIC 6.2(x). Chapter 18 covers the domain association of the EPG, VMM domains and contracts.

<!-- section: discovery-checks | objectives: 1.4.1 -->
## Where did the discovery stop?

In the normal sequence, the switch receives LLDP from its neighbor and learns the infra VLAN. It sends a DHCP request in this VLAN. You register its serial number, the APIC gives it a TEP address, and it downloads its policies. Discovery starts with the leaf connected to APIC 1, goes on to the spines, then to the other leaves. A leaf that is waiting behind an unregistered spine is not broken.

On the switch, `show discoveryissues` runs 12 checks. The lowest check that fails is usually the cause, and the later ones are consequences:

| Check | What a failure means | Next step |
| --- | --- | --- |
| 01 System state | `out-of-service` or `downloading-boot-script`; the healthy value is `in-service` | Read the next checks |
| 02 DHCP status | `node Id not configured`: not registered. `IP not assigned by dhcp server`: no answer | Register the switch; or go to checks 05 and 06 |
| 03, 04 APIC addresses and reachability | The switch can't ping the APIC in `overlay-1` | Path through the leaf or spine in front |
| 05 Infra VLAN received | No infra VLAN by LLDP | Neighbor, cable. **Can be ignored** in a pod without an APIC |
| 06 LLDP adjacency | `leaf not connected to any spine`, or a wiring mismatch | Cable, transceiver, `wiringIssues` |
| 07, 08 Versions, FPGA and BIOS | Switch and APIC releases differ, or the FPGA is not the expected one | Install the right image; a wrong FPGA can hide interfaces |
| 09 SSL | Certificate missing, badly formatted or not valid at this date | Certificate, then the clock |
| 10 Policy download | `Registration to all PM shards is not complete` | APIC cluster health, checks 09 and 11 |
| 11 Time | Too far from the APIC's time | Correct the clock |
| 12 Modules, power, fans | Hardware not ready | Reseat or replace |

On the APIC, two commands complete the picture. `acidiag fnvread` lists the registered nodes with their address and state: a healthy one is `active`. `acidiag avread` shows the size of the cluster, the target size and, for each controller, `active=YES` or not.

> **Exam trap.** A switch absent from `acidiag fnvread` is not registered; a switch present and not `active` is registered, but not reachable. The first is a job for Fabric Membership, the second for the infra network.

<!-- section: discovery-symptoms | objectives: 1.4.1 -->
## Discovery symptoms and causes

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| The first leaf never appears | `acidiag run lldptool in eth2-1` on the APIC shows no neighbor | Cable or port, or a switch that runs NX-OS software | Repair the link; install the ACI image |
| Same, but LLDP is good | The infra VLAN is not programmed on the port to the APIC (`show vlan encap-id` with the infra VLAN) | Wiring issue, often an infra VLAN mismatch | See the case below |
| The switch is seen, with node ID 0 | Nodes Pending Registration | Nobody registered it | Give it a node ID and a name |
| A replacement switch stays unregistered | Its serial number is not the prepared one | The APIC matches by serial number | Correct the serial number |
| The spines never appear | `show lldp neighbors` empty on the uplinks; versions differ | Physical link, or wrong release on the spine | Repair; copy the image and set the boot variable |
| APIC 2 doesn't join | Setup values differ | Fabric name, fabric ID, TEP pool, infra VLAN, GiPo pool, cluster size and firmware must match APIC 1; its leaf must be registered | Run the setup again with the right values |
| The cluster goes from Fully Fit to degraded and back | Both leaves show the **same** APIC interface as LLDP neighbor at different moments | Two cables in one port pair of the APIC (ETH2-1 and ETH2-2, or ETH2-3 and ETH2-4) | One cable per pair |
| Fault F0454 on a port toward another ACI fabric | `fabric-domain-mismatch` and `infra-vlan-mismatch` | LLDP runs between two fabrics. After an upgrade, the switch could try to join the other one | Disable LLDP on this link **before** the upgrade |
| A spine in a new pod is not discovered | No leaf connected to it with LLDP, or no DHCP relay toward the APICs on the inter-pod network (IPN) | Its requests don't reach an APIC | Connect a leaf; on the IPN, one relay address for **each** APIC |
| An APIC in another pod doesn't join | `podId` has the wrong value | Error in the setup | `acidiag touch setup`, then `acidiag reboot` |

**Worked case.** Leaf103 comes from a lab fabric. It is cabled to both spines, but does not appear in Fabric Membership. The other leaves work, so the APICs and the spines do too. On its console:

```text
(none)# moquery -c lldpIf -f 'lldp.If.wiringIssues!=""'
id           : eth1/49
wiringIssues : infra-vlan-mismatch
```

The leaf has learned an infra VLAN that differs from the one this fabric sends. A switch in discovery keeps the **first** infra VLAN that it receives by LLDP, and this one received the VLAN of the lab. So it has no working path for its DHCP request. The link and the transceiver are good, because LLDP works on eth1/49. Registration is not the problem either: the APIC never received the request.

The fix: isolate the leaf, run `acidiag touch clean`, then `reload`. Cisco's procedure removes all the links except the one to the APIC. Leaf103 has no APIC, so keep one link to a registered spine of this fabric. Check the infra VLAN before you restore the other cables. Changing the infra VLAN of the fabric is not an option: that needs a complete rebuild.

> **Exam trap.** `acidiag touch clean` removes the policy data. On an **APIC**, it keeps the network settings of the controller (fabric name, addresses), and `acidiag touch setup` removes both. A wrong TEP pool typed on APIC 2 therefore needs `touch setup`.

<!-- section: access-chain | objectives: 1.4.2 -->
## The access policy chain, and how to test each link

A leaf port accepts the VLAN of an EPG when two paths meet. From the port: interface profile and selector, policy group, AAEP, domain. From the EPG: domain, VLAN pool. Both must arrive at the **same** domain, and its pool must contain the VLAN. One missing link is enough to raise fault F0467 on the EPG.

Read the text of the fault first:

| Debug message | What it says | Where to look |
| --- | --- | --- |
| `invalid-vlan` | The EPG has no domain, or its domain does not have this VLAN | EPG side: domain, pool, VLAN range |
| `invalid-path` | The EPG has no domain, or its domain does not have this interface | Port side: AAEP, policy group, selector, profile |
| `encap-already-in-use` | Another EPG has this VLAN on this leaf; the fault names it | The other EPG |
| `port-configured-for-apic` | The port is connected to an APIC | Remove the EPG from the port |
| `port-configured-as-l2`, `port-configured-as-l3` | The port has both an EPG and a routed interface | Keep one |

Then test the links on the APIC. An empty answer marks the missing one:

| Link | Test |
| --- | --- |
| Domain to VLAN pool | `moquery -c infraRsVlanNs` |
| VLANs in the pool | `moquery -c fvnsEncapBlk` |
| Domain to AAEP | `moquery -c infraRtDomP` |
| AAEP to policy group | `moquery -c infraRtAttEntP` |
| Policy group to port selector | `moquery -c infraRsAccBaseGrp` |
| Interface profile to switch profile | `moquery -c infraRsAccPortP` |

In the GUI, **Quick Start** for access policies shows the VLANs, switches and ports that the policies really cover, and **Show Usage** on an object shows who depends on it.

**Worked case.** EPG `WEB` has a static port on node 101, eth1/13, with VLAN 1010. The server doesn't answer:

```text
APIC1# moquery -c faultInst -f 'fault.Inst.code=="F0467"' | grep descr
descr : Configuration failed for uni/tn-PROD/ap-APP/epg-WEB node 101 eth1/13
        due to Invalid Path Configuration
APIC1# moquery -c infraRsVlanNs | grep servers-phys
dn    : uni/phys-servers-phys/rsvlanNs
APIC1# moquery -c fvnsEncapBlk | grep servers-pool
dn    : uni/infra/vlanns-[servers-pool]-static/from-[vlan-1000]-to-[vlan-1099]
APIC1# moquery -c infraRtDomP | grep servers-phys
APIC1#
```

The EPG is associated with domain `servers-phys`. The domain has a pool, and the pool contains VLAN 1010: the EPG side is complete, as the fault text already suggested. The last command returns nothing, so no AAEP contains the domain. The fix is to add `servers-phys` to the AAEP that the policy group of eth1/13 uses. Afterwards, `show vlan encap-id 1010 extended` on Leaf101 must list the EPG with Eth1/13.

> **Exam trap.** F0467 does not prove that the VLAN is absent from the port. By default, the APIC can raise the fault and still deploy the VLAN, so traffic may work. With **Enforce Domain Validation**, which can't be cleared once selected, the VLAN is not programmed. On an existing fabric, the effect can come later, at the next upgrade or clean reload. Always check with `show vlan` on the leaf.

<!-- section: access-symptoms | objectives: 1.4.2 -->
## Access policy symptoms and causes

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| The vPC is not in the list when you add a static port | Quick Start shows no pair under VPC Switch Pairs | No explicit vPC protection group for the two leaves, or incomplete access policies | Create the group; complete the chain on both leaves |
| Two servers with two links each, and one bundle doesn't form correctly | Both use the same vPC policy group | One policy group is one bundle | One policy group per vPC |
| The port ignores the policy group | No selector covers it, or the interface profile is attached to no switch profile | Missing link between group and port | Add the selector or the profile |
| One leaf has the setting, the other doesn't | The switch profile selects node 101 only | Wrong node selection | Add node 102 |
| The second EPG with VLAN 1010 fails on Leaf101 and works on Leaf103 | `encap-already-in-use` on Leaf101 only | By default, one VLAN means one EPG per leaf | Another VLAN, or VLAN scope **Port Local**: different ports, bridge domains and VLAN pools |

**Overlapping VLAN pools.** This is the fault that appears after an upgrade. The leaf calculates the internal VXLAN identifier of a VLAN from the pool of its domain: base + (VLAN – first VLAN of the block). If base is 8492 and the block starts at 1500, VLAN 1501 becomes 8493. When the EPG has two domains whose **different** pools contain VLAN 1501, two leaves can choose different bases, and a reload can change the choice. Spanning tree BPDUs from external switches then no longer cross the fabric, and endpoint learning between vPC peers suffers.

The evidence is `show system internal epm vlan all` on both leaves: the same VLAN with two fabric encapsulations. The fix is one pool for this VLAN. **Enforce EPG VLAN Validation** then refuses new overlaps on an EPG.

> **Exam tip.** "It worked until the leaf was reloaded" points to a configuration that already had a fault: two EPGs or two pools in competition for one VLAN. Clear the F0467 faults **before** an upgrade.

<!-- section: key-points -->
## Key points

- Order: LLDP, infra VLAN, DHCP, registration, TEP address, policies. `show discoveryissues` shows the first step that fails.
- `infra-vlan-mismatch`: the switch kept the VLAN of another fabric. Isolate it, `acidiag touch clean`, `reload`.
- Check 05 can fail without harm in a pod that has no APIC.
- An APIC that doesn't join has one setup value or one release that differs.
- F0467: `invalid-vlan` means EPG side, `invalid-path` port side, `encap-already-in-use` another EPG on the leaf.
- Test the chain link by link; the empty answer is the missing link. Then prove the repair with `show vlan` on the leaf.
- One vPC policy group per vPC, and one explicit protection group per pair of leaves.
