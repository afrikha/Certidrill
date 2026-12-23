A warehouse uses one SSID for handheld scanners, employee laptops and private phones. The credentials say who connects; they don't say what connects. Profiling answers the second question: the controller or ISE compares the traffic of the device with known patterns and gives it a device type. This chapter shows what the Catalyst 9800 learns, how it acts alone with a local policy, how it sends the same data to ISE, and why a profiled client sometimes keeps the wrong access. The VLAN, QoS and ACL that ISE returns are in chapter 66. The profiler of ISE itself, with its probes and policies, belongs to the SISE course.

<!-- section: two-places | objectives: 6.1.1 -->
## Two places to decide

The controller always does the first job: it collects the data. The question is who decides.

| | Native (local) profiling | RADIUS profiling |
| --- | --- | --- |
| Who gives the result | The controller | ISE |
| Data used | MAC address prefix (OUI), DHCP, HTTP | The same data, sent in RADIUS **accounting** |
| What applies the result | A service template chosen by a subscriber policy map | An authorization rule of ISE |
| `aaa-override` in the policy profile | Must be **off** | Must be on, so that the answer of ISE applies |
| Needs a CoA | No | Usually, because the data arrives after the first authorization |
| Fits | One controller, simple rules, no ISE | One policy for wired and wireless, finer device types |

The classification is the same in both cases. RADIUS profiling doesn't make the controller smarter: it forwards what the controller learned.

> **Exam trap.** AAA wins over native profiling. If the policy profile has `aaa-override` and ISE returns a VLAN, the VLAN of the local service template isn't used. For native profiling, the guide says not to configure `aaa-override` in that policy profile.

<!-- section: evidence | objectives: 6.1.1 -->
## What the controller looks at

| Source | When it is available | What it tells | Weak point |
| --- | --- | --- | --- |
| **OUI**, the first three bytes of the MAC address | After association | The manufacturer | Doesn't separate a laptop from a phone of the same manufacturer |
| **DHCP** options | In the Discover and the Request | Host name (12), requested parameters (55), vendor class (60), user class (77) | The list of option 55 can match several device types |
| **HTTP** User-Agent | After the client is in **Run** and sends an HTTP GET | Often the operating system | Nothing before the first HTTP request |

Two behaviors explain most odd results.

**Random MAC addresses.** The controller recognizes a locally administered address: the second hexadecimal digit is 2, 6, A or E. It then skips the OUI lookup, because the prefix names no manufacturer. DHCP and HTTP still work. A rule that uses the OUI is good for scanners or printers, which keep their factory address. It is poor for private phones.

**The first request says little.** The automatic connectivity check of Windows carries only `Microsoft NCSI`. The controller then answers "Microsoft-Workstation". A later HTTP request can refine this type. The type of a client can therefore change during its first minutes.

The order of priority is OUI, then DHCP, then HTTP. A client that was classified with a richer combination, for example DHCP and HTTP, keeps this result when it comes back with DHCP only.

<!-- section: enable | objectives: 6.1.1 -->
## Turning classification on

Everything depends on one global command. Without it, the controller has no device type to compare, and a rule on the device type never matches.

```text
WLC-1(config)# device classifier
```

On the web interface, it is **Device Classification** in the global wireless settings. It turns on the OUI, DHCP and HTTP methods together.

Two more options are in the policy profile: `dhcp-tlv-caching` and `http-tlv-caching`. The controller then keeps what it learned about a device, and doesn't inspect more packets from it. Cisco's note says that classification works without them. The guide still asks for DHCP and HTTP profiling before native profiling: enable both.

Read the result in the client details:

```text
WLC-1# show wireless client mac-address 7035.094d.0001 detail
...
Device Classification Information:
  Device Type      : Un-Classified Device
  Device Name      : Unknown Device
  Protocol Map     : 0x000009 (OUI, DHCP)
  Device Protocol  : DHCP
    Type 12 (data: test-00001)
```

The protocol map tells which sources spoke. Here the controller saw the OUI and DHCP, and no HTTP. The data arrived, but no known profile matches. This isn't a transport problem.

For a device that Cisco doesn't know, you can load your own rules in a file that must be named `dc_user_profiles.XML`. Each new file **erases** all the older user profiles, so it must contain the complete set of rules. No restart is needed. Devices that were already classified keep their old type until they reconnect. If an old result stays, use `clear wireless client device cache`, then let the client join again.

