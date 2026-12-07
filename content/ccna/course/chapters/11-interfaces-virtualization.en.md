Many "slow network" or "link down" tickets end at Layer 1: a duplex mismatch, a cable that is too long, the wrong optic, a dirty fiber. The CCNA asks you to diagnose them from IOS XE output: interface status, the error counters of `show interfaces` and the optical levels of `show interfaces transceiver`. The chapter ends with hypervisors, virtual machines and containers.

<!-- section: interface-status | objectives: 1.1.1 -->
## Reading interface status

`show interfaces` starts with two states: the interface (Layer 1) and the line protocol (Layer 2); `show ip interface brief` shows them as `Status` and `Protocol`. On a switch, `show interfaces status` gives one line per port.

| Interface / line protocol | `show interfaces status` | Usual cause |
| --- | --- | --- |
| up / up | `connected` | Working |
| administratively down / down | `disabled` | `shutdown` on this interface: enter `no shutdown` |
| down / down | `notconnect` | No cable, broken cable, far end shut down or powered off, speed mismatch, wrong or missing transceiver, swapped fiber strands |
| down / down (err-disabled) | `err-disabled` | IOS shut the port after a detected error (port security, BPDU guard, UDLD, link flap...): fix the cause, then `shutdown` and `no shutdown`, unless errdisable recovery is configured |
| up / down | n/a | Layer 1 is fine but Layer 2 fails, typically on serial links (encapsulation or keepalive mismatch) |
| n/a | `inactive` | The access VLAN does not exist on the switch |

```text
SW1# show interfaces status
Port         Name               Status       Vlan       Duplex  Speed Type
Gi1/0/1      PC-Accounting      connected    10         a-full a-1000 10/100/1000BaseTX
Gi1/0/2      Printer-2F         notconnect   10           auto   auto 10/100/1000BaseTX
Gi1/0/3      Uplink-R1          connected    routed       full    100 10/100/1000BaseTX
Gi1/0/4                         disabled     1            auto   auto 10/100/1000BaseTX
Gi1/0/5      AP-Lobby           err-disabled 20           auto   auto 10/100/1000BaseTX
```

The `a-` prefix means negotiated (`a-full`, `a-1000`); a value without it was set by hand. On `Gi1/0/3` both speed and duplex are fixed: check that the far end is fixed to the same values.

> **Exam trap.** "administratively down" always means a `shutdown` on the device you are looking at. A port that is down because the neighbor is shut down shows plain "down / down" (`notconnect`) on your side.

<!-- section: error-counters | objectives: 1.1.1 -->
## Error counters and what they point to

```text
SW1# show interfaces GigabitEthernet1/0/3
GigabitEthernet1/0/3 is up, line protocol is up (connected)
  Hardware is Gigabit Ethernet, address is 00a3.d1f4.2a03 (bia 00a3.d1f4.2a03)
  Internet address is 10.10.13.2/30
  Full-duplex, 100Mb/s, media type is 10/100/1000BaseTX
  5 minute input rate 2186000 bits/sec, 410 packets/sec
     Received 1286 broadcasts (0 multicasts)
     1873 runts, 0 giants, 0 throttles
     5993 input errors, 3962 CRC, 158 frame, 0 overrun, 0 ignored
     0 output errors, 0 collisions, 1 interface resets
     0 babbles, 0 late collision, 0 deferred
```

| Counter | Meaning | Points to |
| --- | --- | --- |
| Input errors | Total of receive errors (runts, giants, CRC, frame, overrun, ignored...); a frame can carry several errors, so the parts don't add up exactly | Look at which component grows |
| CRC (FCS errors) | The frame check sequence does not match the data received | Bad cable, connector, NIC or optic; electrical noise; on the full-duplex side of a duplex mismatch |
| Frame (alignment errors) | CRC error and the frame does not end on a whole octet | Physical problem or duplex mismatch |
| Runts | Frames under 64 bytes with a bad CRC | Duplex mismatch, bad cable, port or NIC |
| Giants | Frames over the 802.3 maximum (1518 bytes untagged) with a bad FCS | Bad NIC, MTU mismatch with jumbo frames |
| Overrun, ignored | The receiver had no buffer for the incoming frames | Traffic bursts, broadcast storm; not a cabling problem |
| Collisions | Frames that had to be retransmitted after a collision | Normal only in half duplex; never expected on a full-duplex link |
| Late collisions | Collision detected after the first 512 bit times of the frame | The half-duplex side of a duplex mismatch, or a cable longer than the standard allows |
| Output drops | Frames dropped because the output queue was full | Congestion: a fast link feeding a slower one, not a fault |

