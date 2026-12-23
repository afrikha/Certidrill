A hospital wants one secure SSID. Nurses, contractors and infusion pumps must connect to it and get different networks, different filters and different bandwidth. With **identity-based networking**, the SSID no longer decides: ISE recognizes the client and returns its VLAN, its ACL and its QoS policy. This chapter covers objective 6.4.1: which attributes ISE sends, what must exist on the network before they arrive, which source wins, and why the same answer of ISE works in local mode but not in a branch. Who authenticates in each architecture is in chapter 65.

<!-- section: one-ssid | objectives: 6.4.1 -->
## One SSID, several results

Each SSID adds beacons to every channel, so one SSID per group of users costs airtime. Identity-based networking needs one SSID, and one authorization profile per group in ISE:

| Group | VLAN | ACL | QoS policy |
| --- | --- | --- | --- |
| Nurses | `CARE` | None | None: the one of the WLAN |
| Contractors | `VISITORS` | `CONTRACTOR` | `CONTRACTOR-2M` |
| Pumps | `DEVICES` | `PUMP-ONLY` | None |

ISE puts the results in the RADIUS Access-Accept:

| Result | Attributes | Value | Must already exist on the network? |
| --- | --- | --- | --- |
| **VLAN** | Tunnel-Type (64), Tunnel-Medium-Type (65), Tunnel-Private-Group-ID (81) | VLAN (13), 802 (6), then the VLAN **ID, name or group name** | Yes |
| **Named ACL** | Airespace ACL name | Name only | Yes, the ACL is written on the controller |
| **Downloadable ACL** | `ACS:CiscoSecure-Defined-ACL` | Name of a list stored **in ISE** | No: the controller downloads the entries |
| **QoS policy** | `ip:sub-qos-policy-in=`, `ip:sub-qos-policy-out=` | Name of a policy map, one attribute per direction | Yes |
| **Security group** | `cts:security-group-tag=` | Tag, in hexadecimal | Used by TrustSec and the fabric |

Attribute 81 is a string, even when it contains a number. Outside a fabric, an Airespace interface name attribute can replace the three VLAN attributes.

> **Exam trap.** For a VLAN, a named ACL and a QoS policy, ISE sends a **name**, never the content. If the policy map was never written, or if ISE sends `Contractor` instead of `CONTRACTOR`, the result can't be applied. The downloadable ACL is the exception.

<!-- section: precedence | objectives: 6.4.1 -->
## Which source wins

Up to four sources can give a policy to the same client. From the strongest to the weakest:

1. **AAA override**: what ISE returned.
2. **Native profiling**: the service template chosen by the controller (chapter 61).
3. **Policy profile**: what is configured for the WLAN.
4. **Default policy**.

The decision is made for each setting. If ISE returns a VLAN and no QoS policy, the VLAN comes from ISE, and the QoS policy comes from the next source that has one.

The client details show the sources, then the result:

```text
WLC-1# show wireless client mac-address 0011.2233.4455 detail
...
Local Policies:
  Service Template : wlan_svc_CORP-POLICY_local (priority 254)
  VLAN             : CARE
  Absolute-Timer   : 28800
Server Policies:
  VLAN             : VISITORS
  Filter-ID        : CONTRACTOR
  Input QOS        : CONTRACTOR-2M
Resultant Policies:
  Filter-ID        : CONTRACTOR
  Input QOS        : CONTRACTOR-2M
  VLAN Name        : VISITORS
  VLAN             : 40
  Absolute-Timer   : 28800
```

Read it from the bottom:

- **Resultant Policies** is what applies: VLAN 40, the ACL, and a limit for uploads.
- The session timer comes from *Local Policies*, because ISE returned none.
- **One thing is missing**: there is no *Output QOS*. ISE sent the attribute of one direction only, so downloads have no limit from ISE.

An empty *Server Policies* part means that ISE returned nothing useful: look at the rule that matched in ISE. If the right values are in *Server Policies*, ISE did its work, and the rest of the search is on the controller or the access point.

<!-- section: controller-side | objectives: 6.4.1 -->
## What the controller needs

```text
WLC-1(config)# aaa authorization network default group ISE-GROUP
WLC-1(config)# vlan 40
WLC-1(config-vlan)# name VISITORS
WLC-1(config-vlan)# exit
WLC-1(config)# ip access-list extended CONTRACTOR
WLC-1(config-ext-nacl)# 10 permit udp any any eq domain
WLC-1(config-ext-nacl)# 20 permit udp any eq bootpc any eq bootps
WLC-1(config-ext-nacl)# 30 deny ip any 10.0.0.0 0.255.255.255
WLC-1(config-ext-nacl)# 40 permit ip any any
WLC-1(config-ext-nacl)# exit
WLC-1(config)# wireless profile policy CORP-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# aaa-override
WLC-1(config-wireless-policy)# vlan CARE
WLC-1(config-wireless-policy)# no shutdown
```

