In a school, teachers connect to the VLAN 30 and want to show their tablet on the Apple TV of the classroom, which is in VLAN 40. The tablet finds nothing. When the administrator puts everything in one VLAN, the tablet finds 90 Apple TVs, in every building. Topic 3.4 asks you to implement **mDNS** so that a client finds the right service, across VLANs, and only the ones near it. This chapter compares the three modes of the controller, then covers service lists and policies, location filters, wired services, FlexConnect and guest access.

<!-- section: mdns-basics | objectives: 3.4.1 -->
## What mDNS does, and why it stops at the VLAN

mDNS (RFC 6762) resolves names without a DNS server. With service discovery (DNS-SD), it lets a device say "I am a printer" and a client ask "who offers screen sharing?". Apple's name for this set is Bonjour. Chromecast uses it too.

| Property | Value |
| --- | --- |
| IPv4 group | 224.0.0.251 |
| IPv6 group | FF02::FB |
| Port | UDP 5353 |
| Scope | Link-local: routers don't forward it |

Two messages matter for the configuration:

- An **announcement** (advertisement): the service provider describes its service.
- A **query**: the client asks for a type of service, for example `_airplay._tcp.local`.

PIM doesn't solve the school's problem. The group is link-local, so no multicast routing carries it from VLAN 40 to VLAN 30. Something must listen in one VLAN and answer in the other: the gateway.

<!-- section: three-modes | objectives: 3.4.1 -->
## Bridging, gateway or drop

Each WLAN has one of three modes:

| Mode | What the controller does | Reach | Choose it when |
| --- | --- | --- | --- |
| **Bridging** (default) | Forwards mDNS like other multicast, on the air and on the wire | The client's VLAN only | Small network, everything in one VLAN |
| **Gateway** | Learns the services in a **cache** and answers the queries itself | Across VLANs, with filters | Several VLANs, many devices, or a need to filter |
| **Drop** | Blocks mDNS on this WLAN | None | Guest WLAN, large venue |

Bridging works without any mDNS configuration. With multicast over multicast, the controller sends each mDNS packet to the CAPWAP group, so all access points receive it. In a large subnet, this becomes constant background traffic at a mandatory rate (chapter 31).

The gateway needs **two** settings:

1. **Globally**: `mdns-sd gateway`. The gateway is disabled by default.
2. **On the WLAN**: gateway mode, because a WLAN bridges by default.

```text
WLC-1(config)# mdns-sd gateway
WLC-1(config-mdns-sd)# transport ipv4
WLC-1(config-mdns-sd)# active-query timer 30
WLC-1(config-mdns-sd)# exit
WLC-1(config)# wlan TEACHERS
WLC-1(config-wlan)# shutdown
WLC-1(config-wlan)# mdns-sd-interface gateway
WLC-1(config-wlan)# no shutdown
```

- `transport` accepts `ipv4`, `ipv6` or `both`. Cisco advises one of them, preferably IPv4.
- `active-query timer` sends a query at intervals to keep the cache fresh: 30 minutes by default, from 1 to 120.
- `mdns-sd-interface drop` selects the drop mode, and the `no` form returns the WLAN to bridging. Cisco's pages also spell this command `mdns-sd interface`, or `mdns-sd gateway` in older releases.

Since IOS XE 17.9, the gateway sends its packets from the wireless management interface. Older designs needed an SVI with an IP address in each client VLAN.

> **Exam trap.** The global command alone changes nothing for a WLAN that still bridges. The WLAN command alone doesn't work either: according to Cisco's mDNS guide for 17.3, a WLAN in gateway mode then drops mDNS. A question that shows only one of the two gives you the cause.

<!-- section: service-lists-policies | objectives: 3.4.1 -->
## Service lists and service policies

The gateway doesn't share everything that it hears. Three objects decide, from the smallest to the largest:

| Object | Content |
| --- | --- |
| **Service definition** | A name for one or more service types, for example `apple-tv` or `google-chromecast` |
| **Service list** | Services that are permitted, in one direction: **IN** or **OUT** |
| **Service policy** | One IN list, one OUT list and a location filter; attached to the **policy profile** |

The direction is seen from the controller:

- **IN**: what the gateway may **learn** and put in its cache.
- **OUT**: what the gateway may **answer** or announce.

