Four architectures can put the same SSID on the same ceiling. They differ in one thing: where management, control and client traffic are handled. This chapter compares local mode with a Catalyst 9800, the SD-Access fabric, mesh, and the cloud with the Meraki dashboard. The switch ports are in chapter 32, joining the controller in chapter 43, and the configuration of access point modes in chapter 44.

<!-- section: three-planes | objectives: 3.1.1, 3.1.2, 3.1.3, 3.1.4 -->
## Three questions for every architecture

- **Management plane:** where do you configure and monitor?
- **Control plane:** who handles associations, keys, roaming and the radio plan?
- **Data plane:** where does a client frame leave the wireless network and enter a VLAN?

| Architecture | Management | Control | Data |
| --- | --- | --- | --- |
| Local mode | Controller, or Catalyst Center above it | Controller, through CAPWAP | CAPWAP tunnel to the **controller** |
| FlexConnect with local switching | Same | Controller, through CAPWAP | The **access point's switch** |
| Fabric (SD-Access) | Catalyst Center | Controller through CAPWAP, plus the fabric's control plane node | VXLAN tunnel to the **fabric edge switch** |
| Cloud, bridge mode | Meraki dashboard | Access points, with help from the cloud | The **access point's switch** |
| Cloud with Campus Gateway | Meraki dashboard | Access points and gateway | VXLAN tunnel to the **gateway** |

Mesh isn't a sixth line. It replaces the *cable* of some access points by a radio link, under a controller or under the dashboard.

> **Exam trap.** Most architecture questions are decided by the data plane. "The controller manages the access points" is true for local mode, FlexConnect and fabric, so it eliminates nothing.

<!-- section: local-mode | objectives: 3.1.3 -->
## Local mode: everything goes to the controller

The access point builds a **CAPWAP** tunnel to the wireless management interface of the controller: UDP 5246 for control, encrypted with DTLS, and UDP 5247 for data, encrypted only with `link-encryption` in the AP join profile (this command restarts the access points). The 802.11 work is divided between them, in the **split MAC** model:

| Function | Where |
| --- | --- |
| Beacons, probe responses, acknowledgments, queues | Access point: it can't wait for a distant device |
| Encryption and decryption over the air | Access point |
| Association, roaming | Controller |
| 802.1X, RADIUS client, key management | Controller |
| Change from 802.11 to a wired VLAN | Controller (**central switching**) |

The consequences:

- The client VLANs exist only on the controller's uplink. The access switches need only the VLAN of the access points.
- A client keeps its IP address when it moves to an access point in another subnet, because its traffic still arrives at the same controller.
- All client traffic crosses the controller, even between two laptops on the same access point. Its capacity and its uplinks must be sized for that.

**FlexConnect** is the variant for branches: the controller stays in a data center, and the access point puts client traffic directly into a VLAN of the branch (**local switching**). The access point is in *connected* mode while it reaches the controller, and in *standalone* mode when it doesn't: it goes on with its last configuration. Cisco gives a maximum round-trip time of 300 ms for data and 100 ms for data and voice between branch and controller. It suggests a controller on the site itself if one of these conditions is met: a data center, a distribution layer, more than 100 access points, or more than 100 ms to the shared controller.

> **Exam trap.** *Local mode* and *local switching* are almost opposites. Local mode sends client traffic to the controller. Local switching is a FlexConnect option that keeps it at the access point.

<!-- section: fabric | objectives: 3.1.1 -->
## Fabric: the edge switch carries the data

In SD-Access, wired switches form a fabric: a VXLAN overlay that knows the identity and location of each endpoint. Fabric-enabled wireless adds the wireless clients.

| Component | Role for wireless |
| --- | --- |
| **Fabric access point** | Joins in local mode; control through CAPWAP to the controller; client data in VXLAN to its first switch |
| **Fabric edge node** | Ends the VXLAN tunnel; same gateway and same policy for wired and wireless clients; registers IP addresses in the control plane node |
| **Control plane node** | Database of the location of each endpoint (LISP) |
| **Controller** | Manages access points, clients and radio; registers each client's MAC address, group tag (SGT) and network identifier in the control plane node |
| **Border node** | Connects the fabric to the rest of the network |

