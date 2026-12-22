Failover and clustering (chapters 14 and 15) protect against the loss of a device. The three options of this chapter protect against the loss of a **link** or a **path**, on a single device or a pair: EtherChannels bundle links to the same neighbor (topic 1.3.a), ECMP uses several next hops at the same time (1.3.c), and static route tracking replaces a next hop that stops answering (1.3.d). This chapter gives the configuration, limits and verification of each.

<!-- section: which-option | objectives: 1.3.1, 1.3.3, 1.3.4 -->
## Which option for which failure

| Requirement | Answer |
| --- | --- |
| More bandwidth and link redundancy toward one switch, or one vPC or VSS pair | EtherChannel |
| Two ISPs on two interfaces, both used at the same time | ECMP zone with equal-metric default routes |
| Return traffic of a connection may arrive on the other ISP interface | ECMP zone |
| Two ISPs, the second only when the first fails | Two default routes with different metrics, and tracking on the primary |
| The link to the ISP router stays up while the network behind it is down | Static route tracking |
| Survive the loss of the firewall itself | Failover or clustering |

A plain static route is naive: the device removes it only when the **associated interface goes down**. If the next hop fails behind a switch, the interface stays up, the route stays in the table and the traffic is lost.

<!-- section: etherchannels | objectives: 1.3.1 -->
## EtherChannels: rules and limits

An EtherChannel is an 802.3ad logical interface, called a **port-channel interface**, that bundles physical links into one channel group. Once created, you configure it like a physical interface: name, zone, addresses, subinterfaces.

| Rule | Value |
| --- | --- |
| EtherChannels per device | Up to 48, depending on the interfaces of the model |
| Active member interfaces | Up to 8 per channel group (16 on the ISA 3000) |
| Members | Same type and speed; the first interface added sets the properties. RJ-45 and SFP ports can't be mixed |
| Member failure | Traffic is rebalanced over the remaining members |
| Member configuration | Remove the name of an interface before you add it to the group |
| LACP mode | **Active** (default and recommended) or **On** (no LACP); **Passive** exists on the ISA 3000 only |
| LACP rate (3100, 4200, 6100) | **Normal** (slow) by default, or **Fast** |
| Load balancing | Hash of the source and destination IP addresses; other criteria on the ISA 3000 only |
| MAC address | One address shared by all the members |

Where the EtherChannel is created depends on the platform:

- **Secure Firewall appliances** (3100, 4200 and 6100, for example): in the Management Center, on the interfaces page of the device.
- **Firepower 4100/9300**: in the chassis software (**FXOS**), not in the Management Center. It stays suspended (Active) or down (On) until it is assigned to a logical device.
- **Firewall Threat Defense Virtual**: EtherChannels can't be added.
- **Firepower 1010 and Secure Firewall 1210/1220**: switch ports and VLAN interfaces can't be members.

**LACP or On.** With Active, the two ends exchange LACP messages and check the configuration of each link. With **On**, nothing is negotiated or checked, no standby interface can replace a failed one, and the other end must also be On. Cisco recommends Active for data EtherChannels. The exception is the cluster control link, where On is recommended.

**Switch side.** Members of one EtherChannel can go to two switches that act as one (VSS or vPC), not to two independent switches. The device drops LACP messages that carry a VLAN tag: remove native VLAN tagging (`vlan dot1Q tag native`) on the switch ports that face the firewall.

> **Exam trap.** The hash uses addresses, not load. A single large transfer between two hosts stays on **one** member link, so an EtherChannel of four links doesn't make one flow four times faster.

<!-- section: etherchannel-high-availability | objectives: 1.3.1 -->
## EtherChannels with high availability, and verification

- **One EtherChannel per firewall.** For an Active/Standby pair connected to a VSS or vPC pair, create a separate EtherChannel on the switches for each unit. If the links of both units shared one, the switches would also send traffic to the standby unit.
- **As failover or state link**, an EtherChannel is accepted, but only **one** member interface is used at a time, to prevent out-of-order packets: you gain redundancy, not bandwidth. The same EtherChannel, with the same members, must exist on both units, and it can't be modified while it is the failover link: disable high availability temporarily first.
- **In an inline set**, an EtherChannel can be a member interface; ports with hardware bypass can't join an EtherChannel (chapter 12).

