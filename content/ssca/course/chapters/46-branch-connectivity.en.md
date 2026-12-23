A branch office needs the internet, SaaS applications and private applications in other sites. Connecting it to Cisco Secure Access puts all of this under one access policy, without a client on every device: printers, cameras and guests are covered too. Chapter 45 explains the network tunnel group, its parameters and its return routes. This chapter stays on the branch side: which device builds the tunnel, how it **selects** the traffic to send, and how Secure Access recognizes the users behind it. Questions describe a branch and its equipment, then ask for the method, the missing step or the cause of a symptom.

<!-- section: branch-steps | objectives: 4.5.2 -->
## What a branch connection needs

Whatever the device, five elements must exist:

1. A **network tunnel group** in the Secure Access region closest to the branch, created by hand or by an integration.
2. **Tunnels** from the branch device to the primary and the secondary hub.
3. **Traffic selection**: a route or a policy that sends the chosen traffic into the tunnel.
4. **Access rules** for this traffic: internet access rules, private access rules, or both.
5. A way to **identify** the source: the tunnel group, the internal network or the user.

An active tunnel proves only the first two. If Secure Access shows no event for the branch, look at the third.

| Branch equipment | Method | What automates it |
| --- | --- | --- |
| Catalyst SD-WAN routers | Automatic tunnels, configured in SD-WAN Manager | API credentials of Secure Access |
| Meraki MX or Z in SD-WAN | Site enrollment, over Auto VPN | The integration of the Meraki dashboard with Secure Access |
| IOS XE router without SD-WAN | IKEv2 tunnel interfaces | Nothing: manual configuration |
| Secure Firewall Threat Defense | Route-based VPN with a primary and a backup tunnel interface | Nothing: manual configuration |
| Another device with IKEv2 | Manual IPsec tunnel | Nothing |

<!-- section: ios-xe-branch | objectives: 4.5.2 -->
## A branch router with IOS XE

The extract shows the tunnel to the primary hub. The router repeats the peer, the two profiles and the tunnel interface for the secondary hub.

```text
crypto ikev2 proposal sse-prop
 encryption aes-gcm-256
 prf sha256
 group 19 20
crypto ikev2 policy sse
 match address local 198.51.100.2
 proposal sse-prop
crypto ikev2 keyring sse-kr
 peer sse
  address 203.0.113.10
  pre-shared-key <passphrase>
crypto ikev2 profile sse-ikev2-1
 match identity remote address 203.0.113.10
 identity local email <primary tunnel ID>
 authentication remote pre-share
 authentication local pre-share
 keyring local sse-kr
```

```text
crypto ipsec transform-set sse-ts esp-gcm 256
 mode tunnel
crypto ipsec profile sse-ipsec-1
 set transform-set sse-ts
 set ikev2-profile sse-ikev2-1
interface Tunnel1
 ip unnumbered GigabitEthernet0/0/0
 ip tcp adjust-mss 1350
 tunnel source GigabitEthernet0/0/0
 tunnel mode ipsec ipv4
 tunnel destination 203.0.113.10
 tunnel protection ipsec profile sse-ipsec-1
```

What to check when you read such a configuration:

- `identity local email` carries the **tunnel ID** given by Secure Access, and `pre-shared-key` its passphrase. The keyring, the profile and the `tunnel destination` name the address of the same hub.
- `ip tcp adjust-mss 1350` keeps the packets within the limit of the tunnel.
- If the branch device is behind a NAT device, use an email identity. For Threat Defense, it is the only possible one in this case.
- The tunnel interface has **no NAT**: the traffic sent to Secure Access must keep its internal source addresses.

Policy-based routing then selects the traffic:

```text
ip access-list extended traffic-to-sse
 deny   ip 10.20.0.0 0.0.255.255 10.20.0.0 0.0.255.255
 permit ip 10.20.10.0 0.0.0.255 any
route-map sse-route-map permit 10
 match ip address traffic-to-sse
 set interface Tunnel1
interface GigabitEthernet0/0/1
 ip policy route-map sse-route-map
```

The route map belongs on the **LAN** interface, where the users' traffic enters. The `deny` line does not drop anything: this traffic, local to the branch, follows the normal routing table. `show crypto session detail` must show the session as **UP-ACTIVE**.

