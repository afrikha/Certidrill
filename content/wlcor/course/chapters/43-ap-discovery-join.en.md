An access point managed by a controller leaves the box without knowing who its controller is. It must get an address, find candidate controllers, choose one, open a secure tunnel, check its software and receive its configuration. This sequence uses CAPWAP (RFC 5415). When an access point "doesn't join", first ask at which step it stopped. This chapter covers objective 4.2.1 for the Catalyst 9800 (IOS XE 17.18). Tags and certificates are in chapter 41, switch ports in chapter 32, and access point modes in chapter 44. Examples use `WLC-1`, whose wireless management interface (WMI) is 10.10.20.10.

<!-- section: sequence | objectives: 4.2.1 -->
## The sequence, step by step

CAPWAP uses two UDP ports on the controller: **5246 for control** and **5247 for data**. Control traffic is always protected by DTLS after the first exchange. Data traffic isn't encrypted by default.

| Step | What happens |
| --- | --- |
| Address | The access point gets an IP address, by DHCP or static. Without it, CAPWAP doesn't start |
| **Discovery** | It sends Discovery Requests; every controller that receives one can answer with a Discovery Response |
| **DTLS setup** | The access point and the chosen controller authenticate each other with certificates and open the encrypted control channel |
| **Join** | Join Request, then Join Response: the controller accepts or refuses the access point |
| **Image data** | The access point compares its version with the controller's; if they differ, it downloads the image, restarts and begins again at Discovery |
| **Configure** | The access point sends its state and receives its configuration, including the effect of its tags |
| **Run** | It is in service. Echo messages maintain the control channel, keepalives the data channel |

Two details explain many real cases:

- A new access point often goes through the sequence **twice**: a first time to get the image, a second time to work. A restart during the first join isn't a failure.
- The Discovery exchange is the only one before DTLS. In a packet capture, everything after the DTLS exchange on port 5246 is unreadable application data.

> **Exam trap.** If a firewall permits UDP 5246 only, the control channel can open but the data channel can't. Both ports must be open in both directions between the access points and the WMI.

<!-- section: discovery | objectives: 4.2.1 -->
## Discovery: how the access point finds candidates

The access point uses **all** the methods that it has, collects the answers, and only then chooses.

| Method | What is needed | Works across subnets? |
| --- | --- | --- |
| Broadcast to 255.255.255.255 | The access point is in the same subnet as the WMI | No |
| DHCP **option 43** (IPv4) | The address of the WMI in the DHCP scope of the access points | Yes |
| DHCP **option 52** (IPv6) | The same thing for IPv6 | Yes |
| **DNS** | The name `CISCO-CAPWAP-CONTROLLER` in the domain that DHCP gives, resolved to the WMI address | Yes |
| Static | Address entered on the access point | Yes |
| Memory | Controllers of the mobility group learned during an earlier join | Yes |

**Option 43 format.** The value is a sequence of type, length and value:

- type `f1`;
- length = 4 × the number of controllers, in hexadecimal;
- the WMI addresses, in hexadecimal.

For one controller at 10.10.20.10: 10 = `0a`, 10 = `0a`, 20 = `14`, 10 = `0a`. The value is `f104` followed by `0a0a140a`. For two controllers, 10.10.20.10 and 10.10.20.11, the length becomes 8:

```text
SW1(config)# ip dhcp pool AP-VLAN30
SW1(dhcp-config)# network 10.10.30.0 255.255.255.0
SW1(dhcp-config)# default-router 10.10.30.1
SW1(dhcp-config)# dns-server 10.10.50.5
SW1(dhcp-config)# domain-name example.com
SW1(dhcp-config)# option 43 hex f108.0a0a.140a.0a0a.140b
```

The internal DHCP server of the 9800 doesn't support option 43. With it, use DNS, a broadcast in the subnet of the WMI, or a static entry.

DHCP **option 60** goes the other way: the access point announces its type with it, so a server can send option 43 only to access points. It is optional.

**DNS** needs three things: a DNS server and a domain name in the DHCP lease, and a record for `cisco-capwap-controller` in this domain. If the lease contains no domain name, the access point can't build the full name.

A static address for the controller is entered on the console of the access point:

```text
AP1# capwap ap primary-base WLC-1 10.10.20.10
```

