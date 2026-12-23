A FlexConnect access point works at a remote site and answers to a controller on the other side of a WAN link. Two questions describe everything that it does: where does client data enter the wired network, and who authenticates the client? A third one, is the controller reachable, decides what survives a failure. This chapter covers objective 1.1.1 on a Catalyst 9800: choosing the modes, configuring them, predicting what happens when the WAN fails, and finding the usual errors.

<!-- section: two-choices | objectives: 1.1.1 -->
## Two choices for each WLAN: switching and authentication

An access point becomes a FlexConnect access point through its **site tag** (`no local-site`, chapter 12). This doesn't decide the path of client data. The **policy profile** does, for each WLAN.

| Choice | Central | Local |
| --- | --- | --- |
| **Switching** | Client data goes to the controller in the CAPWAP tunnel and enters a VLAN there | The access point puts client data into a VLAN of the site |
| **Authentication** | The controller handles it and contacts the RADIUS server | The access point handles it, with a RADIUS server that it contacts itself |

The CAPWAP **control** traffic always goes to the controller.

Three combinations are useful:

| Authentication | Switching | Typical use |
| --- | --- | --- |
| Central | Central | Guests whose traffic must pass through a central firewall |
| Central | Local | The usual branch design: identity is checked centrally, data stays at the site |
| Local | Local | A site whose WAN link is too slow or too unreliable for central authentication |

Cisco describes local authentication as useful where a branch can't keep at least 128 kbps with a round-trip time of 100 ms or less. It has a price. On such a WLAN, guest authentication isn't supported, nor is the RADIUS server built into the controller. RADIUS change of authorization (CoA) isn't supported either. If the external server doesn't know the user, the access point doesn't try another method.

> **Exam trap.** *Local mode* is an access point mode in which all client data goes to the controller. *Local switching* is a policy profile setting for FlexConnect access points that keeps data at the site. They are almost opposites.

<!-- section: configure-local-switching | objectives: 1.1.1 -->
## Configuring a locally switched WLAN

A group of clinics has a controller and ISE in its data center. In each clinic, the access points use VLAN 10, and the staff laptops VLAN 20. The laptops must reach the clinic's own file server without crossing the WAN.

**The site: flex profile.** It tells the access points which VLANs exist around them.

```text
WLC-1(config)# wireless profile flex CLINIC-FLEX
WLC-1(config-wireless-flex-profile)# native-vlan-id 10
WLC-1(config-wireless-flex-profile)# vlan-name CARE
WLC-1(config-wireless-flex-profile-vlan)# vlan-id 20
```

**The WLAN: policy profile.** Four settings describe the path of data, authentication, DHCP and association.

```text
WLC-1(config)# wireless profile policy CARE-POLICY
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# no central switching
WLC-1(config-wireless-policy)# central authentication
WLC-1(config-wireless-policy)# no central dhcp
WLC-1(config-wireless-policy)# no central association
WLC-1(config-wireless-policy)# vlan CARE
WLC-1(config-wireless-policy)# no shutdown
```

| Setting | What it controls | With local switching |
| --- | --- | --- |
| Central switching | Path of client data | Disabled |
| Central association | Where the association is handled | **Disabled too**: Cisco requires the two settings to go together |
| Central DHCP | Path of DHCP packets | Disabled if the site has its own DHCP server |
| Central authentication | Who authenticates | Your choice |

**VLAN name or number.** If the policy profile uses a VLAN *name*, the flex profile must contain exactly the same name, because that is where the access point finds the number. One name can thus have a different number at each site. Declare every local VLAN there: the best practices guide says that the WLAN isn't broadcast if its VLAN is missing in the flex profile. A flex profile can hold 16 locally switched VLANs.

A VLAN used only for *central* switching doesn't belong in the flex profile: the access point doesn't need to know it.

**DHCP relay.** The DHCP server set in the policy profile has no effect on a locally switched WLAN. If the server isn't in the client VLAN, configure the relay (`ip helper-address`) on the gateway of the site.

