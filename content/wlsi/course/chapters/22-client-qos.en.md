Chapter 21 protects the priority of packets. This chapter limits and distinguishes **people**: a visitor who downloads all day, a manager with a higher rate, a WLAN that mustn't fill the Internet line. On the Catalyst 9800 (IOS XE 17.18), the tool is always the same: a policy map attached to a policy profile, or returned by the RADIUS server. The difficulty is knowing what one limit applies to: an SSID, a client or a single flow. The answer changes with the switching mode. This chapter covers objective 2.2.1. Class maps that recognize applications are in chapter 23.

<!-- section: targets | objectives: 2.2.1 -->
## Two targets, two directions

A wireless QoS policy attaches to an **SSID** or to a **client**, in one direction.

| | SSID policy | Client policy |
| --- | --- | --- |
| Command in the policy profile | `service-policy input` or `output` | `service-policy client input` or `output` |
| Shares the limit | All clients of this SSID **on one access point** | Nobody: each client has its own |
| Can come from AAA | No | **Yes**, with AAA override |
| Actions | Marking, policing, drop | Marking, policing, drop |
| If nothing is configured | No SSID policy is applied | No client policy is applied |

`input` = upstream, from the client. `output` = downstream, toward the client. When both targets have a policy, the **client** policy is applied first, then the SSID policy.

An SSID policy counts per access point and per SSID. With a limit of 50 Mbps on `GUEST` and three access points, the site can carry up to 150 Mbps of guest traffic. The controller doesn't share one limit among access points.

**What a wireless target accepts:**

- One policy per target and per direction.
- Marking and policing only: no queuing, no shaping.
- One marking action per class, `set dscp`.
- No policy inside another policy (parent and child).

> **Exam trap.** "Limit the guests to 20 Mbps on the whole site" can't be obtained with an SSID policy: each access point applies its own 20 Mbps. Read whether the requirement says per user, per access point or per site.

<!-- section: write-policy | objectives: 2.2.1 -->
## Writing and applying a policy

Requirement: on the WLAN `GUEST`, centrally switched, each visitor receives at most 5 Mbps in each direction.

```text
WLC-1(config)# policy-map GUEST-5M
WLC-1(config-pmap)# class class-default
WLC-1(config-pmap-c)# police cir 5000000
WLC-1(config-pmap-c-police)# conform-action transmit
WLC-1(config-pmap-c-police)# exceed-action drop
WLC-1(config-pmap-c-police)# exit
WLC-1(config-pmap-c)# exit
WLC-1(config-pmap)# exit
WLC-1(config)# wireless profile policy GUEST-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# service-policy client input GUEST-5M
WLC-1(config-wireless-policy)# service-policy client output GUEST-5M
WLC-1(config-wireless-policy)# no shutdown
```

Details that decide an answer:

- The rate is in **bits per second** on the command line, from 8,000 to 200,000,000. The web interface uses kbps. 5 Mbps = 5,000,000 in the CLI and 5,000 in the web interface.
- The policy is applied twice, because each direction has its own limit. With `output` only, uploads are free.
- `class-default` receives everything that no other class matched. In this policy, it is all the traffic.
- Policing drops the excess. It doesn't keep it for later, as shaping does.
- The policy profile is shut down during the change, so the clients of all WLANs mapped to it are disconnected. Plan it.
- If the WLAN is tunneled from a foreign to an **anchor** controller, configure the same limits, in both directions, on the two controllers. Different settings can make the feature fail.

**Metal and rate limit together.** Silver or Bronze gives a DSCP ceiling, not a bandwidth. For guests, a common design uses Bronze on the SSID and a rate limit on the client:

```text
WLC-1(config-wireless-policy)# service-policy input bronze-up
WLC-1(config-wireless-policy)# service-policy output bronze
WLC-1(config-wireless-policy)# service-policy client input GUEST-5M
WLC-1(config-wireless-policy)# service-policy client output GUEST-5M
```

