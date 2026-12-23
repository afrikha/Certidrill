A blade chassis becomes visible only through its I/O modules (IOMs; IFMs in the X9508), and a module works only with some fabric interconnects (FIs). So a missing chassis has three families of causes: cabling and policy, power, or an unsupported pair. This chapter separates them, in UCS Manager and in Intersight Managed Mode (IMM). Chapter 21 covers rack servers, chapter 26 VIC adapters and firmware bundles.

<!-- section: chassis-discovery | objectives: 2.2.1 -->
## Chassis discovery

Normal state in UCS Manager: the FI ports to the chassis have the server role, and the **chassis/FEX discovery policy** gives the minimum number of links between each IOM and its FI. IOM 1 goes to FI A only, IOM 2 to FI B only. When the number of links reaches the policy, the chassis and its blades are discovered.

| Links per IOM, with a 4-link policy | What UCS Manager does |
| --- | --- |
| 1 or 2 | The chassis is not discovered and not added to the domain |
| 4 | Discovered with 4 links |
| 8 | Discovered with 4 links. The other links are used after you **re-acknowledge** the chassis |

With the **Platform max** action, the chassis is discovered only when the maximum number of uplinks of the IOM is connected.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| A new chassis never appears | Server ports are up; fewer links than the policy | Discovery policy not satisfied | Add links, or lower the policy, then re-acknowledge |
| New links carry nothing | F0400 (warning): links not acknowledged | Links added after discovery | Acknowledge the I/O modules, one at a time |
| Critical fault on an IOM port | F0368, "Invalid connection between IOM port ... and fabric interconnect" | An IOM is cabled to the wrong FI | Move the cable |
| One IOM link is lost | F0367, "No link between NIF port ... and fabric interconnect" | Cable, optic, or FI port that is not an enabled server port | Repair the link, check the port role |

**Worked case.** A regional hospital adds chassis 4 to a UCS Manager domain with FI 6536. Chassis 4 is absent from the inventory; the other three are fine.

1. The two ports on each FI have the server role and are up.
2. No F0368 exists: the cables are not crossed.
3. The discovery policy says **4 Link**. The technician connected two cables per IOM. The first three chassis have four.

The policy asks for four links, and the count is two. Add two cables per IOM, then acknowledge.

> **Exam trap.** Acknowledging a **chassis** interrupts all its network and storage connectivity. After a change of links, acknowledge one **I/O module** at a time, and check the faults before you continue with the other.

**In IMM, there is no discovery policy.** The links in use are the FI ports that have the **Server** role in the **Port policy** of the domain profile. A chassis appears after the profile is deployed on both FIs, and may need **25 to 30 minutes**, because its firmware is first aligned with the FI. Without an alarm, wait. After you add or remove a cable, change the Port policy and deploy again.

| IMM symptom | Cause | Fix |
| --- | --- | --- |
| "Fabric port configuration failed" when you connect an IOM | The port was used by a rack server that was never decommissioned | Decommission the server, unconfigure the port, deploy, then configure it as a server port |
| A rack server is discovered again during its removal | It is still cabled, and NX-OS keeps its server port, even after the domain profile was undeployed | Deploy an **empty** Port policy, then remove the server |
| Alarm **InvalidConnections** (critical) | Wrong topology between the FIs and the I/O cards | Correct the cabling, rediscover the chassis |
| "Chassis FRU information not matching with inventory" | Chassis replaced without removing the old one | Unassign profiles, unconfigure ports, remove the chassis, configure ports again, reapply profiles |

<!-- section: chassis-power | objectives: 2.2.1 -->
## Power policy and power faults

Normal state: every power supply (PSU) is operable, and the chassis has at least the number that its redundancy policy asks for.

| Policy | What it survives | Condition | Power of an X9508, six 2800 W PSUs |
| --- | --- | --- | --- |
| Non redundant | Nothing is guaranteed | In general, two PSUs | 16,800 W |
| N+1 | One PSU | Three PSUs | 14,000 W |
| N+2 | Two PSUs | UCS X9508 only | 11,200 W |
| Grid | One power **circuit** | PSUs split between two sources | 8,400 W |

More redundancy leaves less power to allocate: a change to Grid can stop a blade from powering on.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| The chassis runs, with a redundancy fault | F0743, "was configured for redundancy, but running in a non-redundant configuration" | A PSU failed, is missing, or lost its input | Look for the PSU fault below |
| One PSU without input | F0883, "has disconnected cable or bad input voltage" | Cable, PDU or circuit | Restore the input; the PSU is not the first suspect |
| One PSU present but failed | F0374 (operability) or F0369 (power), input good | The unit | Reseat it, then replace it |
| A blade is not discovered | F0640, "Insufficient power available to discover server" | Power group cap too low | Raise the cap, or remove servers from the group |
| A new group cap is not applied | F0643, "admin committed insufficient for power group" | Cap below the minimum of the hardware: the previous value stays | Raise it, or remove servers |
| A blade doesn't power on | "Insufficient power available to power-on server" | Not enough power at this moment | Restore PSUs, or change the policy |

F0744 only says that processors were slowed to respect the cap: capping works as designed.

**Worked case.** An X9508 uses the grid policy, with PSUs 1 to 3 on circuit A and 4 to 6 on circuit B. At 02:14, it raises F0743. The blades still run. At the same minute, F0883 appears for power supplies 4, 5 and 6. No F0374 exists.

- The three PSUs lost their **input** together, and no unit is reported as failed.
- What they share is circuit B.
- The blades survived because the policy did its job.

The next action is on circuit B or its PDU.