An SSID is fabric enabled when its policy profile contains a **fabric profile**, which gives the Layer 2 network identifier (L2 VNID). Without it, client data goes to the controller in CAPWAP.

**Order of the events:**

- *Access point:* it gets an address, which the edge node registers, and joins. The controller asks the control plane node for its location, then registers it. The edge node builds the VXLAN tunnel.
- *Client:* it authenticates. The controller gives the access point the L2 VNID, the SGT and the address of the edge node (RLOC), and registers the MAC address. DHCP follows, and the edge node registers the IP address.
- *Roaming* from switch A to switch B: the controller updates the location of the MAC address, and the control plane node informs both switches. The client keeps its address, because the same gateway exists on every edge node.

**Conditions that decide a design:**

- The access points connect directly to a fabric edge node or to an extended node.
- They are in a dedicated virtual network, **INFRA_VN**, which uses the global routing table.
- The access points need a specific route to the controller; a default route isn't enough.
- Round-trip time between controller and access points: 20 ms at most. Beyond that, a site needs its own controller.

**Over the top (OTT)** is the other choice: the fabric only transports ordinary CAPWAP tunnels, and client data goes to the controller as in local mode. It suits a migration, or access points that the fabric doesn't support, but wired and wireless users lose their common policy. One controller can serve both kinds of SSID (**mixed mode**).

> **Exam trap.** In a fabric, the controller still exists, and CAPWAP too. Only the client data has left the CAPWAP tunnel.

<!-- section: mesh | objectives: 3.1.2 -->
## Mesh: when the cable is missing

A mesh access point reaches the network by radio, through another access point. The radio link between them is the **backhaul**.

| | Catalyst 9800 | Meraki dashboard |
| --- | --- | --- |
| Access point with a cable | **Root access point (RAP)** | **Gateway** |
| Access point without a cable | **Mesh access point (MAP)** | **Repeater** |
| Role | Set by the administrator; a new bridge-mode access point is a MAP by default | Automatic: a gateway if it gets an address on its cable, a repeater if not. A static address makes it a gateway |
| Choice of the path | AWPP protocol (link quality, number of hops), bridge group name, preferred parent | Automatic: link quality and number of hops. A preferred gateway can be set, for one hop only |
| Admission | The MAC address of the access point must be on an authorization list; EAP or a pre-shared key protects the link | Access points of the same dashboard network |
| Backhaul band | 5 GHz by default; no clients on this radio until *backhaul client access* is enabled | 2.4 or 5 GHz, one radio for each link |

**Design rules** that both platforms share:

- **Each hop costs throughput.** With one radio for the backhaul, a frame is received, then transmitted again on the same channel. The Meraki guide counts about 50 % less at each hop, and advises one hop, at most two repeaters for each gateway, and three strong neighbors for each access point.
- **Avoid DFS channels** for the backhaul: a radar event moves the whole branch of the mesh.
- **Several roots.** A mesh access point needs another parent if its own fails. For two roots in the same sector, Cisco advises the same bridge group name on different channels, in the same VLAN.
- **Site survey first.** Free space loss, line of sight and the Fresnel zone (chapter 11) decide the quality of the link.

**Worked case.** A gateway delivers 400 Mbps. With a loss of half at each hop, a client gets about 200 Mbps behind one repeater and 100 Mbps behind two. A car park that needs 150 Mbps must be one hop away.

**Strict match** of the bridge group name on the 9800: an access point that finds no parent of its group in ten scans joins another group, but for 15 minutes only.

> **Exam trap.** On the 9800, a mesh access point that never joins often has a simple cause: its MAC address isn't on the authorization list. The radio link can be perfect.

Wired devices behind a mesh access point need **Ethernet bridging**, off by default on the 9800 (chapter 44). Enable it on this access point, on its parents and on the root. Their traffic enters the wired network at the root; WLAN client data goes on to the controller.

