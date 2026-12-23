The same access point can serve clients, listen to the air, record frames for a protocol analyzer or carry the traffic of other access points. Its **mode** decides which. This chapter covers objective 4.3.1 on the Catalyst 9800 (IOS XE 17.18): what each mode does, how to set it and what happens to clients. It also separates the AP mode from the *management mode*: controller or Meraki cloud. Architectures are in chapter 31, switch ports in chapter 32, tags in chapter 41.

<!-- section: modes-overview | objectives: 4.3.1 -->
## The modes at a glance

| AP mode | What the access point does | Serves clients? | How it is set |
| --- | --- | --- | --- |
| **Local** | Tunnels client traffic to the controller in CAPWAP | Yes | Site tag with *local site* enabled |
| **FlexConnect** | Works at a remote site; each WLAN is switched centrally or on the local switch | Yes | Site tag with `no local-site` |
| **Monitor** | Scans channels and reports to the controller | **No** | Command or web interface, per access point |
| **Sniffer** | Copies the frames of one channel to an analyzer | **No** | Command or web interface, per access point |
| **Bridge** | Takes part in a mesh: a root access point on the wire, mesh access points behind it by radio | Yes | Command or web interface, per access point |
| **Flex+Bridge** | Mesh with FlexConnect behavior at a remote site | Yes | Bridge mode and a site tag with `no local-site` |

Local and FlexConnect come from the **site tag**: you design them for a whole site. The others are changes on **one** access point. Not every model supports every mode, bridge mode in particular: check Cisco's feature matrix.

**Site survey** is a separate state. The access point leaves the controller, works alone and broadcasts its own survey SSID, so that an engineer can measure coverage before an installation. `ap-type capwap`, on the access point, ends this state.

<!-- section: local-flexconnect | objectives: 4.3.1 -->
## Local or FlexConnect: the site tag decides

**Local** is the normal choice in a campus: the controller is near, and all traffic passes through it. **FlexConnect** suits a branch behind a WAN link: a print job for a printer in the same shop shouldn't cross the WAN twice.

| Question | Local | FlexConnect |
| --- | --- | --- |
| Where does client traffic enter the wired network? | At the controller | At the controller, or at the access point's switch port, **per WLAN** |
| Switch port | Access port in the access point's VLAN | Trunk, if a WLAN is locally switched |
| Where are the client VLANs declared? | On the controller | On the access point, through the flex profile, for local switching |

A clinic opens a branch. Staff traffic must stay local, in VLAN 20. The access points have their addresses in VLAN 10.

```text
WLC-1(config)# wireless profile flex BRANCH-FLEX
WLC-1(config-wireless-flex-profile)# native-vlan-id 10
WLC-1(config-wireless-flex-profile)# vlan-name STAFF
WLC-1(config-wireless-flex-profile-vlan)# vlan-id 20
WLC-1(config-wireless-flex-profile-vlan)# exit
WLC-1(config-wireless-flex-profile)# exit
WLC-1(config)# wireless tag site BRANCH-SITE
WLC-1(config-site-tag)# no local-site
WLC-1(config-site-tag)# flex-profile BRANCH-FLEX
WLC-1(config-site-tag)# exit
WLC-1(config)# wireless profile policy BRANCH-STAFF
WLC-1(config-wireless-policy)# shutdown
WLC-1(config-wireless-policy)# no central switching
WLC-1(config-wireless-policy)# no central dhcp
WLC-1(config-wireless-policy)# vlan STAFF
WLC-1(config-wireless-policy)# no shutdown
```

1. The **flex profile** describes the site: native VLAN and client VLANs.
2. The **site tag** changes the mode. `no local-site` comes **before** `flex-profile`; in the other order, the flex profile isn't applied.
3. The **policy profile** decides the path of the traffic. FlexConnect mode alone doesn't switch traffic locally: without `no central switching`, clients still go through the controller.

Then assign the tags to the access points (chapter 41). If the policy profile uses a VLAN *name*, the same name must exist in the flex profile. The switch port is a trunk with VLAN 10 as native VLAN and VLAN 20 allowed. The access point needs IP connectivity in the native VLAN.

