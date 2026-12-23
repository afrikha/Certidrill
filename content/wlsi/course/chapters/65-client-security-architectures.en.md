A company runs the same secure SSID in three places: a headquarters with access points in local mode, forty branches with FlexConnect, and a new campus built as an SD-Access fabric. The users, the certificates and ISE are the same. What changes is **who speaks to ISE**, where client data leaves the air, and which device applies the decision. This chapter covers objective 6.3.1: implement 802.1X with ISE in each architecture, adapt ISE, and find what breaks when a WLAN moves from one to another. The VLAN, QoS and ACL that ISE returns are the subject of chapter 66.

<!-- section: what-changes | objectives: 6.3.1 -->
## What changes, and what doesn't

802.1X always has three roles. The client is the supplicant and ISE is the authentication server. The third role, the **authenticator**, moves with the architecture:

| Architecture | Authenticator, RADIUS client of ISE | Client data leaves at | Who applies the decision |
| --- | --- | --- | --- |
| **Local mode** | Controller | Controller | Controller |
| **FlexConnect**, central authentication, local switching | Controller | Access point | Access point, with what the controller sent it |
| **FlexConnect**, local authentication, local switching | **Access point** | Access point | Access point |
| **SD-Access fabric** | Controller | Access point, in VXLAN to the edge switch | Edge switch for group policy |
| **Meraki dashboard**, for comparison | **Access point** | Access point, in the usual bridge design | Access point |

Three things are the same everywhere:

- The **WLAN** sets the security: WPA2 or WPA3 with 802.1X. The **policy profile** sets the path and accepts the answer of ISE.
- The **EAP method** is a choice of the client and ISE. The authenticator only relays it.
- The **authorization rules** of ISE can be the same, if their results can be applied in each place.

> **Exam trap.** In an SD-Access fabric, the edge switch authenticates the **wired** clients. Many people conclude that it also authenticates the wireless ones. It doesn't: the controller keeps this role, and it must be a network device in ISE.

<!-- section: local-mode | objectives: 6.3.1 -->
## Local mode: everything meets at the controller

This is the reference design. Authentication and data both go to the controller.

```text
WLC-1(config)# aaa new-model
WLC-1(config)# radius server ISE-1
WLC-1(config-radius-server)# address ipv4 10.10.10.21 auth-port 1812 acct-port 1813
WLC-1(config-radius-server)# key ExampleSharedSecret
WLC-1(config-radius-server)# exit
WLC-1(config)# aaa group server radius ISE-GROUP
WLC-1(config-sg-radius)# server name ISE-1
WLC-1(config-sg-radius)# exit
WLC-1(config)# aaa authentication dot1x ISE-DOT1X group ISE-GROUP
WLC-1(config)# aaa authorization network default group ISE-GROUP
WLC-1(config)# aaa server radius dynamic-author
WLC-1(config-locsvr-da-radius)# client 10.10.10.21 server-key ExampleSharedSecret
WLC-1(config-locsvr-da-radius)# exit
WLC-1(config)# wlan CORP 10 CORP
WLC-1(config-wlan)# security dot1x authentication-list ISE-DOT1X
WLC-1(config-wlan)# no shutdown
WLC-1(config-wlan)# exit
WLC-1(config)# wireless profile policy CORP-HQ
WLC-1(config-wireless-policy)# central switching
WLC-1(config-wireless-policy)# central authentication
WLC-1(config-wireless-policy)# aaa-override
WLC-1(config-wireless-policy)# vlan 20
WLC-1(config-wireless-policy)# no shutdown
```

| Line | Role |
| --- | --- |
| `aaa authentication dot1x` | Method list named in the WLAN: who checks the identity. A WLAN that names no list uses the list `default` |
| `aaa authorization network` | Lets the controller use the settings received by RADIUS |
| `aaa server radius dynamic-author` | Accepts a change of authorization (CoA) from ISE |
| `aaa-override` | Applies the VLAN, ACL or QoS of ISE instead of the profile's |

On ISE, one network device is enough for the whole site: the controller, with the address from which it sends RADIUS.

<!-- section: flex-central | objectives: 6.3.1 -->
## FlexConnect with central authentication

The branch keeps the same WLAN and the same method list. Another policy profile, in another policy tag, changes the path of data:

```text
WLC-1(config)# wireless profile policy CORP-BRANCH
WLC-1(config-wireless-policy)# no central switching
WLC-1(config-wireless-policy)# central authentication
WLC-1(config-wireless-policy)# no central dhcp
WLC-1(config-wireless-policy)# no central association
WLC-1(config-wireless-policy)# aaa-override
WLC-1(config-wireless-policy)# vlan STAFF
WLC-1(config-wireless-policy)# no shutdown
```