The two targets don't compete: SSID for the marking, client for the rate. The web interface offers metal profiles for the SSID only; the command line and AAA can also apply one to a client.

> **Exam trap.** "Set the guest WLAN to Bronze to give each guest 1 Mbps" is wrong. A metal profile contains no rate.

<!-- section: switching-mode | objectives: 2.2.1 -->
## The switching mode changes the result

With central switching, the controller applies the policies. With FlexConnect local switching, the **access point** applies them, with fewer possibilities.

| Limit | Local mode, central switching | FlexConnect, local switching |
| --- | --- | --- |
| Per SSID (`police` in an SSID policy) | Supported | **Not supported** |
| Per client | Supported | Only if the policy map contains `class-default` **alone** |
| Per flow | – | What you get as soon as another class exists |
| Marking with `set dscp` | Supported | Supported |
| Class based on an ACL | See the note below | **Not supported** |
| Predefined metal policies | Applied | Not sent to the access point |

A *flow* is defined by five values: the two addresses, the two ports and the protocol. One user opens many flows.

**Example.** On a locally switched WLAN, this policy is applied to clients:

```text
policy-map BRANCH-CLIENT
 class CM-VOICE
  set dscp ef
 class class-default
  police cir 5000000
   conform-action transmit
   exceed-action drop
```

The class `CM-VOICE` seems harmless. But the policy map no longer contains `class-default` alone, so the access point polices **each flow** at 5 Mbps. A laptop that downloads with four parallel connections can reach 4 × 5 = 20 Mbps. Without `CM-VOICE`, the same laptop is limited to 5 Mbps in total. If you remove the class later, the limit per client comes back.

Two conditions for a real per-client limit with local switching:

1. A client policy with `class-default` only, and a valid `police` rate in it.
2. From IOS XE 17.5, Cisco asks you to deliver it with **AAA override**.

If the requirement combines voice marking *and* a total limit per client, or if it needs a limit per SSID, use central switching for this WLAN.

**ACL in a class map.** The configuration guide excludes `match access-group` for wireless targets, while Cisco's support notes show it on a centrally switched WLAN. What is certain: FlexConnect access points don't support it for locally switched traffic. Classify with DSCP or with the application instead.

> **Exam trap.** The policy is correct, `show` displays it on the client, and the speed test still exceeds the limit. Check the switching mode, then count the classes. A speed test opens several connections, exactly the case where a limit per flow is useless.

<!-- section: aaa-override | objectives: 2.2.1 -->
## Different limits on one SSID: AAA override

Employees and contractors use the same SSID, with 802.1X. Only the RADIUS server knows who is who, so it must choose the policy.

**On the controller**, the policy maps exist first. ISE sends a **name**, not the content:

```text
WLC-1(config)# aaa authorization network default group ISE-GROUP
WLC-1(config)# wireless profile policy CORP-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# aaa-override
WLC-1(config-wireless-policy)# no shutdown
```

**On ISE**, the authorization profile of the contractors contains two Cisco AV pairs, one per direction:

```text
cisco-av-pair = ip:sub-qos-policy-in=CONTRACTOR-2M
cisco-av-pair = ip:sub-qos-policy-out=CONTRACTOR-2M
```

Four elements are needed, and each one can be missing:

| Element | If it is missing |
| --- | --- |
| Policy map on the controller, exactly the same name (uppercase and lowercase count) | The name refers to nothing |
| `aaa-override` in the policy profile | The answer of the server is ignored |
| Authorization method list of type **network** | Policies received by RADIUS aren't applied |
| The attribute for each direction | That direction isn't limited by ISE |

**Which policy wins?** From the strongest to the weakest:

1. AAA override
2. Native profiling (local policies of the controller, chapter 61)
3. Policy configured in the policy profile
4. Default policy

So when ISE returns a policy, the one of `service-policy client` has no effect: they aren't added together.

