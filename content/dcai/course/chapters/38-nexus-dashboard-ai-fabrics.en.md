Building a lossless fabric by hand means the same classes, thresholds and PFC settings on every switch, without one mistake. Cisco Nexus Dashboard generates that configuration from a fabric type, a few settings and the role of each switch. The administrator's work moves elsewhere: choosing the right fabric type, choosing the AI QoS policy, preparing the host ports that the template leaves alone, and deploying. This chapter covers objective 3.3.1 with Nexus Dashboard 4.3.1. What PFC, ECN and dynamic load balancing do is explained in the chapters on congestion control and load distribution, and monitoring has its own chapter.

<!-- section: choose-fabric-type | objectives: 3.3.1 -->
## Choosing the fabric type

In the **Manage > Fabrics** page, **Actions > Create fabric** starts a wizard that first asks for a category (create a LAN fabric, or onboard an existing one), then for a type.

| Fabric type | What it builds | Choose it when |
| --- | --- | --- |
| **AI Routed** (AI Data Center Routed) | eBGP-based Clos fabric on Cisco N9000 switches, optimized for AI | Plain IP routing is enough, typically a dedicated backend for one team |
| **AI VXLAN EVPN** (AI Data Center VXLAN) | VXLAN EVPN fabric with the AI settings | Several tenants or teams need separate VRFs, or Layer 2 must stretch across racks |
| **External** fabric, AI use | Switches outside the generated underlay, monitored or managed | Connecting an AI network built another way, including for AI job monitoring |
| **AI monitored** (new in 4.3.1) | Nothing: the fabric already exists | Watching an AI fabric that something else configures |
| Data Center VXLAN EVPN, Classic LAN, Routed | General-purpose fabrics | Frontend or enterprise networks without the AI wizard step |

Two limits decide many questions:

- The AI fabric types are available for **greenfield** deployments only. A running fabric with its own configuration is onboarded or monitored, not converted.
- An **ACI** fabric is not an AI fabric type. It is onboarded by connecting its APIC cluster, and APIC keeps the policy.

One Nexus Dashboard cluster can manage the backend and the frontend together. In Cisco's AI POD training design, a three-node cluster manages both. They remain two fabrics, each with its own type and settings.

> **Exam trap.** "Isolate three business units on one shared GPU backend" points to **AI VXLAN EVPN**, not AI Routed. Both types carry RoCEv2 and both offer the same AI QoS policy. AI VXLAN EVPN is the type built around the overlay that carries the VRFs between leaves. This is a design recommendation: the 4.3.1 documentation sets no limit of one tenant for AI Routed.

<!-- section: build-workflow | objectives: 3.3.1 -->
## From an empty fabric to a deployed one

1. **Create the fabric.** Pick the type, then the configuration mode. **Default** asks for the minimum: name, location, BGP ASN, license tier, in-band telemetry. **Advanced** adds the security domain, out-of-band telemetry, the network operating system and a step with every template field.
2. **AI Settings**: the QoS policy and dynamic load balancing. The wizard shows this step only for AI fabrics, and only in **Advanced** mode. In Default mode, it goes from the settings to the summary, and you change the AI settings later by editing the fabric.
3. **Add switches**, from the fabric's **Inventory > Switches** tab.
4. **Set the role** of each switch: leaf, spine, border, super spine.
5. **Recalculate and deploy.** Nexus Dashboard compares the intent with each switch, shows the pending commands, and pushes them when you confirm.
6. **Prepare the host ports**, then deploy again.

| Way to add a switch | Use |
| --- | --- |
| **Discover** with *Preserve Config* cleared | Reachable switch, greenfield: its configuration is cleaned, except the management access |
| **Discover** with *Preserve Config* checked (the default) | Brownfield import. Refused in a routed fabric |
| **Bootstrap (POAP)** | Factory-fresh switch: it gets an address by DHCP, and Nexus Dashboard installs it. First enable Bootstrap in the fabric settings, with a DHCP server |

Set the role before the first deployment. Afterwards only some changes are accepted, and only if the switch has no overlay: leaf to border or border gateway, or spine to border spine. A leaf never becomes a spine, or the reverse.

| Status | Meaning | Action |
| --- | --- | --- |
| **In-Sync** | The switch matches the intent | None |
| **Pending** | Intent not deployed yet | Preview, then deploy |
| **Out-of-Sync** | The running configuration differs from the intent, for example after a CLI change | Read the side-by-side comparison, then deploy or change the intent |