For ISE, nothing is new: requests still come from the controller. For the network, two things are:

1. **What ISE returns must exist on the access point.** The VLAN and the ACL go into the flex profile of the site (chapter 15).
2. **The WAN is part of the login.** If the controller can't be reached, the access point becomes standalone. Connected clients of this WLAN stay, but a new 802.1X client needs a RADIUS server that the access point can reach (chapter 11).

Portals, posture and BYOD can still work, because the controller receives the CoA. For central web authentication, the redirect ACL goes into the flex profile (chapter 62). One limit: don't change the **VLAN** with a CoA here. The access point doesn't forward the DHCP packets after it, and the client must disconnect and connect again to get an address.

<!-- section: flex-local-auth | objectives: 6.3.1 -->
## FlexConnect with local authentication

Now the access point speaks to the RADIUS server itself, even when the controller is reachable. Cisco presents this for branches with a slow or unreliable WAN and a server on site.

```text
WLC-1(config)# wireless profile policy CORP-REMOTE
WLC-1(config-wireless-policy)# no central switching
WLC-1(config-wireless-policy)# no central authentication
WLC-1(config-wireless-policy)# no central dhcp
WLC-1(config-wireless-policy)# no central association
WLC-1(config-wireless-policy)# aaa-override
WLC-1(config-wireless-policy)# vlan STAFF
WLC-1(config-wireless-policy)# no shutdown
WLC-1(config-wireless-policy)# exit
WLC-1(config)# wireless profile flex REMOTE-FLEX
WLC-1(config-wireless-flex-profile)# local-auth radius-server-group BRANCH-RADIUS
```

The group is defined on the controller, but the **access points** use it. The consequences are on both sides:

| Subject | With local authentication |
| --- | --- |
| Network devices in ISE | Each **access point**, or the subnet of the access points. The controller's entry isn't enough |
| Shared secret | The same on ISE and in the server definition of the controller |
| CoA | **Not supported** |
| Guest authentication | **Not supported** on this WLAN |
| RADIUS server built into the controller | **Not supported** for this WLAN |
| AAA override | **VLAN and ACL only**: no QoS, no other setting |
| Native profiling | Not supported |

The missing CoA matters most. ISE uses it to change the rights of a connected client: after a portal login, after a posture check, after profiling, or to isolate a device. Without it, a client keeps its first authorization until its next authentication. To go back to central authentication, the controller needs its entry in ISE and `aaa server radius dynamic-author` again.

> **Exam trap.** "Move the branch to local authentication, because its WAN is slow" is right for a WLAN with certificates and fixed roles. It is wrong if the same WLAN needs posture or a guest portal. Keep central authentication there.

<!-- section: fabric | objectives: 6.3.1 -->
## SD-Access fabric

In a fabric, Catalyst Center configures the controller, the switches and ISE integration. You must still know the steps, because a failure happens in one of them:

1. The client associates, and the **controller** authenticates it with ISE.
2. ISE returns a **security group tag (SGT)** and, if needed, another address pool.
3. The controller sends the access point the Layer 2 virtual network identifier (**L2 VNID**), the SGT and the address of the edge switch.
4. The controller registers the client's MAC address in the **fabric control plane**.
5. The access point sends client data in **VXLAN** to the edge switch. The L2 VNID and the SGT travel in the header.
6. The **edge switch** maps the L2 VNID to a VLAN, and applies the policy between groups.

So client data doesn't go through the controller. In the policy profile, central switching and central DHCP are off, and a fabric profile is attached:

```text
WLC-1(config)# wireless profile fabric CORP-FABRIC
WLC-1(config-wireless-fabric)# client-l2-vnid 8190
WLC-1(config-wireless-fabric)# sgt-tag 5
WLC-1(config-wireless-fabric)# exit
WLC-1(config)# wireless profile policy CORP-CAMPUS
WLC-1(config-wireless-policy)# no central switching
WLC-1(config-wireless-policy)# no central dhcp
WLC-1(config-wireless-policy)# aaa-override
WLC-1(config-wireless-policy)# fabric CORP-FABRIC
WLC-1(config-wireless-policy)# no shutdown
```

The two values of the fabric profile are static: they apply when ISE returns no pool and no SGT.

This looks like FlexConnect, but isn't. There is no flex profile with VLANs, and **local authentication isn't supported** in a fabric.

**Over the top.** During a migration, a fabric can also just transport the CAPWAP tunnels of a traditional controller. The WLAN then behaves as in local mode: the controller doesn't take part in the fabric, and client data goes through it.

