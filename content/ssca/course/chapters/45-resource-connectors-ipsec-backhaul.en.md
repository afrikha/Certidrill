Private applications run in data centers and in virtual networks at cloud providers. Before a user or a branch can reach them through Cisco Secure Access, the service needs a path to the workload. There are two: a **resource connector**, a small virtual machine that calls out to Secure Access, and an **IPsec backhaul**, a tunnel between your router or firewall and Secure Access. This chapter configures both. Questions describe a site, its traffic and its constraints, then ask which path to build, which parameter is wrong, or why packets do not come back.

<!-- section: choose-path | objectives: 4.5.1 -->
## Connector or tunnel

| Criterion | **Resource connector group** | **Network tunnel group** |
| --- | --- | --- |
| Traffic | Zero trust access from users to private resources, only | Zero trust access, remote access VPN, branch to private resources, branch to branch, internet |
| On your side | Virtual machine or container next to the workload | Device that starts IPsec IKEv2 tunnels |
| Firewall | Outbound connections only | IKEv2 and ESP in UDP (NAT traversal, port 4500) |
| Routing | Usually nothing to add | Static routes or BGP, in both directions |
| Exposure | Only the private resources assigned to the group | The networks that you route |
| Overlapping addresses | Supported when the resource is defined **and** accessed by its FQDN | Needs address translation in the tunnel group |
| More capacity | Add connectors | Add tunnels (ECMP) or use policy-based routing |

**Both at once.** If a connector group and a tunnel can both reach the same private resource:

- Zero trust traffic uses the connector.
- If **all** connectors of the group are unreachable, the tunnel carries the traffic.
- If the group is reachable but the request fails, there is **no** fallback to the tunnel, and the connection fails.

> **Exam trap.** VPN users never go through a resource connector. If a stem mentions remote access VPN, branch users or internet traffic, the site needs a tunnel, even if it already has connectors.

<!-- section: connector-group-design | objectives: 4.5.1 -->
## Designing connector groups

Connectors belong to a **connector group**, and private resources are assigned to the group. Design rules:

- Create one group per data center, virtual network or security zone. Do not stretch a group over several sites. Overlapping sites therefore each have their own group, with resources opened by FQDN.
- All connectors of a group run in the same type of environment (AWS, Azure, VMware or Docker), with the same instance type, so that the load is balanced correctly.
- **Every** connector must reach **every** resource assigned to its group.
- Choose the Secure Access **region** closest to the resources. It cannot be changed later: create another group instead.

**Redundancy** has two levels:

| Failure to survive | Design |
| --- | --- |
| One connector, or its upgrade | At least **two connectors** in the group |
| A site or a region | Several **groups** associated with the same resources, each in its own region; Secure Access uses the nearest region that has a group for the resource |

**Capacity.** Enter the expected throughput when you create the group, and Secure Access recommends a number of connectors, with one extra for redundancy. A connector carries about 500 Mbps with DTLS and 250 Mbps with TLS.

<!-- section: connector-deploy | objectives: 4.5.1 -->
## Deploying connectors

1. **Open the firewall, outbound only.** UDP 443 (DTLS) and TCP 443 (TLS) to the Secure Access region, and TCP 443 to the management services. No inbound rule is required.
2. **Create the group**: name, region, environment, throughput. Optionally, give **alternate DNS servers** for some domains if the connectors must not use their default server for them. Wildcards and `.local` names are not supported there.
3. **Copy the provisioning key.** It is valid for **14 days** and serves only to register new connectors. When it expires, deployed connectors continue to work.
4. **Deploy the instances** from the official image: marketplace image in AWS and Azure, template in VMware, container on a dedicated Linux host. Supply the key at deployment. Never clone an instance. Avoid snapshots, which may contain an old certificate.
5. **Confirm** each connector in Secure Access. It cannot be used before. Check its origin IP address first, to be sure that it is yours.
6. **Assign the private resources** to the group, then test with an enrolled device.

A connector has one network interface and uses IPv4 only.

**Updates.** Secure Access updates the connector software automatically, one connector at a time, and you can define upgrade windows. It never updates the operating system of the virtual machine: deploy a connector from the latest image and delete the old one. The certificate is renewed automatically, but a connector that is shut down during the two weeks before the expiry must be replaced.

