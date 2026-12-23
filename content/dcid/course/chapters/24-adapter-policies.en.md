Two hosts with the same Cisco VIC can behave very differently: one spreads its traffic over sixteen CPU cores, the other fills a single core and drops packets. The difference is the **adapter policy**, which sets the host side of each vNIC and vHBA: queues, interrupts, offloads and timers. It doesn't choose the VLAN, the bandwidth or the QoS class. This chapter covers objectives 2.3.2 (Ethernet) and 2.3.3 (Fibre Channel). Chapter 23 explained which vNICs and vHBAs to create. Here the question is when the defaults are enough.

<!-- section: start-from-defaults | objectives: 2.3.2, 2.3.3 -->
## Start from the policy of the operating system

Cisco provides ready-made policies for each supported operating system, for example VMWare, Linux and Windows. The [UCS Manager storage guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/4-2/b_UCSM_GUI_Storage_Management_Guide_4_2/b_UCSM_GUI_Storage_Management_Guide_chapter_01001.html) asks you not to modify the default policies themselves unless Cisco support tells you to. If a value must change, create another policy.

| Situation | Decision |
| --- | --- |
| Ordinary load, supported operating system | The policy of that operating system |
| Storage vendor publishes values | A named policy with the vendor's values. Cisco says that storage vendors often require non-default settings |
| A measured symptom (drops, one busy core, slow path failover) | A named policy that changes the setting responsible |
| One workload differs on the same server | A separate vNIC or vHBA with its own policy |

A policy is shared. Changing it affects every server that uses it, and new settings may need a reboot. In UCS Manager the policy is attached to the vNIC or vHBA in the service profile or in its template. In Intersight, the Ethernet Adapter and Fibre Channel Adapter policies are attached inside the LAN and SAN Connectivity policies, and the server profile must be deployed again. The deployment stages the change; *Activate* then restarts the server to apply it, so it can wait for the maintenance window.

> **Exam trap.** "Give storage traffic priority" and "make this vNIC lossless" are not adapter policy questions. They are answered by the QoS policy and the system class. The adapter policy decides how the host processes the traffic.

<!-- section: queues-and-interrupts | objectives: 2.3.2 -->
## Ethernet: queues, completion queues and interrupts

A frame received by the VIC waits in a **receive queue** until a CPU core processes it. With several queues, several cores work in parallel. The other counts follow from the first two:

| Resource | Rule in Cisco's [VIC 15000 paper](https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/unified-computing-system-adapters/ucs-vic-15000-series-ether-fabric-wp.html) |
| --- | --- |
| Completion queues | Transmit queues + receive queues, on every operating system |
| Interrupts, current Linux driver | The larger of the two queue counts, + 2; [at least 8](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/4-3/b_UCSM_Network_Mgmt_Guide_4_3/b_UCSM_Network_Mgmt_Guide_chapter_01010.html) with RoCEv2 |
| Interrupts, ESXi | Completion queues + 2 |
| Interrupts, Windows | 512, or 2 × CPU cores + 4 |

The Intersight procedure for ESXi adds a step: it rounds the result up to the next power of two. The rounded value also satisfies the first rule, so it is the safe one to plan with.

The recommended starting point has 1 transmit queue, 8 receive queues, 9 completion queues and rings of 4,096 descriptors, with receive side scaling enabled. More queues only help if free cores exist to serve them.

These resources belong to the adapter, and all the vNICs share them. The VIC 15000 has 3,072 interrupts, and the paper reports errors at vNIC creation above 2,000 completion queues. Check the total before you add vNICs:

```text
Windows host, 64 cores, 6 vNICs on one VIC 15000

512 interrupts per vNIC        6 x 512            = 3,072   no margin
Cisco's limit with 512                               5 vNICs at most
2 x cores + 4 per vNIC         6 x (2 x 64 + 4)   =   792   fits
```

The design keeps the six vNICs and lowers the interrupt count.

<!-- section: receive-scaling | objectives: 2.3.2 -->
## Ethernet: which feature spreads the load

Several features share the receive work between cores. They don't solve the same problem.