> **Exam trap.** The session is UP-ACTIVE and users still browse with the public address of the branch. The tunnel is fine; nothing sends traffic into it. Look for a missing `ip policy route-map`, a route map on the WAN interface, or an access list that does not match the users.

<!-- section: catalyst-sdwan-branch | objectives: 4.5.2 -->
## Catalyst SD-WAN: automatic tunnels

SD-WAN Manager talks to Secure Access through its API and creates the tunnels for you. The router itself never calls the API. This automation serves branch traffic to the internet.

**Prerequisites**

- An API key with **write** access: organization ID, key and secret, entered in the cloud provider credentials of SD-WAN Manager.
- **DNS** in the transport VPN (VPN 0) and domain lookup enabled on the router.
- **NAT** on the internet interface, and a network tunnel group that uses NAT.

**Configuration**, in a policy group for the secure service edge:

1. Choose the **tracker**. It sends probes through the tunnel and measures reachability and latency, so that a tunnel that is up but useless is not kept. A default tracker checks the connection to the secure service edge; add your own to test a specific service.
2. Add the **tunnels**: up to 8 active and 8 backup. **Auto** selects the nearest region.
3. Define the **high availability** pairs, active and backup.
4. Deploy, then **redirect** the traffic, with one of two methods:

| Method | How | Choose it when |
| --- | --- | --- |
| **Service route** | In the service VPN, a prefix whose service is **SSE** | Everything toward a prefix, for example `0.0.0.0/0`, goes to Secure Access |
| **Traffic policy** | A rule with match criteria, action **Accept** and **Secure Service Edge** | Only some traffic goes there, for example by protocol or source |

In the traffic policy, the option **Fail Back to Routing** decides what happens if the tunnel is unavailable. With it, traffic follows the ordinary routing table, so users keep the internet but may lose the inspection of Secure Access.

`show sse all` on the router gives the state of the tunnels, `show endpoint-tracker` the result of the probes.

> **Exam trap.** If the requirement says that uninspected traffic must **never** leave the branch, do not select the fallback. If it says that the branch must stay online first, select it. The stem decides between security and availability.

<!-- section: meraki-branch | objectives: 4.5.2 -->
## Meraki: enrolled sites or an IPsec peer

**Site enrollment.** In the Meraki dashboard, you select the sites and give each a Secure Access **region**. Auto VPN builds the tunnels to two cloud hubs, primary and secondary, and routes are exchanged with BGP. The sites appear in Secure Access as network tunnel groups; you only write the access rules.

| Site type | Route received | Consequence |
| --- | --- | --- |
| **Spoke** | A default route to the primary cloud hub, and specific routes | Internet traffic goes to Secure Access |
| **Hub** | All known prefixes, **without** the default route | Internet traffic exits locally, until you enable the default route for this hub |

Other points for the exam:

- Only the subnets enabled for **VPN mode** are advertised to Secure Access.
- The subnets of all sites must be **unique**.
- Do not enable the IPv4 default route toward an MX hub in the settings of a spoke: it carries internet traffic to that hub and defeats the cloud default route. An MX hub as **exit hub** is not supported with this integration.
- Traffic between two MX **hubs** stays on their Auto VPN mesh: control it with the MX firewall, not with the access rules.

**IPsec VPN peer.** Without the integration, the MX can connect to a tunnel group like any IKEv2 device: public address of the hub, tunnel ID as local ID, passphrase, and `0.0.0.0/0` as route. Meraki's guide sets the tunnel group to NAT, outbound only. This serves access **from** the branch to the internet, not connections toward the branch. The peer can **fail over directly to the internet** when both tunnels are down. ECMP is not supported.

> **Exam trap.** A new hub is enrolled, private applications work, and Activity Search shows no web traffic from it. This is the normal behavior of a hub: enable its default route to Secure Access.

<!-- section: traffic-selection | objectives: 4.5.2 -->
## What to send into the tunnel