**In IMM**, the same choices are in the **Power policy** of the chassis profile (**Grid**, **N+1**, **N+2** for the X9508, **Not Redundant**). The alarms separate the causes: **EquipmentChassisPsuInputLost** (no input), **EquipmentChassisPsuUnresponsive** (the unit), **EquipmentChassisPsuRedundancyLost**, and **PSUMixedCapacity** (2400 W and 3200 W units in one chassis).

<!-- section: io-modules | objectives: 2.4.3 -->
## I/O modules: failed, unreachable or unsupported

Normal state: a chassis has two IOMs of the **same model**, both reachable, each with all its links up.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| An IOM is out | F0376, "is removed" | Module absent or not seated | Reseat or replace; the chassis uses the other IOM |
| "is inaccessible" (F0478) or "peer connectivity" (F0403) just after an upgrade | The fault clears after a few minutes | The IOM is restarting | Wait, then reseat if the fault stays |
| "POST failure" (F0481) | The IOM never becomes usable | Hardware | Replace |
| Health LED blinking amber | UCS Manager doesn't recognize the IOM | The kernel can't be booted | Reseat, then replace the module |
| Health LED green, IOM still unknown | Cabling to the FI is correct | IOM firmware much older than UCS Manager | Align the firmware (chapter 26) |
| IOM 1 doesn't connect to IOM 2 | Each one works alone | Peering of the two modules | Reseat both |
| IMM: the chassis profile is no longer deployed | Two IFM models in the inventory | Replacement half done | Replace the second IFM: the profile is then deployed automatically |

The model must also fit the FI. Pairs for the X9508, from the IMM compatibility page and the data sheets:

| Fabric interconnect | Supported IFM |
| --- | --- |
| 6536, 6664 | 9108-25G, 9108-100G |
| 6652 | 9108-25G (Cisco pages differ on 9108-100G) |

Older chassis and FIs (UCS 5108, 6400 Series) have their own pairs on the same page. New optics never repair an unsupported pair.

**Worked case.** In IMM, Example Corp replaces the 9108-25G modules of an X9508 with the 9108-100G model, behind two FI 6536. It starts with IFM 2 (fabric B). The pair is supported, and the new Port policy is deployed. While IFM 2 is out, server `srv-3` loses the network. The seven other servers keep it.

- Without IFM 2, the chassis has no path to fabric B. This is expected.
- The other servers have a teamed vNIC on each fabric, or one vNIC with fabric failover.
- `srv-3` has a single vNIC, on fabric B, without failover.

The server never had a second path. Enable fabric failover, or add a vNIC on fabric A, **before** the change.

> **Exam tip.** In a hardware question, note three part numbers before you read the options: FI, IOM or IFM, chassis.

<!-- section: fabric-interconnects | objectives: 2.4.4 -->
## Fabric interconnects: cluster and interoperability

Normal state in UCS Manager: the two FIs see each other on L1 and L2 (cluster only, no server traffic), one is primary, the other subordinate, and the cluster is ready for failover.

```text
UCS-A# show cluster state
A: UP, PRIMARY
B: UP, SUBORDINATE
HA READY
```

The primary role concerns **management** only: both FIs forward traffic. `show cluster extended-state` adds the management service states, the heartbeat and the chassis used for HA quorum data.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| A chassis is not visible on a new FI | Unsupported IOM or IFM in the inventory | FI and module pair | Table above |
| A replaced FI can't join | F0866, "management services, mismatched SSH keys" | Keys differ between the two FIs | Erase the configuration of the subordinate, and let it join again |
| A server port can't be configured | The port number and the FI model | Port limits of the model | Use another port |

Port limits often decide. On a 6536, server ports support 25G, 40G and 100G, so a port broken out to 10G can't be one. A 6664 has no breakout ports. On a 6652, ports 49 to 52 are for uplinks or breakout. On a UCS X-Series Direct (UCSX-S9108-100G), only ports 1 to 8 can be server ports.

Minimum infrastructure firmware in IMM:

| Component | Minimum release |
| --- | --- |
| IFM 9108-25G | 4.2(1e) |
| IFM 9108-100G | 4.2(2a) |
| FI 6536 | 4.2(2b) |
| FI 6664 | 6.0(1.250198) |
| FI 6652 | 6.0(2.260045) |

**Worked case.** An IMM domain runs 4.2(3) infrastructure firmware on two FI 6536. The team wants to replace FI B with a 6664 tonight, and keep the IFM 9108-100G. The pair is supported, but the table shows that the 6664 needs 6.0(1.250198). The infrastructure upgrade comes first.

During the replacement, a new Port policy for the 6664 is selected in the domain profile, **not deployed**: the **Replace Fabric Interconnect** workflow deploys it. Servers with a 2-port adapter then need a manual deployment of their server profile.

Changing the management mode resets the configuration; decommission all servers and chassis first.

> **Exam trap.** "Supported" always means pair **and** release. A valid pair still fails when the firmware is older than the minimum of either part.

<!-- section: key-points -->
## Key points

- Missing chassis: compare the discovery policy with the number of links per IOM, then the port role, then the pair.
- More links than the policy: discovered, but the extra links wait for an acknowledgement.
- Acknowledging a chassis is disruptive. Prefer one I/O module at a time.
- IMM has no discovery policy: the Port policy of the domain profile decides.
- F0368: wrong FI. F0367: no link. F0400: links not acknowledged.
- Several PSUs of one circuit without input point to the circuit. F0374 points to the unit.
- IFM 9108-25G and 9108-100G both fit the 6536 and the 6664.
- Never keep two models of module in one chassis: the chassis profile waits.
- Check the pair, then the minimum release.
