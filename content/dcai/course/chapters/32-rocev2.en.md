RDMA over Converged Ethernet lets a network adapter write directly into the memory of another server, or of its GPUs, without using the CPUs. It is fast only if every element of the path treats its packets correctly. This chapter covers objective 3.1.2 from the host to the fabric: the packet formats, the version and MTU a host really uses, the marking of the traffic, the congestion notification exchange, and the counters that prove that it works. The switch commands are in chapters 31 and 33, and the Cisco VIC adapter settings in chapter 37.

<!-- section: packet-and-versions | objectives: 3.1.2 -->
## RoCE and RoCEv2 on the wire

Both versions carry the same InfiniBand transport. Only the outer headers change:

| | RoCE (v1) | RoCEv2 |
| --- | --- | --- |
| Outer headers | Ethernet, EtherType `0x8915` | Ethernet, IPv4 or IPv6, UDP |
| Identified by | EtherType | UDP **destination port 4791** |
| Reach | One Layer 2 broadcast domain | Any routed path |
| DSCP and ECN | None: there is no IP header | Yes, in the IP header |
| ECMP | No IP or UDP fields to hash | Source port varies with the flow, chosen by the adapter |

Consequences for the design:

- In a routed leaf-spine fabric, only RoCEv2 crosses the spines. In a VXLAN fabric, Layer 2 can be extended for RoCE v1, but there is still no ECN, so nothing slows the senders before PFC acts.
- An access list, a firewall or a QoS class that must match RoCEv2 matches UDP destination port 4791. The source port is not fixed.
- The InfiniBand transport header holds the **destination queue pair**, the RDMA equivalent of a connection. The packets of one queue pair keep the same source port, so they follow the same ECMP path (chapter 34).

A receiver that finds a gap in the sequence numbers asks for a retransmission, and the operation is delayed. That is why RoCE wants a lossless class. NVIDIA's [RoCE documentation](https://networking-docs.nvidia.com/doca/sdk/RDMA-over-Converged-Ethernet) recommends PFC and says that it must be enabled on **all endpoints and switches** of the path. Global pause (IEEE 802.3x) would stop all traffic of the link, including management and storage.

> **Exam trap.** RoCEv2 uses UDP, but it is reliable: the retransmission is done by the InfiniBand transport in the adapter. "UDP, therefore loss does not matter" is wrong.

<!-- section: gid-and-version | objectives: 3.1.2 -->
## Which version does the host use?

An adapter can support both versions at once. For each IP address of the interface, it creates entries in its **GID table**, one per RoCE version, and the entry chosen by the application decides the version. On a Linux host with an NVIDIA adapter:

```bash
# Type of each GID entry: v1 or v2
grep . /sys/class/infiniband/mlx5_0/ports/1/gid_attrs/types/*

# RoCE version used by the RDMA connection manager: 1 = RoCE v1, 2 = RoCEv2
cma_roce_mode -d mlx5_0 -p 1
cma_roce_mode -d mlx5_0 -p 1 -m 2
```

- **No IP address, no usable RoCEv2 entry.** GID entries are created when an address is configured on the interface.
- **NCCL** 2.21 and later chooses the entry by itself, RoCEv2 by default (`NCCL_IB_ROCE_VERSION_NUM`, used only when no index is set). NVIDIA advises against setting `NCCL_IB_GID_INDEX` by hand on these versions: a wrong index leads to a queue pair error at start.

A typical symptom of a v1 entry: RDMA works between two servers of the same VLAN and fails between racks, while `ping` works everywhere.

<!-- section: mtu | objectives: 3.1.2 -->
## MTU: two values, one path

The **RDMA MTU** is the payload of one packet: a power of two, at most 4,096 bytes. It depends on the **Ethernet MTU** of the interface. For SMB Direct on Windows, Cisco's [RoCEv2 guide for UCS VIC adapters](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/RoCEv2-Configuration/4-1/b-RoCE-Configuration-Guide-4-1/b_RoCE_Config_Guide_Test_chapter_010.html) gives a rule: the highest power of two that is less than the Ethernet MTU. The table applies it:

| Ethernet MTU of the interface | RDMA MTU | Packets for a 1 MiB message |
| --- | --- | --- |
| 1500 | 1024 | 1,024 |
| 4200 | 4096 | 256 |
| 9000 | 4096 | 256 |

An interface left at 1500 sends four times as many packets for the same data. On NVIDIA adapters, `ibv_devinfo` shows the result as `active_mtu`.

