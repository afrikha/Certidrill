A wireless network already hears every Wi-Fi device: access points measure the signal of clients, tags, rogues and interferers. A **location engine** turns these measurements into positions on a floor map. Cisco has two. **CMX** (Connected Mobile Experiences) is a server that you run. **Cisco Spaces** is a cloud service. This chapter deploys both with a Catalyst 9800 (IOS XE 17.18). Chapters 42 and 43 use the result, and chapter 54 covers the connector itself and high availability.

<!-- section: two-products | objectives: 4.1.1, 4.1.2 -->
## Two location engines, one source of data

| | CMX 11.1 | Cisco Spaces |
| --- | --- | --- |
| Where it runs | On your site: a physical appliance or a virtual machine on VMware vSphere | In Cisco's cloud |
| Where positions are computed | On the CMX server | In the cloud (except with CMX tethering, below) |
| Services | **Detect & Locate**, **Analytics**, **Manage**, **System** | Apps: **Detect and Locate**, **Location Analytics**, **Captive Portals** and others |
| Link with the controller | NMSP over TLS, TCP 16113 | Through a connector, directly over HTTPS, or through CMX |
| Maps come from | Catalyst Center or Prime Infrastructure | Catalyst Center or Prime Infrastructure, through **Map Service** |
| Presence, portals, social sign-in | No: taught on Cisco Spaces (chapter 53) | Yes |

Whatever the product, three things must be true before a device appears on a floor:

1. the **controller sends** its measurements to the engine;
2. the engine **has the map** of the floor;
3. the **access points are placed** on that map.

Most deployment faults are one of these three.

<!-- section: nmsp | objectives: 4.1.1, 4.1.2 -->
## NMSP: how measurements leave the controller

**NMSP** (Network Mobility Services Protocol) is a two-way protocol between the controller and the location engine. Four facts matter:

- The controller is the NMSP **server**, and CMX is the client.
- It runs over TCP and is encrypted with **TLS**. The port on the controller is **16113**. A firewall between the two must permit it.
- It works by **subscription**. CMX subscribes to services (RSSI, Info, Statistics, AP Info and others), and the controller sends only these.
- It leaves from the **wireless management interface**. The service port doesn't carry NMSP.

The controller doesn't have to send every small change. Two settings limit the traffic:

| Setting | What it does | Range |
| --- | --- | --- |
| Notification interval | How often RSSI measurements are sent, by type: clients, RFID tags, rogue access points, rogue clients, spectrum | 1 to 180 seconds |
| Notify threshold | RSSI change that triggers a notification for clients, tags or rogue access points | 0 to 10 dB, default 0 |

```text
WLC-1(config)# nmsp enable
WLC-1(config)# nmsp strong-cipher
WLC-1(config)# end
WLC-1# show nmsp notification interval
NMSP Notification Intervals
---------------------------

RSSI Interval:
  Client              : 2 sec
  RFID                : 50 sec
  Rogue AP            : 2 sec
  Rogue Client        : 2 sec
  Spectrum            : 2 sec
```

In this output, tag positions are refreshed much less often than client positions, because their measurements leave the controller every 50 seconds. `nmsp strong-cipher` offers a stronger set of ciphers than the normal one.

With several CMX servers, **CMX grouping** lets each server subscribe only to the data of chosen access points. The groups are defined on CMX, not on the controller, and they must not share access points. This is a way to split the load.

> **Exam trap.** HTTPS isn't a transport between a controller and an on-premises CMX. If the firewall between them permits TCP 443 only, the NMSP connection can't come up. HTTPS is the transport of the *direct* connection between the controller and the Cisco Spaces cloud.

<!-- section: deploy-cmx | objectives: 4.1.1 -->
## Deploying CMX with a Catalyst 9800

CMX 11.1 supports Catalyst 9800 controllers with IOS XE 17.15.2 or later. The order of work:

1. **Install** the server and log in over HTTPS. The setup assistant opens. Change the default password.
2. **Set the time.** Use the same NTP server for CMX and for the controller.
3. **Open the ports** from CMX to the controller: TCP **22** (SSH) and TCP **16113** (NMSP).
4. **Import the maps** (see "Bringing the maps").
5. **Add the controller**: type, address of the wireless management interface, a user with **privilege 15**, its password and the enable password if there is one. In CMX, a controller shown in green is active, in red inactive, and in **yellow** its credentials are missing.
6. **Choose what to track** (chapters 42 and 43).

