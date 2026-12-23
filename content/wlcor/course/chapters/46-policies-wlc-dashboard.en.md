Authentication says who may enter. A client policy says what happens next: which VLAN, which destinations, which bandwidth, for how long and at what times. This chapter covers objectives 4.5.1 (Catalyst 9800, IOS XE 17.18) and 4.5.2 (Meraki dashboard) when the rules are configured **on the platform itself**. Rules sent by Cisco ISE or based on mobile device management are in chapter 47, those of Catalyst Center and Spaces in chapter 48, and WLAN creation in chapter 45.

<!-- section: policy-profile | objectives: 4.5.1 -->
## Catalyst 9800: the policy profile is the basic rule

Every client of a WLAN first receives the settings of the policy profile linked to this WLAN in the policy tag.

```text
WLC-1(config)# ip access-list extended STAFF-ACL
WLC-1(config-ext-nacl)# 10 deny ip any 10.10.99.0 0.0.0.255
WLC-1(config-ext-nacl)# 20 permit ip any any
WLC-1(config-ext-nacl)# exit
WLC-1(config)# wireless profile policy STAFF-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# vlan 110
WLC-1(config-wireless-policy)# ipv4 acl STAFF-ACL
WLC-1(config-wireless-policy)# ipv4 dhcp required
WLC-1(config-wireless-policy)# session-timeout 28800
WLC-1(config-wireless-policy)# idle-timeout 300
WLC-1(config-wireless-policy)# exclusionlist timeout 60
WLC-1(config-wireless-policy)# no shutdown
```

| Setting | What it decides | Watch out for |
| --- | --- | --- |
| `vlan` | The client's VLAN if nothing else gives one | With local switching, the flex profile must know it too. With central switching, ID 1 means the wireless management VLAN; for the real VLAN 1, use the name `default` |
| `ipv4 acl` | Permitted destinations | First match wins, and an implicit deny ends the list: without line 20, everything is blocked |
| `ipv4 dhcp required` | A client without a DHCP lease can't pass traffic | Not for voice, or for devices with a static address |
| `session-timeout` | Time before the client must authenticate again | Cisco recommends 28,800 seconds (8 hours). With 802.1X, since 17.4.1, a value from 0 to 300 becomes 86,400 |
| `idle-timeout` | Time after which a silent client is removed | About 300 seconds in dense places; 3,600 for devices that sleep often. With `idle-threshold`, a client that sends fewer bytes than this value during the timeout is removed too |
| `passive-client` | Accepts a client that sends no DHCP or ARP packet after authentication | For example, a printer with a static address |
| `exclusionlist timeout` | How long an excluded client stays blocked | 0 means **without limit**, not "disabled"; the `no` form disables exclusion |

The session timeout also ends the session of an **active** client; the idle timeout concerns only a **silent** one. A barcode scanner that must log in again after each pause has a problem with the second.

The `vlan` can also be a **VLAN group**. Clients with a static address then need a Layer 3 interface (SVI) in each VLAN of the group.

Disable the policy profile before you change it. While it is disabled, the WLANs linked to it aren't sent to the access points: the service stops on every WLAN and in every policy tag that uses it.

> **Exam trap.** Two buildings use the same WLAN, and only one needs an ACL. Don't put the ACL in the shared policy profile. Create a second policy profile, and link it to the same WLAN in the policy tag of that building.

<!-- section: exclusion-schedule | objectives: 4.5.1 -->
## Exclusion and schedules

**Client exclusion** blocks a client that behaves abnormally. The controller excludes it after:

- five consecutive 802.11 association failures;
- three consecutive 802.1X authentication failures;
- three consecutive web authentication failures;
- the use of an IP address that belongs to another device (*IP theft*).

`wireless client max-user-login` is another protection: it limits the devices connected at the same time with one user name (0, the default, means no limit). The 17.18 guide counts them per wireless process of the controller (WNCD), so the total can be higher than the value.

The triggers of exclusion are global, in the wireless protection policies. The duration is in each policy profile: 60 seconds by default. Exclusion also protects the RADIUS server against endless attempts, so Cisco advises you to keep it.

```text
WLC-1# show wireless exclusionlist
```

This command gives the reason and the remaining time. Always read the reason first: a user with a new password and an old saved profile on the phone returns to the list every few minutes. Removing the client from the list changes nothing; correcting the saved password does.

**Calendar profiles** refuse new sessions during a period:

```text
WLC-1(config)# wireless profile calendar-profile name NIGHT
WLC-1(config-calendar-profile)# start 20:00:00 end 23:00:00
WLC-1(config-calendar-profile)# recurrence daily
WLC-1(config-calendar-profile)# exit
WLC-1(config)# wireless profile policy STUDENT-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# calender-profile name NIGHT
WLC-1(config-policy-profile-calender)# action deny-client
WLC-1(config-policy-profile-calender)# exit
WLC-1(config-wireless-policy)# no shutdown
```

The second command is really spelled `calender-profile`. The times are those when clients are **refused**, not those when they are accepted. A policy profile accepts five calendar profiles, and daily, weekly and monthly recurrences need separate ones.

> **Exam trap.** To open a WLAN from 08:00 to 20:00, a profile with `start 08:00:00 end 20:00:00` and `deny-client` does the opposite.

<!-- section: local-policy | objectives: 4.5.1 -->
## Local policies: different rules on the same WLAN

A policy profile treats all its clients in the same way. A **local policy** (*native profiling* in the guide) distinguishes them without an external server. The controller recognizes the device from its DHCP and HTTP traffic, compares it with classes and applies a **service template**.

| It can compare | It can apply |
| --- | --- |
| Device type, user name, user role | VLAN |
| MAC address or its manufacturer part (OUI) | ACL |
| Time when the client joins | QoS policies, session duration |

A museum wants the Windows kiosks of its `MEDIA` WLAN in VLAN 130, and everything else in VLAN 110:

```text
WLC-1(config)# service-template KIOSK
WLC-1(config-service-template)# vlan 130
WLC-1(config-service-template)# exit
WLC-1(config)# class-map type control subscriber match-any CM-WINDOWS
WLC-1(config-filter-control-classmap)# match device-type windows
WLC-1(config-filter-control-classmap)# exit
WLC-1(config)# policy-map type control subscriber PM-MEDIA
WLC-1(config-event-control-policymap)# event identity-update match-all
WLC-1(config-class-control-policymap)# 10 class CM-WINDOWS do-until-failure
WLC-1(config-action-control-policymap)# 10 activate service-template KIOSK
WLC-1(config-action-control-policymap)# end
WLC-1# configure terminal
WLC-1(config)# wireless profile policy MEDIA-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# vlan 110
WLC-1(config-wireless-policy)# dhcp-tlv-caching
WLC-1(config-wireless-policy)# http-tlv-caching
WLC-1(config-wireless-policy)# subscriber-policy-name PM-MEDIA
WLC-1(config-wireless-policy)# no shutdown
```

Follow the chain: **class map** (who), **service template** (what), **policy map** (who gets what), **policy profile** (where). If one link is missing, all clients stay in VLAN 110. Device classification must also be enabled on the controller, otherwise it doesn't know any device type.

Three limits decide many questions:

- Don't enable `aaa-override` in this policy profile: attributes from RADIUS have priority over the local policy.
- FlexConnect with local authentication and local switching isn't supported.
- The time condition is checked when the client **joins**. A client that joined at 10:59 isn't affected by a rule that starts at 11:00.

**Order of priority.** Cisco's rate-limiting note gives this order for a client's policies, from the strongest to the weakest: AAA override, local policy, policy configured in the policy profile, default policy. The details of the client show the result, under *Resultant Policies* (chapter 47).

> **Exam trap.** A device type is a guess from traffic that the client controls. It is convenient for comfort rules (VLAN of kiosks, bandwidth of tablets), but it isn't proof of identity. For security, use certificates (chapter 51).

<!-- section: group-policies | objectives: 4.5.2 -->
## Meraki dashboard: group policies

On the dashboard, the rules that apply to everybody are in the SSID: VLAN, firewall, traffic shaping. A **group policy** is a named set of exceptions. For wireless clients, it can contain a bandwidth limit, a VLAN, Layer 3 and Layer 7 firewall rules, traffic shaping rules, splash page bypass and a schedule. Each part either uses the network's settings or replaces them.

A group policy does nothing until it is **applied**:

| Method | How | Good for |
| --- | --- | --- |
| By client | An administrator selects the client, for all SSIDs or per SSID | Exceptions; 3,000 clients per network at most |
| By device type | Option of the SSID; first HTTP request of the client | Comfort rules |
| By RADIUS attribute | The server sends the **name** of the policy, often in Filter-Id | Users and groups (chapter 47) |
| By identity PSK | A policy for each key | Objects and equipment without 802.1X |