- Choose an Ethernet MTU clearly above 4,096: the frame also carries headers. Cisco's page maps an Ethernet MTU of exactly 4096 to an RDMA MTU of 4096, which doesn't follow its own rule. Values such as 9000 don't increase the RDMA payload, but storage traffic over TCP benefits from them.
- The fabric must accept at least the MTU of the hosts, and **both hosts** must agree. The usual choice is 9000 on the hosts and 9216 on the switches.
- On NX-OS, the MTU of a no-drop class in the network-qos policy also sizes the headroom of PFC.

> **Exam trap.** A small `ping` or a short RDMA test succeeds when a switch on the path has a lower MTU, and only large messages fail. Test with the full packet size and with fragmentation disabled.

<!-- section: host-marking | objectives: 3.1.2 -->
## Marking the traffic on the host

The switches classify what the hosts mark. If the host sends DSCP 0, the packets go to the default queue: no PFC, no ECN, no error message.

**DSCP or ToS?** The IPv4 ToS byte (IPv6 Traffic Class) holds 6 bits of DSCP, then 2 bits of ECN. Host tools often want the whole byte, switches want the DSCP:

```text
ToS = DSCP x 4

RoCEv2 with DSCP 24:  ToS  96    RoCEv2 with DSCP 26:  ToS 104
CNP    with DSCP 48:  ToS 192

A packet with DSCP 24 on the wire:  98 = ECN-capable (ECT(0))   99 = marked by a switch (CE)
```

A host needs **three** settings, and they are independent:

```bash
# 1. Trust the DSCP (the default is the 802.1p priority) and enable PFC on priority 3 only
mlnx_qos -i eth2 --trust dscp
mlnx_qos -i eth2 --pfc 0,0,0,1,0,0,0,0

# 2. Mark the RDMA traffic with DSCP 24
mkdir -p /sys/kernel/config/rdma_cm/mlx5_0
echo 96 > /sys/kernel/config/rdma_cm/mlx5_0/ports/1/default_roce_tos
echo 96 > /sys/class/infiniband/mlx5_0/tc/1/traffic_class

# 3. ECN for priority 3: receiver side (np) and sender side (rp)
cat /sys/class/net/eth2/ecn/roce_np/enable/3
cat /sys/class/net/eth2/ecn/roce_rp/enable/3
```