**DTLS and TLS from the same address.** The two connections must leave with the same source IP address. If UDP 443 is blocked, or if the address translation gives them different addresses, the connector falls back to TLS and throughput drops sharply. In AWS, enable **Auto-Assign Public IP** on the instance for this reason.

**Removing a connector:**

| Action | Effect |
| --- | --- |
| **Disable** | No more traffic through this connector; reversible; updates continue |
| **Revoke** | For a suspected compromise: the connector can no longer connect, and the provisioning key of the group is replaced |
| **Delete** | Removes the connector from Secure Access |

Neither **Revoke** nor **Delete** removes the virtual machine: delete it yourself.

> **Exam trap.** A connector that was deployed three weeks ago does not stop because its key expired. The key matters only for the **next** deployment: regenerate it.

<!-- section: tunnel-group | objectives: 4.5.1 -->
## Building a network tunnel group

A **network tunnel group** gives you two **hubs**, primary and secondary, in Secure Access data centers. Your device opens at least one tunnel to each.

1. **General settings**: name, **region**, **device type**.
2. **Tunnel ID and passphrase**: the ID is an email-like name or an IP address, depending on the device type. The passphrase is the pre-shared key: 16 to 64 characters, with uppercase, lowercase and digits, without special characters.
3. **Routing**: address translation, static routes or BGP (next section).
4. **Data for tunnel setup**: IDs and IP addresses of the two hubs. Save them now, because the passphrase is displayed **only once**.

Parameters to match on your device:

| Parameter | Value |
| --- | --- |
| Key exchange | **IKEv2** only |
| Authentication | Pre-shared key |
| Encryption | AES-256 GCM recommended; AES-128 GCM and AES CBC accepted |
| Integrity, with CBC | SHA-256 recommended; SHA-1 accepted |
| Diffie-Hellman group | 19 or 20 recommended; 14 and 15 accepted |
| Transport | ESP in UDP, port 4500 |
| Child security associations | **One** per tunnel |
| Inner packet size | 1,390 bytes maximum; TCP MSS limited to 1,350 |
| Throughput | 1 Gbps per tunnel |

Cisco's device examples use a **route-based** tunnel: a tunnel interface, and routes that decide what enters it. With a single child security association, the device cannot negotiate one per pair of subnets.

> **Exam trap.** The tunnel is up and small packets pass, but large transfers stall. Do not touch the encryption. Check the size of the inner packets and the MSS on the tunnel interface. Do not reduce the MTU of the physical interface.

<!-- section: tunnel-routing | objectives: 4.5.1 -->
## Routing and the return path

A tunnel that is up does not prove that both sides know the routes.

| Option | Use it when | Restrictions |
| --- | --- | --- |
| **Static routing** | Few, stable networks | You list the site's prefixes in the tunnel group; no default route |
| **Dynamic routing (BGP)** | Many networks, several tunnels, automatic failover | Different AS numbers on each side: Secure Access uses 32644 by default, or 64512 in organizations created before November 2025; do not advertise a default route to Secure Access |
| **NAT** | The site's addresses overlap with another network | Replaces static and BGP routing; without destination mappings, outbound traffic only; no ECMP for **private access** |

With NAT mappings, the direction decides which address you write in private resources and rules: the **translated** CIDR for Secure Access → Site, the **original** CIDR for Site → Secure Access.

**From Secure Access to the site.** Declare the site's networks, as static routes or with BGP. If its sources use addresses outside the private ranges (RFC 1918), add them too as client-reachable prefixes: the return traffic to them is not routed by default.

**From the site to Secure Access.** The workload answers to addresses that belong to Secure Access. The site must send these ranges into the tunnel, and its firewall must not block them:

- `100.64.0.0/10`, used by zero trust access and other internal functions;
- the **IP pools** of remote access VPN users;
- the **system IP pool**, the source of RADIUS requests (chapter 47).

With static routing, you write these routes. With BGP, Secure Access advertises them:

- A VPN pool is advertised in parts of /22 at most, and each part only when a data center uses it.
- **Summary subnets** replace many routes with one; an override keeps the details for a chosen tunnel group.
- Secure Access accepts 10,000 routes per BGP peer. Beyond, it resets the session: aggregate your prefixes.
- AWS Site-to-Site VPN requires BGP. For Azure, enter private RFC 1918 addresses as BGP peers in the tunnel group.