```text
WLC-1(config)# mdns-sd service-list SCHOOL-IN IN
WLC-1(config-mdns-sl-in)# match apple-tv message-type any
WLC-1(config-mdns-sl-in)# match google-chromecast message-type any
WLC-1(config-mdns-sl-in)# exit
WLC-1(config)# mdns-sd service-list SCHOOL-OUT OUT
WLC-1(config-mdns-sl-out)# match apple-tv
WLC-1(config-mdns-sl-out)# exit
WLC-1(config)# mdns-sd service-policy TEACHER-MDNS
WLC-1(config-mdns-ser-pol)# service-list SCHOOL-IN IN
WLC-1(config-mdns-ser-pol)# service-list SCHOOL-OUT OUT
WLC-1(config-mdns-ser-pol)# location lss
WLC-1(config-mdns-ser-pol)# exit
WLC-1(config)# wireless profile policy TEACHER-POL
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# mdns-sd service-policy TEACHER-MDNS
WLC-1(config-wireless-policy)# no shutdown
```

In an IN list, `message-type` chooses the mDNS messages that are accepted: `announcement` (what a device offers), `query` (what a client asks for) or `any`. With `query` alone, the announcements are refused, so the service isn't learned.

With this policy, a Chromecast is learned but never offered. It is in the IN list and missing from the OUT list.

| Missing | Result |
| --- | --- |
| IN list, or the service in it | Nothing is **learned**: the service isn't in the cache |
| OUT list, or the service in it | The service is in the cache, but the client gets **no answer** |

A service that isn't in the controller's primary list needs its own definition first: `mdns-sd service-definition` with a name, then `service-type` with the string that the device announces.

A WLAN without a custom policy uses `default-mdns-service-policy`, with the default service list. Cisco recommends your own short list instead, especially in dense networks.

> **Exam trap.** The service policy goes in the **policy profile**, and the gateway mode goes in the **WLAN**. They are two different profiles, linked by the policy tag.

<!-- section: location-filters | objectives: 3.4.1 -->
## Location filters: only the services nearby

With lists alone, the tablet still sees 90 Apple TVs. The **location** setting reduces the answer:

| Filter | The client receives the services learned |
| --- | --- |
| **`lss`** (Location Specific Services) | On the **neighbor** access points of the client's access point |
| `ap-name` | On the client's access point only |
| `ap-location` | On access points with the same **location** text |
| `site-tag` | On access points with the same site tag |
| `ssid` | On the same SSID |
| `regex` | On access points whose name or location matches an expression |
| `location-group` | In the same group of access points, defined by rules |

The global filter is **`lss`** when you enable the gateway. A filter in the service policy **takes precedence** over the global one. In the **default** service policy, however, the location is disabled, and its content can't be changed: attach your own policy to filter by place.

For the school:

| Requirement | Filter |
| --- | --- |
| Services around the user, no names to maintain | `lss` |
| All services of the branch, whatever the room | `site-tag` |
| All access points named `LIB-...` in the library | `regex` on the name |
| Only the device next to this access point | `ap-name` |

`ap-location` isn't `site-tag`. The first compares the free text in the access point configuration, the second a configuration tag.

> **Exam trap.** By default, **wired** services are returned even when a location filter is active. An Apple TV on a cable appears everywhere, and changing `lss` to `ap-name` doesn't hide it.

<!-- section: wired-services | objectives: 3.4.1 -->
## Wired services

A printer or an Apple TV on a switch port can be learned in two ways:

| Case | Solution |
| --- | --- |
| Its VLAN reaches the controller on the trunk | The controller hears it directly |
| Its VLAN doesn't reach the controller | An **mDNS AP**: an access point on a trunk port that listens in the wired VLAN and forwards mDNS to the controller |

```text
WLC-1# ap name AP-LIB-01 mdns-ap enable vlan 40
WLC-1# ap name AP-LIB-01 mdns-ap vlan add 41
```

Limits of the mDNS AP: **local** or **monitor** mode only, one mDNS AP per wired VLAN, 10 VLANs at most per access point, and no IPv6 for wired devices.

One default setting blocks wired learning. **Wireless multicast link-local** is enabled by default with multicast. While it stays enabled, the controller supports only bridging for that traffic and **doesn't learn wired announcements**. Disable it when the gateway must offer wired services. `show wireless multicast` shows its state.