**Effect of the change.** The 17.18 guide says that an access point doesn't have to reboot between local mode and FlexConnect. But a new site tag makes it leave and join the controller again, so its clients lose the service for a moment. Plan the change.

**Limits to remember.** Use a named site tag: with the default one, client keys aren't sent to the access points and fast roaming fails. The round-trip time to the controller must not exceed 300 ms. An access point accepts at most 16 VLANs in this mode.

> **Exam trap.** The access points of a branch show FlexConnect mode, yet client traffic still crosses the WAN. The site tag is right; the policy profile still has central switching.

<!-- section: standalone | objectives: 4.3.1 -->
## When the WAN fails: connected and standalone

A FlexConnect access point that reaches its controller is in **connected** mode; if it loses it, in **standalone** mode. The effect on a client depends on two choices: where it is authenticated, and where its traffic is switched.

| WLAN design | In standalone mode |
| --- | --- |
| Central authentication, central switching | Clients are disconnected, the WLAN is no longer announced |
| Central authentication, local switching, 802.1X | Existing clients stay; new ones are refused if the access point has no RADIUS server |
| Local switching, open or WPA2-PSK | Existing **and** new clients work |
| Local authentication, local switching | Existing and new clients work: the access point authenticates them |

**Concrete case.** A branch has three WLANs: `STAFF` (802.1X, authenticated centrally, switched locally), `SCANNERS` (WPA2-PSK, switched locally) and `GUEST` (switched centrally). The WAN link goes down at 10:00. Guests are disconnected at once. Scanners work, even after a restart. A laptop connected to `STAFF` since 9:00 keeps working; a laptop switched on at 10:30 can't connect. This is the design, not a fault. To accept new 802.1X clients during a failure, the access point needs a RADIUS server that it can reach itself, or local authentication. In the flex profile, `local-auth radius-server-group` names the servers of the site, and `local-auth ap username` creates local accounts.

<!-- section: monitor-sniffer | objectives: 4.3.1 -->
## Monitor and sniffer: listening instead of serving

Both modes give up client service: coverage disappears where the access point is installed. The controller can limit the automatic containment of rogues to monitor mode access points. On the dashboard, *Air Marshal scanning* turns a dual-radio access point into the same kind of sensor.

| | Monitor | Sniffer |
| --- | --- | --- |
| Purpose | Continuous observation: rogues, interference, support for location | Capture of 802.11 frames for analysis |
| Channels | Scans several | Stays on the one that you choose |
| Destination of the data | The controller | A computer with an analyzer, such as Wireshark |

```text
WLC-1# ap name AP7 mode monitor
WLC-1# ap name AP1 mode sniffer
WLC-1# ap name AP1 dot11 5ghz slot 1 sniff 36 10.10.50.80
WLC-1# show ap name AP1 config general | include Sniff
AP Mode                                         : Sniffer
```

The mode command makes the access point leave and join again after a few minutes. The third line then starts the capture: radio, slot, channel 36, and the address of the computer that receives the frames. The mode alone captures nothing.

The controller forwards the frames to the computer in UDP packets, from source port 5555 to port 5000. Wireshark doesn't recognize them by itself: use *Decode As*, port 5555, **PEEKREMOTE**.

Points that decide a diagnosis:

- The computer must be reachable from the controller's wireless management interface.
- Sniffer mode doesn't work if that interface is a Layer 3 port.
- The 9800-CL in a public cloud doesn't support it.
- Put the sniffer close to the client, and use a model that supports the client's modulation.
- To see the 4-way handshake, start the capture **before** the client connects, or make the client connect again during the capture.

Afterward, return the access point to service: in its settings in the web interface, choose the AP mode **Clear**. Its site tag then decides between local mode and FlexConnect.

**One radio instead of the whole access point.** On models with a flexible radio, you can give the monitor or sniffer role to this radio only, with the *manual radio role*. The other radios continue to serve clients.

> **Exam trap.** A technician puts the only access point of a meeting room in sniffer mode to study a connection failure there. The client now has nothing to connect to. The capture needs a **second** access point.

<!-- section: bridge | objectives: 4.3.1 -->
## Bridge mode: an access point without a cable

In bridge mode, access points form a mesh (chapter 31). The **root access point** (RAP) is connected to the wired network. A **mesh access point** (MAP) reaches it by radio.

