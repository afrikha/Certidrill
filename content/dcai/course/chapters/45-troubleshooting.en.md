"The training job is slow" is the usual ticket, and it names no layer. This chapter covers objective 4.4.1: how to go from a symptom to a cause in the network, the compute nodes or the storage, with system messages and with the management tools (Nexus Dashboard, Intersight and the command line). Chapters 31, 32 and 44 explain the PFC, ECN and RDMA counters, the message formats and time correlation; here you use them. Commands are for NX-OS 10.6(x) and NVIDIA GPUs on Linux.

<!-- section: method | objectives: 4.4.1 -->
## Start with the scope, not with the tool

Synchronous training runs at the speed of its slowest element, so an average over the cluster hides the fault. First ask **who** is affected:

| Scope of the symptom | Suspect first | First check |
| --- | --- | --- |
| Every job that uses one server | The server: GPU, PCIe, NIC, cooling | Intersight alarms, kernel log |
| Jobs on many servers, always the same rail | One leaf, or its uplinks | Leaf counters in Nexus Dashboard |
| One interface with errors, few jobs | Cable or transceiver | CRC and optical power |
| All multi-server jobs, single-server jobs normal | Backend fabric or its QoS | PFC, ECN and drops |
| Slow at start and during checkpoints only | Storage or its network | Storage throughput by path |
| One job only, others normal on the same nodes | The job: image, variables, data | Job log, NCCL messages |

Then follow the same order every time:

1. **Define** the symptom with a figure and a start time.
2. **Look for a change** at that time: audit logs, firmware, cabling, a policy.
3. **Isolate** the layer with a test that removes the others.
4. **Correct one thing**, then run the same test again.

| Test | What it exercises |
| --- | --- |
| `ib_write_bw` between two hosts, host memory | NIC, cable and fabric between these two hosts |
| `ib_write_bw --use_cuda=0`, GPU memory | The same, plus the NIC-to-GPU path (GPUDirect RDMA) |
| `dcgmi diag -r 3` on one node | GPUs, PCIe, NVLink and power of this node |
| `gdsio` | Storage and its network, from this client |

> **Exam trap.** A good `ib_write_bw` result does not clear the whole fabric. It tests one pair of hosts. A fault on another uplink, or one that appears only when many servers send together, stays invisible.

<!-- section: job-view | objectives: 4.4.1 -->
## From the job to the interface with Nexus Dashboard

[Nexus Dashboard 4.3.1](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-ai_ml-data-center-vxlan.html) opens the right starting point when Slurm is integrated: **Manage > Fabrics >** the AI fabric **> AI jobs**. Open the slow job, then use its tabs:

| Tab | Question it answers |
| --- | --- |
| Anomalies, GPUs | What is wrong on the switches, server NICs and GPUs of this job? |
| Topology | Which leafs, servers and GPUs does it use? |
| Interface analytics | Which interfaces have drops, CRC errors, RDMA NACKs or CNPs? |
| Optics | Which transceiver is abnormal, and which GPU NIC is behind it? |

Each anomaly explains what is wrong, its impact and how to fix it. For a path problem, use **Analyze > Analysis Hub > Connectivity**. Its ELAM option needs an **active flow** between the two hosts, and can't be combined with OAM.

Sometimes the tool itself fails:

| Missing in the view | Probable cause |
| --- | --- |
| Server NIC metrics; an anomaly after 15 minutes without data | DOCA Telemetry Service or Fluent Bit stopped on the server, or a TLS error |
| GPU data for one server | DCGM Exporter stopped, or a hostname that differs between DCGM Exporter, Slurm and LLDP. After a correction, run the fleet collector again |
| Topology of last week's job looks wrong | The view shows the **current** topology |
| GPU details of a very short job | It started and ended between two synchronizations with Slurm (5 minutes) |

> **Exam trap.** No data is not the same as no fault. If only the NIC statistics disappear while the job continues, repair the telemetry agent before you touch the fabric.

<!-- section: physical-errors | objectives: 4.4.1 -->
## Physical errors: CRC, stomped CRC and optics

RoCEv2 recovers badly from loss, so a few errors are visible in the step time. Find the ports whose counters **increase**:

```text
LEAF1# show interface counters errors non-zero
LEAF1# show interface ethernet 1/12 transceiver details
LEAF1# show pie interface ethernet 1/12 link-flap-rca
```

Nexus 9000 Cloud Scale switches use cut-through switching by default: they start to forward a frame before they can check its CRC. A corrupted frame therefore crosses several switches, marked as bad: this is a **stomped CRC**. The port that shows errors is not always the one with the bad cable:

| Counter that grows on a receiving port | Where the fault is |
| --- | --- |
| CRC, **not** stomped | On **this link**: cable, transceiver or the transmitter of the neighbor |
| **Stomped CRC** | **Further away**: the neighbor forwards frames that it received already damaged. Repeat the check on the neighbor |

The [separate stomped CRC counter](https://www.cisco.com/c/en/us/support/docs/switches/nexus-9000-series-switches/216239-nexus-9000-cloud-scale-asic-crc-identifi.html) exists since NX-OS 10.2(1). The CRC counter includes both types, so CRC minus stomped CRC gives the frames damaged on this link: one port can reveal two faults.

For the optics, `transceiver details` compares each value with its thresholds: `--` is below the low alarm, `-` below the low warning, `+` and `++` above the high ones. Low Rx power points to a dirty connector, a damaged fiber or a weak remote transmitter. On Cloud Scale switches with NX-OS 10.2(1) or later, [`show pie interface`](https://www.cisco.com/c/en/us/support/docs/switches/nexus-9000-series-switches/221572-troubleshoot-link-flap-issue-on-nexus-90.html) gives a root cause for a flap (`link-flap-rca`) or for a port that stays down (`link-down-rca`). "No PCS alignment detected" means: compare the FEC, the speed and the autonegotiation with the peer.

For a flapping link, work in this order: the system messages (port, time); the event history, which separates a link failure from a port that LACP initializes again; `show pie`; the replacement of the component it names; and, if the flaps continue, a swap test, **one component at a time**.

<!-- section: congestion-source | objectives: 4.4.1 -->
## Congestion: find the source, not the victim

PFC spreads backwards, so the server that complains is often a victim, several switches away from the cause. Here, servers on LEAF2 are slow:

```text
LEAF2# show interface priority-flow-control
Port               Mode Oper(VL bmap)  RxPPP      TxPPP
Ethernet1/49       On   On  (8)        1870412    0

SPINE1# show interface priority-flow-control
Port               Mode Oper(VL bmap)  RxPPP      TxPPP
Ethernet1/1        On   On  (8)        2210934    0
Ethernet1/2        On   On  (8)        0          1870412

LEAF1# show interface priority-flow-control
Port               Mode Oper(VL bmap)  RxPPP      TxPPP
Ethernet1/7        On   On  (8)        48210377   0
Ethernet1/49       On   On  (8)        0          2210934
```

Go from RxPPP to RxPPP. LEAF2 receives pauses from SPINE1 (port 1/2). SPINE1 receives them from LEAF1 (port 1/1). LEAF1 receives them from the **server on port 1/7**, which nobody pauses. That server is the source: its NIC, PCIe path or driver cannot absorb the traffic. If LEAF1 sent pauses without receiving any, the cause would be LEAF1 itself: several senders toward one port (incast), or a slower port.

Two system messages often come first:

| Message or event | What it means | What it does **not** mean |
| --- | --- | --- |
| `%TAHUSD-SLOT1-4-BUFFER_THRESHOLD_EXCEEDED: Module 1 Instance 0 Pool-group buffer 90 percent threshold is exceeded!` | The egress buffer of one ASIC slice reached 90% (default): an output port is oversubscribed | That packets are lost. It also does not name the port |
| Syslog that a PFC queue is stuck, from the watchdog | A no-drop queue has been paused too long; its packets are dropped, unless `disable-action` is set | That the switch is faulty: look at what is connected to the port |

After the [buffer message](https://www.cisco.com/c/en/us/support/docs/switches/nexus-9000-series-switches/217340-understand-the-tahusd-buffer-threshold-e.html), `show interface hardware-mappings` gives the ports of that slice, `show interface counters errors` shows which one has **OutDiscards**, and `show queuing interface ethernet 1/7` gives the drops and the queue depth for each QoS group.

Next, read **which QoS group** drops:

- **Drops in the RoCEv2 group.** The class is not lossless on this hop, or the watchdog shut the queue (`show queuing pfc-queue detail`).
- **RoCEv2 group empty, drops in group 0.** The traffic is not classified. Check the DSCP on the host (NCCL uses traffic class 0 unless you set it), then the ingress policy of the port with `show policy-map interface ethernet 1/7`.
- **No drops, one uplink full, the others half empty.** Load distribution, not capacity. See chapter 34.

> **Exam trap.** A longer watchdog interval, or a higher syslog threshold, removes the message and not the problem.

<!-- section: compute-messages | objectives: 4.4.1 -->
## Compute: Xid messages and GPU health

The NVIDIA driver writes GPU faults to the kernel log with the prefix `NVRM: Xid`. The number decides the action ([Xid catalog](https://docs.nvidia.com/deploy/xid-errors/analyzing-xid-catalog.html)):

```text
$ sudo dmesg | grep -i xid
NVRM: Xid (PCI:0000:5a:00): 79, GPU has fallen off the bus.
```

| Xid | Meaning | First action |
| --- | --- | --- |
| 13, 31 | GPU exception or memory page fault, usually an application bug | Restart the job and check its code. If it repeats on the same GPU, run a diagnostic |
| 45 | Cleanup after an application stopped | With another Xid, follow the other one. Alone, restart the application |
| 48 | Uncorrectable (double-bit) ECC error | Reset the GPU |
| 63 | A memory row is being remapped | Reset at the next maintenance: the remapping needs it |
| 64 | Row remapping **failed** | Reset the GPU, contact support |
| 74 | NVLink error to another GPU or an NVSwitch | Decode the message; contact support if it persists. A healthy GPU logs it too when its **peer** fails |
| 79 | The GPU is no longer reachable over PCIe | Contact support; check the PCI events in the system logs |
| 94 / 95 | **Contained** / **uncontained** memory error | Restart the affected application / reset the GPU before any restart (without MIG, NVIDIA's triage guide asks for a reboot of the node) |
| 154 | Summary of the recovery action for the other Xids: none, drain, GPU reset, node reboot | Follow it: it **overrides** the actions above |

In Kubernetes, the device plugin removes a GPU from the allocatable list after a critical Xid. A node with eight GPUs then shows seven, and a pod that asks for eight stays Pending. Check with `kubectl describe node`, then the log of the device plugin. With Slurm, `scontrol show node` gives the reason why a node is down.

**No error, but slow.** Compare the GPU with its neighbors:

| Observation with nvidia-smi or DCGM | Cause to check |
| --- | --- |
| HW Thermal Slowdown active | Fans, airflow, temperature. The hardware divides the clocks by 2 or more |
| HW Power Brake active | A signal from outside the GPU, for example the power supply of the server |
| SW Power Cap active | The GPU reached its power limit. This can be normal at full load |
| PCIe link width below the maximum **under load** | Riser, slot or seating. When the GPU is idle, a reduced link is normal |

`dcgmi health` watches in the background without disturbing jobs. `dcgmi diag` is an active test that needs exclusive access to the GPUs: drain the node first.

**All GPUs present, but CUDA does not start.** On an NVSwitch server such as HGX A100, "system not yet initialized" (`cudaErrorSystemNotReady`) means that **Fabric Manager** is not running or could not initialize the system. With driver releases **earlier than 620**, its package version must match the driver version. From 620, Fabric Manager has its own version numbers. Check `systemctl status nvidia-fabricmanager` and `/var/log/fabricmanager.log`.

> **Exam trap.** On such a server, `nvidia-smi` lists eight healthy GPUs and every CUDA program fails: suspect Fabric Manager, do not replace the GPUs.

<!-- section: intersight-nccl | objectives: 4.4.1 -->
## Compute: Intersight and the collective library

Intersight sees the server below the operating system. In **Operate > Servers**, open the server, read the alarm, then its recommended action in the [alarms reference guide](https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/IMM_Alarms_Guide/b_cisco_intersight_alarms_reference_guide.pdf):

| Alarm or view | Use |
| --- | --- |
| `GraphicsCardTemperatureCritical` | Check the fans of the server first |
| `ComputeBladeThrottle` | A thermal, power or protection condition slows the blade. Check also the chassis power and fan alarms |
| `MemoryUnitUncorrectableError` | Download the system event log, then look for persistent ECC errors |
| HCL Status | Is this combination of server, firmware, adapter, operating system and driver validated? |
| Connectivity view | Link state of each vNIC, with the reason and the pinned uplink |
| Collect Tech Support Bundle | Evidence for a TAC case; the file appears in **System > Diagnostic Data** |

If a new VLAN makes one vNIC go down after a profile deployment, check the uplinks: in end-host mode, a single uplink or port channel must carry **all** the VLANs of the vNIC.

When the hardware is healthy, read the job. `NCCL_DEBUG=INFO` shows the interfaces and the transport that NCCL selected:

| Symptom | Probable cause |
| --- | --- |
| Hang or failure at start, link up | NCCL chose an interface that cannot reach the other nodes: set `NCCL_SOCKET_IFNAME` |
| `ibv_reg_mr failed` or `ibv_create_qp failed` | Locked memory limit too low: `ulimit -l` must be unlimited, also **inside a Slurm job** |
| `ibv_modify_qp failed … Invalid argument` | Wrong GID index. Since NCCL 2.21 it is selected automatically: remove `NCCL_IB_GID_INDEX` |
| `failed to extend /dev/shm/…` in a container | Shared memory too small: `--shm-size` |
| RDMA good from host memory, slow from GPU memory | GPUDirect RDMA: module `nvidia-peermem` (to load at **each start** of the node) or DMA-BUF missing, or PCIe ACS sends the traffic through the CPU |
| Job frozen in the middle of a run, no error | `ncclras` lists the ranks that are late or do not answer, with their node. A few late ranks are normal while the counts increase; counts that no longer change mean a stuck job |
| Network error after about 30 seconds | Retries exhausted (4.096 µs × 2^20 × 7 by default): a cut path or a dead peer |

Convert late ranks to a server, a GPU and an adapter: with eight GPUs per server, rank 14 is GPU 6 of the second server. Late ranks on one rail point to its leaf or to a host on it. `ncclras -D` compares the environment of the ranks (versions, variables, errors) but does not test the paths. When bandwidth is good and the tail latency poor, use `ib_write_lat`, and `rdma statistic` for retries and timeouts.

> **Exam tip.** The rank that reports the timeout is often healthy: it waited for another one. Look for the rank that stopped first.

<!-- section: storage | objectives: 4.4.1 -->
## Storage: slow loads and slow checkpoints

A regular fall of GPU use with a peak of write traffic is a checkpoint, and a fault only if it lasts longer than designed. **Calculate before you open a tool.** A 2 TB checkpoint should take 80 s at the design rate of 25 GB/s. It takes 160 s, so the real rate is 2,000 / 160 = 12.5 GB/s, which is exactly 100 Gb/s. If the storage path has two 100 Gb/s links, all the traffic probably uses one: check the bond, the hashing or a link that is down.

Then separate the paths with [gdsio](https://docs.nvidia.com/gpudirect-storage/troubleshooting-guide/troubleshooting-performance.html), on the same file system:

| gdsio option | Path | Interpretation |
| --- | --- | --- |
| `-x 1` | Storage to CPU memory | Slow here too: storage system or network, not the GPU |
| `-x 2` | Storage to CPU, then GPU | The reference without GPUDirect Storage |
| `-x 0` | Storage directly to GPU memory | No better than `-x 2`: GPUDirect Storage is probably not used |

Compare the three results: only `-x 0` slow, the direct transfers between adapter and GPU, or GPUDirect Storage itself; `-x 0` and `-x 2` slow, the connection of the GPU, which both paths use; all three slow, the storage or its network.

When compatibility mode is allowed, GPUDirect Storage **fails silently**. If the file system does not support it, the mount is in the **denylist** of `/etc/cufile.json`, or the `nvidia-fs` driver is not loaded, the data takes the CPU path: the job works, only slower. `gdscheck -p` shows whether `allow_compat_mode` is true. To prove the fallback, set the log level to `TRACE` in `/etc/cufile.json` and look for `cufile IO mode: POSIX` in `cufile.log`.

| Other symptom | Check |
| --- | --- |
| The mount works, small files are fine, large transfers hang | MTU on the path. Test `ping -M do -s 8972` for an MTU of 9000 (28 bytes of headers) |
| Slow scratch or boot volume on one server | Intersight: `StorageVirtualDriveDegraded`, a failed drive or a rebuild |

> **Exam trap.** A degraded virtual drive still serves data, so the operating system may report nothing. The alarm in Intersight is the evidence.

<!-- section: key-points -->
## Key points

- Scope first, then isolate the layer with a test, then change one thing at a time.
- CRC without stomping: this link. Stomped CRC: a link further away, go to the neighbor.
- Follow growing RxPPP from switch to switch. The device that sends pauses and receives none is the source.
- `BUFFER_THRESHOLD_EXCEEDED`: an oversubscribed output port, not certain loss.
- Drops in QoS group 0 with an empty RoCEv2 group: a marking or classification error.
- Xid 13 and 31: application first. 48, 64, 95: reset. 63: reset at the next maintenance. 79: PCIe or hardware. 154: overrides the others.
- "System not yet initialized" on an NVSwitch server: Fabric Manager.
- `dcgmi diag` needs exclusive access to the GPUs, `dcgmi health` does not.
- Storage: compare the measured rate with the design, then the gdsio paths. No gain from GPUDirect Storage: suspect compatibility mode.