| Requirement or symptom | Feature | Why |
| --- | --- | --- |
| Many flows to one bare-metal host or one large virtual machine, one core saturated | **RSS** | It spreads flows over the receive queues with a hash of the headers |
| A dedicated queue for each virtual machine, on a host with fewer machines than queues | **VMQ** (NetQueue on ESXi) | It assigns a queue to a machine, with at most 16 VMQs per vNIC on the VIC 15000 |
| The same on Hyper-V, with several queues per machine | **VMMQ** | Several receive queues for one virtual port; Cisco's recommendation on the VIC 15000 |
| Processing on the core where the application runs | **Accelerated RFS** | It improves the use of the CPU cache; disabled by default, Linux only |
| Overlay traffic (VXLAN, NVGRE, GENEVE) that loads the CPU | The **offload** of that protocol | The adapter does the work for the encapsulated packets |

On ESXi, RSS and VMQ are mutually exclusive. To use RSS with several transmit queues, disable the VMQ connection policy.

> **Exam trap.** RSS balances **flows**, not packets. A single backup stream stays in one queue, on one core. More receive queues don't make it faster.

**Rings and bursts.** The ring size is the number of descriptors in each queue. A larger ring absorbs a burst while the CPU catches up, and it uses more host memory. The maximum is 4,096 on older adapters and 16,384 on the VIC 15000. When the `rx_no_bufs` counter of an ESXi host increases, the host is processing packets too slowly: Cisco advises more receive queues, a larger ring, or both.

**Interrupt coalescing.** The adapter can wait a short time before it interrupts the CPU, in order to group packets. A longer timer costs latency and saves CPU. A value of 0 turns the wait off, for a low-latency application on a host with free CPU.

**TCP offloads** move work from the CPU to the adapter: checksums, *large send* (the adapter cuts outgoing data into segments) and *large receive* (it joins incoming segments).

<!-- section: incompatibilities | objectives: 2.3.2 -->
## Ethernet: features that don't combine

RoCEv2 is enabled in the Ethernet adapter policy, but it brings constraints that shape the whole vNIC layout. The [Intersight VIC guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/IMM-VIC-Config-Guide/imm-vic-configuration-guide/m-guidelines--limitations--and-requirements.html) gives these limits:

| Feature | Design consequence |
| --- | --- |
| RoCEv2 | At most two RoCEv2 vNICs per adapter, so one per fabric. No fabric failover. On Linux, no bonding. A no-drop system class is needed from end to end (chapter 19) |
| SR-IOV | Not on the same vNIC as VXLAN, GENEVE offload, QinQ, VMQ or VMMQ, RoCE or usNIC |
| VMQ and VMMQ | Not on two different vNICs of the same adapter |

When two requirements conflict, give each one its own vNIC, then check that the limit is per vNIC and not per adapter.

<!-- section: fc-timers | objectives: 2.3.3 -->
## Fibre Channel: how fast a path failure is reported

A server has two vHBAs, one per fabric, and multipathing software in the operating system. The Fibre Channel adapter policy decides how long the adapter waits before it tells that software that something is lost.

| Setting | UCS Manager default | When to change it |
| --- | --- | --- |
| **Port Down Timeout** | 30,000 ms | Time a remote port may be offline before the SCSI layer is told. Cisco recommends 10,000 ms for ESXi and 5,000 ms for a port used by Windows to boot from SAN |
| Link Down Timeout | 30,000 ms | The same idea for the uplink; Windows only |
| FLOGI and PLOGI timeouts | 4,000 and 20,000 ms | Wait before a new login attempt. For a boot vHBA, 5 seconds or less (PLOGI: 4,000 ms to boot Windows): from 20 seconds, the SAN boot can fail |
| **FCP Error Recovery** | Disabled | Enable it for **tape** libraries |

A long port down timeout hides short interruptions, but the host keeps waiting for a dead path. A short one lets multipathing act sooner, and it reports a brief event as a failure. With two healthy fabrics, the shorter value is usually right. With a single path, no other path exists, and a short timeout only brings errors to the application earlier.

> **Exam trap.** FCP Error Recovery doesn't speed up the failover between disk paths. It adds sequence-level recovery for tape devices. Path failover depends on the timeouts and on the multipathing software.

A backup server that writes to tape and reads from a disk array has two different needs. Give it separate vHBAs, each with its own policy, instead of one compromise.

<!-- section: fc-queues | objectives: 2.3.3 -->
## Fibre Channel: how many commands may wait