- In step 1, the default table of the adapter maps DSCP 24 to 31 to priority 3 and DSCP 48 to 55 to priority 6. A DSCP outside 24 to 31 needs its own mapping, for example `mlnx_qos -i eth2 --dscp2prio set,40,3`.
- In step 2, `default_roce_tos` is the default for connections opened by the RDMA connection manager. Some NVIDIA support articles set the same value with the utility `cma_roce_tos`. The last command sets a global value for the queue pairs of the device.
- **The application can set its own value**, for example with `rdma_set_option()`. NCCL has the variable [`NCCL_IB_TC`](https://docs.nvidia.com/deeplearning/nccl/user-guide/docs/env.html). By default, it uses the traffic class configured for the communicator, or **0** if there is none. With DSCP 24, set `NCCL_IB_TC=96`, or force the global value on the adapter. `NCCL_IB_FIFO_TC` gives another class to its small control messages only.
- These settings are lost at reboot. In a Kubernetes cluster, let an operator apply them: NVIDIA's NIC configuration operator uses DSCP trust, PFC on priority 3, and DSCP 48 with 802.1p priority 6 for CNPs, but a ToS of **0** unless you change it ([documentation](https://docs.nvidia.com/networking/network-operator/nic-conf-operator/configuration-details)).

**Which DSCP?** There is no universal value. Cisco's 2023 validated design uses 24 for RoCEv2 and 48 for CNP, and the default proposed by Nexus Dashboard has changed between releases. What matters is that hosts, leafs and spines use the same.

> **Exam trap.** `NCCL_IB_TC=24`, or a ToS of 24 in `default_roce_tos`, marks DSCP **6**, because 24 / 4 = 6. The switch sends the traffic to the default queue.

<!-- section: cnp-exchange | objectives: 3.1.2 -->
## Congestion notification, step by step

The combination of ECN, CNP and rate control on the adapters is **DCQCN**. NVIDIA names the roles:

1. The sender transmits RoCEv2 packets with the ECN-capable bits set.
2. **Congestion point**: the switch whose egress queue passes the WRED threshold changes the bits to CE and forwards the packet.
3. **Notification point**: the *receiving* adapter sees CE and sends a **Congestion Notification Packet (CNP)** to the sender. It does not send one for each marked packet: a minimum interval applies, 4 microseconds by default.
4. **Reaction point**: the *sending* adapter lowers the rate of that flow, then raises it again step by step when no more CNPs arrive.

The CNP is itself a RoCEv2 packet, on UDP destination port 4791, with DSCP 48 by default on NVIDIA adapters. It must reach the sender **quickly**, on a path that may be congested in the other direction. Put it in the strict-priority queue, not in the no-drop queue of the data, where a PFC pause would delay it.

If the packets cross a VXLAN fabric, the VTEP copies the DSCP to the outer header. A spine marks the outer header, and the egress VTEP copies the mark to the inner packet, so the exchange still works between the hosts ([RoCE storage paper](https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/roce-storage-implementation-over-nxos-vxlan-fabrics.html)).

> **Exam trap.** The receiver sends the CNP, not the switch. A design with perfect ECN marks on the switches and ECN disabled on the hosts gives no congestion control at all.

<!-- section: end-to-end-requirements | objectives: 3.1.2 -->
## The requirements, from host to fabric

| Element | Requirement | Symptom if missing |
| --- | --- | --- |
| Host interface | IP address, RoCEv2 GID selected | Fails between subnets, works inside one |
| Host MTU | Clearly above 4,096, the same on both hosts | Low throughput, or large messages fail |
| Host marking | DSCP of the design, set also in NCCL | Traffic in the default queue, drops |
| Host PFC | Same priority as the switch, DSCP trusted | The host ignores the pauses, drops at the leaf |
| Host ECN | Sender and receiver roles enabled | CE marks but no slowdown, many PFC pauses |
| VLAN tag, if used | 802.1p priority equal to the no-drop CoS | Not lossless although the DSCP is correct |
| Leaf and spine | Same class, no-drop queue, ECN and MTU on **every** hop | Drops on one path only, intermittent slowness |
| Routing | Underlay reachability between the backend subnets | No connection |

One element out of line is enough: the class is lossless only if every link of the path is.

<!-- section: verify | objectives: 3.1.2 -->
## Proving that it works

RoCE traffic is processed by the adapter, so it does **not appear in the ordinary interface counters** of Linux, and `tcpdump` on the interface may show nothing. Read the RDMA counters, here for `mlx5_0`, in `/sys/class/infiniband/mlx5_0/ports/1/`:

| Counter in `hw_counters/` | Read it on | Meaning |
| --- | --- | --- |
| `np_ecn_marked_roce_packets` | Receiver | RoCEv2 packets that arrived with CE |
| `np_cnp_sent` | Receiver | CNPs it sent |
| `rp_cnp_handled` | Sender | CNPs it used to slow down |
| `rp_cnp_ignored` | Sender | CNPs it received but didn't use: check that ECN is enabled for the sender role |
| `out_of_sequence` | Receiver | Packets out of order: loss or per-packet load balancing |
| `packet_seq_err` | Sender | Sequence errors reported by the other side: retransmissions |
| `local_ack_timeout_err` | Sender | No acknowledgment in time |

Follow the chain, and stop at the first counter that does not move:

```text
Switch:    ECN marks in the RoCEv2 queue             increase
Receiver:  np_ecn_marked_roce_packets                increases
Receiver:  np_cnp_sent                               increases
Sender:    rp_cnp_handled                            increases
Switch:    PFC pauses                                stay low
```

- Marked packets but no CNP sent: the notification role is disabled on the receiver.
- CNPs sent but none handled: if `rp_cnp_ignored` grows, the reaction role is disabled. If not, they are lost or delayed on the way back. Check the class of DSCP 48 on every switch.
- All ECN counters at 0 with drops on the leaf: the traffic is not in the RoCEv2 queue. Check the marking, starting with NCCL.

Then measure with `ib_write_bw` between two hosts (chapter 41), first with host memory and then with GPU memory. If only the second is slow, the fabric is not the cause.

<!-- section: key-points -->
## Key points

- RoCE v1 is Layer 2 only (EtherType `0x8915`). RoCEv2 is routable, on UDP destination port 4791, with DSCP and ECN.
- The GID entry chosen by the application decides the version. It needs an IP address.
- RDMA MTU: a power of two, at most 4,096. An interface at 1500 gives 1,024, and one at 9000 gives 4,096.
- ToS = DSCP × 4. DSCP 24 is ToS 96. NCCL uses traffic class 0 unless a value is configured for the communicator or with `NCCL_IB_TC`.
- Host: trust DSCP, PFC on the same priority as the switch, ECN in both roles. The settings are not persistent.
- The switch marks CE, the receiver sends the CNP, the sender slows down. CNPs travel in the priority queue.
- Check the chain of counters: marked, CNP sent, CNP handled. PFC pauses must stay rare.
