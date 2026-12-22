Threat Defense can work as a next-generation IPS without acting as a firewall on some of its interfaces. **IPS-only interfaces** come in two families: **passive** interfaces, which analyze a copy of the traffic, and **inline sets**, which sit in the path and can block. This chapter covers topics 1.2.a and 1.2.b: choosing the interface type, configuring passive, ERSPAN and inline interfaces, tap mode, and what happens to traffic when Snort or the whole device fails.

<!-- section: ips-only-interfaces | objectives: 1.2.1, 1.2.2 -->
## IPS-only interfaces and firewall interfaces

An IPS-only interface bypasses many firewall checks and supports only the IPS security policy, run by Snort. Cisco describes the processing of an inline pair as "a few" checks by the firewall engine (often called LINA) and the full checks of the Snort engine.

| Interface type | Position | Traffic seen | Can it drop? | Firewall mode of the device |
| --- | --- | --- | --- | --- |
| Routed or switched (regular) | In the path | Real packets | Yes | Routed; switched in both modes |
| **Inline set** | In the path, one or more interface pairs | Real packets | **Yes** | Both |
| **Inline set in tap mode** | In the path | A copy made by the device; the original goes on | No | Both |
| **Passive** | Outside the path, on a switch SPAN or mirror port | A copy made by the switch | No | Both |
| **ERSPAN** (passive) | Outside the path; the copy arrives in a GRE tunnel, from several switches | A copy made by remote switches | No | **Routed only** |

Not available on IPS-only interfaces: DHCP server, relay and client, routing, NAT, VPN, QoS, TCP Intercept, application inspection by the firewall engine, NetFlow and VXLAN.

Only **physical interfaces and EtherChannels** can be passive or members of an inline set. VLAN interfaces and other virtual interfaces can't. A cluster with individual interfaces doesn't support IPS-only interfaces.

| Requirement | Answer |
| --- | --- |
| Monitor a segment without touching the network path | Passive interface on a SPAN port |
| Monitor switches located elsewhere in a routed network | ERSPAN interface |
| Block intrusions without readdressing or a routed hop, IPS only | Inline set |
| Measure what a new policy would drop before enforcing it, once cabled inline | Inline set in tap mode |
| Same subnet on both sides, with BVIs and full firewall checks | Transparent firewall mode (chapter 11), not an inline set |

> **Exam trap.** An inline set is unrelated to transparent firewall mode, even if older texts call it a "transparent inline set". It has no bridge group and no BVI, it works on a routed-mode device, and traffic entering one interface of a pair can leave only through the other.

<!-- section: passive-interfaces | objectives: 1.2.1 -->
## Passive and ERSPAN interfaces

A passive deployment watches traffic "without participating in the flow of data". The switch copies frames to a SPAN or mirror port, and the device analyzes them. It can't block or shape the traffic.

To configure a **passive** interface, edit the physical interface or EtherChannel of the device in the Management Center:

1. Set **Mode** to **Passive** and check **Enabled**.
2. Enter a **Name** and choose a **Security Zone**. Zones are typed: a zone holds interfaces of one type, so a passive interface can't share a zone with routed interfaces. If two passive interfaces each see one direction of the same traffic, put both in the **same zone**.
3. Set the **MTU** if the mirrored frames are larger than the 1500-byte default.
4. Save, make sure that the access control policy applies intrusion inspection to this traffic, and deploy.

For **ERSPAN**, set **Mode** to **ERSPAN** and add:

- a **Flow ID** from 1 to 1023, the identifier configured on the source switch;
- the **Source IP** of the ERSPAN traffic;
- an **IP address** for the interface, the destination of the GRE tunnel.

ERSPAN interfaces exist only when the device is in **routed** firewall mode.

What a passive deployment changes in policies and events:

- A zone with passive interfaces can only be a **source** zone in a rule: no traffic leaves the device through it.
- A Snort restart doesn't interrupt the monitored traffic, which is only left uninspected for that time.
- A **Block** rule doesn't block anything. The Management Center may refuse to deploy an inline configuration to a passive device, or accept it; in that case "passive devices do not enforce traffic actions".
- One connection that the policy tries to block can produce **several beginning-of-connection events**, because the connection is never really stopped.

> **Exam trap.** "The intrusion rule action is Block, the event is there, and the exploit still reached the server." Look at the interface type first. On a passive interface or in tap mode, no rule action can stop a packet, so changing the rule, the base policy or the rule order fixes nothing.

<!-- section: inline-sets | objectives: 1.2.2 -->
## Configuring an inline set

An inline set binds one or more **interface pairs**. The pair needs no IP address and no change on the neighboring devices, and it passes every packet that isn't dropped by a rule. Order of the configuration:

1. Edit each of the two interfaces: enter a name, check **Enabled**, and leave **Mode** at **None**. Don't choose Passive.
2. Add an **inline set** on the device: a name, the **Bypass** mode if the hardware supports it, then the interface pairs.
3. If needed, set the advanced options: **Tap Mode**, **Propagate Link State**, **Snort Fail Open**.
4. Return to the interfaces and assign their **security zones**. This is possible only after they belong to the set: their mode becomes Inline, which allows zones of type **Inline**.
5. Save and deploy.

`show inline-set` summarizes the result:

```text
> show inline-set
Inline-set ips-inline
  Mtu is 1500 bytes
  Fail-open for snort down is on
  Fail-open for snort busy is off
  Tap mode is off
  Propagate-link-state option is off
  hardware-bypass mode is disabled
  Interface-Pair[1]:
    Interface: GigabitEthernet0/3 "inline-inside"
      Current-Status: UP
    Interface: GigabitEthernet0/4 "inline-outside"
      Current-Status: DOWN
    Bridge Group ID: 504
```