> **Exam trap.** Saving fabric settings pushes nothing. New QoS thresholds in the settings page reach the switches only after **Recalculate and deploy**. The per-switch **Deploy** action is local to one switch.

<!-- section: bgp-as-modes | objectives: 3.3.1 -->
## BGP settings of an AI Routed fabric

The routed type runs eBGP from leaf to spine. Its AS design is one field:

| BGP AS mode | Spines | Leaves | Borders |
| --- | --- | --- | --- |
| **Multi-AS** | One shared ASN | A different ASN per leaf | A different ASN per border |
| **Same-Tier-AS** | One shared ASN | One shared ASN | One shared ASN |

Options refine this. **Allow Same ASN On Leafs** gives all leaves one ASN in Multi-AS mode. **Allow Unique ASN on Border** gives borders their own ASN in Same-Tier-AS mode, by applying the `leaf_bgp_asn` policy to each. In Multi-AS mode, **ASN Auto Allocation** assigns the numbers from a range.

The underlay uses IPv4 unless you enable the IPv6 option. Without a VXLAN overlay, the default gateway of the hosts comes from HSRP or VRRP, a choice that cannot change once networks exist. AI Routed fabrics can also run SONiC switches, chosen in Advanced mode: greenfield only, Multi-AS, IPv4 underlay, out-of-band management, and only the spine, leaf and border roles. A SONiC fabric can't mix images, and it has no freeform configuration and no HSRP or VRRP.

<!-- section: ai-qos-policy | objectives: 3.3.1 -->
## The AI QoS and queuing policy

One field, **AI QoS & Queuing policy**, selects a complete set of classification, queuing and network-qos policies. Choose it by the **predominant link speed** of the fabric: 800G, 400G, 100G or 25G, because the buffer thresholds depend on speed. **User-defined** opens the individual fields:

| User-defined field | Default in 4.3.1 |
| --- | --- |
| RoCEv2 DSCP | See the note below |
| CNP DSCP | 48 |
| WRED minimum / maximum threshold | 950 / 3000 KB |
| Drop probability | 7% |
| WRED weight | 0 |
| Bandwidth remaining (AI queue) | 50% |
| PFC watchdog interval (Advanced settings) | 100 ms |

**RoCEv2 DSCP.** Release 4.2.1 used 26. The 4.3.1 release notes announce a new default of 24-31 and say that an upgrade keeps the value of an existing policy, while the 4.3.1 settings pages still print 26. Do not memorize one number: read it in the exhibit and compare it with the marking of the NICs. A NIC that marks DSCP 24 works with the range and falls outside a policy that matches only 26.

What a deployment then configures:

- the network-qos and queuing policies, on **every** switch;
- the classification policy and PFC, on **intra-fabric links**;
- the classification policy on the NVE interface, in a VXLAN fabric. NX-OS doesn't support this on the N9364E-SG2, 9808 and 9804 (chapter 33);
- the PFC watchdog, on the switches, the intra-fabric links, and the host ports where PFC is enabled.

Restrictions:

- The AI policy cannot be combined with **Enable Default Queuing Policies** or with **QoS for fabric vPC peering**.
- Fabrics with switches in the **ToR** role are not supported.
- The feature does not set interface speeds.
- The guidelines still name only Cloud Scale switches, while the release notes add newer platforms with their own limits. For example, the N9164E-NS4-O supports only per-packet load balancing. Check the release notes for the exact model.
- Nexus 9808 and 9804 need NX-OS 10.5(1) or later, and do not support the watchdog commands on that release.

> **Exam tip.** Apply the AI policy at the fabric level, never switch by switch. If one leaf classifies DSCP 26 into the no-drop queue and another does not, the class is lossless on half of the path only.

<!-- section: host-ports | objectives: 3.3.1 -->
## Host ports are your job

The fabric policy prepares the links **between** switches. A port toward a GPU server or a storage node keeps its normal configuration until you edit its interface policy (for example `int_routed_host`, `int_trunk_host` or `int_access_host`):

| Field | Effect |
| --- | --- |
| **Enable priority flow control** | PFC on the port, with the watchdog |
| **Enable QoS Configuration** | Applies the AI classification policy to incoming traffic |
| **Custom QoS Policy for this interface** | Replaces the default `QOS_CLASSIFICATION` policy; blank keeps it |
| **Custom Queuing Policy for this interface** | Replaces the queuing policy on this port |

The two check boxes solve two problems. With PFC but no classification, RoCEv2 packets enter the default queue, which drops. With classification but no PFC, the traffic enters the right queue, but the switch cannot pause the server when that queue fills.

