Cisco Spaces is in the cloud, the controllers are in your data center, and the **Spaces Connector** links them. If that one virtual machine stops, positions, presence and reports stop for every site. A company with an on-premises CMX has the same worry about its server. This chapter covers the connector as a component, then the high availability of both products: what must be true before a pair works, what each state means, and why a failover fails. Chapter 41 explains NMSP and the choice of a connection method.

<!-- section: connector-role | objectives: 5.1.5 -->
## What the connector does

The connector is a virtual machine. It receives data from one or several controllers on your network, and sends it to Cisco Spaces over HTTPS. The controllers need no internet access.

Three words must not be mixed:

| Word | Meaning |
| --- | --- |
| **Connector** | The object created in Cisco Spaces. Controllers and services are attached to it |
| **Instance** | One virtual machine that runs for this connector. A pair has **two instances for one connector** |
| **Token** | The key that activates **one** instance. Each deployed instance needs its own |

An instance belongs to one Cisco Spaces account at a time. Location, IoT and Hotspot are **services** that run on the connector. A service can stop while the machine still answers, so read the state of each service, not only of the instance.

Order of deployment:

1. Deploy the virtual machine and give it an address.
2. If the site uses a **proxy**, configure it **before** the token.
3. In Cisco Spaces, create the connector and generate a token.
4. Paste the token in the connector's own web page.
5. Add the services that you need.
6. Add the controllers, and wait for the **Active** state.

> **Exam trap.** The token is refused or the page hangs, and the site has a proxy. The token isn't the first suspect: the connector must reach the cloud to use it. Cisco warns that a connectivity problem at this step can hang the connector without an error message. Test with `connectorctl troubleshoot connectivity -r <region> -e <environment>`, which works before and after the token.

<!-- section: add-controller | objectives: 5.1.5 -->
## Attaching a Catalyst 9800

On the controller, the connector logs in with SSH as a local user. AAA must therefore accept local authentication and authorization:

```text
WLC-1(config)# aaa new-model
WLC-1(config)# aaa authentication login default local
WLC-1(config)# aaa authorization exec default local
```

If the `exec` line already names a server group, **add** `local` at its end. Don't replace the line, or you change who can administer the controller (chapter 81).

Other conditions:

- Use the address of the **wireless management interface**.
- The certificate of that interface must be signed with **SHA-256** or stronger. Check with `show wireless management trustpoint`.
- The controller's address must not be inside the internal container network of the connector (`connectorctl dockersubnet show`).
- With NETCONF credentials, the connector pushes the configuration, and can repair it after an NMSP failure. Without them, you copy the commands yourself.

The **Test Connectivity** button runs two tests:

| Ping | SSH | Reading |
| --- | --- | --- |
| Success | Success | Good |
| Success | Failed | SSH disabled, TCP 22 filtered, or wrong credentials |
| Failed | Success | Reported as **successful**: only ICMP is blocked |
| Failed | Failed | IP path first, then SSH, credentials, AAA, interface |

After you add it, the controller takes about **five minutes** to become *Active*. The test proves SSH, not NMSP: if it succeeds and the controller stays inactive, check TCP **16113** and `show nmsp status` on the controller.

<!-- section: connector-ha | objectives: 5.1.5, 5.4.1 -->
## Three ways to double the connector

| | VIP-paired | Cross data center | Active-active |
| --- | --- | --- | --- |
| Addresses | Two, plus **one virtual address** | Two | Two |
| Who works | One instance is active, the other waits | One instance is active, the other waits | **Both** connect to all controllers and send data |
| Mechanism | **VRRP** | An **HA peer link** gives the roles and synchronizes the state | Cisco Spaces manages the duplicate data |
| Network | **Same VLAN** and subnet | **Routed links** are enough. Permit the peer link and gRPC in both directions | No condition given |
| AWS and Azure | Not supported | No restriction given | No restriction given |
| Setting in the **Instances** tab | **Configure VIP Pairing** | **Configure HA**, then **Cross data center** | None: a second instance is enough |
| IoT services with high availability | **Yes** | Not stated | No |
| After a failure | The virtual address moves. Services **aren't** provisioned again | The backup becomes active | The other instance continues. Services must be **provisioned again** |
| Hyperlocation | No restriction given | No restriction given | **No failover** |
| Cost | A waiting machine | A waiting machine | More traffic to Cisco Spaces |

All three start in the same way: two virtual machines, **two tokens from the same connector**, then a check that both appear in the **Instances** tab with the same connector ID.

Choose from the requirement:

- "IoT services must survive a failure": VIP-paired.
- "One active and one backup, in two data centers with routed links": cross data center.
- "The two machines can't share a VLAN": not VIP-paired.
- "The connectors run in AWS or Azure": not VIP-paired.
- "No capacity must sit idle": active-active, if the services can be provisioned again after a failure.

> **Exam trap.** A second connector created in Cisco Spaces, with its own token, isn't a second instance. It is another connector, with its own controllers. For high availability, both tokens come from the **same** connector.

<!-- section: vip-troubleshoot | objectives: 5.4.1 -->
## Troubleshooting a VIP pair

Requirements between the two instances:

| What | Why |
| --- | --- |
| Same VLAN, virtual address in the same subnet | VRRP and the move of the address. With two interfaces, the virtual address belongs to the subnet of the **secondary** interface |
| **IP protocol 112** | VRRP advertisements. This isn't a TCP or UDP port |
| **TCP 443** in both directions | Each instance checks the other over HTTPS |

The command `connectorctl ha show` gives the state. On a healthy pair (outputs shortened, side by side):

