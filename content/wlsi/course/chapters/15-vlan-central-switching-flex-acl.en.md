On a FlexConnect WLAN with local switching, two decisions often come from the RADIUS server: which VLAN the client enters, and which ACL limits it. Both raise the same question: **does the access point know it?** A VLAN that the access point doesn't know can be reached through the controller, if you allow it: this is VLAN-based central switching. An ACL that the access point doesn't know can't be replaced, and the client is refused. This chapter covers objective 1.2.3 on the Catalyst 9800 (IOS XE 17.18). Split tunneling, which decides by destination, is in chapter 13. The order between ISE, profiling and the policy profile is in chapter 66.

<!-- section: principle | objectives: 1.2.3 -->
## One SSID, two paths, chosen by the VLAN

A company has forty branches and one SSID, `CORP`, with 802.1X. Employees work with the servers of their branch: their traffic must stay local. Auditors visit all the branches, and their traffic must go to the head office, into VLAN 130, which exists only there.

Without anything special, the SSID is locally switched and ISE returns VLAN 130 for the auditors. The access point doesn't know this VLAN, so the auditors get no service.

**VLAN-based central switching** adds one rule: if the VLAN returned by AAA is missing on the access point, but present on the controller, send this client's traffic to the controller.

| Method | What decides | Granularity |
| --- | --- | --- |
| Central or local switching | The policy profile | The whole WLAN |
| **VLAN-based central switching** | The VLAN returned by AAA | One client |
| Split tunneling | The destination address | One packet |

The access point "knows" a VLAN when the VLAN is in its own database. It gets there mostly through the flex profile (`vlan-name`, `vlan-id`) of its site tag.

> **Exam trap.** The switching mode of this WLAN is **local**. Central switching is the exception, for clients whose VLAN is absent from the access point. An answer that starts by enabling central switching in the policy profile misses the point.

<!-- section: decision-table | objectives: 1.2.3 -->
## The decision table

The policy profile of the WLAN has local switching, central authentication, AAA override and VLAN-based central switching.

**Access point connected to the controller:**

| VLAN returned by AAA | On the access point | On the controller | Result |
| --- | --- | --- | --- |
| Yes | Present | Present | **Local** switching: the access point's VLAN wins |
| Yes | Present | Absent | **Local** switching |
| Yes | Absent | Present | **Central** switching, in the returned VLAN |
| Yes | Absent | Absent | Client **excluded**, VLAN failure |
| No VLAN returned | – | – | VLAN of the policy profile, local switching |

**Access point standalone** (controller lost). Central switching is impossible:

| VLAN returned by AAA | On the access point | Result |
| --- | --- | --- |
| Yes | Present | Local switching in this VLAN |
| Yes | Absent | Client placed in the **VLAN of the policy profile**, locally |
| No VLAN returned | – | VLAN of the WLAN, locally |

In the second case, the return of the controller corrects the situation: the client is de-authenticated, connects again, and its traffic is switched centrally.

Read an exhibit in this order:

1. Is the access point connected?
2. Did AAA return a VLAN?
3. Is this VLAN in the flex profile of **this** access point's site tag?
4. If not, is it on the controller?

**Case.** The flex profile of the branch contains 20 and 30. The controller has 20, 130 and 140. Four users connect:

| User | VLAN returned | Path |
| --- | --- | --- |
| Employee | 20 | Local: VLAN 20 is on both, and the access point wins |
| Technician | 30 | Local |
| Auditor | 130 | Central |
| Contractor | 150 | Excluded: 150 is nowhere |

> **Exam trap.** "The VLAN exists on the controller, so traffic is central." No: when the VLAN exists on **both**, traffic is switched locally. To send the employee's VLAN 20 to the controller, remove it from the access point's database.

<!-- section: vlan-configuration | objectives: 1.2.3 -->
## Configuring VLAN-based central switching

