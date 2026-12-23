A Cisco UCS C-Series server fails in one of three ways: nobody can manage it, its hardware is faulty, or the domain that should manage it never discovers it. The first question is always who manages the server, because the tool, the evidence and the fix depend on it. This chapter covers objective 2.1. Chassis are in chapter 22, adapters and firmware in chapter 26, the connection to Cisco Intersight in chapter 52.

<!-- section: who-manages | objectives: 2.1.1 -->
## Who manages this server?

| Mode | Where you read faults | Where the settings come from |
| --- | --- | --- |
| Standalone | Cisco IMC of the server | Cisco IMC |
| Intersight Standalone Mode | Intersight, and Cisco IMC | Server profile of Intersight |
| UCS Manager, through fabric interconnects | UCS Manager | Service profile |
| Intersight Managed Mode (IMM), through fabric interconnects | Intersight | Server profile; the fabric interconnects follow a domain profile |

A change made in the wrong place does not hold: once UCS Manager has taken a server over, Cisco IMC no longer manages it. UCS Manager has an announced end of life (last support on 2030-12-31), and M8 is its last server generation.

> **Exam trap.** Read the mode in the question before the options. "Acknowledge the server" belongs to UCS Manager, "deploy the domain profile" to IMM, "change the NIC mode" to a standalone server.

<!-- section: imc-access | objectives: 2.1.1 -->
## Cisco IMC does not answer

A standalone server is healthy when Cisco IMC has an address on the port that is really cabled. The **NIC mode** chooses that port, and **NIC redundancy** how several ports share the work. When the network path is lost, the way in is local: a keyboard and a monitor, then **F8** during the boot.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| No answer, link up on the dedicated management port | The F8 utility shows Shared OCP Extended or Cisco Card | Cisco IMC listens on other ports | NIC mode **Dedicated**, redundancy **None** |
| No answer after an mLOM VIC and an OCP card were exchanged | The mode names the card that was removed | The mode no longer matches a present card | Set the mode in F8, or reset to factory defaults and set it |
| Cisco Card mode, VIC present, no answer | The VIC is in a slot without NC-SI support | That slot cannot carry management | Move the VIC to a supported slot or the mLOM |
| Unstable access in active-active redundancy | The switch has the ports in a port channel | No port channel is allowed for active-active members | Remove the port channel, or choose active-standby, which allows it |
| Access lost after a security change, some stations still work | IP filtering is enabled | Only the listed addresses are accepted | Add the station to the filter |
| Access lost, then back by itself after 5 to 15 minutes | IP blocking is enabled, and the log shows failed logins | Too many failures lock the station out for the penalty time | Correct the credentials, often those of a script |
| Access lost after a VLAN change | The VLAN ID in Cisco IMC differs from the switch port | Tagged frames reach no management VLAN | Same VLAN at both ends |

> **Exam trap.** The defaults depend on the hardware. A C220 M7 with a VIC and an OCP card starts in Shared OCP Extended with active-active redundancy; without them, in Dedicated.

<!-- section: hardware-faults | objectives: 2.1.1 -->
## Reading a hardware fault

Start with the front panel, continue with the **Fault Summary** (current faults, with a code), then the **System Event Log** (SEL) for the order of events. On a C240 M7:

| LED | State | Meaning |
| --- | --- | --- |
| Power button | Amber | Standby: only Cisco IMC and a few functions have power |
| System health | Amber, steady | Degraded: lost power redundancy, faulty DIMM, failed drive of a RAID set |
| System health | Amber, blinking | Critical: boot failure, fatal processor or bus error, over-temperature |
| Power supply, rear | Off | No AC input |
| Power supply, rear | Amber, steady | Critical error, main output off |
| DIMM or CPU, inside | Amber | Faulty part; lit only in standby power mode |

| Fault in Cisco IMC | What it proves | Action |
| --- | --- | --- |
| F0883, disconnected cable or bad input voltage | The supply receives no correct input | Cable, power strip, circuit |
| F0374, power supply inoperable | Offline, or voltage out of range | Check the cord and source, reseat, replace |
| F0743, running in a non-redundant configuration | The server runs, but the next failure stops it | Add or replace a supply |
| F0184, DIMM degraded (warning) | Many *correctable* errors; the memory still works | Watch it, replace it if it becomes inoperable |
| F0185, DIMM inoperable (major) | The error threshold is exceeded | Check the SEL, replace the DIMM |
| F1008, virtual drive degraded | The volume works without full protection | Replace the failed drive, check consistency |
| F1007, virtual drive inoperable | The error is not recoverable | Save the data if it is still readable, replace failed drives, create the volume again |
| F0531, RAID battery inoperable | Battery voltage below the normal range | Replace the battery |

To avoid wrong conclusions:

- When F0743 comes with F0883, correct the input first.
- Both power supplies must be of the same type and wattage.
- The SEL tab displays only the 3,008 most recent entries, and its indicator then stays at 100 % until the log is cleared.

> **Exam trap.** DIMM fault LEDs inside the C240 M7 light only in standby power mode. A dark LED on a running server proves nothing.

<!-- section: no-boot | objectives: 2.1.1 -->
## The server is reachable and does not boot

Cisco IMC has its own processor and works in standby power. "Cisco IMC answers" and "the server boots" are thus two independent facts. Open the KVM console and look at where the boot stops.

