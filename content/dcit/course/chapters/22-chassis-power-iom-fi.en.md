A blade chassis becomes visible only through its I/O modules (IOMs), and an IOM works only with some fabric interconnects (FIs). So a missing chassis has three families of causes: cabling and policy, power, or an unsupported pair. This chapter gives the evidence that separates them, in UCS Manager and in Intersight Managed Mode (IMM). Chapter 21 covers rack servers, chapter 26 VIC adapters and firmware bundles.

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
| New links carry nothing | F0400 (warning): links not acknowledged | Links added after discovery | Re-acknowledge |
| Critical fault on an IOM port | F0368, "Invalid connection between IOM port ... and fabric interconnect" | An IOM is cabled to the wrong FI | Move the cable |
| One IOM link is lost | F0367, "No link between NIF port ... and fabric interconnect" | Cable, optic, or FI port that is not an enabled server port | Repair the link, check the port role |

**Worked case.** A regional hospital adds chassis 4 to a UCS Manager domain with FI 6454. Chassis 4 is absent from the inventory; the other three are fine.

1. The two ports on each FI have the server role and are up. Role and optics are good.
2. IOM 1 goes to FI A, IOM 2 to FI B, and no F0368 exists. The cables are not crossed.
3. The discovery policy says **4 Link**. The technician connected two cables per IOM. The first three chassis have four.

The proof is the comparison between the policy (4) and the count (2). The fix is two more cables per IOM, then an acknowledgement. A new IOM would change nothing.

> **Exam trap.** Acknowledging a **chassis** interrupts all its network and storage connectivity. After a change of links, acknowledge one **I/O module** at a time, and check the faults before you continue with the other.

**In IMM, there is no discovery policy.** The links in use are the FI ports that have the **Server** role in the **Port policy** of the domain profile. A chassis appears after the profile is deployed on both FIs, and may need 25 to 30 minutes, because its firmware is first aligned with the FI. After you add or remove a cable, change the Port policy and deploy again.

| IMM symptom | Cause | Fix |
| --- | --- | --- |
| "Fabric port configuration failed" when you connect an IOM | The port was used by a rack server that was never decommissioned | Decommission the server, unconfigure the port, deploy, then configure it as a server port |
| Alarm **InvalidConnections** (critical) | Wrong topology between the FIs and the I/O cards | Correct the cabling, rediscover the chassis |
| "Chassis FRU information not matching with inventory" | Chassis replaced without removing the old one | Unassign profiles, unconfigure ports, remove the chassis, configure ports again, reapply profiles |

<!-- section: chassis-power | objectives: 2.2.1 -->
## Power policy and power faults

Normal state: every power supply (PSU) is operable, and the chassis has at least the number that its redundancy policy asks for.

| Policy | What it survives | Minimum |
| --- | --- | --- |
| Non redundant | Nothing is guaranteed: losing a PSU can interrupt service | In general, two PSUs |
| N+1 | One PSU | Three PSUs |
| Grid | One power **circuit** | PSUs split between two sources |
| N+2 | Two PSUs | UCS X9508 only |

In a UCS 5108, slots 1 and 2 belong to one grid, slots 3 and 4 to the other. With only two PSUs in a redundant mode, use slots 1 and 3.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| The chassis runs, with a redundancy fault | F0743, "was configured for redundancy, but running in a non-redundant configuration" | A PSU failed, is missing, or lost its input | Look for the PSU fault below |
| One PSU without input | F0883, "has disconnected cable or bad input voltage" | Cable, PDU or circuit | Restore the input; the PSU is not the first suspect |
| One PSU present but failed | F0374 (operability) or F0369 (power), input good | The unit | Reseat it, then replace it |
| A blade is not discovered | F0640, "Insufficient power available to discover server" | Power group cap too low | Raise the cap, or remove servers from the group |
| A blade doesn't power on | "Insufficient power available to power-on server" | Not enough power at this moment | Restore PSUs; blades start when enough power is available |
F0744 only says that processors were slowed to respect the cap: capping works as designed.

**Worked case.** A 5108 with four PSUs and the grid policy raises F0743 at 02:14. The blades still run. At the same minute, F0883 appears for power supplies 3 and 4. No F0374 exists.

- Both PSUs lost their **input** at the same minute; no unit is reported as failed.
- Slots 3 and 4 are the same grid: they share the circuit.
- The blades survived because the policy did its job.

The next action is on the electrical circuit or its PDU. Changing the policy to **Non redundant** would not bring the circuit back.

**In IMM**, the same choices are in the **Power policy** of the chassis profile (**Grid**, **N+1**, **N+2** for the X9508, **Not Redundant**). The alarms separate the causes: **EquipmentChassisPsuInputLost** (no input), **EquipmentChassisPsuUnresponsive** (the unit), **EquipmentChassisPsuRedundancyLost**, and **PSUMixedCapacity** (2400 W and 3200 W units in one chassis).

<!-- section: io-modules | objectives: 2.4.3 -->
## I/O modules: failed, unreachable or unsupported

