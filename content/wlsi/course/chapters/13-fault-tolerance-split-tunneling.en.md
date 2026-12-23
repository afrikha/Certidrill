Two capabilities solve two different problems of a branch. **Fault tolerance** keeps clients connected when the access point loses its controller, moves to a backup controller, and comes back. **Split tunneling** lets a client of a *centrally* switched WLAN reach a printer beside it without a detour through the controller. The first works for locally switched WLANs only; the second exists because a WLAN isn't locally switched. This chapter covers objective 1.2.2: requirements, configuration, checks and typical errors.

<!-- section: fault-tolerance | objectives: 1.2.2 -->
## Fault tolerance: what it does

Chapter 11 described standalone mode. Fault tolerance concerns the next moment: the access point finds a controller again. Without it, the return would disconnect everybody a second time.

| Event | Locally switched clients | Centrally switched clients |
| --- | --- | --- |
| The controller is lost | Stay connected | Disconnected |
| The access point returns to the **same** controller, configuration unchanged | Stay connected, radios aren't reset | Must connect again |
| It joins a **backup** controller with an identical configuration | Stay connected | Must connect again |
| It joins a controller with a different configuration | **Disconnected**: the new configuration is applied first | Must connect again |

The function is **enabled by default and can't be disabled**. No command turns it on, so an option that "enables FlexConnect fault tolerance" is wrong. What you must build is the *equality* of the two controllers.

**Limits:**

- Local switching only, with central or local authentication.
- The primary and the backup must be in the same **mobility domain**.
- If the session timer of a centrally authenticated client expires while the access point is standalone, the client needs a full authentication again.
- The client limit of a WLAN isn't enforced while the access point is standalone.

> **Exam trap.** Controllers in N+1 share no client state. Locally switched clients survive because the *access point* kept them, not because the backup controller knew them.

<!-- section: identical-controllers | objectives: 1.2.2 -->
## What must be identical on both controllers

| Object | Must match? |
| --- | --- |
| WLAN and policy profile | Yes |
| AP join profile and flex profile, with VLAN names and numbers | Yes |
| RF profile and RF tag | Yes |
| Site tag and policy tag | Yes |
| Mapping between access points and tags | The access point must receive the **same tags** |
| Management IP address | No, each controller has its own |

Cisco suggests restoring a backup of the primary's configuration on the secondary. After that, every change must be made twice. N+1 doesn't synchronize anything between the controllers.

**Tags deserve special care.** An access point carries its settings through its tags. If the second controller doesn't know which tags to give it, it assigns the default ones. The site tag is then `default-site-tag`, which is a local site unless somebody changed it: the access point is no longer in FlexConnect mode, and local switching disappears.

Two ways to avoid this:

1. Define the same mapping on both controllers: static, by location or with a filter.
2. Save the tags on the access point, and define tags of the same name on both controllers:

```text
WLC-1# ap name CLINIC-AP1 write tag-config
```

A tag with the same name but different content is not enough: the access point uses the content found on the controller that it joins.

<!-- section: primary-backup | objectives: 1.2.2 -->
## Naming the primary and the backup controller

```text
WLC-1# ap name CLINIC-AP1 controller primary WLC-1 10.1.1.10
WLC-1# ap name CLINIC-AP1 controller secondary WLC-2 10.2.2.10
WLC-1# configure terminal
WLC-1(config)# ap profile CLINIC-JOIN
WLC-1(config-ap-profile)# capwap fallback
```

- The first two commands tell the access point where to go. Each one takes the **name** and the address of the controller.
- `capwap fallback` lets the access point return to its primary when this controller is back. It is enabled by default.
- The AP join profile can also name a primary and a secondary backup controller for a whole group (`capwap backup`). The configuration guide says that these two aren't used for fallback: name the primary on the access point itself if you want the automatic return.

**During the move**, the access point is standalone. New 802.1X clients then need a RADIUS server that the access point can reach (chapter 11).

**When the cable fails, not the controller.** If the Ethernet link of the access point goes down, locally switched data has no exit, although the radio still attracts clients. The command `fallback-radio-shut` in the flex profile turns the radios off until the link returns, so that clients choose another access point. It doesn't apply to access points with several Ethernet ports.

| Failure | Which function helps |
| --- | --- |
| WAN link or controller lost | Standalone mode, then fault tolerance on the return |
| Primary controller lost for a long time | Backup controller with an identical configuration |
| Ethernet link of one access point lost | `fallback-radio-shut` |

<!-- section: fault-tolerance-case | objectives: 1.2.2 -->
## Worked case: the backup controller that disconnects everyone

A company tests its N+1 design. WLC-1 is stopped. At site A, laptops on the locally switched WLAN don't notice anything. At site B, laptops stay connected for a minute, then all disconnect at the moment when the access points join WLC-2. The engineer looks at WLC-2 (output shortened):

```text
WLC-2# show ap tag summary
AP Name     AP Mac          Site Tag Name     Policy Tag Name
SITEA-AP1   0011.2233.5501  SITE-A            BRANCH-POLICY
SITEA-AP2   0011.2233.5502  SITE-A            BRANCH-POLICY
SITEB-AP1   0011.2233.6601  default-site-tag  default-policy-tag
SITEB-AP2   0011.2233.6602  default-site-tag  default-policy-tag
```

- The minute without trouble proves that standalone mode and local switching work at site B.
- The clients are lost on the **join**, so the new controller applies something different.
- The output gives the difference: WLC-2 has no tag mapping for site B.

The correction is the mapping on WLC-2, or `write tag-config` on the access points with the same tags defined on WLC-2. A shorter heartbeat timer would only make the access points reach the wrong configuration sooner.