> **Exam trap.** Access points join in the building where the controller is, and not in a branch. Broadcast doesn't cross a router. The branch needs option 43, DNS or a static entry. The address must be the one of the **WMI**, not of the service port or a client VLAN.

<!-- section: selection | objectives: 4.2.1 -->
## Selection: which controller wins

When several controllers answer, the access point follows this order:

1. its **primary** controller;
2. its **secondary**;
3. its **tertiary**;
4. if none of them is configured, the controller that answers with the **most available capacity** for access points.

So option 43 supplies **candidates**, not a preference. If it contains two controllers, their order in the string isn't a priority.

```text
WLC-1# ap name AP1 controller primary WLC-1 10.10.20.10
WLC-1# ap name AP1 controller secondary WLC-2 10.10.20.11
```

The name must be the exact name of the controller. *AP priming profiles* apply the same settings to a group of access points selected by a filter. They work only with `priming-override`, which is disabled by default.

**Backup controllers of the join profile** are a different setting. They come after the three controllers of the access point: primary, secondary, tertiary, primary backup, secondary backup. They serve during a failure and don't replace the values configured on the access point.

**AP fallback**, enabled by default, makes the access point return to its **primary** controller when it is available again. The return can interrupt its clients, so some administrators prefer to disable it and move the access points at night.

> **Exam trap.** After maintenance, all access points of a site are on `WLC-2`, although `WLC-1` works again. Either fallback is disabled, or the access points have no primary controller. In the second case, nothing tells them that `WLC-1` is the right one.

**Failover priority** decides which access points are accepted first when the controller hasn't enough capacity for all. It goes from 1, the default and the lowest, to 4. It doesn't choose the controller.

<!-- section: nat | objectives: 4.2.1 -->
## Access points on the other side of NAT

A teleworker's access point reaches the controller through the internet. The WMI has a private address, and the firewall translates a public address to it, one to one. The Discovery Response must therefore contain the **public** address, otherwise the access point tries to open DTLS to an address that it can't reach.

```text
WLC-1(config)# wireless management interface vlan 20
WLC-1(config-mgmt-interface)# public-ip 203.0.113.10
WLC-1(config-mgmt-interface)# exit
WLC-1(config)# ap profile TELEWORK-JOIN
WLC-1(config-ap-profile)# no capwap-discovery private
```

By default, with `public-ip` configured, the controller announces **both** addresses. The join profile limits the answer: `no capwap-discovery private` leaves only the public address, and `no capwap-discovery public` only the private one. Internal and external access points therefore need **separate join profiles**.

<!-- section: country-global | objectives: 4.2.1 -->
## Country and global-use access points

The country affects access points in three ways, depending on their generation.

| Access point | Without a suitable country on the controller |
| --- | --- |
| Fixed regulatory domain (`-A`, `-B`, `-E`) | It joins only if at least one country of its domain is in the controller's list |
| `-ROW` domain | It joins, but the 5 GHz radio stays off and 2.4 GHz works with reduced power, until the join profile gives a valid country |
| Global use (CW917x) | It has no factory country; until it learns one, its radios stay down |

For a `-ROW` access point, the country of the join profile must **also** be in the controller's list; otherwise it is ignored.

A **global-use** access point learns its country from satellite positioning (GNSS), from a neighbour that already has one, from the dashboard, or from a *regulatory activation file* loaded on the controller. You can't type it by hand on the controller, but the AP join profile must contain the same country; otherwise, the radios may stay down. In `show ap summary`, an unresolved country appears as `-UN`.

The same access points can work with the cloud or a controller, and this changes the first start:

1. A fast check first: DHCP option 43 with the type **`f3`**, or the DNS name `cisco-automigrate`. With it, the access point goes to the controller without waiting for the cloud.
2. Then the Meraki cloud, for several minutes. If the access point has been claimed in a network, it stays in Meraki mode, provided that it has internet access and that nothing in its VLAN, DHCP or DNS leads it to a controller (chapter 42).
3. Then the normal search: option 43 with type `f1`, `cisco-capwap-controller`, broadcast.

By default, the controller doesn't answer the **broadcast** of such an access point for its first migration. `capwap-discovery onboarding all` in the AP join profile permits it.