| Element | If it is missing |
| --- | --- |
| `aaa-override` | The controller ignores the answer: all clients get VLAN `CARE` |
| `aaa authorization network` | Settings received by RADIUS, such as a QoS policy, aren't applied |
| The VLAN, ACL or policy map itself | See the next sections |

> **Exam trap.** "The ISE live log shows the right authorization profile, and *Resultant Policies* shows the VLAN of the WLAN." ISE is right. Enable **AAA override** in the policy profile. Changing the ISE rule, or the VLAN of the policy profile, isn't the answer.

<!-- section: vlan | objectives: 6.4.1 -->
## VLAN: where must it exist?

| Architecture | The returned VLAN must be |
| --- | --- |
| Local mode, or FlexConnect with central switching | On the **controller**, and allowed on its trunk |
| FlexConnect, local switching | In the **flex profile** (name and number), and allowed on the trunk of the **access point** |
| The same, with VLAN-based central switching | On the access point, or else on the controller (chapter 15) |
| SD-Access fabric | A **pool** declared for wireless in the virtual network |

**And if it isn't there?** Without any special setting, the client is **excluded**. It has the right certificate, and it is refused because of a VLAN. From IOS XE 17.6.1, you can choose another behavior:

```text
WLC-1(config)# wireless profile policy CORP-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# aaa-override vlan fallback
WLC-1(config-wireless-policy)# no shutdown
```

With **fallback**, a client whose returned VLAN isn't available enters the VLAN of the policy profile:

| Case, with central switching | Result with fallback |
| --- | --- |
| Returned VLAN on the controller | Returned VLAN |
| Returned VLAN absent | VLAN of the policy profile |
| VLAN **group** returned | Fallback only if **none** of its VLANs exists, or if the group doesn't exist |
| Neither the returned VLAN nor the one of the policy profile exists | Client excluded |

In FlexConnect with local switching, the flex profile is read first:

| Returned VLAN | Result with fallback |
| --- | --- |
| In the flex profile | Returned VLAN, switched locally |
| Only on the controller, VLAN-based central switching enabled | Returned VLAN, switched centrally: no fallback |
| Any other case | VLAN of the policy profile |

`show wireless profile policy detailed` with the profile name confirms the setting: `AAA Vlan Fallback : ENABLED`.

Think before you enable it. A contractor who lands in the nurses' VLAN has *more* access than planned. Fallback is reasonable when the VLAN of the policy profile is the most limited one. ISE must then return a VLAN for every other group, or its members enter the limited VLAN too.

Three more facts:

- If the WLAN uses MAC authentication and 802.1X together, Cisco says that both must return the **same** VLAN.
- After a new or changed VLAN name in a flex profile, shut down and enable again the policy profiles that use this name. The access points then receive the new mapping.
- Clients of one SSID can receive and decode the **broadcasts** of its other VLANs.

<!-- section: acl | objectives: 6.4.1 -->
## ACL: by name or downloaded?

| | Named ACL | Downloadable ACL (dACL) |
| --- | --- | --- |
| Entries written | On each controller | Once, in ISE |
| ISE sends | The name | The name, then the entries when the controller asks |
| Local mode | Yes | Yes, from IOS XE 17.10.1 |
| FlexConnect, local switching | Yes, with `acl-policy` in the flex profile | **No** |
| Redirection to a portal, before login | Yes | **No**: a dACL can't be a pre-authentication ACL |
| Changing an entry | On each controller | In ISE; applied when the client **authenticates again** |

A dACL needs `aaa-override`, and network authorization by RADIUS, because the controller downloads the entries with a second request. With the `default` network authorization list, nothing else is necessary. With a named list, ISE must also return `Method-List=` followed by its name. IPv6 dACLs need ISE 3.0 or later, and a remote LAN port (RLAN) doesn't support dACLs.

On the client, a dACL appears under another field, with a version code at the end:

```text
Server Policies:
  ACS ACL          : xACSACLx-IP-CONTRACTOR-65e89aab
```

After a change of the list in ISE, the code is different. Two clients with two codes received two versions. `show access-lists` shows the entries that were downloaded.