If the tags are right, compare the flex profiles next. A VLAN `STAFF` with number 20 on one controller and 30 on the other is a different configuration too.

<!-- section: split-tunnel-principle | objectives: 1.2.2 -->
## Split tunneling: one WLAN, two paths

A pharmacist uses the corporate WLAN, which is **centrally switched** for security reasons. The label printer is on the counter, in the network of the shop. Without split tunneling, a print job goes to the controller, and prints only if the company network carries it back to the shop.

With split tunneling, the access point compares each packet from the client with an ACL:

| ACL entry | Path of the packet |
| --- | --- |
| `permit` | Switched **locally** by the access point |
| `deny` | Switched **centrally**, through the CAPWAP tunnel |
| No entry matches | Centrally, like a `deny` |

The word `deny` blocks nothing here. It means "not local". The entries are read in order, and the first match decides.

**Address translation.** The client has an address of the central VLAN, unknown in the local network. The access point therefore translates locally switched packets to **its own** address. The printer sees the access point, not the laptop. If the printer accepts only certain addresses, the list must contain the access point's.

| Need | Choose |
| --- | --- |
| All the data of the WLAN stays at the site | Local switching (chapter 11) |
| Most data goes to the controller, a few local destinations | Split tunneling, `permit` for these destinations |
| Corporate destinations go to the controller, everything else stays local | Split tunneling, `deny` for the corporate networks, then `permit ip any any` |
| Some *users* local, others central, on one WLAN | VLAN-based central switching (chapter 15) |

The third line is the usual design of an access point at home, which chapter 14 covers.

> **Exam trap.** Split tunneling decides by **destination**, packet by packet. VLAN-based central switching decides by **client**, according to the VLAN returned by the RADIUS server.

<!-- section: split-tunnel-configuration | objectives: 1.2.2 -->
## Configuring split tunneling

Requirement: clients of the WLAN `CORP` reach the printer 192.168.50.20 directly; everything else goes to the controller.

```text
WLC-1(config)# ip access-list extended SHOP-SPLIT
WLC-1(config-ext-nacl)# permit ip any host 192.168.50.20
WLC-1(config-ext-nacl)# deny ip any any
WLC-1(config-ext-nacl)# exit
WLC-1(config)# wireless profile flex SHOP-FLEX
WLC-1(config-wireless-flex-profile)# acl-policy SHOP-SPLIT
WLC-1(config-wireless-flex-profile)# exit
WLC-1(config)# wireless profile policy CORP-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# central switching
WLC-1(config-wireless-policy)# central dhcp
WLC-1(config-wireless-policy)# ipv4 dhcp required
WLC-1(config-wireless-policy)# flex split-mac-acl SHOP-SPLIT
WLC-1(config-wireless-policy)# no shutdown
```

Each part has one role:

| Part | Role | If it is missing |
| --- | --- | --- |
| ACL | Says which destinations are local | Nothing to compare |
| `acl-policy` in the flex profile | Sends the ACL to the access points | The access point doesn't have the list |
| `flex split-mac-acl` in the policy profile | Uses this list for the WLAN | The list is on the access point, but unused |
| `ipv4 dhcp required` | Clients must get their address with DHCP | A required part of the configuration is absent |

The ACL name must be **the same** in both profiles. The site needs a custom site tag with `no local-site` and this flex profile, as in chapter 12.

**Limits to remember:**

- Clients with a static IP address aren't supported.
- Apple iOS clients need a DNS server (option 6) in the DHCP offer.
- Split tunneling doesn't work for the clients of a remote LAN (RLAN).
- The WLAN remains centrally switched. When the controller is lost, it follows the rule of chapter 11: clients are disconnected, and the printer beside them is out of reach.

> **Exam trap.** "Use split tunneling so that printing continues during a WAN failure" is wrong. For survival, the answer is local switching.

<!-- section: split-tunnel-check | objectives: 1.2.2 -->
## Checking and correcting a split tunnel

The access point shows the list that it received. Here is one from another site:

```text
OFFICE-AP1# show ip access-lists
Extended IP access list OFFICE-SPLIT
    1 permit ip any any
    2 deny ip any 10.0.0.0 0.255.255.255
```

This site wanted corporate networks (10.0.0.0/8) through the tunnel and the rest local. Line 1 matches everything, so all traffic is switched locally, and corporate applications fail. The `deny` must come first.

| Symptom | Probable cause |
| --- | --- |
| Local printer unreachable, corporate applications work | No `permit` for the printer, or ACL missing on the access point |
| Corporate applications unreachable, Internet works | `permit ip any any` before the `deny` lines |
| List absent from the access point | `acl-policy` missing, or flex profile not in the site tag |
| List present, but everything goes to the controller | `flex split-mac-acl` missing, or a different name |
| Only laptops with a fixed address fail | Static addresses aren't supported |
| Printer refuses the jobs | It filters on the client's address, but receives the access point's |

<!-- section: key-points -->
## Key points

- Fault tolerance: always on, locally switched clients only, same mobility domain.
- Survival on a backup controller requires the same WLANs, profiles and tags. Only the management address differs.
- Without a tag mapping, the backup controller gives default tags: map the tags on both, or use `write tag-config`.
- Name the primary on the access point if it must come back automatically.
- Split tunneling belongs to a centrally switched WLAN: `permit` = local, `deny` = central, first match wins.
- Same ACL name in the flex profile (`acl-policy`) and in the policy profile (`flex split-mac-acl`), with DHCP required.
- The access point translates local traffic to its own address.
- Split tunneling doesn't help during a WAN failure.
