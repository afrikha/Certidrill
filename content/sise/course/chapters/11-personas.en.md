A Cisco ISE node is one installation of ISE, on a Cisco Secure Network Server (SNS) appliance or a virtual machine. What the node does depends on its **personas**: Administration, Policy Service, Monitoring and pxGrid. Topic 1.1 asks you to configure them: make a node the primary Policy Administration node (PAN), register the others, choose the personas and services of each, group Policy Service nodes (PSNs), and keep the deployment running when the PAN or the Monitoring node fails. Exam items give a deployment and a requirement or a symptom ("the secondary PAN was not promoted", "guests stay on the redirect after a PSN failed") and ask for the setting, limit or step that explains it. Sizing and hardware are in chapter 12.

<!-- section: personas-and-roles | objectives: 1.1.1 -->
## Personas, roles and services

| Persona | What it does | How many |
| --- | --- | --- |
| Administration (PAN) | All configuration and system settings; the Admin portal; replicates the configuration to every other node | At most two: primary and secondary |
| Policy Service (PSN) | Makes the access decisions: RADIUS and TACACS+ processing, network access, posture, guest, client provisioning and profiling services | At least one; usually several |
| Monitoring (MnT) | Log collector: stores the logs of the PANs and PSNs, Live Logs, reports and troubleshooting tools | At least one in a distributed deployment; at most two (primary and secondary) |
| pxGrid | Shares context from the ISE session directory with other systems (security products, Cisco platforms) and lets them request ANC actions | Up to four in a large deployment |

The **role** (standalone, primary or secondary) applies only to the Administration and Monitoring personas; the Deployment window shows it as `PRI(A)`, `SEC(A)`, `PRI(M)` and `SEC(M)`. **Services** are the functions the Policy Service persona runs, such as Session or Profiling.

A freshly installed node is **standalone** and runs the Administration, Policy Service and Monitoring personas. You cannot edit the personas or services of a standalone node: you first make one node primary, then register the others to it. In a distributed deployment (more than one node), administration and monitoring are centralized and processing is spread across the PSNs.

> **Exam trap.** Only the Administration and Monitoring personas have primary and secondary roles. PSNs have no role: they are peers, made redundant by having several of them, optionally in node groups and behind a load balancer. An option that "promotes the secondary PSN" describes something that does not exist.

<!-- section: build-deployment | objectives: 1.1.1 -->
## Building a distributed deployment

Everything is done on the primary PAN, in **Administration > System > Deployment**:

1. Edit the standalone node that will be the primary PAN and click **Make Primary**, then **Save**. The **Register** button stays disabled until a primary PAN exists. The primary PAN must have the Monitoring persona enabled when you create it; once a dedicated MnT node is registered, you can disable Monitoring on the PAN.
2. Click **Register** and enter the **FQDN** of the standalone node to add, with its GUI administrator credentials.
3. Accept the node's certificate. A self-signed certificate triggers a warning and **Import Certificate and Proceed** adds it to the PAN's trusted store. A CA-signed certificate stops the registration until you import its chain into the PAN's trusted certificates with **Trust for Authentication within ISE** checked.
4. Choose the personas and services of the new node and click **Save**. The PAN pushes its configuration, the new node's application server restarts, and an alarm on the PAN confirms the registration.

Prerequisites that break registration when they are missing:

| Requirement | Why |
| --- | --- |
| Forward and reverse DNS for every node | The PAN and the new node must resolve each other's FQDN, otherwise registration fails; missing reverse lookups also degrade performance |
| Same ISE version on the PAN and the node | Cisco requires the primary PAN and the node being registered to run the same version |
| Same NTP server on every node | Reports and logs from different nodes must have consistent timestamps |
| Certificate trust | TLS between the PAN and the node is set up during registration |
| Internal CA settings enabled on the primary PAN before adding nodes | Certificate services then work as expected |

After a node is registered, you log in to the Admin portal of any secondary node with the **primary PAN's credentials**, and the secondary nodes only show the menus of their personas (the Operations menu, for example, appears only on the primary PAN). Configuration changes made on the primary PAN are replicated to all secondary nodes. If you register a secondary PAN while using the internal CA, back up the ISE CA certificates and keys from the primary PAN and restore them on the secondary PAN.

These changes restart the node they apply to: registering or deregistering it, changing a primary to standalone, promoting a secondary PAN, adding or removing the Policy Service or Monitoring persona, enabling or disabling session or profiling services, and restoring a backup on the primary. Promotion restarts both PANs.

**Deregistering** a node makes it standalone again with the last configuration it received. A deregistered PSN loses its endpoint data (restore a PAN backup on it, or make it a secondary PAN and synchronize before deregistering). You cannot deregister the primary PAN.

| Node status | Meaning |
| --- | --- |
| Connected | Registered and in sync with the primary PAN |
| Replication Stopped | Reachable on ports 443 and 12001, but replication has stopped |
| Disconnected | Unreachable and replication stopped; set after five minutes down |
| Not in Sync | Run a manual synchronization, or deregister and register the node again |

