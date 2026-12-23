A voice packet that crosses a company changes medium several times. On the wire, its priority is a DSCP value in the IP header. On the air, it is a user priority in the 802.11 frame. Between the access point and the controller, the packet travels inside CAPWAP, and switches see only the outer header. A QoS scheme works if the priority survives each translation. This chapter covers objective 2.1.1 on the Catalyst 9800 (IOS XE 17.18): who writes each marking, the mapping tables, trust, metal profiles and Auto QoS. Class maps and policy maps are ENCOR knowledge. Rate limits and client policies are in chapter 22, application rules in chapter 23.

<!-- section: air-markings | objectives: 2.1.1 -->
## Priority on the air: four queues

Wi-Fi is a shared medium: every device must win the right to transmit. WMM, the Wi-Fi Alliance certification for 802.11 QoS, defines four **access categories** (AC). A higher category waits less, on average, before it transmits. It is an advantage, not a reservation.

The frame carries a **user priority** (UP), from 0 to 7. Two values share each category:

| UP | Access category | Use |
| --- | --- | --- |
| 7, 6 | AC_VO | Voice |
| 5, 4 | AC_VI | Video |
| 3, 0 | AC_BE | Best effort |
| 2, 1 | AC_BK | Background |

The order isn't numerical. From lowest to highest: 1, 2, 0, 3, 4, 5, 6, 7.

Voice and video have the same fixed wait before a transmission (AIFS, 2 slots). The random wait makes the difference: video draws it from a larger window (CWmin 7, CWmax 15) than voice (3 and 7).

The UP also protects a call from **off-channel scans**. By default, an access point that has just seen UP 4, 5 or 6 delays its scan of the other channels, with a threshold of 100 ms. Audio sent with UP 2 doesn't delay the scan, so the call can have gaps.

> **Exam trap.** UP 2 is **below** UP 0. A packet that a mapping table sends to UP 2 goes into the background queue and waits longer than ordinary web traffic, although its number is higher.

<!-- section: packet-path | objectives: 2.1.1 -->
## The path of a packet: who writes what

With central switching, a packet has three markings: the DSCP of the original packet (**inner**), the DSCP of the CAPWAP header (**outer**) and the UP of the radio frame.

**Central switching, downstream (wired to wireless):**

1. The controller receives the packet and reads its DSCP.
2. It copies the DSCP to the outer header, within the maximum of the QoS profile.
3. The access point converts the **outer** DSCP to a UP, then chooses the queue.

**Central switching, upstream (wireless to wired):**

1. The client sends the frame with a UP that it has chosen, and with the DSCP in the packet.
2. The access point writes the outer DSCP. If it trusts DSCP, it copies the inner DSCP; if not, it converts the UP.
3. The controller removes CAPWAP and forwards the packet with its **original** DSCP.

**FlexConnect with local switching:** there is no CAPWAP header for client data. Downstream, the access point reads the DSCP of the packet, applies the QoS policy and converts the result to a UP. Upstream, it applies the policy to the DSCP of the packet, then sends it to the wired network.

| Marking | Downstream | Upstream |
| --- | --- | --- |
| UP | Access point | **Client** |
| Outer DSCP (central switching) | Controller | Access point |
| Inner DSCP | The wired source | The client |

In 9800 configurations, **ingress = input = upstream** and **egress = output = downstream**: the direction is seen from the wireless network's entrance, not from the client's.

**Wired part.** The switches between the access point and the controller read only the outer DSCP. Their ports must keep it. Cisco generally recommends trusting DSCP rather than CoS: CoS exists only in an 802.1Q tag, and a wireless management interface in the native VLAN has no tag.

> **Exam trap.** "The DSCP is 46 at both ends, so QoS works everywhere." Not necessarily. If a switch rewrites the outer DSCP to 8, the inner value is still 46 on arrival, but the packet crossed that part of the network as low-priority traffic. Compare the outer header at both ends of the tunnel.

<!-- section: mapping-tables | objectives: 2.1.1 -->
## The mapping tables

DSCP has 64 values and UP has 8, so a conversion loses information. The simplest method keeps the three high-order bits, which gives blocks of eight: 0–7 → UP 0, 8–15 → UP 1, up to 56–63 → UP 7. EF (46) then becomes UP **5**: voice in the video queue. This is what a Windows client does by default.

**RFC 8325** corrects this. Cisco's best practices guide shows an RFC 8325 table for the mapping made by the access point. The 9800 configuration guide also prints, with the custom map commands, a default map made of blocks of eight and exceptions. The two tables differ:

| Traffic | DSCP | RFC 8325 | Blocks of eight with the guide's exceptions |
| --- | --- | --- | --- |
| Voice | EF (46) | 6 | 6 (exception) |
| Signaling | CS5 (40) | 5 | 5 (block) |
| Video conference | AF41 (34) | **4** | **5** (exception) |
| Streaming | AF31 (26) | 4 | 4 (exception) |
| Transactions | AF21 (18) | 3 | 3 (exception) |
| Bulk data | AF11 (10) | **0** | **2** (exception) |
| Default | 0 | 0 | 0 |
| Management (OAM) | CS2 (16) | **0** | **2** (block) |
| Scavenger | CS1 (8) | 1 | 1 (block) |

What the differences change:

- AF41 stays in the video category in both cases, since UP 4 and UP 5 share AC_VI.
- AF11 and CS2 change category: best effort with RFC 8325, **background** with the other table.
- In RFC 8325, codes that aren't used go to UP 0. With blocks, each unknown value takes the UP of its block.

**How to read a question.** Use the table of the exhibit, never the one that you remember. Look first for an exact value among the exceptions, and only then for the block. For example, 36 (AF42) isn't in the guide's exceptions; it belongs to the block 32–39, so UP 4, while 34 gives UP 5.

A **custom map** belongs to the AP join profile:

```text
WLC-1(config)# ap profile HQ-JOIN
WLC-1(config-ap-profile)# qos-map dscp-to-up-exception 34 4
```

The first number is the DSCP, the second the UP. The configuration guide says that custom mapping applies only to **Hotspot 2.0**, which must be enabled on the WLAN. It isn't a general way to change the mapping of an ordinary WLAN.

> **Exam tip.** CS6 and CS7 are for network control. RFC 8325 gives a choice, UP 7 or UP 0, and explains why: a client that marks its packets CS6 would take the best queue.

<!-- section: trust | objectives: 2.1.1 -->
## Trusting DSCP upstream

The 9800 uses a **DSCP trust** model: queues and policies rely on the client's DSCP, not on its UP. For the outer header, this is a setting of the AP join profile, active by default since IOS XE 17.4:

```text
WLC-1(config)# ap profile HQ-JOIN
WLC-1(config-ap-profile)# qos-map trust-dscp-upstream
```

A Windows laptop makes a call. It marks the packet EF and converts it by blocks of eight:

| Point of capture | Without DSCP trust | With DSCP trust |
| --- | --- | --- |
| On the air, from the laptop | UP 5 | UP 5 |
| Outer DSCP, access point to controller | Made from UP 5: no longer EF | 46 |
| Inner DSCP | 46 | 46 |

Trust corrects the wired side. It can't correct the air: the laptop has already transmitted in the video queue. That part is corrected on the client.

Trust has a condition: the client must write a correct DSCP. An application that sends voice with DSCP 0 stays at 0. In this case, a policy that recognizes the application and marks it is the solution (chapter 23).

<!-- section: metal-profiles | objectives: 2.1.1 -->
## Metal profiles: a ceiling, not a priority

The four predefined profiles **limit the highest DSCP** allowed on a WLAN. They don't raise anything.

| Profile | Use | Maximum DSCP |
| --- | --- | --- |
| Platinum | Voice | 46 (EF) |
| Gold | Video | 34 (AF41) |
| Silver (default) | Best effort | Best effort level |
| Bronze | Background, guests | 8 (CS1) |

They can't be modified or deleted. The upstream version has the suffix `-up`:

```text
WLC-1(config)# wireless profile policy VOICE-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# service-policy input platinum-up
WLC-1(config-wireless-policy)# service-policy output platinum
WLC-1(config-wireless-policy)# no shutdown
```

With central switching, the ceiling concerns the **outer** header; the inner DSCP isn't changed. On a Platinum WLAN, a file transfer with DSCP 0 stays best effort: Platinum permits EF, it doesn't create it.

**FlexConnect with local switching** is different:

- The default metal policies aren't sent to the access points.
- The access points don't apply the ceiling to upstream traffic.
- The answer is a **custom policy**, for example:

```text
WLC-1(config)# class-map match-any CM-VOICE
WLC-1(config-cmap)# match dscp ef
WLC-1(config-cmap)# exit
WLC-1(config)# class-map match-any CM-VIDEO
WLC-1(config-cmap)# match dscp af41
WLC-1(config-cmap)# exit
WLC-1(config)# policy-map BRANCH-MARK
WLC-1(config-pmap)# class CM-VOICE
WLC-1(config-pmap-c)# set dscp ef
WLC-1(config-pmap-c)# exit
WLC-1(config-pmap)# class CM-VIDEO
WLC-1(config-pmap-c)# set dscp af41
WLC-1(config-pmap-c)# exit
WLC-1(config-pmap)# class class-default
WLC-1(config-pmap-c)# set dscp default
```