On Catalyst switches, `show interfaces counters errors` lists the same counters for every port (`FCS-Err`, `Align-Err`, `Late-Col`, `Runts`...). Counters are cumulative: run `clear counters GigabitEthernet1/0/3`, wait, and read them again to see whether they still grow.

> **Exam trap.** CRC errors and runts on one side, late collisions on the other is the signature of a duplex mismatch: the **full-duplex** side counts CRC, frame and runts; the **half-duplex** side counts collisions and late collisions. In the exhibit, the full-duplex side shows CRC and runts: the neighbor is probably half duplex.

<!-- section: speed-duplex | objectives: 1.1.1 -->
## Speed, duplex and autonegotiation

On Catalyst 9000 copper ports, speed and duplex default to `auto`, and so does auto-MDIX.

```text
SW1(config)# interface GigabitEthernet1/0/3
SW1(config-if)# speed 100
SW1(config-if)# duplex full
SW1(config-if)# end
SW1# show interfaces GigabitEthernet1/0/3 | include duplex
  Full-duplex, 100Mb/s, media type is 10/100/1000BaseTX
```

The keywords are `speed {10 | 100 | 1000 | 2500 | 5000 | 10000 | auto | nonegotiate}` (depending on the port; `nonegotiate` exists only on SFP ports) and `duplex {auto | full | half}`.

| Configuration of the two ends | Result |
| --- | --- |
| Both `auto` | Best common speed and full duplex |
| Both fixed, same speed and duplex | Works; Cisco recommends fixed on both ends or auto on both ends |
| Both fixed, different speeds | Link stays down (`notconnect`) |
| Both fixed, same speed, one half and one full | Link up, slow, errors on both sides (duplex mismatch) |
| One fixed at 100/full, the other `auto` | The auto side detects the speed but cannot learn the duplex and falls back to half duplex: duplex mismatch |
| Gigabit copper | Autonegotiation is part of 1000BASE-T; ports at 1000 Mb/s or more do not support half duplex |

With CDP running, IOS also logs `%CDP-4-DUPLEX_MISMATCH` when the neighbor reports a different duplex.

> **Exam tip.** A duplex mismatch does not take the link down: the port stays up / up, pings mostly work, and throughput collapses under load. A speed mismatch takes the link down.

<!-- section: copper-cabling | objectives: 1.1.1 -->
## Copper cabling and pinouts

Twisted-pair Ethernet (10BASE-T to 10GBASE-T) is limited to **100 m** per segment; a longer run produces errors (late collisions in half duplex, CRC errors) or no link at all. Connectors are RJ-45 wired to T568A or T568B.

| Standard | Pairs used | Cable |
| --- | --- | --- |
| 10BASE-T, 100BASE-TX | 2 pairs: pins 1-2 and 3-6 | Category 5 or better |
| 1000BASE-T | All 4 pairs, in both directions at once | Category 5e or better |
| 10GBASE-T | All 4 pairs | Category 6A for 100 m |

| Cable | Wiring | Classic use |
| --- | --- | --- |
| Straight-through | Same standard on both ends (B-B) | Host or router (MDI) to switch (MDI-X) |
| Crossover | T568A on one end, T568B on the other | Like devices: switch to switch, router to router, PC to PC |
| Rollover (console) | Pin 1 to 8, 2 to 7... | Terminal to the console port, not a data link |

**Auto-MDIX** (`mdix auto`, enabled by default on 10/100/1000 copper ports) detects which cable is connected and swaps transmit and receive itself, so a straight-through or crossover cable both work. It needs the interface speed to be autonegotiated; with a fixed speed it may stay inactive, and a wrong cable type then means no link.

For a suspect copper cable, Catalyst 9000 switches run a Time Domain Reflectometer test that reports each pair as normal or faulty (open, short, impedance mismatch):

```text
SW1# test cable-diagnostics tdr interface GigabitEthernet1/0/2
SW1# show cable-diagnostics tdr interface GigabitEthernet1/0/2
```

> **Exam trap.** On a 100BASE-TX link only two pairs carry data: a cable with a broken pair 4-5 or 7-8 can work at 100 Mb/s and fail at 1000 Mb/s, where all four pairs are needed.

<!-- section: fiber-optics | objectives: 1.1.1 -->
## Fiber, transceivers and signal levels

| Fiber | Core | Light source | Typical optics | Distance |
| --- | --- | --- | --- | --- |
| Multimode (MMF) | 50 or 62.5 µm, graded OM1 to OM5 | 850 nm | 10GBASE-SR | Depends on the grade: 33 m on OM1, 82 m on OM2, 300 m on OM3, 400 m on OM4 |
| Single-mode (SMF) | About 9 µm | 1310 or 1550 nm laser | 10GBASE-LR, 10GBASE-ER | 10 km (LR), up to 40 km (ER) |