> **Exam tip.** "Registration fails with the FQDN typed correctly" points to DNS (forward or reverse lookup) or certificate trust, not to licensing or personas.

<!-- section: psn-services-node-groups | objectives: 1.1.1 -->
## Policy Service services and node groups

When the Policy Service persona is enabled, the node's General Settings offer these services:

| Service | What it enables |
| --- | --- |
| Enable Session Services | Network access, posture, guest and client provisioning; the CA and EST services can only run on a PSN with session services |
| Enable Profiling Service | The profiler; probes are then set per node on the Profiling Configuration tab |
| Enable Threat-Centric NAC Service | Authorization from threat and vulnerability adapters |
| Enable SXP Service | SXP connections from this node, on the chosen interface |
| Enable Device Admin Service | TACACS+ policy sets and results for device administration |
| Enable Passive Identity Service | Identity mapping of users authenticated by a domain controller, not by ISE |

Enabling or disabling a service restarts the application server on that node: expect a delay, and turn off PAN automatic failover first so that the delay does not trigger it.

**Node groups.** PSNs on the same high-speed LAN, or behind the same load balancer, can be placed in a **node group** (Deployment window, **Create Node Group**). Members exchange heartbeats over TCP 7800. When a member fails, a peer knows which sessions were on it and sends a **CoA** for its **URL-redirected sessions** (posture, guest, MDM), so that those endpoints authenticate again on a working PSN; some clients (VPN, IP phones, web authentication) must reconnect manually. There is no hard limit on group size, but bigger groups mean more heartbeat traffic; layer 2 adjacency is recommended, not required. A node group is also where **MAR cache distribution** is enabled (chapter 21).

Because any member can send the CoA, Cisco says every PSN of the group should be configured on the network access device (NAD) as a RADIUS server **and** as a client authorized for CoA. Without a load balancer, the group's PSNs should be the same as, or a subset of, the RADIUS servers configured on the NAD:

```text
SW1(config)# radius server ISE-PSN1
SW1(config-radius-server)# address ipv4 10.10.1.21 auth-port 1812 acct-port 1813
SW1(config-radius-server)# key R4d1us-K3y
SW1(config-radius-server)# exit
SW1(config)# radius server ISE-PSN2
SW1(config-radius-server)# address ipv4 10.10.1.22 auth-port 1812 acct-port 1813
SW1(config-radius-server)# key R4d1us-K3y
SW1(config-radius-server)# exit
SW1(config)# aaa group server radius ISE-PSNS
SW1(config-sg-radius)# server name ISE-PSN1
SW1(config-sg-radius)# server name ISE-PSN2
SW1(config-sg-radius)# exit
SW1(config)# aaa server radius dynamic-author
SW1(config-locsvr-da-radius)# client 10.10.1.21 server-key R4d1us-K3y
SW1(config-locsvr-da-radius)# client 10.10.1.22 server-key R4d1us-K3y
```

PSNs also share session data without the PAN or MnT through **Light Data Distribution** (enabled by default): the **RADIUS Session Directory** replicates the session attributes needed for CoA to every PSN, and the **Endpoint Owner Directory** records which PSN owns each MAC address.

> **Exam trap.** A node group does not load-balance anything and is not required for RADIUS redundancy: the NAD's server list or a load balancer does that. The node group exists so that a surviving PSN can clean up the URL-redirected sessions of a failed one. Symptom of a missing `client` entry for one PSN: guests whose session was on that PSN stay on the redirect after a failover, because the switch ignores its CoA.

<!-- section: pan-failover | objectives: 1.1.1 -->
## Primary PAN failure: manual promotion and automatic failover

The primary PAN is **active**; the secondary PAN is **standby**: it receives every configuration update but does nothing else. While the primary PAN is down, existing sessions keep working, but anything that writes to the configuration does not:

| Still works with the primary PAN down | Stops until a PAN is primary again |
| --- | --- |
| RADIUS authentication of existing internal users and of AD users | Profile change of an existing endpoint, new endpoints learned by profiling |
| Existing endpoints with no profile change | New sponsored or self-registered guests, guest password change, AUP |
| Existing guests with LWA, or CWA without device registration | BYOD onboarding with the internal CA, MDM onboarding |
| Posture; existing registered devices | pxGrid service |

**Manual promotion.** Log in to the secondary PAN, open **Administration > System > Deployment**, edit the node and click **Promote to Primary**. Only a node with the Administration persona can be promoted: a PSN, MnT or pxGrid node cannot. If the old primary comes back, it is demoted automatically to secondary and needs a manual synchronization.

**Automatic failover** (**Administration > System > Deployment > PAN Failover**, check **Enable PAN Auto Failover**) needs at least **three nodes**: two with the Administration persona and one **health check node**, which is a non-administration node (PSN, MnT, pxGrid or a combination). You choose a **Primary Health Check Node** and a **Secondary Health Check Node**, ideally each in the same data center as the PAN it watches; when the two PANs are in different data centers, each needs its own. A single health check node can watch both PANs in one data center, but if it goes down, no failover happens.