`show wireless fabric summary` gives the state of the fabric and its pools. `show wireless fabric client summary` gives the L2 VNID of each client and the edge switch behind which it is.

<!-- section: ise-side | objectives: 6.3.1 -->
## One ISE policy for all architectures

You don't need three policies. You need network devices that ISE can recognize, and results that each place can apply.

| ISE object | Local mode | FlexConnect, central authentication | FlexConnect, local authentication | Fabric |
| --- | --- | --- | --- | --- |
| **Network device** | Controller | Controller | Access points | Controller, plus edge switches for wired clients |
| **Policy set condition** | Wireless 802.1X, SSID | The same | The same, with the device group of the access points | The same |
| **Result: VLAN** | VLAN of the controller | VLAN of the flex profile | VLAN of the flex profile | Name of an address pool |
| **Result: ACL** | Name, or downloadable ACL | Name | Name | Usually an SGT instead |

Two methods keep this readable:

- **Network device groups.** Give each entry a type and a location. A rule can then return `STAFF` at headquarters and a pool name in the fabric.
- **Names instead of numbers.** One VLAN name can have a different number at each site. The authorization profile stays the same.

If a policy set condition names the controller's address, it no longer matches when the access points become RADIUS clients. The request falls into another policy set, often the default one.

On the **Meraki dashboard**, the access points are also the RADIUS clients: Cisco asks you to declare every gateway access point, or their subnet. Repeaters aren't declared, because they have no LAN address. If the SSID is tunneled to a concentrator, only the concentrator is declared.

**Default network device.** If it is enabled, ISE uses this single definition for every address that matches no entry. Cisco recommends it only for basic authentications. A rule on the location of a branch can't work with it: the branch needs its own entry.

<!-- section: choose | objectives: 6.3.1 -->
## Requirement to architecture

| Requirement | Answer |
| --- | --- |
| All client traffic must pass through one firewall behind the controller | Central switching: local mode, or FlexConnect with central switching |
| Branch data stays local, posture is mandatory | FlexConnect, central authentication, local switching |
| The branch must accept new employees during a WAN failure | A RADIUS server at the site, in the flex profile |
| Same group policy for wired and wireless users, without VLAN design | Fabric with SGTs |
| Downloadable ACLs from ISE | Local mode |
| MAC filtering, with ISE far away | FlexConnect. In local mode, Cisco asks for less than 100 ms between the controller and the AAA server |
| Identity PSK, then a web page | Central web authentication. Local web authentication isn't supported with identity PSK |
| No controller at all | Meraki dashboard; ISE receives requests from the access points |

<!-- section: troubleshoot | objectives: 6.3.1 -->
## Finding the broken place

**Case.** Branch 12 had central authentication. Tonight, its policy tag was changed to use `CORP-REMOTE`, with local authentication. In the morning, no employee can connect. Certificates, WLAN and ISE rules are unchanged, and the other branches work.

| Observation | What it proves |
| --- | --- |
| `show wireless client mac-address` … `detail`, on an earlier test, shows `FlexConnect Authentication : Local` | The change was applied |
| ISE reports requests from 10.112.10.31, "Could not locate Network Device or AAA Client" | The request reaches ISE, from an **unknown** address |
| 10.112.10.31 is an access point of the branch | The authenticator moved from the controller to the access points |

The correction is in ISE: a network device entry for the access point subnet of the branch, with the right shared secret. The controller needs nothing.

| Symptom | First check |
| --- | --- |
| No request in ISE | Path between the **authenticator** and ISE: controller or access point? |
| Request refused as unknown device | Network device entry, source address |
| ISE accepts, client in the default VLAN | `aaa-override`, network authorization list |
| Works at headquarters, client refused in a branch | VLAN or ACL missing in the flex profile |
| Portal login accepted, nothing changes, one branch | Local authentication: no CoA |
| Fabric client accepted, no address | Pool not declared for wireless, or L2 VNID unknown to the controller |

> **Exam tip.** Read the *switching* and *authentication* modes before the answers. They tell you who sends the RADIUS request, and half of the options disappear.

<!-- section: key-points -->
## Key points

- The controller is the RADIUS client in local mode, in FlexConnect with central authentication and in a fabric. With FlexConnect local authentication, it is the access point.
- Local authentication: declare the access points in ISE. No CoA, no guest authentication, and only VLAN and ACL as overrides.
- Central authentication with local switching keeps CoA; the flex profile must contain the VLANs and ACLs.
- Fabric: the controller authenticates, the access point sends VXLAN, the edge switch applies group policy. No local authentication.
- Over the top: the fabric transports CAPWAP, and the WLAN behaves as in local mode.
- One set of ISE rules can serve all, with network device groups and names instead of numbers.