Voice and video keep their marking, and everything else becomes best effort. Apply it with `service-policy input BRANCH-MARK` in the policy profile.

> **Exam trap.** A locally switched WLAN is set to Bronze to limit guests, and their packets reach the branch switch with DSCP 46. Changing the metal doesn't help. Use a custom policy.

<!-- section: auto-qos | objectives: 2.1.1 -->
## Auto QoS

Auto QoS applies a ready-made model to a policy profile, with one command in privileged EXEC mode:

```text
WLC-1# wireless autoqos policy-profile VOICE-POLICY mode voice
```

| Mode | On the WLAN | Elsewhere |
| --- | --- | --- |
| `voice` | `platinum-up` input, `platinum` output | Admission control (ACM) enabled for voice on the radios |
| `guest` | Guest policies, input and output | – |
| `enterprise-avc` | Input policy that recognizes applications, output policy | – |
| `fastlane` | No SSID policy | EDCA parameters set to *fastlane* on the radios |

Every mode also places an output policy on the controller's ports, with two priority queues: CAPWAP control (`priority level 1`, served first), then packets marked EF (`priority level 2`). For voice WLANs, Cisco's best practices prefer `fastlane` to `voice`.

**Admission control.** With ACM, the phone asks for the voice queue with an **ADDTS** request before the call. The controller checks whether the radio has enough bandwidth, then accepts the call or not. At the end, a **DELTS** request releases the bandwidth. In `voice` mode, new ACM settings appear in the beacons only after the policy profile is shut down and enabled again.

**EDCA by hand.** The profile is chosen for a band, with `ap dot11 5ghz edca-parameters`. Shut the radio network down first (`ap dot11 5ghz shutdown`), then enable it again. `show ap dot11 5ghz network` shows the result.

| Keyword | Use |
| --- | --- |
| `wmm-default` | Default, no voice or video service |
| `optimized-voice` | Voice, except SpectraLink phones |
| `optimized-video-voice` | Voice and video |
| `svp-voice` | SpectraLink phones |
| `fastlane` | The fastlane parameters, also set by the Auto QoS mode |

Three points matter afterwards:

- You can replace a policy that Auto QoS placed. The latest configuration applies, and AAA override has priority over it.
- `mode clear` removes Auto QoS from a policy profile, which must be shut down first.
- Removing it doesn't restore the **radio** settings: admission control and EDCA stay as they are, for all WLANs of the radio.

> **Exam trap.** EDCA and ACM are radio settings, not WLAN settings. Auto QoS on one voice WLAN changes the radio behavior of the others.

<!-- section: verify | objectives: 2.1.1 -->
## Finding where the priority is lost

| Command | Where | What it shows |
| --- | --- | --- |
| `show wireless profile policy detailed VOICE-POLICY` | Controller | Policies of the WLAN |
| `show wireless client mac-address` … `service-policy output` | Controller | Policy applied to a client |
| `show dot11 qos` | Access point | QoS state on the access point |
| `show controllers dot11Radio 1 \| begin EDCA` | Access point | EDCA parameters of the radio |

But the best evidence is a capture at each point. A call to a wireless phone is choppy, WLAN centrally switched:

```text
Capture point                      Inner DSCP   Outer DSCP   UP
Controller, wired side                 46           -         -
Controller, toward the AP              46           46        -
AP switch port, toward the AP          46           8         -
Air, toward the phone                  46           -         1
```

Between the controller and the access point, a switch rewrote the outer DSCP to 8. The access point converted 8 to UP 1, background. The correction is on this switch, not on the WLAN: changing the metal profile or the mapping table wouldn't help.

With 46 on arrival and UP 1, the suspect would be the access point's mapping instead.

<!-- section: key-points -->
## Key points

- UP order: 1, 2, 0, 3, 4, 5, 6, 7. UP 2 is background.
- Central switching: the controller writes the outer DSCP downstream, the access point upstream. The access point makes the UP from the outer DSCP.
- Local switching: no outer header; the access point works on the packet's DSCP.
- Mapping tables differ (AF41, AF11): use the exhibit, exceptions first, then the block.
- `trust-dscp-upstream` is the default since 17.4. It protects the wired side, not the client's own UP.
- Metal = DSCP ceiling. With local switching, use a custom policy.
- Auto QoS changes ports and radios too, and removing it doesn't restore the radios.