| Setting | Range | Effect |
| --- | --- | --- |
| Polling Interval | 30 to 300 seconds | How often the health check node checks the primary PAN |
| Number of Failure Polls before Failover | 2 to 60 | Failover period = polls x interval |
| Default timing | — | 10 minutes of failure detection, then about 10 minutes for the promotion: about 20 minutes in total |

Before promoting itself, the secondary PAN checks that the primary is really unreachable, that the request comes from a valid health check node and that it is meant for it. ISE has **no automatic fallback**: when the old primary returns, it rejoins as secondary after a manual sync. While automatic failover is enabled, CLI upgrade, backup restore, persona changes on the PANs and patch installation are blocked.

> **Exam trap.** Automatic failover with only two nodes is impossible, however the two PANs are configured: the health check node must be a third, non-administration node. And no failover setting makes the secondary MnT take over the PAN role.

<!-- section: mnt-and-pxgrid | objectives: 1.1.1 -->
## Monitoring and pxGrid nodes

**MnT nodes.** Both the primary and the secondary MnT are log collectors and receive the logs of every node; the secondary is read-only. The admin guide gives the failover rules:

- If the primary MnT is down for more than five minutes, the primary PAN reads monitoring data from the secondary MnT.
- Whether the secondary MnT also takes the **primary role** by itself is worded two ways by Cisco: the ISE 3.5 Administrator Guide says that after the primary fails the secondary "does not become the primary node" and must be promoted manually, while the ISE 3.5 Installation Guide (node types and personas) says it "automatically becomes the primary Monitoring node". Both guides agree on the documented manual role change: edit the Monitoring role (Primary or Secondary) on the primary PAN, or deregister the failed primary MnT, and the standby becomes the primary. Setting one MnT to Primary makes the other Secondary; setting one to None cancels the pair.
- **Dedicated MnT** disables every other persona and service on the node and stops configuration replication to it.
- Backup and purge repositories are configured with the CLI on both MnT nodes; they are not synchronized.

Cisco recommends not running Monitoring and Policy Service on the same node.

**pxGrid nodes.** Enable the persona in the node's General Settings (it needs an **ISE Advantage** license). pxGrid 2.0 nodes are **active/active**: use at least two for high availability, up to four in a large deployment. Clients use WebSocket and REST APIs served on **TCP 8910**. Client approval is set in **Administration > pxGrid Services > Settings**: **Automatically approve new certificate-based accounts**, or **Allow password-based account creation** (then pxGrid clients are not approved automatically). Clients re-register with the controller within 7.5 minutes; when the PAN is down, pxGrid stops handling new client activations until a PAN is primary again.

| Inter-node traffic | Port |
| --- | --- |
| Replication (HTTPS/SOAP) and data synchronization (JGroups) | TCP 443 and TCP 12001 |
| ISE messaging service (syslog over TLS between nodes) | TCP 8671 |
| Node group heartbeats | TCP 7800 |
| Profiler endpoint ownership synchronization and replication | TCP 6379 |
| pxGrid 2.0 clients | TCP 8910 |

The Performance and Scalability Guide sets a maximum of 300 ms network latency between the primary PAN and any other node.

> **Exam tip.** "Live Logs stopped after the primary MnT failed" is not fixed by promoting the secondary PAN: check that the secondary MnT exists and, if the outage lasts, change the MnT roles. "A security product cannot subscribe to session data" points to the pxGrid persona, its license or client approval.

<!-- section: key-points -->
## Key points

- Personas: Administration (max 2), Policy Service (1 or more), Monitoring (1 to 2), pxGrid (up to 4 in large deployments). Roles (standalone, primary, secondary) apply only to Administration and Monitoring.
- Build: Make Primary on one node, then Register the others by FQDN on the primary PAN; DNS forward and reverse, same version, same NTP, certificate trust. Enable Monitoring on the primary PAN at creation.
- Persona and service changes restart the node; promotion restarts both PANs; deregistered PSNs lose endpoint data.
- PSN services: Session, Profiling, TC-NAC, SXP, Device Admin, Passive Identity. Node groups (TCP 7800) let a peer CoA the URL-redirected sessions of a failed PSN; every PSN of the group should be a RADIUS server and a `dynamic-author` client on the NAD.
- PAN failover: manual Promote to Primary on the secondary PAN, or automatic with a third non-admin health check node; polling 30-300 s, 2-60 failure polls, about 20 minutes by default; no automatic fallback.
- MnT: both collect logs; the PAN reads from the secondary after five minutes. Cisco's guides disagree on automatic promotion of the secondary MnT; the documented manual change is the Monitoring role on the PAN or deregistering the failed primary. Dedicated MnT stops replication to the node.
- pxGrid: Advantage license, active/active, TCP 8910, approval in pxGrid Services > Settings.