To limit wired services by place, IOS XE offers filters that use the neighbor access points, or the VLAN and the MAC address of the device. For the second one, the 17.18 guide contradicts itself on the support in local mode with central switching: test it first.

<!-- section: flexconnect-guest | objectives: 3.4.1 -->
## FlexConnect and guest anchors

In **FlexConnect local switching**, mDNS packets don't reach the controller. The **access point** is the gateway: it learns, caches and answers.

- The access points of one **site tag** share their services. One of them, the primary, keeps the others synchronized and informs the controller, which uses the information for monitoring only.
- The WLAN mode, the lists and the policy in the policy profile are the same as before.
- For wired devices, an **mDNS flex profile** gives the VLANs to listen to, 16 at most, and the policy for wired services. It is attached to the flex profile. The 17.18 guide contradicts itself on a custom policy for wired services; Cisco's note on FlexConnect mDNS uses one, as below.

```text
WLC-1(config)# mdns-sd flex-profile BRANCH-MDNS
WLC-1(config-mdns-flex-prof)# wired-vlan-range 11,21
WLC-1(config-mdns-flex-prof)# wired-service-policy TEACHER-MDNS
WLC-1(config-mdns-flex-prof)# exit
WLC-1(config)# wireless profile flex BRANCH-FLEX
WLC-1(config-wireless-flex-profile)# mdns-sd profile BRANCH-MDNS
```

These VLANs must be on the trunk of the access point. An mDNS AP isn't the answer here, because that function doesn't exist in FlexConnect mode.

With a **guest anchor**, the client's VLAN is on the anchor controller. The global gateway is enabled on both controllers, and the mode of the guest WLAN on the **foreign** controller decides which one works:

| Guest WLAN on the foreign | Guest WLAN on the anchor | Who learns and answers |
| --- | --- | --- |
| Bridging | Gateway | The **anchor**: mDNS goes through the mobility tunnel |
| Gateway | Gateway | The **foreign**: mDNS isn't sent to the anchor |

<!-- section: verify-troubleshoot | objectives: 3.4.1 -->
## Verify and troubleshoot

The cache separates the two halves of every problem: did the gateway learn the service, and did it answer?

```text
WLC-1# show mdns-sd summary
mDNS Gateway: Enabled
Active Query: Enabled
  Periodicity (in minutes): 30
Transport Type: IPv4
```

| Question | Command |
| --- | --- |
| Is the gateway on? | `show mdns-sd summary` |
| Which services are known? | `show mdns-sd cache`, or `show mdns-sd cache wired` |
| Which mode has the WLAN? | `show wlan name TEACHERS` |
| Which policy is applied? | `show wireless profile policy detailed TEACHER-POL` |
| Are packets received and dropped? | `show mdns-sd statistics` |
| What does a FlexConnect AP know? | `show mdns status` and `show mdns cache`, on the AP |

| Symptom | Likely cause |
| --- | --- |
| Service found in the same VLAN, never from another | WLAN still in bridging mode |
| Cache empty for every service | Gateway off globally, or no IN list |
| Wireless services in the cache, wired ones missing | Multicast link-local enabled, or the VLAN doesn't reach the controller |
| In the cache, but not offered to the client | OUT list, or location filter |
| Offered, but the connection fails | Routing or an ACL between the two VLANs |

The last line is important. The gateway answers **discovery** only. The session that follows is ordinary IP traffic between the client and the device, and each ACL on the path must permit it.

<!-- section: key-points -->
## Key points

- mDNS uses 224.0.0.251, UDP 5353, and is link-local: it isn't routed.
- A WLAN bridges by default. The gateway needs the global command **and** the WLAN mode. Drop blocks mDNS.
- IN list: what is learned. OUT list: what is answered. Both go in a service policy, attached to the policy profile.
- `lss` is the default global location filter; the filter of the policy wins. The default policy has none. Wired services escape location filters by default.
- mDNS AP: local or monitor mode, one per wired VLAN.
- Wireless multicast link-local prevents the learning of wired services.
- FlexConnect local switching: the access point is the gateway, per site tag.
- Guest anchor: the anchor is the gateway if the WLAN bridges on the foreign controller.
- The gateway doesn't open the ACL for the session.