For a 9800, CMX doesn't use SNMP credentials. It **logs in with SSH** and writes the configuration that it needs:

```text
nmsp enable
aaa new-model
aaa session-id common
aaa authorization credential-download wcm_loc_serv_cert local
aaa attribute list cmx_<mac>
 attribute type password <CMX key hash>
username <CMX mac address> mac aaa attribute list cmx_<mac>
netconf-yang
```

Read it as an authorization to open an NMSP session. CMX declares itself on the controller as a user whose name is its MAC address, with the **hash of its key**. CMX normally does this alone. To check or repair it by hand, read the right key on CMX with `cmxctl config authinfo get`.

So a user named after a MAC address on a 9800 isn't an intruder. It is CMX: don't remove it.

One limit of this SSH login: CMX doesn't support a 9800 whose message-of-the-day banner contains `>` or `#`.

<!-- section: connect-spaces | objectives: 4.1.2 -->
## Connecting a Catalyst 9800 to Cisco Spaces

There are three methods. The choice is the main design question of topic 4.1:

| | Spaces Connector | Direct Connect | CMX tethering |
| --- | --- | --- | --- |
| What you add | A virtual machine on your site | Nothing | Nothing, if CMX is already there |
| Who talks to the cloud | The connector | The **controller itself**, over HTTPS | CMX |
| Internet access for the controller | Not needed | **Needed** | Not needed |
| Token entered on | The connector | The controller | CMX |
| Recommended for | **Production, any large scale** | Small deployments only | Keeping an existing CMX during a move to the cloud |
| Hyperlocation, FastLocate | Yes | **No** | Depends on CMX, which computes the positions |
| Detect and Locate | Full | Limited at best: associated clients only | Displays positions computed **by CMX** |

Cisco recommends the connector. One connector accepts several controllers. In Cisco Spaces you give the address, the name and the type (**Catalyst WLC**) of the controller, then choose:

- give NETCONF credentials and the enable password: the connector pushes the configuration, and can repair it after a loss of NMSP;
- or copy the commands that Spaces shows and enter them on the controller yourself.

The connectivity test runs a ping and an SSH test. "Ping succeeds, SSH fails" means SSH disabled, port 22 filtered or wrong credentials. Check two more points: the address of the controller must not be in the **container (Docker) subnet** of the connector, and the certificate of the wireless management interface must be signed with **SHA-256** or stronger.

A controller **can't use Direct Connect and the connector at the same time**. To move to a connector, disable Direct Connect first. Connecting one controller to CMX and to Cisco Spaces together requires the connector, and Cisco advises against it.

<!-- section: direct-connect | objectives: 4.1.2 -->
## Direct Connect on the controller

Direct Connect needs three things that a controller often lacks: a DNS server, access to the internet, and the **root certificates** to verify the cloud. They aren't installed in advance. The URL and the token come from Cisco Spaces.

```text
WLC-1(config)# ip name-server 10.10.50.5
WLC-1(config)# crypto pki trustpool import url http://www.cisco.com/security/pki/trs/ios.p7b
WLC-1(config)# nmsp cloud-services server url https://example.com
WLC-1(config)# nmsp cloud-services server token <token>
WLC-1(config)# nmsp cloud-services enable
WLC-1(config)# end
WLC-1# show nmsp cloud-services summary
CMX Cloud-Services Status
-------------------------
Server:                                  https://example.com
IP Address:                              198.51.100.1
Cmx Service:                             Enabled
Connectivity:                            https: UP
Service Status:                          Active
Last Request Status:                     HTTP/1.1 200 OK
Heartbeat Status:                        OK
```

If the controller reaches the internet through a proxy, add `nmsp cloud-services http-proxy` with its address and port.

> **Exam trap.** The word "CMX" in this output doesn't mean that a CMX server is involved. The command shows the direct connection to the cloud. A connection to an on-premises CMX is read with `show nmsp status`.

<!-- section: maps | objectives: 4.1.1, 4.1.2 -->
## Bringing the maps

A map gives the engine the size of the floor and the place, height and orientation of each access point. Neither product draws it from the controller, which only knows names and tags.