Conversion adds steps:

1. **Authorize the address.** MAC filtering for bridge mode access points is enabled by default. Enter the Ethernet MAC address on the controller, 12 characters **without separators** (the safe format: other ones may be refused). Without this entry, the access point can't join in bridge mode.
2. **Prepare the profiles.** The authentication and authorization methods are in a **mesh profile**. The mesh profile belongs to the AP join profile, which belongs to the site tag.
3. **Change the mode.** The access point reboots and joins again in bridge mode.
4. **Set the role.** By default, an access point joins as a **mesh** access point. Give the root role to the one that has the cable. It reboots again.

```text
WLC-1(config)# username f866f2677dfb mac
WLC-1(config)# wireless profile mesh YARD-MESH
WLC-1(config-wireless-mesh-profile)# method authorization MESH-AUTHZ
WLC-1(config-wireless-mesh-profile)# exit
WLC-1(config)# ap profile YARD-JOIN
WLC-1(config-ap-profile)# mesh-profile YARD-MESH
WLC-1(config-ap-profile)# end
WLC-1# ap name YARD-AP1 mode bridge
WLC-1# ap name YARD-AP1 role root-ap
```

By default, clients can't associate on the **backhaul** radio, and the Ethernet ports of a mesh access point are disabled.

In **Flex+Bridge** mode, the clients of a locally switched WLAN reach the wired network at the switch port of the **root** access point: this trunk must allow their VLAN.

> **Exam trap.** An access point worked in local mode. After the change to bridge mode, it never comes back. Check first that its Ethernet MAC address is in the controller's list.

<!-- section: management-mode | objectives: 4.3.1 -->
## AP mode is not management mode

CW916x and CW917x hardware can work with a Catalyst 9800 or with the Meraki dashboard. This choice is the **management mode**.

| | AP mode | Management mode |
| --- | --- | --- |
| Question | What does the access point do? | Who manages it? |
| Values | Local, FlexConnect, monitor, sniffer, bridge... | WLC or Meraki |
| After the change | It returns to the **same** controller | It leaves the controller for the cloud, or the reverse |

```text
WLC-1# ap name AP5 management-mode meraki
```

Before you use this command on a CW916x, set the country in the AP join profile: a wrong country or regulatory domain blocks the change, unless you add the `force` keyword. Then claim the access point on the dashboard with its Meraki serial number and add it to a network (chapter 42). Until you do, it broadcasts none of your SSIDs.

**The return isn't a controller command.** For a CW917x, an administrator uses the *migrate to WLC* action of the dashboard, and the access point reboots in WLC mode. For a CW916x, open a Meraki support ticket. Disable **meshing** in the dashboard network first: while it is enabled, the migration is refused. In both directions, SSIDs and passwords aren't migrated: prepare them on the new platform first.

On the dashboard, you don't choose between local mode and FlexConnect. The path of client traffic is a setting of each SSID (chapter 45).

> **Exam trap.** FlexConnect access points **are** managed by the controller; they only survive its absence. If no controller must be involved, the answer is Meraki management mode.

<!-- section: choose-verify | objectives: 4.3.1 -->
## Choosing a mode and checking it

| Requirement | Answer |
| --- | --- |
| Shop whose cash registers must work during a WAN failure | FlexConnect, local switching, with an authentication that works without the WAN |
| Watch a sensitive area all the time | An additional access point in monitor mode |
| See why one laptop model fails its handshake | A second access point in sniffer mode |
| Cover a yard where no cable can be installed | Bridge |

To check, `show ap name AP1 config general` gives the mode, `show ap tag summary` the site tag, and `show wireless mesh ap summary` the mesh roles.

<!-- section: key-points -->
## Key points

- Local and FlexConnect come from the site tag; monitor, sniffer and bridge are set on each access point.
- `no local-site` first, then the flex profile. Local switching is a separate choice, in the policy profile.
- Standalone: centrally switched clients are lost, locally switched clients stay, and new clients need an authentication that works at the site.
- Monitor and sniffer access points serve no client. A sniffer needs a channel **and** the address of an analyzer.
- Bridge mode needs the MAC address on the controller. The default role is mesh access point, not root.
- AP mode = what it does. Management mode = who manages it.