<!-- section: cloud | objectives: 3.1.4 -->
## Cloud: the dashboard manages, the traffic stays local

With the Meraki dashboard, there is no controller to install. The cloud is **out of band**: it receives configuration, statistics and events, never client traffic. The access points themselves handle associations, authentication and keys.

Each SSID has its own method for client traffic:

| Method | Path of client traffic | Use |
| --- | --- | --- |
| **Bridge mode** | Into a VLAN of the access point's switch port | Most sites; clients and printers on the same LAN |
| **NAT mode** | Behind the access point's own address; each client gets a 10.x address | Simple guest access |
| **Distributed Layer 3 roaming** | Tunnel to the access point where the client started, if its VLAN is missing | Clients that move between subnets |
| **Tunnel to a Campus Gateway** | VXLAN to an appliance in the core | Large campus with much roaming |

In NAT mode, a client that roams gets behind another address, so its sessions break.

**Campus Gateway.** In bridge mode, a client VLAN must exist on every switch where the client roams: a huge Layer 2 domain on a large campus. The Campus Gateway ends the tunnels in one place, so client VLANs are needed only on its uplink. It also keeps the client database and, for tunneled SSIDs only, relays RADIUS. For the other SSIDs, each access point is a RADIUS client. The management plane stays in the cloud. Cisco advises a gateway above about 300 access points, with a round trip under 20 ms to them. If the access points lose the gateway, tunneled SSIDs are no longer broadcast; bridged ones continue. It uses controller hardware, but **isn't** a controller managed by the cloud.

**If the internet link fails**, clients that are connected stay connected and reach local resources. Changes in the dashboard wait, statistics get old and channel optimization stops. Functions that depend on the cloud, such as Meraki cloud authentication and hosted splash pages, are limited for new clients. A NAT mode SSID that denies access to the local LAN is no longer broadcast.

**Cloud monitoring** is a different thing: a Catalyst 9800 appears in the dashboard with its access points and clients, but its configuration stays on the controller, and so does the path of client data.

> **Exam trap.** "Cloud-managed" doesn't mean that client data goes to the cloud. Losing the dashboard for an hour doesn't cut a bridge-mode SSID with a pre-shared key.

<!-- section: choose | objectives: 3.1.1, 3.1.2, 3.1.3, 3.1.4 -->
## Choosing from the requirement

| Requirement | Architecture |
| --- | --- |
| Campus with a controller; client VLANs only in the core | Local mode |
| Branches with a central controller; local printers must work when the WAN is down | FlexConnect with local switching |
| Same groups and same policy for wired and wireless users, down to the access switch | Fabric |
| Fabric for the wired network now, wireless unchanged for a year | Over the top |
| A yard without network cables | Mesh |
| 200 small shops, no local IT staff, no controller | Cloud, bridge mode |
| Cloud management on a campus of 1,500 access points, roaming everywhere | Cloud with Campus Gateway |

**Worked case.** A retailer has a campus and 60 shops connected by WAN links of 80 ms. It wants one Catalyst 9800 pair at the campus, and shop clients that reach the local cash server directly. Local mode would send this traffic to the campus and back. The 20 ms limit excludes a fabric. FlexConnect with local switching fits: 80 ms is under 100 ms, even with voice. The campus can keep local mode on the same controllers.

<!-- section: key-points -->
## Key points

- Ask where the client data ends: controller (local mode), access switch (FlexConnect, bridge mode), fabric edge (VXLAN), gateway (VXLAN).
- Local mode: split MAC, CAPWAP for control (5246) and data (5247), client VLANs only at the controller.
- Fabric: CAPWAP for control, VXLAN to the edge switch for data, 20 ms at most. OTT: everything in CAPWAP.
- Mesh: RAP or gateway with a cable, MAP or repeater without. Each hop costs about half the throughput.
- Cloud: the dashboard is out of band. Client data stays on the site.