| Requirement | CMX | Cisco Spaces |
| --- | --- | --- |
| Source | Catalyst Center pushes the maps, or a file exported from Prime Infrastructure is imported | Map export from Catalyst Center or Prime Infrastructure uploaded to **Map Service**, or synchronization from Catalyst Center |
| What a new import does | Catalyst Center **overwrites** the maps in CMX. A file updates only the floors that it contains | Access points can move to the map-based hierarchy, which changes reports and rules |
| Zones | Drawn in the CMX map editor only | Drawn in Cisco Spaces |

**CMX with Catalyst Center.** CMX needs two matching accounts: its web administrator, and an API server user created with `cmxos apiserver user add`. When the password of the first changes, change the second too. Later changes to a floor are synchronized automatically. If CMX was down at that moment, start the synchronization by hand from the network hierarchy.

**CMX with Prime Infrastructure.** The synchronization is **manual**: a change in Prime isn't seen until the next import, and a floor deleted in Prime stays in CMX until you delete it there. Keep the option **Include Calibration Information** at export, because positions and heatmaps are computed with it.

Cisco Spaces can also build its **location hierarchy** without a map, from the **prefix of access point names**. Names such as `LYON-AP01` and `LYON-AP02` then give a network *LYON*. That method creates networks, groups and zones, but no campus, building or floor. It tells in which site a visitor is, but it can't put a dot on a floor. At least one access point must have joined the controller before the import. You choose a primary controller and, optionally, a secondary one that takes over the same access points. An access point whose name matches no network goes under **Unconfigured**.

Two rules of the hierarchy: an access point belongs to one zone only, and an access point removed from the controller leaves Cisco Spaces only after **48 hours**.

<!-- section: verify | objectives: 4.1.1, 4.1.2 -->
## Verify, then find the broken link

First the session:

```text
WLC-1# show nmsp status
NMSP Status
-----------

CMX IP Address    Active    Tx Echo Resp  Rx Echo Req   Tx Data     Rx Data     Transport
------------------------------------------------------------------------------------------
10.10.50.20       Active    16279         16279         7           80          TLS
```

Three things to read: **Active**, echo counters that increase, and the transport. `TLS` is a CMX server; `HTTPs` is the direct cloud connection. Then `show nmsp subscription summary` tells which services were requested, and `cmxctl config controllers show` gives the view of CMX.

Next the maps. In Cisco Spaces, the **Deployment Information** view of Detect and Locate compares two lists: access points known by the controllers, and access points placed on maps, over the last hour.

| Symptom | Likely cause |
| --- | --- |
| CMX can't add the 9800 | TCP 22 filtered, SSH disabled, or a user below privilege 15 |
| SSH works, the NMSP session isn't active | TCP 16113 filtered, or CMX user or key hash missing on the controller. Check the common NTP server too |
| No session, address of the service port entered | NMSP uses only the wireless management interface |
| `Connectivity` isn't up in the cloud summary | DNS, internet access, proxy, or root certificates not imported |
| Session active, one floor empty | **APs Not Placed on Map** |
| Access points on the map, "not connected to controller" | Old access points left on the map after a controller was removed |

A case: a hospital connects two controllers to Cisco Spaces with a connector. Both are active. The dashboard shows 20 connected access points, 13 of them under **APs Not Placed on Map**. The clients of these 13 are missing. The session isn't the fault. The new wing was never added to the map: place its access points in Catalyst Center, and send the map again.

> **Exam trap.** An access point shown as inactive in this view isn't always down. It sent no measurement in the last hour: maybe nobody was on its floor, or a filter excludes probing clients. Check its health in Catalyst Center before you replace it.

<!-- section: key-points -->
## Key points

- CMX runs on your site, Cisco Spaces in the cloud. Both need measurements, a map, and access points placed on it.
- NMSP: the controller is the server, TCP 16113, TLS, wireless management interface only.
- CMX adds a 9800 with SSH and a privilege 15 user, and writes its own key hash in the configuration.
- Production: connector. Small site with internet access for the controller: Direct Connect. Existing CMX: tethering.
- Direct Connect and the connector exclude each other on one controller.
- Direct Connect needs DNS, root certificates, a URL and a token.
- Catalyst Center overwrites the maps of CMX. A hierarchy built from name prefixes has no floors.
- `show nmsp status` for the session, Deployment Information for the maps.