**Only one policy is active on a client at a time.** Policies aren't added together. If tablets need a bandwidth limit *and* a firewall rule, put both in the same policy.

**VLAN.** A VLAN in a group policy replaces the VLAN of the SSID. The SSID must be in bridged mode: in NAT mode, no VLAN tag is possible.

**Schedule.** Only the elements marked with a clock follow the schedule; the others apply all the time.

**Device type.** The access point reads the browser identification in the client's first HTTP request, so a wrong classification is possible. The policy is then written in the client's entry and stays there. Changing the option of the SSID later doesn't correct clients that are already known: change their policy by hand. Remove the device type from the SSID first, otherwise the policy comes back at the next association.

**Concrete case.** A school has one SSID with a limit of 5 Mbps per client. Teachers need 20 Mbps and VLAN 40; loaned tablets must reach only the internet between 08:00 and 17:00. Two group policies are necessary. `Teachers` contains the bandwidth and the VLAN, and the RADIUS server sends its name for members of the teachers' group. `Loan-Tablets` contains the firewall rules and the schedule, and an administrator applies it to each tablet.

> **Exam trap.** The policy "Tablets: 5 Mbps" exists on the *Group policies* page, and tablets still download at full speed. Creating isn't applying. Check the policy shown on the client's page.

<!-- section: allow-block-firewall | objectives: 4.5.2 -->
## Allow list, block list and firewall of the SSID

Two built-in policies need no preparation:

| Policy | Effect | What it does **not** do |
| --- | --- | --- |
| **Allow list** | The client ignores Layer 3 and Layer 7 firewall rules, splash pages, shaping rules and the per-client bandwidth limit | It doesn't replace authentication, and two limits remain: the one per SSID, and the one that RADIUS sends |
| **Blocked** | All its traffic through the access point is stopped; a web page says so | The client can still associate, authenticate and get an address |

So a blocked client that is "connected" with an IP address is normal. You can prepare a policy for a device that has never connected: add its MAC address in the client list. A phone with a randomized address may present another address than the one that you entered.

**Firewall rules of the SSID** are read from top to bottom. The last ones include *Local LAN*: all private addresses (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16). To give visitors only the internet, set this rule to **Deny**. DNS isn't blocked by it. To permit one internal server, add an allow rule **above** it. On access points, traffic that matches a **custom** Layer 3 allow rule skips the Layer 7 rules; the default allow rule doesn't have this effect.

**Traffic shaping rules** can exempt some traffic from the per-client limit. In a custom expression, `localnet` compares the **source** address and `net` the **destination**. **SpeedBurst** permits up to four times the limit for up to five seconds.

**Layer 2 isolation** is a different setting. In bridged mode, it is off by default. When you enable it, a client can talk only to its default gateway; servers in other VLANs stay reachable through this gateway. *Deny Local LAN* is stricter: it blocks **all** private addresses, neighbors in the same subnet included. A client with a static address then can't work, because the access point learns the gateway from DHCP.

| Requirement | Setting |
| --- | --- |
| Visitors must reach only the internet | Deny Local LAN |
| Visitors mustn't reach each other, but need a server in another VLAN | Layer 2 isolation |
| One director without a bandwidth limit | Group policy on the client |
| A stolen tablet, immediately | Blocked |

<!-- section: comparison | objectives: 4.5.1, 4.5.2 -->
## The same rule on both platforms

| Rule | Catalyst 9800 | Meraki dashboard |
| --- | --- | --- |
| Default rules of a WLAN | Policy profile | SSID settings |
| Other rules for some device types | Local policy and service template | Group policy by device type |
| Rules by user | AAA override (chapter 47) | RADIUS attribute that names a group policy |
| Schedule | Calendar profile that **denies** | Availability of the SSID, or schedule of a group policy |
| Limit destinations | ACL in the policy profile | Firewall rules of the SSID or of a group policy |

<!-- section: key-points -->
## Key points

- The policy profile gives the VLAN, ACL and timers to all clients of a WLAN, per policy tag.
- Exclusion is temporary (60 seconds by default); 0 means no limit. Read the reason first.
- A calendar profile with `deny-client` contains the forbidden hours.
- Local policy: class map, service template, policy map, policy profile. AAA override has priority over it.
- Dashboard: one group policy at a time per client, and it must be applied.
- Allow list = no restrictions, but still authentication. Blocked = associated, but no traffic.
- Deny Local LAN blocks all private addresses; Layer 2 isolation blocks only the client's own VLAN, except the gateway.