| Symptom | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| Hang before the operating system, after a change of BIOS settings | No hardware fault | Bad CMOS settings | Clear CMOS: customized settings are lost, note them first |
| Boot blocked by an unknown BIOS password | The console asks for it | Password set by somebody else | Clear the BIOS password with the switch on the board |
| The POST fails after a memory upgrade | DIMM fault, or none at all | Faulty DIMM or wrong population | One known good DIMM in the first slot, then add the others |
| The console stops at the RAID controller | Prompt about a foreign configuration | Drives that come from another controller | Import the configuration if the data is wanted |
| POST succeeds, no operating system found | Boot order or virtual drive wrong | The boot volume is not selected | Correct the boot order |
| Cisco IMC itself does not work after an update | No answer on any port | Current management image | Start the alternate image with the board header, then remove the jumper |

Return switches and jumpers to their normal position. If not, they act at every start.

With UCS Manager or IMM, the boot order comes from the boot policy: chapter 24.

<!-- section: discovery | objectives: 2.1.1 -->
## The domain does not discover the server

In direct connect, management and data use the same VIC ports. Discovery succeeds when the VIC sits in a supported slot, each fabric interconnect receives one side of the card, the ports have the **server** role, and the server is in its factory default state.

| Evidence | Cause | Fix in UCS Manager | Fix in IMM |
| --- | --- | --- | --- |
| Link up, port with another role or none | Not a server port | Configure as **Server Port** | Port policy with the Server role, then deploy the domain profile |
| Ports good, the server waits | Connection policy or rack discovery policy set to **User Acknowledged** | Acknowledge the server | – (discovery is automatic) |
| Server used before as standalone | Cisco IMC not in factory defaults | Reset Cisco IMC (F8) and power it again | Same |
| Four-port VIC: port 1 to A, port 2 to B | Ports 1 and 2 form one internal port channel | Port 1 to A, port 3 to B | 1 and 2 to A, 3 and 4 to B |
| **Discovery Failed**, two kinds of transceivers on an uplink | Mixed SFP types | One type | Same |
| Cisco IMC below the minimum release | Too old for the domain | Return to standalone, update with the Host Upgrade Utility, reset, reconnect | Same |

In UCS Manager, `show server status` prints a **Discovery** column; `Complete` is the normal value. In IMM, the **Lifecycle** column of the server shows `Discovery In Progress`, `Discovery Failed` or `Active`.

> **Exam trap.** In IMM, a corrected port policy does nothing until the domain profile is deployed.

<!-- section: worked-case | objectives: 2.1.1 -->
## Worked case: one server of two

A university adds two identical C240 M7 servers to a UCS Manager domain. Each has one four-port mLOM VIC. The first is discovered, the second fails.

| Fact | Server 1 | Server 2 |
| --- | --- | --- |
| VIC slot | mLOM | mLOM |
| Role of the ports, both sides | Server | Server |
| Cisco IMC | Factory defaults, supported release | Same |
| Cables | Port 1 to A, port 3 to B | Port 1 to A, port 2 to B |
| Transceivers | One type | Same |

Slot, role and release are good and identical. The connection policy is global to all rack servers, and server 1 was discovered at once, so it is not User Acknowledged. Only the cables differ: ports 1 and 2 of the card belong to the same internal port channel, and it now ends on two different fabric interconnects. Cisco documents "discovery and configuration failures" for this cabling.

Move the cable from port 2 to port 3, then acknowledge the server again.

<!-- section: after-discovery | objectives: 2.1.1 -->
## Actions on a discovered server

| Need | UCS Manager | IMM |
| --- | --- | --- |
| Inventory wrong, or server stuck in a discovery state | Re-acknowledge (`acknowledge server 2`): disruptive | **Rediscover**: rebuilds the inventory without disturbing traffic |
| Alarm **EquipmentFruReplaced** after a part of a rack server was replaced | – | Decommission, then recommission |
| Take the server out for a time, hardware still connected | Decommission, then recommission after a few minutes | **Decommission Only**: the profile is unassigned and the server powered off |
| Change the server number | Decommission, recommission with the new number | Recommission, with the server ID of your choice |
| Management controller of the server does not respond | Reset the CIMC | **Reboot Management Controller** |
| Remove a server | Disconnect it first: a server that is present cannot be removed | Decommission |

In IMM, move the cables of a rack VIC only after a soft shutdown. **Reset Memory Errors** also needs a server that is powered off: it brings back a DIMM disabled by past errors, if the next POST finds no new one.

With UCS Manager, start and stop an associated server from its service profile. After the front button, the real power state can differ from the desired one.

> **Exam trap.** Decommission is not harmless: in IMM it takes the profile away and stops the server.

<!-- section: key-points -->
## Key points

- First the management mode, then the tool.
- No Cisco IMC: compare the NIC mode with the cabled port. F8 is the local way in.
- Steady amber is degraded, blinking amber is critical. F0883 is an input problem, F0374 a supply problem.
- F0184 is a warning for correctable errors; F0185 asks for a replacement.
- Discovery: server role, factory defaults, supported slot, port 1 to A and port 3 to B, one transceiver type, no User Acknowledged, minimum release.
- IMM: the port policy acts only after the domain profile is deployed.
- Rediscover (IMM) or re-acknowledge (UCS Manager, disruptive) before you decommission.