Verify on the leaf, not only in the GUI:

```text
LEAF1# show interface priority-flow-control
LEAF1# show policy-map interface ethernet 1/1
LEAF1# show queuing interface ethernet 1/1
LEAF1# show policy-map system type network-qos
```

> **Exam trap.** The classic symptom: the AI fabric is *In-Sync*, spine links count PFC frames and ECN marks, and the GPU ports drop packets. The fabric is correct. The host interfaces were never enabled for PFC and QoS.

<!-- section: load-balancing-settings | objectives: 3.3.1 -->
## Load balancing and adaptive routing

Dynamic load balancing is a check box in the AI settings, followed by a mode:

| Mode | Use |
| --- | --- |
| **Flowlet** | General case: moves bursts between paths and keeps packets in order |
| **Per packet** | Endpoints that accept reordering, such as SmartNICs with that function |
| **Policy driven** flowlet, per packet, mixed | A QoS policy decides which traffic gets which treatment |

**Flowlet aging time** applies to the flowlet, policy driven flowlet and mixed modes. It has no effect in the two per-packet modes.

**Adaptive routing** pairs the switches with NVIDIA SmartNICs (BlueField-3, ConnectX-8, ConnectX-9). Nexus Dashboard enables LLDP for the handshake and configures the feature on **leaf switches only**. The 4.3.1 page lists four CloudScale models (N9K-C93600CD-GX, C9332D-GX2B, C9348D-GX2A, C9364D-GX2A) and the N9364E-SG2-O and N9364E-SG2-Q.

> **Exam trap.** Per-packet mode is not a free upgrade. If the NICs cannot reorder packets, RoCEv2 treats the disorder as loss and retransmits. Keep flowlet unless the stem says that the endpoints support reordering.

<!-- section: decisions | objectives: 3.3.1 -->
## Requirement to setting

| Requirement or symptom | Answer |
| --- | --- |
| New 400G backend for one team, eBGP, no overlay | AI Routed, 400G policy |
| Same backend, tenants separated by VRF | AI VXLAN EVPN |
| NICs mark RoCEv2 with a value the template does not match | User-defined policy with that DSCP, or change the NICs |
| Existing AI fabric, configuration must not change | AI monitored or external fabric in monitored mode |
| Factory-fresh switches, no console access | Bootstrap (POAP), enabled in the fabric settings |
| AI policy unavailable in the settings | Default queuing policies or vPC peering QoS already enabled |
| CLI change made at night, fabric Out-of-Sync | Compare, then deploy the intent, or add the change to the intent |
| Design and cable a Data Center VXLAN EVPN fabric before the hardware arrives | Fabric Designer (that fabric type only) |
| Reproduce the same fabric at another site | Same type and settings, or the Nexus Dashboard API |

Telemetry is chosen at creation, and the features depend on the **license tier** (Essentials, Advantage, Premier). In a monitored fabric, Nexus Dashboard does not push the telemetry configuration: you copy the expected commands to the switches yourself.

<!-- section: key-points -->
## Key points

- AI Routed = eBGP Clos, the simple choice for one team. AI VXLAN EVPN = the same AI settings with an overlay for multitenancy. Both are greenfield only.
- Order: create, AI settings (Advanced mode), add switches, roles, **Recalculate and deploy**, host ports, deploy again. Saving is not deploying.
- Multi-AS gives each leaf its own ASN; Same-Tier-AS shares one per tier. Spines always share one.
- The AI QoS policy follows the predominant link speed. User-defined exposes DSCP, WRED, bandwidth. CNP DSCP is 48; the RoCEv2 default changed between releases, so match it to the NICs.
- The fabric policy covers intra-fabric links. Host ports need **Enable priority flow control** and **Enable QoS Configuration**.
- The AI policy excludes default queuing policies, vPC peering QoS and ToR roles.
- Flowlet unless the NICs accept reordering. Adaptive routing is configured on leaves only, with supported NVIDIA NICs.

Sources: [Creating Fabrics and Fabric Groups, 4.3.1](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/creating-lan-aci-fabrics-and-fabric-groups.html), [Editing AI Data Center VXLAN Fabric Settings, 4.3.1](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-ai_ml-data-center-vxlan.html), [Editing AI Data Center Routed Fabric Settings, 4.3.1](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-ai_ml-data-center-routed.html), [Nexus Dashboard Release Notes, 4.3.1x](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/release-notes/cisco-nexus-dashboard-release-notes-431.html), [Working with Inventory, 4.1.1](https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-411/working-with-inventory-lan-ipfm.html).