This output shows the default Snort behavior, no link state propagation (one interface is up although its peer is down), and a set that really blocks: tap mode is off and the bridge group ID isn't 0.

**Asymmetric traffic.** If a flow leaves through one pair and returns through another, a set with a single pair sees half of it. Put all the pairs that carry the two directions into the **same inline set**: the system then recognizes both directions as one flow. Fragments of one packet that arrive on different pairs are still not reassembled, and are dropped.

By default, inline set interfaces run with **TCP state bypass**, which tolerates incomplete flows. Two features silently disable this default: TLS server identity discovery and a decryption policy. After that, asymmetric TCP traffic can be dropped with the reason `tcp-not-syn`.

**Jumbo frames.** The MTU field of an inline set isn't used. To receive packets up to 9000 bytes, raise the MTU of **any** interface of the device above 1500 bytes, which enables jumbo frames.

> **Exam trap.** Security zones come **after** the inline set. If the Inline-type zone can't be selected on a new interface, the interface isn't in a set yet.

<!-- section: tap-mode | objectives: 1.2.2 -->
## Tap mode

In tap mode, the device stays cabled inline, but it forwards the original packets at once and analyzes a copy. The difference between the two modes:

| | Inline set | Inline set in tap mode |
| --- | --- | --- |
| Matching Drop or Block rule | The packet is dropped | The packet passes |
| Intrusion event | Dropped | Shows that the packet **would have dropped** in an inline deployment |
| `show inline-set` | `Tap mode is off`, bridge group ID other than 0 | `Tap mode is on`, bridge group ID 0 |
| `show interface` | `IPS Interface-Mode: inline` | `IPS Interface-Mode: inline-tap` |
| Snort fail open | Available | Not available |

"Would have dropped" has other possible causes on an inline set: an intrusion policy in **Detection** mode, or a connection that timed out. A packet trace in tap mode is explicit: `Access-list would have dropped, but packet forwarded due to inline-tap`.

The usual method is to install the device in tap mode, tune the policy from the "would have dropped" events, then clear **Tap Mode** and deploy. No recabling is needed, which a passive deployment can't offer. The cost: tap mode "significantly impacts" performance, depending on the traffic.

> **Exam tip.** Passive or tap? If the device is already between the two switches, or must soon block without any cabling work, choose tap. If nothing may be inserted in the path, choose passive.

<!-- section: failure-behavior | objectives: 1.2.2 -->
## Snort fail open, hardware bypass and link state

Three options decide what happens when something fails. They answer different failures.

| Option | Failure it covers | Effect |
| --- | --- | --- |
| **Snort Fail Open: Down** | The Snort process restarts, for example after a deployment that requires it | On by default: traffic passes **without inspection** |
| **Snort Fail Open: Busy** | Traffic buffers are full; Snort can't keep up | Off by default: traffic is **dropped**; if selected, it passes uninspected |
| **Bypass** (hardware bypass) | The device crashes, reboots or loses power | The network module connects the two ports of the pair; traffic passes uninspected |
| **Propagate Link State** | One link of the pair goes down | The device brings the other link down, and up again when the first returns |

**Hardware bypass** needs specific fail-to-wire network modules, available for the Secure Firewall 3100, 4200 and 6100 and the Firepower 4100 and 9300. Pairs are fixed: ports 1 and 2, 3 and 4, 5 and 6, 7 and 8. The setting has three values:

- **Disabled**: no bypass.
- **Standby**: normal operation, with bypass when a trigger occurs.
- **Bypass-Force**: the pair is put into bypass manually.

Its limits are favorite exam details: not supported in **high availability** mode, bypass ports can't be members of an **EtherChannel**, and bypass isn't triggered automatically during a planned software upgrade, apart from the reboot at its end. Entering or leaving bypass can interrupt traffic for several seconds; PortFast on the connected switch ports shortens this.

**Propagate Link State** lets routers and switches on both sides notice the failure and use another path, instead of sending traffic to a dead pair. Propagation can take up to 4 seconds. Don't enable it with **clustering**. The interface that the device closed itself is easy to recognize: `Down(Administrative-Down-By-Propagate-Link-State)`.

> **Exam trap.** A Snort failure that triggers fail open does **not** trigger hardware bypass, and Snort fail open does nothing during a power failure. Match the option to the failure in the stem: process, power or link.

> **Exam trap.** Fail open favors availability over security. During fail open, features that depend on Snort, such as application control and deep inspection, stop working. If traffic must not pass uninspected while Snort is down, clear **Down** as well and accept the outage. After a restart, Snort inspects new connections, but not those that already existed.

<!-- section: key-points -->
## Key points

- IPS-only interfaces work in both firewall modes, on physical interfaces and EtherChannels only, without routing, NAT, VPN, DHCP or QoS. ERSPAN needs routed mode.
- Passive (SPAN), ERSPAN (GRE from remote switches) and tap mode never drop; only an inline set does.
- Passive blocking rules aren't enforced and can create several beginning-of-connection events for one connection.
- Inline set order: name and enable the interfaces with mode None, create the set, choose the pairs, then assign Inline zones, then deploy.
- Asymmetric flows: put all the pairs into one inline set.
- Tap mode logs "would have dropped", needs no recabling to start blocking, and costs performance.
- Snort fail open defaults: Down passes traffic uninspected, Busy drops it. Not available in tap mode.
- Hardware bypass covers crashes, reboots and power loss; not in high availability, not on EtherChannel members.
- Propagate Link State brings down the peer interface so that the network reroutes; not with clustering.