**The other method: Airespace attributes.** ISE can also return rates directly, for example `Airespace-Data-Bandwidth-Average-Contract` (downstream) and `Airespace-Data-Bandwidth-Average-Contract-Upstream`. No policy map is necessary. Choose one method: Cisco warns against combining rate limits returned as attributes with policy maps, because clients of local mode access points can lose TCP packets while ping still works.

**FlexConnect limit.** With local switching *and local authentication*, AAA override gives only the VLAN and the ACL. A QoS policy returned by the server isn't applied. With central authentication, it is possible.

> **Exam trap.** The policy map is written on the controller, its name is on ISE, and it is absent from `service-policy client`. This is normal: with AAA override, the name comes from the server. Adding it to the policy profile would apply it to everybody who receives no name.

<!-- section: verification | objectives: 2.2.1 -->
## Verification

Start with the client, because it shows what was asked and what was applied:

```text
WLC-1# show wireless client mac-address 0011.2233.4455 detail
...
Local Policies:
  Service Template : wlan_svc_CORP-POLICY (priority 254)
Server Policies:
  Input QOS        : CONTRACTOR-2M
  Output QOS       : CONTRACTOR-2M
Resultant Policies:
  Input QOS        : CONTRACTOR-2M
  Output QOS       : CONTRACTOR-2M
```

- **Local Policies**: what the controller's configuration gives.
- **Server Policies**: what the RADIUS server returned.
- **Resultant Policies**: what applies. This is the part that answers the question.

An empty *Server Policies* part sends you to ISE. If the name is in *Server Policies* but not in *Resultant Policies*, check AAA override and the policy map on the controller.

| Command | Where | Use |
| --- | --- | --- |
| `show policy-map GUEST-5M` | Controller | Content of the policy |
| `show wireless client mac-address` … `service-policy input` | Controller | Policy of one client, one direction |
| `show policy-map interface wireless client mac` … `input` | Controller | Counters of the policy |
| `show policy-map` | Access point | Policy received, with local switching |
| `show rate-limit client` | Access point | Limits per client |
| `show flexconnect client` | Access point | Confirms *Local* or *Central* switching and authentication |

With central switching, nothing needs to be checked on the access point for these policies: the controller applies them. With local switching, the access point's output counts:

```text
B-AP1# show policy-map
Policy Map CONTRACTOR-2M  type:qos client:default
  Class class-default
    police rate 2000000 bps (250000Bytes/s)
```

The two units are consistent: 2,000,000 bits ÷ 8 = 250,000 bytes per second.

<!-- section: cases | objectives: 2.2.1 -->
## From requirement to configuration

| Requirement | Answer |
| --- | --- |
| 5 Mbps for each guest, central switching | Client policy, both directions |
| 100 Mbps for the guest SSID on each access point, central switching | SSID policy with `police` |
| The same, with local switching | Not possible: use central switching |
| 5 Mbps for each client, local switching | `class-default` alone, returned by AAA |
| Contractors slower than employees, same SSID | AAA override with two AV pairs |
| Guests can't use voice priority | Bronze or Silver on the SSID; custom policy with local switching |
| Limit downloads only | One policy, `output` direction |

| Symptom | Probable cause |
| --- | --- |
| Uploads aren't limited | No `input` policy |
| Locally switched clients exceed the limit with several connections | A second class in the policy map |
| ISE returns a policy, but the client keeps the local one | `aaa-override` or the network authorization list missing |
| Ping works, TCP is very slow, ISE returns Airespace rates | Attributes and policy maps combined |

<!-- section: key-points -->
## Key points

- SSID policy = shared by the clients of one SSID on **one** access point. Client policy = one limit for each client.
- `input` = upstream, `output` = downstream; configure both if both must be limited.
- `police` in the CLI is in bits per second. A metal profile has no rate.
- Local switching: no limit per SSID; per client only with `class-default` alone; otherwise per flow.
- AAA override: policy names in `ip:sub-qos-policy-in` and `-out`, policy maps already on the controller, network authorization list.
- Order: AAA, native profiling, policy profile, default.
- Read *Resultant Policies* first, then the access point if the WLAN is locally switched.