| Setting | Scope | Default and range |
| --- | --- | --- |
| **I/O Throttle Count** | Pending I/O for the whole **vHBA** | 256; 256 to 1,024 in UCS Manager, 1 to 1,024 in Intersight |
| **LUN Queue Depth** | Commands for each **LUN** | 20; 1 to 254 |
| Maximum LUNs per target | LUNs that the driver shows to the host | Up to the operating system |

Two facts limit what the policy can do. According to Cisco's [guide on these tunables](https://www.cisco.com/c/dam/en/us/solutions/collateral/data-center-virtualization/unified-computing/guide-c07-730811.pdf), the LUN queue depth of the policy applies only to **Windows**: on Linux and ESXi, it is changed in the operating system. And the throttle count changes only at boot. The guide adds that the defaults remain right for most architectures.

The reason to touch these values is often to **lower** them. Each array port accepts a limited number of commands, and all the hosts connected to it share that number. Higher values on every host move the queue from the hosts to the array.

FC-NVMe is chosen elsewhere: the vHBA has a type, `fc-initiator` for SCSI or `fc-nvme-initiator` for NVMe. A host that needs both protocols gets separate vHBAs. Their policies differ too: in Cisco's [FlashStack design](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_m7_vmware_8_ufs_fc.html), the Intersight policy for NVMe has 16 I/O queues, so that several cores share the work, and the standard VMware policy has one.

<!-- section: worked-example | objectives: 2.3.2, 2.3.3 -->
## Worked example: an ESXi cluster and a backup server

```text
12 ESXi hosts, managed by Intersight, VIC 15420, one vHBA per fabric

R1  A virtual firewall receives thousands of flows. One core of its host
    is at 100 %, the others are free, the link is at 30 %
R2  Short bursts increase rx_no_bufs on several hosts. Reduce the drops
R3  Multipathing must learn of a lost target port within 10 seconds
R4  On each fabric, the 12 hosts share one array port that accepts
    2,048 commands. The hosts must never exceed it
R5  A separate Linux server writes to a Fibre Channel tape library
```

The calculation for R4: 2,048 / 12 = 170.7, so at most 170 commands per vHBA. A count of 160 gives 12 × 160 = 1,920.

| Option | Result |
| --- | --- |
| A. Default policies everywhere | Fails R3 (30 seconds) and R4 (12 × 256 = 3,072) |
| B. Maximum values: 16 queues, throttle count 1,024 | Fails R4 by a wide margin (12,288) |
| C. VMQ enabled for the firewall, Fibre Channel as in D | Fails R1: the flows of this machine stay in its own queue |
| D. ESXi vNIC policy with RSS, 8 receive queues and larger rings; vHBA policy with a port down timeout of 10,000 ms and a throttle count of 160; a third policy with FCP Error Recovery for the tape vHBA | Meets all |

The same requirement in **UCS Manager** has another answer, because its minimum throttle count is 256. One port then supports 2,048 / 256 = 8 hosts, so the 12 hosts need two array ports per fabric, with 6 hosts on each: 6 × 256 = 1,536.

**Cost of option D.** Three policies to document and to review at each change of the array or of the operating system, and one planned reboot of each host, one after the other.

**What it doesn't solve.** If the array port itself is saturated, the hosts wait in their own queues instead. More throughput needs more ports or fewer hosts per port (chapter 34).

<!-- section: key-points -->
## Key points

- Start from Cisco's policy for the operating system. Create a named policy when a vendor document or a measured symptom requires it, and never edit the default one.
- Completion queues = transmit + receive queues. Count queues and interrupts for all the vNICs of the adapter: 3,072 interrupts on a VIC 15000.
- RSS spreads many flows of one host or machine; VMQ gives a queue to each machine; on ESXi, choose one of them.
- Larger rings absorb bursts. A longer interrupt timer saves CPU and costs latency.
- RoCEv2: two vNICs per adapter at most, no fabric failover, and a no-drop class.
- Port Down Timeout sets how late multipathing hears of a lost port: 30 seconds by default, 10 recommended for ESXi.
- FCP Error Recovery is for tape.
- The I/O throttle count is per vHBA, and the LUN queue depth is per LUN and read only by Windows. Multiply by the number of hosts and compare with the array port.