Both ends need the **same optic type** (SR with SR, LR with LR) on the right fiber, and each transmit strand must reach the other end's receive strand. Swapped strands, a multimode patch cord on a single-mode optic and a dirty LC connector are the classic causes of a down fiber link.

Digital optical monitoring shows the levels the optic measures, in dBm, with the alarm and warning thresholds:

```text
SW1# show interfaces TenGigabitEthernet1/1/1 transceiver detail
```

| Reading | Likely cause |
| --- | --- |
| Rx power below the low warning or alarm threshold | Dirty or damaged connector, too many patch panels, fiber too long, bent fiber, wrong fiber type |
| Rx power at the lowest value the optic can report, link down | No light received: swapped strands, broken fiber, far end shut down |
| Rx power above the high alarm threshold | Receiver overload: a long-reach optic on a short link without an attenuator (a 10GBASE-ER optic needs a 5 dB attenuator under 20 km) |
| Tx power out of range, abnormal temperature or voltage | Failing transceiver on this side |

Cisco's data sheet gives the receive range of each optic, for example -9.9 to -1.0 dBm for 10GBASE-SR and -14.4 to 0.5 dBm for 10GBASE-LR.

> **Exam trap.** Fiber has no duplex setting to get wrong and no 100 m limit: its limits are the optic type, the fiber grade and the received power. An SR optic on single-mode fiber, or an LR optic facing an SR optic, does not come up whatever the cable length.

<!-- section: hypervisors-vms | objectives: 1.2.1 -->
## Hypervisors and virtual machines

A **hypervisor** shares one physical server between several **virtual machines** (VMs). Each VM has its own virtual hardware (vCPU, memory, virtual disk, virtual NICs) and runs a complete guest operating system, isolated from the other VMs.

| Hypervisor type | Runs on | Examples | Use |
| --- | --- | --- | --- |
| Type 1 (bare metal) | Directly on the server hardware | VMware ESXi, Microsoft Hyper-V, KVM | Data centers and production servers |
| Type 2 (hosted) | As an application on a host operating system | VMware Workstation, Oracle VirtualBox | Labs and desktops |

Inside the host, a **virtual switch** connects the virtual NICs of the VMs to each other and to the physical NICs (uplinks). It can tag traffic with 802.1Q VLANs, so the physical switch port facing a virtualization host is usually an **802.1Q trunk** carrying the VMs' VLANs, often bundled with other uplinks in an EtherChannel (chapter 22). Network functions can also run as VMs: Cisco Catalyst 8000V is a virtual router running IOS XE on a hypervisor or in a public cloud.

<!-- section: containers | objectives: 1.2.1 -->
## Containers

A **container** packages an application with its libraries and dependencies, but not a whole operating system: all containers on a host share the host's **kernel**, and a **container runtime** (containerd, Docker Engine) starts them from **images** pulled from a registry. An orchestrator such as Kubernetes places containers on many hosts and restarts them when they fail.

| Need | Virtual machine | Container |
| --- | --- | --- |
| Isolation | Strong: separate kernel per VM | Process isolation on a shared kernel |
| Run a different operating system (Windows next to Linux) | Yes | No: the container uses the host kernel |
| Size and start time | Gigabytes, boots an OS in tens of seconds or more | Megabytes, starts in seconds or less |
| Typical network | Virtual NIC on a virtual switch, VLAN trunk to the physical switch | Virtual interfaces on a bridge inside the host, often NATed to the host's address |

Containers often run inside VMs. Catalyst 9000 switches can also host containerized applications next to IOS XE (application hosting).

> **Exam trap.** A container is not a lightweight VM with its own OS: it cannot run a different kernel than its host. "Each instance runs its own guest operating system" describes a VM; "shares the host kernel" describes a container; "runs directly on the hardware" describes a type 1 hypervisor.

<!-- section: key-points -->
## Key points

- Interface / line protocol: administratively down = local `shutdown`; down / down = Layer 1 (cable, far end, speed, optic); err-disabled = IOS shut the port for a detected violation.
- Duplex mismatch: link up and slow; CRC, frame and runts on the full-duplex side, late collisions on the half-duplex side. Speed mismatch: link down.
- Fixed on one end and `auto` on the other leads to half duplex on the auto side: configure both ends alike.
- Copper: 100 m, T568A/B, straight-through vs crossover, auto-MDIX on by default; gigabit needs all four pairs.
- Fiber: same optic type on both ends, right fiber grade, Tx to Rx; read Rx power in `show interfaces transceiver detail`.
- Type 1 hypervisor on the hardware, type 2 on a host OS; VMs have their own OS, containers share the host kernel.