```text
Instance 1                              Instance 2
mode: VIP Paired                        mode: VIP Paired
ha_state: ACTIVE                        ha_state: BACKUP
vip: 10.10.60.10                        vip: 10.10.60.10
peer_ip: 10.10.60.12                    peer_ip: 10.10.60.11
instance_channel_status: UP             instance_channel_status: UP
```

One is `ACTIVE`, the other `BACKUP`, with the same `vip`, and each `peer_ip` is the address of the other.

What if **both** show `ACTIVE`? In VRRP, a backup becomes active when it no longer receives the advertisements of the active node. So both are alive, and the advertisements don't pass. Look for a firewall rule that forbids protocol 112, or two different VLANs. A ping between the two proves nothing about protocol 112.

The other commands:

| Command | Use |
| --- | --- |
| `connectorctl ha history` | Dates of the state changes: `ACTIVE`, `BACKUP`, `FAULT` |
| `connectorctl ha failover` | Starts a failover to the backup, in about 30 seconds: a planned test |
| `connectorctl ha restart` | Restarts the Keepalived service, which maintains the pair |

`connectorctl ha restart` cuts an SSH session opened in VIP mode. That isn't a new failure.

For problems of one instance, Cisco Spaces offers actions in the **Instances** tab: **Restart Services** for a service that hangs, **Restart Connector** when the machine doesn't answer, **Refresh Instance** when an instance doesn't receive its configuration after a failed upgrade. If the instance is corrupted, **Remove** it, issue a new token and activate it again.

<!-- section: cmx-ha | objectives: 5.4.1 -->
## High availability of CMX

CMX uses two servers. The **primary** is active at first, the **secondary** waits and receives a copy of the data. Before you pair them:

- Same **version**, same **size**, same type (physical or virtual) and same kind of node.
- NTP on both, preferably with the same server. Compare with `cmxos date`.
- Same subnet, or a layer 3 link with less than **250 ms** of delay.
- VRRP (protocol 112), TCP **22** and TCP **4242** between them, and the database ports of the Cisco guide.

The administration of the pair has its own web page, on port **4242** of each server. The command is `cmxha config enable`, on the primary. It asks for the address and password of the secondary, the virtual address, the failover type and the email addresses to notify.

| Choice | Effect |
| --- | --- |
| **Virtual IP address** | Optional. Users and API clients always use the same address. **Not available** between two subnets |
| **Automatic** failover | CMX moves to the secondary by itself after a serious failure |
| **Manual** failover | CMX only **notifies**; you start the failover |

Two directions, two rules: failover can be automatic, but **failback is always manual** (`cmxha failback`, or better the web page). It copies the data back and can take more than an hour.

The controllers are a special case. The NMSP session goes to the **physical address of the active server**, not to the virtual address. A firewall rule between CMX and the controllers must therefore permit **both** physical addresses.

> **Exam trap.** After a failover, users open CMX through the virtual address, and no position moves any more. The virtual address did its work. The firewall between the secondary and the controllers permits only the old primary: TCP 22 and 16113 are blocked for the other address.

<!-- section: cmx-states | objectives: 5.4.1 -->
## Reading and repairing a CMX pair

`cmxha info` shows the state, the role, the addresses and the failover type. `cmxha events` lists what happened, with the time.

| State or symptom | Meaning, next step |
| --- | --- |
| **Not configured** | No pair. An installed second server protects nothing until HA is enabled |
| **Primary syncing** | The first copy is running: about one hour for 5 GB. Wait before testing |
| **Primary active** | Normal |
| **Secondary failover active** | The secondary works. Repair the primary, then fail back |
| Failure notified, nothing moved | The failover type is manual: run `cmxha failover` |
| Pairing refused | Version, size, clocks, or HA web service stopped (`cmxha web status`) |
| Both servers active (**split brain**) | `cmxha splitbrain info`, then `use-primary` or `use-secondary` to choose the server to keep |

An average failover takes about seven minutes, so a short gap in the positions is expected.

Three procedures to know:

- **Test an automatic failover** with `cmxha failover`. Cisco says not to use `cmxos shutdown` on the primary for that.
- **Restart both servers**: stop the secondary, restart the primary, check it, then start the secondary.
- **Replace a dead primary**: make a backup on the secondary, disable HA there (`cmxha config disable`), and convert it with `cmxha primary convert`. Install the certificates on the new server while it is still a primary, make it a secondary, then run `cmxha config enable` on the surviving server.

`cmxha diag collect` gathers the logs of both servers for Cisco support.

<!-- section: compare | objectives: 5.4.1 -->
## Connector and CMX side by side

| | Connector, VIP-paired | CMX |
| --- | --- | --- |
| Different subnets | No (use the cross data center type) | Yes, without a virtual address |
| Virtual address | Required | Optional |
| Local data to copy back | Positions are computed in the cloud | Yes: slow synchronization and failback |
| State command | `connectorctl ha show` | `cmxha info` |
| Planned failover | `connectorctl ha failover` | `cmxha failover` |

<!-- section: key-points -->
## Key points

- One connector, two instances, two tokens. Proxy before token.
- For a 9800: local AAA, wireless management interface, SHA-256 certificate. The connectivity test proves SSH, not NMSP.
- VIP-paired: same VLAN, protocol 112, TCP 443, one active. Required for IoT high availability.
- Cross data center: one active, one backup, over routed links.
- Active-active: both work, two addresses, services provisioned again, no Hyperlocation failover.
- Two `ACTIVE` nodes: VRRP advertisements are blocked.
- CMX: same version and size, NTP, layer 3 under 250 ms without virtual address.
- CMX failover is automatic or manual. Failback is always manual.
- Controllers speak NMSP with the physical address of the active CMX: permit both.