```text
WLC-1(config)# vlan 130
WLC-1(config-vlan)# name AUDIT
WLC-1(config-vlan)# exit
WLC-1(config)# wireless profile flex BRANCH-FLEX
WLC-1(config-wireless-flex-profile)# native-vlan-id 10
WLC-1(config-wireless-flex-profile)# vlan-name STAFF
WLC-1(config-wireless-flex-profile-vlan)# vlan-id 20
WLC-1(config-wireless-flex-profile-vlan)# exit
WLC-1(config-wireless-flex-profile)# exit
WLC-1(config)# wireless profile policy CORP-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# no central switching
WLC-1(config-wireless-policy)# no central dhcp
WLC-1(config-wireless-policy)# central authentication
WLC-1(config-wireless-policy)# vlan STAFF
WLC-1(config-wireless-policy)# aaa-override
WLC-1(config-wireless-policy)# flex vlan-central-switching
WLC-1(config-wireless-policy)# no shutdown
```

What each part does:

| Element | Role |
| --- | --- |
| `vlan 130` on the controller | Exit of the centrally switched clients; it must exist, with its trunk toward the network |
| VLAN 20 in the flex profile | Keeps employees local |
| VLAN 130 **absent** from the flex profile | Makes the auditors central |
| `aaa-override` | Accepts the VLAN returned by ISE; without it, everybody stays in `STAFF` |
| `flex vlan-central-switching` | Permits the exception |

In the web interface, the last two options are *Allow AAA Override* and *VLAN Central Switching*, in the **Advanced** tab.

**Restrictions:**

- Not supported with MAC filtering on the WLAN.
- Not supported when central web authentication is enabled in the flex profile, nor in an auto-anchor deployment.
- If the policy tag maps several policy profiles, a VLAN meant for central switching must not appear in **any** of them, nor by name in the flex profile. Otherwise it reaches the access points' database, and its traffic becomes local.

Example: a second WLAN is added with VLAN 130 in its policy profile, and the auditors of `CORP` become local. Nobody touched `CORP`.

`show wireless profile policy detailed CORP-POLICY` shows the state of these options.

<!-- section: flex-acl | objectives: 1.2.3 -->
## Flex ACLs: created on the controller, applied by the access point

With central switching, client traffic comes out at the controller. The controller applies the ACL, and the access point doesn't need it. With **local switching**, the traffic never passes through the controller. The **access point** must filter, so it needs a copy of the ACL. This is what a Flex ACL is: an ordinary ACL of the controller, pushed to the access point by the flex profile.

| ACL | Applies to | Where it is configured | How the access point gets it |
| --- | --- | --- | --- |
| **WLAN ACL** | All clients of the SSID | `ipv4 acl` in the policy profile | `acl-policy` in the flex profile |
| **Client ACL** | One client | Name returned by AAA after authentication | `acl-policy` in the flex profile |
| **VLAN ACL** | The VLAN on the access point | `acl` under the VLAN of the flex profile | The same line sends it |

The three on one profile:

```text
WLC-1(config)# wireless profile flex BRANCH-FLEX
WLC-1(config-wireless-flex-profile)# acl-policy CORP-ALL
WLC-1(config-wireless-flex-profile-acl)# exit
WLC-1(config-wireless-flex-profile)# acl-policy CONTRACTOR
WLC-1(config-wireless-flex-profile-acl)# exit
WLC-1(config-wireless-flex-profile)# vlan-name STAFF
WLC-1(config-wireless-flex-profile-vlan)# vlan-id 20
WLC-1(config-wireless-flex-profile-vlan)# acl STAFF-LIMIT
WLC-1(config-wireless-flex-profile-vlan)# exit
WLC-1(config-wireless-flex-profile)# exit
WLC-1(config)# wireless profile policy CORP-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# ipv4 acl CORP-ALL
WLC-1(config-wireless-policy)# no shutdown
```

`CONTRACTOR` isn't in the policy profile: ISE returns its name for contractors only. It is in the flex profile so that it is already on the access point when the name arrives. Attaching an ACL to an unused VLAN of the flex profile also sends it to the access point. Before you remove a VLAN that looks useless, check that it doesn't carry an ACL.

**Downloadable ACLs (dACL)**, whose content comes from ISE, don't work with FlexConnect local switching. Use an ACL defined on the controller and its **name** in ISE.

> **Exam trap.** The ACL exists on the controller, its name is correct on ISE, and AAA override is enabled, but locally switched clients are refused. The missing element is the `acl-policy` line in the flex profile.

<!-- section: writing-acl | objectives: 1.2.3 -->
## Writing a Flex ACL