To configure one: enable the member interfaces and leave them without a name; add the EtherChannel with an ID; select the members; set the LACP mode and rate; give the port-channel its name, zone and address; enable it, because port-channel interfaces are **disabled by default** on Firepower and Secure Firewall models; save and deploy.

```text
> show port-channel summary
Number of channel-groups in use: 1
Group  Port-channel  Protocol    Ports
------+-------------+-----------+-----------------------------------------------
1      Po1             LACP    Gi3/1   Gi3/2   Gi3/3
```

To see which member a given flow uses, `show port-channel 1 load-balance hash-result` followed by the addresses answers with a line such as `Would select GigabitEthernet3/2 of Port-channel1 based on algorithm src-dst-ip`.

> **Exam trap.** "The members are up but the new EtherChannel is down." Before you suspect LACP, check that the port-channel interface itself is enabled.

<!-- section: ecmp-zones | objectives: 1.3.3 -->
## Equal-cost multipath routing with ECMP zones

Equal-cost routes have the same destination and the same metric. A more specific route wins over them, whatever its metric. Threat Defense accepts them in two cases:

- **On one interface**: up to 8 equal-cost static or dynamic routes, toward different gateways. No zone is needed.
- **On several interfaces**: only if these interfaces belong to the same **ECMP zone**. Without a zone, the Management Center refuses a second static route with the same destination and metric on another interface.

An ECMP zone, a *traffic zone* in some Cisco texts, brings three things:

1. **Load balancing** over up to 8 equal-cost routes across up to 8 interfaces of the zone. The path is chosen with a hash of the source and destination addresses, incoming interface, protocol and ports.
2. **Asymmetric routing**: return traffic may arrive on another interface of the zone and still match the connection. Without the zone, the SYN-ACK that returns on the second ISP interface is denied as `Deny TCP (no connection)`.
3. **Rerouting**: when a path is lost, established connections move to another interface of the zone without interruption. Without a zone, a flow whose path is lost is closed after 15 seconds by default.

| Rule | Detail |
| --- | --- |
| Firewall mode | Routed only |
| Limits | 8 interfaces per zone, 256 zones per device, one zone per interface |
| Scope | One virtual router: only its interfaces can join |
| Interfaces refused | BVI, physical members of an EtherChannel, failover and state links, cluster control link, management, loopback, dynamic VTI, VNI, VLAN interfaces, remote access VPN interfaces with SSL enabled |
| Interfaces accepted | Named routed interfaces, including EtherChannel subinterfaces |
| Feature conflicts | No DHCP relay on zone interfaces; no NAT in the path of the IPsec sessions |
| Removal | Refused while equal-cost static routes use the interfaces of the zone |

Configuration, in this order: name the interfaces; in the device's routing settings, choose the virtual router and add an **ECMP** zone with both interfaces; then add one static route per interface, with the **same destination and the same metric** but different gateways; save and deploy.

```text
> show zone
Zone: ECMP_OUTSIDE ecmp
  Security-level: 0
  Zone member(s): 2
    OUTSIDE1    Port-channel1.203
    OUTSIDE2    Port-channel1.202
```

> **Exam trap.** An ECMP zone isn't a **security zone**. Two outside interfaces in the same security zone share access rules, but still can't have equal-cost routes and don't accept each other's return traffic. An interface can be in both kinds of zone.

> **Exam tip.** The order matters in both directions: create the zone before the second route; delete or change the routes before you delete the zone.

<!-- section: static-route-tracking | objectives: 1.3.4 -->
## Static route tracking

Tracking ties a static route to a **monitored address**. The device sends ICMP echo requests to that target. If no reply arrives in time, the target is considered down, the route leaves the routing table, and a backup route with a **higher metric** takes over. When the target answers again, the tracked route returns.

Typical dual-ISP design on `FTD1`:

| Route | Interface | Gateway | Metric | Route tracking |
| --- | --- | --- | --- | --- |
| Default (primary) | OUTSIDE1 | 192.0.2.1 | 1 | SLA monitor `ISP1-check` |
| Default (backup) | OUTSIDE2 | 198.51.100.1 | 10 | None |

The probe is an **SLA Monitor object**, selected in the **Route Tracking** field of an IPv4 static route:

| Field | Default | Rule |
| --- | --- | --- |
| Monitored address | None | An address that answers ICMP echo |
| SLA monitor ID | None | Unique on the device |
| Frequency | 60 seconds | Can't be lower than the timeout |
| Timeout | 5000 milliseconds | Can't exceed the frequency |
| Threshold | 5000 milliseconds | Shouldn't exceed the timeout; it flags slow replies, not a dead target |
| Number of packets | 1 | 1 to 100; raise it on a link that loses packets |
| Data size | 28 bytes | Gives a 64-byte ICMP packet |
| Zones/Interfaces | None | Where the probe leaves; the device must have an interface in the selection |

With a frequency of 60 seconds, a failure can last about a minute before the next probe notices it. For a faster switchover, lower the frequency **and** the timeout. The first is in seconds, the second in milliseconds.

Good targets are the ISP gateway, the next hop, or a server the device needs to reach. A PC that may be turned off at night is not. The ISP gateway proves only that the first hop is alive; a stable address further away also detects failures inside the provider's network.

**Limits.** Tracking works for IPv4 only, not for IPv6. It isn't supported on bridge group members or on the BVI. In a cluster, it runs on the control node only. It also applies to default routes obtained through DHCP or PPPoE.

> **Exam trap.** A backup route with a higher metric is not enough by itself. Without tracking on the **primary** route, the backup is installed only if the primary interface goes down. Tracking the backup route instead of the primary one changes nothing.

<!-- section: verify-tracking | objectives: 1.3.4 -->
## Verifying a tracked route

Check from the probe to the route:

```text
> show track
Track 5
Response Time Reporter 124 reachability
Reachability is UP
2 changes, last change 03:41:16
Latest operation return code: OK
Tracked by:
STATIC-IP-ROUTING 0
```

Track 5 follows probe 124. "2 changes" means that the state went down and up again: a high number points to an unstable link or a probe that is too sensitive. `show sla monitor configuration` gives the target, interface, timeout and frequency of the probe. `show sla monitor operational-state` shows its last result; when the target doesn't answer, it contains:

```text
Timeout occurred: TRUE
Latest RTT (milliseconds): NoConnection/Busy/Timeout
Latest operation return code: Timeout
```

Finally, `show route` shows which default route is installed.

| Symptom | Likely cause |
| --- | --- |
| Reachability is down, but the ISP works | The target doesn't answer ICMP, or a wrong interface was selected |
| ISP 1 is down behind its router, traffic still leaves through it | No tracking on the primary route, or a target too close to detect the failure |
| Tracked route removed, no Internet access | No backup route, or no NAT rule for the backup interface |

> **Exam tip.** ECMP or tracking? "Both links at the same time" is ECMP. "Only if the primary fails" is two metrics plus tracking. Don't give the routes equal metrics in the second case.

<!-- section: key-points -->
## Key points

- EtherChannel: up to 48 per device and 8 active members (16 on the ISA 3000), same type and speed; LACP Active by default; hash on source and destination IP addresses.
- EtherChannels of a Firepower 4100/9300 are created in FXOS; Threat Defense Virtual has none.
- High availability: one EtherChannel per unit on the switches; as failover link, only one member is used.
- Equal-cost routes: up to 8 on one interface; across interfaces, only inside an ECMP zone (routed mode, 8 interfaces, one zone per interface).
- An ECMP zone accepts asymmetric return traffic; a security zone doesn't.
- A static route disappears only when its interface goes down, unless it is tracked.
- Tracking: SLA Monitor object (ICMP echo, 60 seconds, 5000 milliseconds) on the primary IPv4 route, backup route with a higher metric; not for IPv6, bridge group members or the BVI.
- Verify with `show port-channel summary`, `show zone`, `show track`, `show sla monitor operational-state` and `show route`.