**NAT-PAT.** Some sites give one address to the access point and none to its clients. Combine `no central switching`, `central dhcp`, `ipv4 dhcp required` and `flex nat-pat` in the policy profile. The controller side supplies the client addresses, and the access point translates them to its own: the network of the site sees nothing else.

<!-- section: trunk-native-vlan | objectives: 1.1.1 -->
## The switch port and the native VLAN

With local switching, the access point sends frames from several VLANs on the same cable. The switch port must be an 802.1Q trunk.

```text
SW1(config)# interface GigabitEthernet1/0/3
SW1(config-if)# switchport mode trunk
SW1(config-if)# switchport trunk native vlan 10
SW1(config-if)# switchport trunk allowed vlan 10,20
SW1(config-if)# spanning-tree portfast trunk
```

- The **native VLAN** carries the access point's own traffic, untagged: its address and its CAPWAP tunnel. The access point needs IP connectivity there.
- The number must be the same on the switch port and in the flex profile (`native-vlan-id`). Cisco also asks for the same native VLAN for all access points of a site tag.
- Each **client VLAN** must be allowed on the trunk.
- A locally switched VLAN given by number doesn't have to exist on the controller.

If every WLAN of the site is centrally switched, an access port in the access point's VLAN is enough.

> **Exam trap.** After a move from local mode to FlexConnect, clients authenticate but get no IP address. The switch port is often still an access port, or the client VLAN isn't allowed on the trunk. Authentication crosses the native VLAN to the controller; client data uses another VLAN.

<!-- section: connected-standalone | objectives: 1.1.1 -->
## Connected and standalone: what survives

A FlexConnect access point that reaches its controller is in **connected** mode. When it loses the controller, it enters **standalone** mode and continues with its last configuration. To recover, it first checks its default gateway with ARP. If the gateway answers, it goes on looking for the controller. If not, it tries discovery five times, then a DHCP renewal, up to three times. If all this fails, an access point with a static address goes back to this address and reboots.

The Catalyst 9800 guide names five states for a WLAN:

| State | When | Effect |
| --- | --- | --- |
| Central authentication, central switching | Connected only | The controller does both |
| Central authentication, local switching | Connected only | Controller authenticates, access point switches |
| Local authentication, local switching | Connected or standalone | The access point does both |
| Authentication down, switch down | The path to the controller is lost, WLAN centrally switched | Clients are disconnected; beacons and probe responses stop |
| Authentication down, local switching | Standalone, WLAN locally switched, no authentication possible | Existing clients stay; new authentications are refused |

For a locally switched WLAN, the security type decides between the third state and the fifth. Open and WPA2-PSK WLANs need no server: the access point goes on accepting clients. An 802.1X WLAN needs a RADIUS server that the access point can reach.

**Worked case.** At 14:00, a clinic loses its WAN link.

| WLAN | Security | Authentication, switching | Clients connected at 13:50 | A client that arrives at 14:10 |
| --- | --- | --- | --- | --- |
| `CARE` | 802.1X | Central, local | Stay connected | Refused: no RADIUS server within reach |
| `SCAN` | WPA2-PSK | Central, local | Stay connected | Accepted |
| `VISIT` | Open | Central, central | Disconnected | Doesn't see the SSID |

The security of `VISIT` changes nothing. Its data had to go through the controller, so the WLAN disappears.

> **Exam trap.** "Standalone access points keep their clients" is only half true. They keep the clients of **locally switched** WLANs. Look at the switching mode first, and at authentication only for *new* clients.

<!-- section: radius-standalone | objectives: 1.1.1 -->
## Accepting new 802.1X clients without the controller

To accept new 802.1X clients during a failure, the access point must send RADIUS requests itself. The server must therefore be at the site, or reachable by another path. Name its server group in the flex profile:

```text
WLC-1(config)# wireless profile flex CLINIC-FLEX
WLC-1(config-wireless-flex-profile)# local-auth radius-server-group CLINIC-RADIUS
```

- An access point in standalone mode uses at most **two** RADIUS servers: the first in the group is the primary, the second the backup.
- The access points are now RADIUS clients. Declare **their** addresses on the server, not only the controller's.
- The controller doesn't use this server for itself.
- A design with central authentication can keep this server for failures only. With `no central authentication`, the access point authenticates clients all the time.

What about VLANs? If the RADIUS server returns a VLAN that the access point doesn't know, a client that authenticates in standalone mode gets the default VLAN of the WLAN. Chapter 15 gives the full decision table.

**Before the access point comes back.** The controller must have the same configuration as when the access point went standalone. If a new configuration has to be applied, all clients are disconnected before service resumes. Freeze changes during a WAN failure. Chapter 13 explains how clients survive a move to a backup controller.

<!-- section: wan-requirements | objectives: 1.1.1 -->
## Is the WAN link good enough?

| Point | Value in the Cisco guides |
| --- | --- |
| Round-trip time, data only | 300 ms at most |
| Round-trip time, data and voice | 100 ms at most |
| CAPWAP control traffic | Must have priority on the WAN (UDP port 5246) |
| Example sizing, data | 5 access points and 25 clients: 64 kbps, at 300 ms |
| Example sizing, data and voice | 5 access points and 25 clients: 128 kbps, at 100 ms |

The 100 ms limit applies even when voice packets are switched locally. Local switching removes client data from the WAN, not control and central authentication. A link that is full of backups can therefore push access points into standalone mode, although it never goes down. The answer is a QoS policy for CAPWAP control, not a change of switching mode.

<!-- section: verify-troubleshoot | objectives: 1.1.1 -->
## Verifying and finding the error

Start with the access point, then the client. These lines come from `show ap name CLINIC-AP1 config general`:

```text
Site Tag Name                                   : CLINIC-SITE
Flex Profile                                    : CLINIC-FLEX
AP Mode                                         : FlexConnect
```

And these from `show wireless client mac-address 0011.2233.4455 detail`:

```text
  FlexConnect Data Switching        : Central
  FlexConnect Dhcp Status           : Central
  FlexConnect Authentication        : Central
  FlexConnect Central Association   : No
```

The access point is right, but the data of this client crosses the WAN. The correction is in the policy profile.

| Symptom | First check |
| --- | --- |
| Mode shown as local | Site tag: `no local-site` missing, or wrong tag on the access point |
| Mode is FlexConnect, data switching is central | `no central switching` missing in the policy profile |
| Access points don't announce the WLAN | Client VLAN missing in the flex profile |
| Clients authenticate but get no address | Trunk, allowed VLANs, DHCP server or relay at the site |
| Access point unreachable after the trunk change | Native VLAN different on the switch and in the flex profile |
| During a failure, only new 802.1X clients fail | No RADIUS server that the access points can use |

`show wireless profile policy detailed CARE-POLICY`, `show wireless profile flex detailed CLINIC-FLEX` and `show interfaces trunk` on the switch confirm the three objects.

> **Exam tip.** Changing the policy profile interrupts its clients, because you shut it down first. Changing the tags of an access point makes it leave the controller and join again. Both belong in a maintenance window.

<!-- section: key-points -->
## Key points

- The site tag makes the access point FlexConnect; the policy profile chooses central or local switching for each WLAN.
- Switching and authentication are separate choices. With local switching, disable central association too.
- Local switching needs a trunk, the same native VLAN on the switch and in the flex profile, and every client VLAN in the flex profile.
- Standalone: centrally switched WLANs disappear; locally switched clients stay.
- New clients in standalone mode: open and PSK work; 802.1X needs a RADIUS server that the access point can reach, two at most.
- Local authentication excludes guest authentication, the controller's own RADIUS server and CoA.
- 300 ms round trip for data, 100 ms with voice, and priority for CAPWAP control.