**When a named ACL is missing** on a FlexConnect access point, the client is refused; it isn't left without a filter. With central authentication, it is excluded with an ACL failure (chapter 15). Remember also that a Flex ACL works in both directions, so it needs entries for the answers.

> **Exam trap.** "Use one dACL for headquarters and all branches, to avoid ACLs on the controllers" fails in branches with local switching. There, the answer is a named ACL on the controller **and** in the flex profile.

<!-- section: qos | objectives: 6.4.1 -->
## QoS: the same name, a different effect

The policy map exists on the controller, and ISE returns its name (chapter 22 shows how to write it). The architecture decides what a limit of 2 Mbps means:

| Architecture | QoS policy returned by ISE |
| --- | --- |
| Local mode | Applied to each client by the controller |
| FlexConnect, local switching, **central** authentication | Applied by the access point. A limit per client needs a policy map with `class-default` alone |
| FlexConnect, local switching, **local** authentication | **Not available**: only VLAN and ACL can be returned |
| SD-Access fabric | The access point applies limits per **flow**, not per client |

When ISE returns a QoS policy, the one of `service-policy client` has no effect for this client. They aren't added together.

<!-- section: fabric | objectives: 6.4.1 -->
## The fabric: a pool name and a group

In an SD-Access fabric, the controller has no client VLANs. It knows **L2 VNIDs**, and the edge switch maps each one to a VLAN. Two results matter:

- **The pool.** ISE returns the **name** of the address pool, such as `10_10_30_0-READONLY_VN`. The number of the VNID doesn't work. The pool must be declared as a wireless pool in the virtual network, or the controller doesn't know it.
- **The SGT.** ISE returns it as `cts:security-group-tag=0012-01`. The tag is hexadecimal: 0x0012 is 18. The access point puts it in the VXLAN header, and the **edge switch** applies the policy between groups.

If ISE returns neither, the client keeps the static pool and the static tag of the SSID: `client-l2-vnid` and `sgt-tag` in the fabric profile.

The SGT often replaces the ACL here. An ACL is written with addresses, and must be corrected when a subnet changes. A group policy says "contractors can't reach medical servers" wherever they are.

**Groups without a fabric.** The controller or the access points can also apply this policy. `cts role-based enforcement` applies it, and `cts inline-tagging` sends the tag to the switch in each packet. Configure both in the **policy profile** for local mode, and in the **flex profile** for FlexConnect local switching. If the matrix of ISE denies everything that isn't permitted, permit **DHCP** explicitly, or new clients get a 169.254 address.

<!-- section: matrix-case | objectives: 6.4.1 -->
## The matrix, and a case

| Returned by ISE | Local mode | FlexConnect, central authentication, local switching | FlexConnect, local authentication, local switching | Fabric |
| --- | --- | --- | --- | --- |
| VLAN | Yes | Yes, in the flex profile | Yes, in the flex profile | Pool name |
| Named ACL | Yes | Yes, in the flex profile | Yes, in the flex profile | Prefer an SGT |
| dACL | Yes | No | No | Not in Cisco's list |
| QoS policy | Yes | Yes | No | Per flow |

**Case.** The hospital opens a clinic with FlexConnect, central authentication and local switching. The ISE rule for contractors is the one of headquarters: VLAN `VISITORS`, dACL `CONTRACTOR`, QoS `CONTRACTOR-2M`. The flex profile contains `CARE` (20) and `VISITORS` (140). Before the opening, check line by line:

| Result | At the clinic | Action |
| --- | --- | --- |
| VLAN `VISITORS` | In the flex profile, with another number: this is allowed | None |
| dACL | Not supported with local switching | A named ACL, `acl-policy` in the flex profile, and an authorization rule for the clinic's location |
| QoS | Works, if the policy map has `class-default` alone | Check the classes |

The rule for the location comes before the general one in ISE, because the first match wins.

<!-- section: key-points -->
## Key points

- ISE returns names. VLANs, named ACLs and policy maps must exist where they are applied; only a dACL is downloaded.
- VLAN: attributes 64, 65 and 81, with an ID, a name or a group name.
- Order: AAA, native profiling, policy profile, default. *Resultant Policies* shows the outcome.
- The controller needs `aaa-override` and a network authorization list.
- A missing VLAN excludes the client, unless `aaa-override vlan fallback` is configured and the VLAN of the policy profile exists.
- dACL: local mode yes, FlexConnect local switching no, never as a redirect ACL.
- Local authentication: VLAN and ACL only, no QoS.
- Fabric: pool name and SGT; the edge switch applies the group policy.