> **Exam tip.** A new CW917x on a network with option 43 type `f1` "does nothing" for several minutes, then joins. This is the wait for the cloud, not a fault.

<!-- section: failures | objectives: 4.2.1 -->
## When the access point doesn't join

On the controller:

| Command | Use |
| --- | --- |
| `show ap summary` | Access points that have joined, with their country |
| `show wireless stats ap discovery` | Has a Discovery Request arrived at all? |
| `show wireless stats ap join summary` | Status, last failure phase and last disconnect reason for each access point |
| `show wireless stats ap history` | Joins and disconnections over time |
| `show ap uptime` | Time since the start, and since the last join. Long and short: CAPWAP was lost, without a restart |
| `show wireless management trustpoint` | Certificate of the controller |

On the access point: `debug capwap client events` and `debug dtls client error`. In an SSH session, add `terminal monitor`, or no message appears. For a detailed trace, use a radioactive trace with the MAC address of the access point (chapter 63).

If access points on different switches disconnect at the same moment, check whether the same internal process (WNCD) of the controller serves them, with `show wireless loadbalance ap affinity`, then the CPU load of this process.

The last phase leads to the cause:

| Evidence | Look at |
| --- | --- |
| No address on the access point | VLAN of the switch port, native VLAN of a trunk, DHCP scope |
| An address, but no discovery seen on the controller | Option 43 value, DNS name and domain, route, UDP 5246 |
| Discovery is answered, DTLS fails | Trustpoint, expired certificate; public or private address in the answer |
| Failure in Join, reason *AP Auth Failure* | List of authorized access points |
| Image download again and again | Interrupted transfer, free space on the access point, expired certificate |
| Joined, but radios down | Country |
| Joined, but no SSID | Tags (chapter 41), not the join process |

**Certificates and time.** An access point with an expired certificate is refused, and the controller logs `%PKI-3-CERTIFICATE_INVALID_EXPIRED`. Cisco documents a trustpool policy for this case: `match certificate`, the name of a certificate map, and `allow expired-certificate`. The controller's date must be right before access points join: check it with `show clock`.

**The controller's certificate has changed.** If the management trustpoint is a certificate of the company's CA (LSC), access points with a manufacturer certificate (MIC) are refused by default; `ap auth-list ap-cert-policy allow-mic-ap` lets them join. On an appliance, `no wireless management trustpoint` returns to the manufacturer certificate.

**Authorization list.** The controller can accept only known access points, by Ethernet MAC address, locally or through RADIUS:

```text
WLC-1(config)# aaa new-model
WLC-1(config)# aaa authorization credential-download AP-AUTH local
WLC-1(config)# ap auth-list authorize-mac
WLC-1(config)# ap auth-list method-list AP-AUTH
WLC-1(config)# username f866f2677dfb mac
```

On the command line, write the address without separators. Later releases may accept other formats, but this one always works. When the list is enabled, access points that have already joined stay connected, and an unknown one is refused the next time that it tries to join.

**Concrete case.** A branch receives five access points. They have addresses in 10.10.30.0/24, and `show wireless stats ap discovery` on `WLC-1` shows nothing from them. The DHCP scope contains `f104.0a0a.0a14`. Decoded, this is 10.10.10.20, not 10.10.20.10: the last two bytes are reversed. The access points send their requests to a wrong address.

> **Exam trap.** Don't fix a later step than the one that fails. A country, a tag or an image can't explain an access point whose Discovery Request never arrived.

<!-- section: key-points -->
## Key points

- Order: address, Discovery, DTLS, Join, Image, Configure, Run. A different version means a download, a restart and a new Discovery.
- UDP 5246 = control, UDP 5247 = data; both are needed.
- Broadcast works only in the WMI's subnet. Elsewhere: option 43 (`f1`, 4 × controllers, WMI addresses), option 52 for IPv6, DNS `CISCO-CAPWAP-CONTROLLER`, or static.
- Selection: primary, secondary, tertiary, then the most available capacity. Backups of the join profile come later.
- NAT: `public-ip` on the WMI, and separate join profiles for internal and external access points.
- Global-use access points try the cloud before a controller, except with option 43 type `f3` or `cisco-automigrate`.
- Find the last successful step, then look only at what the next step needs.