Normal state: a chassis has two IOMs of the **same model**, both reachable, each with all its links up. In the X9508, the same role is held by the Intelligent Fabric Module (IFM).

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| An IOM is out | F0376, "is removed" | Module absent or not seated | Reseat or replace; the chassis uses the other IOM |
| "is inaccessible" (F0478) or "peer connectivity" (F0403) just after an upgrade | The fault clears after a few minutes | The IOM is restarting | Wait, then reseat if the fault stays |
| "POST failure" (F0481) | The IOM never becomes usable | Hardware | Replace |
| Boot LED blinking amber | UCS Manager doesn't recognize the IOM | Major error: the kernel fails | Replace the module, with Cisco TAC |
| Boot LED green, IOM still unknown | Cabling to the FI is correct | IOM firmware much older than UCS Manager | Align the firmware (chapter 26) |
| Status **Peer Comm Problem** | The two part numbers differ | Two IOM models in one chassis | Finish the replacement of both |

The model must also fit the FI. Pairs from the IMM compatibility page and the data sheets:

| Fabric interconnect | 5108 chassis | X9508 chassis |
| --- | --- | --- |
| 6454, 64108 | IOM 2204XP, 2208XP, 2408 | IFM 9108-25G |
| 6536 | IOM 2304, 2304V2, 2408 | IFM 9108-25G, 9108-100G |
| 6664 | IOM 2408 | IFM 9108-25G, 9108-100G |
| 6652 | IOM 2408 | IFM 9108-25G (Cisco pages differ on 9108-100G) |

Two mixing rules: a 2304 doesn't share a chassis with a 2204XP or 2208XP, except during a migration, and a 2304V2 never shares a chassis with a 2304. In IMM, a mixed pair can also make the Access policy fail, and with it the server profile deployment. It recovers when both IOMs are replaced.

**Worked case.** In IMM, Example Corp replaces its two FI 6454 with two 6536, starting with fabric B. The chassis is a 5108 with two IOM 2208XP. After the swap, no chassis link works on fabric B. Fabric A still forwards.

- The domain profile is deployed and the ports have the Server role: the configuration is good.
- The same IOM model works on fabric A, behind a 6454.
- The compatibility page says that 2204XP and 2208XP are **not supported** on the 6500 Series.

The fix is IOM 2408 on both sides. New optics can't repair an unsupported pair.

> **Exam tip.** In a hardware question, note three part numbers before you read the options: FI, IOM or IFM, chassis.

<!-- section: fabric-interconnects | objectives: 2.4.4 -->
## Fabric interconnects: cluster and interoperability

Normal state in UCS Manager: the two FIs see each other on L1 and L2, one is primary, the other subordinate, and the cluster is ready for failover.

```text
UCS-A# show cluster state
A: UP, PRIMARY
B: UP, SUBORDINATE
HA READY
```

(Extract.) The primary role concerns **management** only: both FIs forward traffic. `show cluster extended-state` adds the management service states, the heartbeat and the chassis used for HA quorum data.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| A chassis is not visible on a new FI | Unsupported IOM or IFM in the inventory | FI and IOM pair | Table above |
| A replaced FI can't join | F0866, "management services, mismatched SSH keys" | Keys differ between the two FIs | Erase the configuration of the subordinate, and let it join again |
| A server port can't be configured | The port number and the FI model | Port limits of the model | Use another port |

Port limits often decide. On a 6536, a port broken out to 10G can't be a server port. On a 6652, ports 49 to 52 are for uplinks or breakout. On a UCS X-Series Direct (UCSX-S9108-100G), only ports 1 to 8 can be server ports.

Minimum infrastructure firmware in IMM:

| Component | Minimum release |
| --- | --- |
| FI 6454, 64108; IOM 2204XP, 2208XP, 2408 | 4.1(3b) |
| IFM 9108-25G | 4.2(1e) |
| IFM 9108-100G | 4.2(2a) |
| FI 6536 | 4.2(2b) |
| IOM 2304, 2304V2 | 4.2(3c) |
| FI 6664 | 6.0(1.250198) |
| FI 6652 | 6.0(2.260045) |

**Worked case.** An IMM domain with FI 6536 runs 4.2(2) infrastructure firmware. The team adds a 5108 with IOM 2304V2, and it stays undiscovered. The pair is supported, and the IFM of an X9508 on the same FIs works. The table gives the proof: the 6536 needs 4.2(2b), the 2304V2 needs 4.2(3c). The fix is an infrastructure upgrade, not another IOM.

FIs 6200 and 6300 are not supported in IMM. Changing the management mode resets the configuration; decommission all servers and chassis first.

> **Exam trap.** "Supported" always means pair **and** release. A valid pair still fails when the firmware is older than the minimum of either part.

<!-- section: key-points -->
## Key points

- Missing chassis: compare the discovery policy with the number of links per IOM, then the port role, then the pair.
- More links than the policy: discovered, but the extra links wait for an acknowledgement.
- Acknowledging a chassis is disruptive. Prefer one I/O module at a time.
- IMM has no discovery policy: the Port policy of the domain profile decides.
- F0368: wrong FI. F0367: no link. F0400: links not acknowledged.
- Two PSUs of one grid without input point to the circuit. F0374 points to the unit.
- IOM 2204XP and 2208XP don't work with the 6500 Series; IOM 2304 needs it in IMM. IOM 2408 fits all the listed FIs.
- Never keep two IOM models in one chassis.
- Check the pair, then the minimum release.