```text
Data center router, static routing
Prefix           Next hop         Purpose
0.0.0.0/0        Internet edge    Default
100.64.0.0/10    Tunnel1          Zero trust access
10.200.0.0/16    (no route)       VPN user pool
```

Zero trust users reach the application, VPN users do not. Their packets arrive, but the answers follow the default route to the internet edge. The correction is a route for the VPN pool toward the tunnel, not a new access rule.

> **Exam trap.** "It works for one type of user and not for another, on the same server and the same tunnel" points to the return route. Compare the source ranges.

<!-- section: tunnel-redundancy | objectives: 4.5.1 -->
## Redundancy, detection and capacity

**Two hubs.** Traffic uses the primary data center and moves to the secondary if it fails. Your device must have tunnels to both, reconnect automatically and detect the failure (DPD, IP SLA or BGP).

| Event | Time to switch |
| --- | --- |
| The tunnel or the BGP session is closed cleanly | Immediate |
| Silent failure | The shorter of the DPD timeout of Secure Access (156 seconds at most, fixed) and the BGP hold timer (90 seconds by default). You can shorten only the second |

A device that detects a failure should close the tunnel: the other side then does not wait.

**Choosing the path with BGP.** Secure Access makes the AS path longer on the secondary tunnels, so your routers prefer the primary. In the other direction, two routers in **active/active** advertise the same AS path length. In **active/standby**, the standby router advertises a longer path (AS path prepending).

**More than 1 Gbps.** Several tunnels of the same group share the load with **ECMP**: up to 10 per hub. Each needs its own combination of source IP address and UDP source port. ECMP does not work across two groups, nor for private access in a group that uses NAT. Build as many secondary tunnels as primary ones, otherwise the backup has less capacity.

**One prefix, one group.** Do not advertise the same prefix from two tunnel groups. This design needs a specific function, **multi-region backhaul**, which Cisco support enables and which requires BGP.

<!-- section: troubleshooting | objectives: 4.5.1 -->
## Reading the status

| Object and status | Meaning |
| --- | --- |
| Tunnel group **Unestablished** | Created, never deployed |
| Tunnel group **Inactive** | Deployed, but no traffic received yet |
| Tunnel **Active**, group **Connected** | Secure Access receives traffic; no hub is down |
| Tunnel group **Warning** | One hub has no active tunnel: traffic passes, redundancy is lost |
| Tunnel group **Disconnected** | No active tunnel on either hub |
| Connector **Expired** | Its certificate was not renewed: deploy a new one, delete the old one |
| Connector group **Overloaded** | Average CPU load above 70 %: add connectors |
| Connector group **Unestablished** | It still lacks a connector or a private resource |

| Symptom | Check |
| --- | --- |
| Connector throughput is half of what was expected | DTLS: UDP 443 open, same origin address as TLS |
| Users cannot reach one resource, others work | Resource assigned to the group; route and firewall between **each** connector and the resource. The reachability test needs one FQDN or IP address, TCP and one port |
| The tunnel is never established | IKEv2, tunnel ID of the right hub, passphrase |
| The tunnel is up, no answer from the servers | Return routes: `100.64.0.0/10`, VPN pools |

If the path is healthy, look at the private access rules (chapter 34).

<!-- section: key-points -->
## Key points

- Connectors: zero trust access only, outbound only, little routing. Tunnels: every kind of traffic, with routing on both sides.
- With both, the connector is preferred. The tunnel takes over only if all connectors of the group are unreachable.
- One group per site, at least two connectors, one region that cannot change; several groups on the same resources for regional redundancy.
- Provisioning key: 14 days, for new connectors only. Confirm each connector. Revoke a compromised one.
- Tunnels: IKEv2, pre-shared key, AES-GCM, one child security association, 1,390-byte inner packets, 1 Gbps each, two hubs.
- Route `100.64.0.0/10` and the VPN pools back into the tunnel; no default route toward Secure Access.
- NAT in the tunnel group solves overlapping addresses, but replaces static and BGP routing, and excludes ECMP for private access.
- **Warning** means that traffic passes without redundancy.