A FlexConnect ACL is applied **in both directions**: from the client and toward the client. A rule for the request alone isn't enough; the answer must be permitted too. Unmatched packets are dropped by the implicit deny at the end.

Requirement: contractors reach only the web server 10.20.60.15, plus DHCP and DNS.

```text
WLC-1(config)# ip access-list extended CONTRACTOR
WLC-1(config-ext-nacl)# 10 permit udp any eq bootpc any eq bootps
WLC-1(config-ext-nacl)# 20 permit udp any eq bootps any eq bootpc
WLC-1(config-ext-nacl)# 30 permit udp any any eq domain
WLC-1(config-ext-nacl)# 40 permit udp any eq domain any
WLC-1(config-ext-nacl)# 50 permit tcp any host 10.20.60.15 eq 443
WLC-1(config-ext-nacl)# 60 permit tcp host 10.20.60.15 eq 443 any
```

Remove line 60 and the server receives the connection requests, but its answers are dropped at the access point. The user sees a page that never loads, although "the ACL permits HTTPS".

**Limits:**

| Limit | Value |
| --- | --- |
| ACLs on a FlexConnect access point | 96 |
| Entries in an ACL, local switching | 64 |
| Entries in an ACL, central switching | 256 |

Only extended ACLs are supported for this use. A long ACL written for a centrally switched WLAN may therefore be too long when the WLAN becomes local.

**The same word, three meanings.** The use of the ACL decides what `permit` does:

| Use | `permit` | `deny` | Chapter |
| --- | --- | --- | --- |
| Client, WLAN or VLAN ACL | Forwarded | Dropped | 15 |
| Split tunnel | Switched locally | Switched centrally | 13 |
| Redirection to a portal | Redirected | Not redirected | 62 |

<!-- section: failures | objectives: 1.2.3 -->
## When an ACL or a VLAN is missing

The client's fate depends on who authenticates:

| AAA returns an ACL that the access point doesn't have | Result |
| --- | --- |
| Central authentication | Client **excluded**, ACL failure |
| Local authentication | Client de-authenticated again and again |

So a missing ACL never means "no filtering": the client is refused.

Commands to use:

| Question | Command | Where |
| --- | --- | --- |
| Which VLAN and ACL did the server return? | `show wireless client mac-address` … `detail`, *Server Policies* | Controller |
| Which VLANs and ACLs does the flex profile contain? | `show wireless profile flex detailed BRANCH-FLEX` | Controller |
| Which site tag does the access point use? | `show ap tag summary` | Controller |
| Has the ACL arrived? | `show ip access-lists` | Access point |

**Case.** Contractors work in branch A, but not in branch B, which has just opened. Same controller, same SSID, same policy tag. `show ip access-lists` on an access point of each branch lists:

| Access point | ACLs present |
| --- | --- |
| Branch A | `CORP-ALL`, `CONTRACTOR` |
| Branch B | `CORP-ALL` |

ISE sends the same answer to both branches, so it isn't the cause. Branch B has its own flex profile, and `CONTRACTOR` was never added to it. The correction is one `acl-policy` line in this profile, not a change on ISE.

| Symptom | Probable cause |
| --- | --- |
| Client excluded, reason VLAN | VLAN absent from the access point and from the controller, or name written differently |
| Client in the default VLAN, access point connected | `aaa-override` missing, or no VLAN returned |
| Client expected at the head office, but switched locally | The VLAN is in the access point's database, from the flex profile or another policy profile |
| Client excluded, reason ACL | `acl-policy` missing in this site's flex profile |
| Requests leave, no answer comes back | ACL written for one direction only |

<!-- section: key-points -->
## Key points

- VLAN-based central switching belongs to a **locally switched** WLAN, with AAA override and `flex vlan-central-switching`.
- Connected: on the access point → local, even if it is also on the controller; only on the controller → central; nowhere → excluded.
- Standalone: a VLAN missing on the access point → VLAN of the policy profile, until the controller returns.
- Not with MAC filtering, and not with central web authentication in the flex profile.
- Local switching: the access point filters. Every ACL must be in the flex profile, or the client is refused.
- Flex ACLs apply in both directions and end with an implicit deny; 64 entries at most with local switching.
- No downloadable ACL with local switching: a named ACL, on the controller and in the flex profile.
