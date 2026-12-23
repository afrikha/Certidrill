The CAPWAP group of chapter 31 works: every access point receives the multicast packets. Now a university wants its live lectures on the WLAN `CAMPUS`, with clients spread over several VLANs. Some users get nothing, others get a broken picture. Topic 3.3 asks you to implement multicast **on a WLAN**: VLANs, filters, broadcast. Topic 3.5 asks for **Multicast Direct**, which the Catalyst 9800 calls **Media Stream**: the video leaves the access point as unicast frames that the client acknowledges.

<!-- section: wlan-vlan | objectives: 3.3.1 -->
## Multicast on a WLAN is a question of VLAN

A WLAN has no multicast group of its own. The clients join from their VLAN, and that VLAN comes from the policy profile or from RADIUS. The controller builds the MGID from the group **and** the VLAN (chapter 31). So the first question is always: in which VLAN is this client, and does the stream arrive there?

| Situation of the client | What to know |
| --- | --- |
| One VLAN in the policy profile | The simple case: bring the stream to that VLAN |
| **VLAN group** in the policy profile | Works only with access points in **local mode**; Cisco asks for a multicast VLAN, because the stream is otherwise copied for each VLAN |
| VLAN returned by RADIUS (**AAA override**) | Supported by IOS XE 17.18 (since 17.9.5, 17.12.2 and 17.14); the stream must reach the returned VLAN. The FlexConnect branch guide still excludes it for FlexConnect |
| FlexConnect local switching | The access point receives the stream from the branch switch, in the client VLAN |
| Traffic through a mobility tunnel | Cisco's restriction list says that multicast isn't supported there |

For each client VLAN, three things are needed on the wired side: the VLAN on the trunk of the controller, a router that delivers the stream with PIM, and an IGMP querier. When the VLAN has a multicast router, that router sends the queries. When it has none, `ip igmp snooping querier` on the controller can replace it.

> **Exam trap.** Two users sit side by side on the same SSID and access point. One receives the stream, the other doesn't. The radio and the CAPWAP group are shared, so they aren't the cause. Compare the client VLANs.

<!-- section: multicast-vlan | objectives: 3.3.1 -->
## The multicast VLAN

The university uses a VLAN group of four VLANs. Ten students in the same room, spread over the four VLANs, watch the same lecture. There are four MGIDs, so the stream arrives four times at the controller, crosses the network four times and is sent four times on the same radio.

A **multicast VLAN** in the policy profile corrects this. The controller registers the group in that single VLAN, whatever the VLAN of the client. There is one MGID and one stream.

```text
WLC-1(config)# wireless profile policy CAMPUS-POL
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# central association
WLC-1(config-wireless-policy)# central switching
WLC-1(config-wireless-policy)# vlan CAMPUS-GROUP
WLC-1(config-wireless-policy)# multicast vlan 84
WLC-1(config-wireless-policy)# no shutdown
```

| 5 Mbps lecture, four client VLANs | MGIDs | Traffic from the router to the controller |
| --- | --- | --- |
| Without a multicast VLAN | 4 | 4 × 5 = 20 Mbps |
| With `multicast vlan 84` | 1 | 5 Mbps |

The clients keep their own VLAN for everything else. Only the multicast stream uses VLAN 84, so the stream must be routed to **VLAN 84**, and no longer to the four others.

The feature needs central switching. It isn't supported in FlexConnect or in an SD-Access fabric. `show wireless profile policy detailed CAMPUS-POL` prints a **Multicast VLAN** field, and the client detail shows the same value.

<!-- section: filter-broadcast | objectives: 3.3.1 -->
## Filter, broadcast and non-IP multicast

By default, clients may join any group. On a guest WLAN, that is rarely wanted. With **multicast filtering**, the **access points** drop the membership reports of the clients, for the WLANs of that policy profile:

```text
WLC-1(config)# wireless profile policy GUEST-POL
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# multicast filter
WLC-1(config-wireless-policy)# no shutdown
```

The filter covers IGMP versions 1 to 3, and MLD reports for groups with a scope greater than 3. Link-local groups (`ff02::`) aren't filtered: IPv6 neighbor discovery uses them. The other WLANs keep the multicast service.

Peer-to-peer blocking doesn't replace this filter: it doesn't apply to multicast traffic.

Three kinds of group traffic have separate commands. The last two are off by default:

| Traffic | Command | Restrictions |
| --- | --- | --- |
| IP multicast | `wireless multicast` (chapter 31) | See the VLAN table above |
| Broadcast other than ARP and DHCP | `wireless broadcast`, or `wireless broadcast vlan 110` for one VLAN, after the global command | Not with VLAN groups, FlexConnect or fabric |
| Non-IP multicast | `wireless multicast non-ip`, or `wireless multicast non-ip vlan 110` | Needs global multicast; not with VLAN groups, FlexConnect or fabric |

Broadcast and non-IP multicast reach only the VLAN mapped to the WLAN, and not a VLAN returned by AAA override. Enable them for a precise application only: they cost as much airtime as multicast.

<!-- section: unicast-conversion | objectives: 3.3.1, 3.5.1 -->
## Two ways to send unicast on the air

Multicast frames are never acknowledged (chapter 31). Two features replace them with unicast frames, and an exam question may offer both:

| | **DMS** (Directed Multicast Service) | **Media Stream** (Multicast Direct) |
| --- | --- | --- |
| Who decides | The **client** asks for it, with 802.11v | The **administrator** defines the streams |
| Clients | Only those that support 802.11v DMS | Any client that joins the group |
| Main benefit | Power save: no wake-up at each DTIM | Reliable video |
| Admission control | No | Yes, with central switching |
| Where to enable it | `dms` in the WLAN | Globally, stream, band, WLAN |

```text
WLC-1(config)# wlan CAMPUS
WLC-1(config-wlan)# shutdown
WLC-1(config-wlan)# dms
WLC-1(config-wlan)# no shutdown
```

> **Exam trap.** Neither feature changes the path between the controller and the access point. The stream still crosses the network once, in the CAPWAP group. The access point makes the unicast copies at the last step.

<!-- section: media-stream-configuration | objectives: 3.5.1 -->
## Configure Media Stream in four places

Multicast must already work in multicast over multicast mode, with IGMP snooping. Then Media Stream needs **four** settings. If one is missing, the stream stays ordinary multicast.

| Place | What it does | Precaution |
| --- | --- | --- |
| **Global** | Allows Multicast Direct on the controller | None |
| **Stream** (group) | Gives the first and the last group address, and the expected bandwidth | The address of the application must be inside the range |
| **Band** | Allows it on the radios | The band must be **disabled** first |
| **WLAN** | Allows it for the clients of the WLAN | Shut the WLAN down first |

```text
WLC-1(config)# wireless media-stream multicast-direct
WLC-1(config)# wireless media-stream group LECTURES 239.20.1.1 239.20.1.10
WLC-1(media-stream)# max-bandwidth 5000
WLC-1(media-stream)# policy admit
WLC-1(media-stream)# rrc-evaluation periodic
WLC-1(media-stream)# violation fallback
WLC-1(media-stream)# exit
WLC-1(config)# ap dot11 5ghz shutdown
WLC-1(config)# ap dot11 5ghz media-stream multicast-direct
WLC-1(config)# no ap dot11 5ghz shutdown
WLC-1(config)# wlan CAMPUS
WLC-1(config-wlan)# shutdown
WLC-1(config-wlan)# media-stream multicast-direct
WLC-1(config-wlan)# no shutdown
```

`max-bandwidth` is in kbps: 5000 means 5 Mbps. The range covers ten addresses, 239.20.1.1 to 239.20.1.10. A lecture on 239.20.1.11 matches no stream, and is sent as ordinary multicast.

Disabling the band disconnects every client of that band, on all access points. Do it in a maintenance window.

> **Exam trap.** The band setting is the one that people forget. The state command says "enabled", the WLAN is in the list, and 5 GHz clients still receive multicast. Check `show ap dot11 5ghz media-stream rrc`.

<!-- section: admission-control | objectives: 3.5.1 -->
## Admission control: who gets the stream

Each viewer costs airtime, because each one has a unicast copy. Before it admits a stream, the controller checks with the access point that the radio has enough resources. Cisco calls this check **RRC**. It uses the bandwidth declared in the stream, so a false `max-bandwidth` gives false decisions.

| Decision | Result |
| --- | --- |
| Admitted | Unicast, in the **video** queue |
| Refused, best effort allowed | Sent through the **best-effort** queue |
| Refused, best effort not allowed | Stream **dropped** for that client |

The settings that decide:

| Setting | Meaning |
| --- | --- |
| `ap dot11 5ghz media-stream multicast-direct admission-besteffort` | Uses best effort when the stream can't be prioritized; with `no`, the stream is dropped |
| `ap dot11 5ghz media-stream multicast-direct radio-maximum` | Streams per radio; 0 means no limit, the default |
| `ap dot11 5ghz media-stream multicast-direct client-max` | Streams per client; 0 means no limit, the default |
| `ap dot11 5ghz cac media-stream max-bandwidth` | Share of the radio for media streams, 5 to 85 % |
| `ap dot11 5ghz cac media-stream multicast-direct min-client-rate` | Minimum PHY rate; a slower client doesn't receive the stream as unicast |
| `ap dot11 5ghz media-stream video-redirect` | Sends the unicast video to the best-effort queue |
| `rrc-evaluation` with `initial` or `periodic`, in the stream | Checks once, or again at intervals |
| `violation` with `drop` or `fallback`, in the stream | What happens when a **periodic** check fails |

A calculation: 12 students in one room watch a 5 Mbps lecture. The radio sends 12 × 5 = 60 Mbps of video. With ordinary multicast, it would send 5 Mbps, but slowly and without acknowledgment.

A **session announcement** can tell a refused user why: `wireless media-stream message` with a URL, an email address, a phone number or a note.

<!-- section: media-stream-flexconnect | objectives: 3.5.1 -->
## Media Stream in FlexConnect local switching

The controller doesn't see the stream, so the access point converts it. You still configure the band, the WLAN and the stream, with these differences:

| Subject | Central switching | FlexConnect local switching |
| --- | --- | --- |
| The stream arrives | At the controller, then through the CAPWAP group | At the access point, from the branch switch |
| Admission control | Yes | **No** |
| IPv6 streams | Yes | No |
| Session announcement settings | Used | No effect |
| Needed on site | Multicast to the controller | PIM, IGMP version 2 or 3 and IGMP snooping **in the branch** |
| Check | `show wireless media-stream` commands | `show flexconnect media client summary` |

Without admission control, nothing refuses the twentieth viewer in a branch. Plan the number of viewers per radio yourself.

<!-- section: verify-troubleshoot | objectives: 3.3.1, 3.5.1 -->
## Verify and troubleshoot

```text
WLC-1# show wireless media-stream multicast-direct state
Multicast-direct State........................... : enabled
Allowed WLANs:
WLAN-Name                                          WLAN-ID
CAMPUS                                             10

WLC-1# show wireless multicast group 239.20.1.1 vlan 84
Group : 239.20.1.1
Vlan  : 84
MGID  : 4160

Client MAC        Client IP       Status
0050.5600.1a2b    10.20.110.31    MC2UC_ALLOWED
0050.5600.1a2c    10.20.120.44    MC_ONLY
```

`MC2UC` stands for multicast to unicast. The names suggest that conversion is allowed for the first client and not for the second, but Cisco's pages don't define these values. Confirm with the settings below.

| Command | What it proves |
| --- | --- |
| `show wireless media-stream group summary` | The ranges, and whether each stream is enabled |
| `show wireless media-stream group detail LECTURES` | Bandwidth, policy, violation |
| `show ap dot11 5ghz media-stream rrc` | The band setting and its limits |
| `show wireless multicast group` with a group and a VLAN | The clients and their status |

Work from the wire to the air:

| Symptom | Likely cause |
| --- | --- |
| No client receives anything, on any access point | Stream missing in the VLAN, or CAPWAP group (chapter 31) |
| Clients of one VLAN only receive nothing | PIM, trunk or querier for that VLAN |
| Guests receive nothing, employees do | `multicast filter` in the guest policy profile |
| Poor picture, frames still multicast on the air | Group address outside the range, band or WLAN setting missing |
| First viewers perfect, later ones poor or refused | Admission control: bandwidth or maximum reached |
| Same stream several times on one radio | VLAN group without a multicast VLAN |

<!-- section: key-points -->
## Key points

- The VLAN of the client decides whether it gets the stream: policy profile, VLAN group or AAA override.
- A multicast VLAN gives one MGID for several client VLANs. Local mode with central switching only.
- With `multicast filter`, the access points drop the membership reports of a WLAN. Broadcast and non-IP multicast are off by default.
- DMS is asked for by an 802.11v client. Media Stream is defined by the administrator.
- Media Stream: global, stream range, band (disabled first), WLAN (shut first). Four settings, all necessary.
- Refused streams go to best effort or are dropped, according to the band setting.
- FlexConnect local switching: the access point converts, without admission control and without IPv6.