<!-- section: native-policy | objectives: 6.1.1 -->
## Native profiling: a policy without ISE

Requirement: on the WLAN `WAREHOUSE`, Windows devices go to VLAN 61, and everything else stays in VLAN 60. There is no ISE rule for this.

```text
WLC-1(config)# device classifier
WLC-1(config)# service-template ST-WINDOWS
WLC-1(config-service-template)# vlan 61
WLC-1(config-service-template)# exit
WLC-1(config)# class-map type control subscriber match-any CM-WINDOWS
WLC-1(config-filter-control-classmap)# match device-type windows
WLC-1(config-filter-control-classmap)# exit
WLC-1(config)# policy-map type control subscriber POL-DEVICES
WLC-1(config-event-control-policymap)# event identity-update match-all
WLC-1(config-class-control-policymap)# 1 class CM-WINDOWS do-until-failure
WLC-1(config-action-control-policymap)# 1 activate service-template ST-WINDOWS
```

Then attach it to the policy profile of the WLAN:

```text
WLC-1(config)# wireless profile policy WAREHOUSE-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# no aaa-override
WLC-1(config-wireless-policy)# vlan 60
WLC-1(config-wireless-policy)# dhcp-tlv-caching
WLC-1(config-wireless-policy)# http-tlv-caching
WLC-1(config-wireless-policy)# subscriber-policy-name POL-DEVICES
WLC-1(config-wireless-policy)# no shutdown
```

| Object | Its job | If it is missing |
| --- | --- | --- |
| Service template | What the device gets: VLAN, ACL, QoS policy, session timeout | Nothing to apply |
| Class map | Which device gets it | No match |
| Policy map with `event identity-update` | Runs when the identity of the client changes, for example its device type | The rule is never evaluated |
| `subscriber-policy-name` | Links the policy to the WLAN | The policy exists and does nothing |

The class map can compare the device type, the user name, the user role, the OUI, the MAC address or the time of joining. The time counts at the **join**: a client that connected before the window doesn't match, even if it is still there during the window.

A **parameter map** of type `attribute-to-service` can replace the class map. One table then ties several filters (device type, MAC address, user name) to service templates, each with a precedence.

With several policies, the controller uses the **first match**: put the specific rule before the general one.

To check, `show wireless client device summary` lists the classified clients. In the client details, the section of the local policies names the service template that was applied. `show class-map type control subscriber name` counts hits and misses.

<!-- section: switching-modes | objectives: 6.1.1 -->
## Local mode and FlexConnect

The controller must see DHCP and HTTP, or a copy, and it must be the one that authorizes the client.

| AP mode, authentication and switching | Profiling |
| --- | --- |
| Local mode | Works; the policy profile has central switching |
| FlexConnect, central authentication, local switching | Native and RADIUS profiling work |
| The same AP in **standalone** mode | Profiling stops, and no new client can connect |
| FlexConnect, **local authentication** and local switching | Not supported for native profiling |

In the last case, a connected AP still sends a copy of the DHCP packets to the controller. You may therefore see a device type on the screen. But the access point authenticated the client, so the type can't be used in a local policy or in a rule of RADIUS profiling.

> **Exam trap.** "The controller shows the device type, but the policy never applies" at a FlexConnect branch: check local authentication before the class map. To keep local switching **and** profiling, use central authentication.

One more trap for a maintenance window: `no central switching`, `no central authentication` and `subscriber-policy-name` in one policy profile make an ISSU upgrade fail. Remove that combination first.

<!-- section: radius-profiling | objectives: 6.1.1 -->
## RADIUS profiling: feeding ISE

Four parts are needed on the controller: the classifier, an accounting list of type **identity**, that list in the policy profile, and `radius-profiling`.

```text
WLC-1(config)# device classifier
WLC-1(config)# aaa accounting identity ISE-ACCT start-stop group ISE-GROUP
WLC-1(config)# wireless profile policy CORP-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# aaa-override
WLC-1(config-wireless-policy)# nac
WLC-1(config-wireless-policy)# accounting-list ISE-ACCT
WLC-1(config-wireless-policy)# radius-profiling
WLC-1(config-wireless-policy)# dhcp-tlv-caching
WLC-1(config-wireless-policy)# http-tlv-caching
WLC-1(config-wireless-policy)# dot11-tlv-accounting
WLC-1(config-wireless-policy)# no shutdown
```

`radius-profiling` covers DHCP **and** HTTP. The accounting packets carry vendor attributes:

| Attribute (`cisco-av-pair`) | Content |
| --- | --- |
| `dhcp-option=` | One per DHCP option |
| `http-tlv=` | The User-Agent; a new value causes a new accounting packet |
| `dc-profile-name=`, `dc-device-name=` | What the controller itself concluded |

`dot11-tlv-accounting` (IOS XE 17.10.1 and later, with ISE 3.3 or later) adds device analytics: model, firmware or operating system version. Cisco documents it for **Apple, Intel and Samsung** devices, with 802.11ac Wave 2 or 802.11ax access points. ISE stores it in the dictionary **WiFi_Device_Analytics**. For this use, Cisco's procedure leaves the **Endpoint Attribute Filter** of the ISE profiler off: when it is on, the profiler keeps only the allowed attributes and discards the others.

The profile details show in one place whether the data can leave:

```text
WLC-1# show wireless profile policy detailed CORP-POLICY
...
WLAN Local Profiling
  Subscriber Policy Name            : Not Configured
  RADIUS Profiling                  : ENABLED
  HTTP TLV caching                  : ENABLED
  DHCP TLV caching                  : ENABLED
  DOT11 TLV accounting              : ENABLED
```

<!-- section: ise-side | objectives: 6.1.1 -->
## What ISE must do with it

1. The Policy Service node runs the **profiling service**, with the **RADIUS probe**. No SPAN session and no additional DHCP relay is needed for this data.
2. The endpoint matches a profiling policy, for example a phone or a workstation.
3. An authorization rule uses the result: the endpoint policy, an endpoint identity group or an analytics attribute.
4. The profiler sends a **CoA**, because the client was authorized before ISE knew its type.

The fourth point decides many questions. The global **CoA Type** of the profiler is **No CoA** by default. ISE then learns the right type, but the client keeps its first access until its next authentication. For wireless clients, choose **Reauth**. With **Port Bounce**, there is no port to bounce: ISE ends the wireless session. A profiling policy can have its own CoA type, which wins over the global one, except when the global type is No CoA. If the global type is Reauth or Port Bounce, the ISE guide asks for **No CoA** in the policies of mobile devices that register with BYOD, so that a CoA doesn't break their registration. The controller must accept the CoA (`aaa server radius dynamic-author`, chapter 62).

The live log of a healthy client shows this sequence:

| Step | Endpoint profile | Result |
| --- | --- | --- |
| First authentication | Empty | General rule |
| CoA sent by the profiler | — | Reason: a change of group, policy or logical profile |
| Second authentication | Known type | Specific rule |

<!-- section: case | objectives: 6.1.1 -->
## Case: the scanners stay in the wrong VLAN

The warehouse adds ISE. New scanners must move from VLAN 60 to VLAN 62. They authenticate with 802.1X, and they stay in VLAN 60. Follow the data:

| Check | If it is wrong |
| --- | --- |
| Device type and protocol map on the controller | Classifier disabled, or no DHCP and HTTP seen |
| Accounting packets with `dhcp-option` in a capture | `radius-profiling` or `accounting-list` missing |
| Attributes of the endpoint in ISE | Profiling service or RADIUS probe off |
| Endpoint policy in ISE | No profiling policy matches the scanner |
| CoA in the live log | CoA Type still **No CoA** |
| Second authentication | Specific rule below the general rule, or no `aaa-override` |

Here ISE shows the right endpoint policy, and no CoA. The administrator reconnects one scanner: it enters VLAN 62. The profile and the rule are correct; only the CoA type must change.

> **Exam trap.** A device type is a guess from data that the client sends. A laptop can copy the MAC address and the host name of a scanner. Use profiling to separate devices that are already authenticated, and give a small set of rights to devices that have nothing else to prove their identity.

<!-- section: key-points -->
## Key points

- `device classifier` comes first. It uses the OUI, DHCP and HTTP. A random MAC address makes the OUI useless.
- Native profiling: service template, class map or parameter map, policy map with `event identity-update`, `subscriber-policy-name`. No `aaa-override`.
- RADIUS profiling: identity accounting list in the policy profile plus `radius-profiling`; the data travels in accounting.
- FlexConnect: central authentication with local switching works; local authentication with local switching doesn't; standalone stops profiling.
- ISE: RADIUS probe, a rule on the endpoint policy, and a CoA type other than the default **No CoA**.
- `dot11-tlv-accounting` adds model and version data for Apple, Intel and Samsung devices.