| Requirement | Selection at the branch |
| --- | --- |
| Inspect all internet traffic of the branch | Default route or policy for the user networks into the tunnel |
| Send trusted SaaS directly, the rest to Secure Access | More specific rule for the SaaS traffic to the WAN; default into the tunnel |
| Reach only private applications through Secure Access | Routes for these applications only; internet stays local |
| Let remote users reach servers in the branch | Networks declared in the tunnel group, return routes for `100.64.0.0/10` and the VPN pools (chapter 45) |

With BGP, Secure Access advertises all known routes to every tunnel group and accepts all prefixes by default. **BGP route filters** per tunnel group limit both directions, for example for a partner. **Equal to** matches the prefix alone, **Less than** also the smaller ones inside it.

Two rules apply to all four requirements. The device must reach the addresses of the Secure Access hubs **outside** the tunnel, through the WAN. And what the branch sends directly to the internet is not protected by Secure Access: it needs rules on the branch device (chapter 34).

On Threat Defense, Cisco's example for private access uses policy-based routing: the access list matches the protected network as source, and the zero trust range and the VPN pool as destinations. Only the answers to Secure Access users enter the tunnel; the rest of the site does not change.

<!-- section: branch-identity-rules | objectives: 4.5.2 -->
## Identity and rules for branch traffic

By default, Secure Access knows the tunnel, not the person. Choose the most precise source that the requirement needs:

| Source in the rule | What it represents | What you need |
| --- | --- | --- |
| **Network tunnel group** | The whole branch | Nothing more |
| **Internal network** | A subnet, for example the guest or printer network, in **internet access rules** | An internal network object associated with the tunnel group; private addresses visible, without NAT |
| **User or group** | A person | Users provisioned and authenticated by SAML for web traffic (chapter 42) |

**Recognizing the user after sign-in.** The web gateway needs a way to connect each request to the authenticated user:

| Method | Use it when |
| --- | --- |
| **IP surrogate** | The user's private address is visible to Secure Access and belongs to one person: tunnel **without** NAT |
| **Cookie surrogate** | The address is hidden by NAT or shared by several users |

IP surrogates require HTTPS inspection, and browsers that keep their cookies. For a network of shared virtual desktops, define an internal network, then add it to the **Internal Network bypass** option: it then uses cookies.

**Private applications.** When you add a private resource, branch connections to it are possible, but a private access rule must still allow them, with the tunnel group, a branch address or a user as source. The sources of private access rules do not include internal network objects: enter the subnet as a CIDR block. Add an IPS profile to the rule. **Endpoint posture is not evaluated** for traffic from a branch, even for a known user.

> **Exam trap.** "Only laptops with an encrypted disk may open this application, also from the branch." A rule for the tunnel group cannot check the disk. Use zero trust access on the device, in the office as at home.

<!-- section: troubleshooting | objectives: 4.5.2 -->
## Troubleshooting a branch

| Symptom | Likely cause |
| --- | --- |
| Tunnel group **Disconnected** | IKEv2 settings, tunnel ID or passphrase, UDP blocked by the provider |
| Tunnel group **Warning** | The tunnel to one hub is missing: no redundancy |
| Tunnel up, no event from the branch | Traffic selection |
| SD-WAN tunnels never created | API credentials without write access, no DNS in VPN 0 |
| Events show the branch, not the user | No SAML authentication for this network |
| Users of one VLAN have no answer | VLAN not advertised, or not in the routes of the tunnel group |
| All users of a virtual desktop server appear as one person | IP surrogate on a shared address |

<!-- section: key-points -->
## Key points

- A branch needs tunnels to two hubs, traffic selection, rules and an identity. An active tunnel alone protects nothing.
- IOS XE: IKEv2 profile with the tunnel ID as email identity, tunnel interface without NAT, MSS 1,350, policy-based routing on the LAN interface.
- Catalyst SD-WAN: API credentials, DNS, tracker, then a service route (by prefix) or a traffic policy (by criteria). The fallback to routing favors availability over inspection.
- Meraki: enrolled spokes receive a default route to the cloud hub; hubs do not until you enable it. An exit hub is not supported.
- Direct internet traffic from the branch escapes Secure Access.
- Internet access rule sources go from the tunnel group to the internal network to the user; a private access rule takes the CIDR block instead of the internal network. IP surrogates need visible, unshared addresses.
- Posture is not evaluated for branch traffic.
