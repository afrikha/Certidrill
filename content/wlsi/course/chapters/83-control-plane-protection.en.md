A controller that forwards client traffic perfectly can still be lost: an attacker reaches its login page, or a flood of small packets occupies its processor. This chapter covers objective 8.3.1, protecting the control and management planes of a Catalyst 9800 (IOS XE 17.18): which filter protects which entry point, how to restrict SSH and the web interface without breaking access points or guests, and what limits the traffic that reaches the CPU. Chapter 81 decides **who** may log in; this chapter decides **from where**, and **how much**.

<!-- section: planes | objectives: 8.3.1 -->
## What "control plane ACL" means on this controller

| Plane | Examples on the controller | Protected by |
| --- | --- | --- |
| **Data** | Client traffic that crosses the controller | Client ACLs (chapters 15 and 66) |
| **Management** | SSH, web interface, SNMP, NETCONF | Access classes, ACLs on interfaces |
| **Control** | Access points joining, client onboarding, ARP, DHCP | Policers, admission control, client exclusion |

Traffic from the data plane to the CPU is **punted**. Everything that is addressed to the controller, or that it must process itself, competes for the same CPU.

The exam topic says "Control Plane ACLs". Older AireOS controllers had one object for this, the **CPU ACL**. The configuration guide of the Catalyst 9800 has no feature with this name. You combine several IOS XE filters, each at its own place:

| Filter | Checks | Where |
| --- | --- | --- |
| `access-class` | Source of SSH and Telnet sessions | VTY lines |
| `ip http access-class` | Source of HTTP and HTTPS requests | Web server |
| `netconf-yang ssh ipv4 access-list` | Source of NETCONF sessions | NETCONF service |
| ACL on an SNMP community | Source of SNMP requests | SNMP |
| `ip access-group` | Any packet, by addresses and ports | Interface |

> **Exam trap.** A **punt ACL** or redirect ACL doesn't protect the CPU. It does the opposite: it *selects* the traffic to send to the CPU, for example to redirect a guest to a portal (chapter 62). Its `permit` lines increase the work of the control plane.

<!-- section: vty | objectives: 8.3.1 -->
## Restricting SSH: the VTY lines

The administrators of a hospital work in 10.10.60.0/24.

```text
WLC-1(config)# access-list 10 permit 10.10.60.0 0.0.0.255
WLC-1(config)# line vty 0 50
WLC-1(config-line)# transport input ssh
WLC-1(config-line)# access-class 10 in vrf-also
```

- The list checks the **source** address, so a standard ACL is enough. It ends with an implicit deny. It can be numbered or named.
- Apply it to **all** VTY lines. The best practices guide asks for lines up to 50 instead of the default 15, because the web interface uses them too. A list on `line vty 0 4` alone leaves the other lines open.
- **`vrf-also`** concerns the service port. On physical controllers, this port is in the VRF `Mgmt-intf`. When an access class is present without this keyword, IOS XE accepts only sessions that arrive through the global routing table.

> **Exam trap.** After `access-class 10 in`, administrators still reach the wireless management interface by SSH, but the service port answers "Connection refused". Their addresses are permitted by list 10. The missing word is `vrf-also`, not a line in the ACL.

<!-- section: http | objectives: 8.3.1 -->
## Restricting the web interface

The web server has its own list. The one on the VTY lines doesn't replace it.

```text
WLC-1(config)# ip access-list standard WEB-ADMIN
WLC-1(config-std-nacl)# permit 10.10.60.0 0.0.0.255
WLC-1(config-std-nacl)# permit 10.10.30.0 0.0.0.255
WLC-1(config-std-nacl)# exit
WLC-1(config)# ip http access-class ipv4 WEB-ADMIN
WLC-1(config)# no ip http server
WLC-1(config)# ip http secure-server
```

The list applies to the HTTP **and** HTTPS service, not to an interface. IPv6 needs a second list, with `ip http access-class ipv6`. Two groups of devices raise questions:

| Device | In the list? | Why |
| --- | --- | --- |
| Guests who use web authentication | **No** | Cisco states that leaving out the guest subnets doesn't break web authentication, guest access or redirection |
| Access points (here 10.10.30.0/24) | **Yes**, if images are downloaded over HTTPS | The out-of-band download (chapter 12) asks the web server of the controller for the image, on port 8443 |

If the subnets of the access points are missing, their HTTPS downloads are refused and fall back to CAPWAP. Nothing stops, but the upgrade loses its fast path. Cisco also accepts another method: remove the list during the upgrade, then put it back.

**What does a refused user see?** The connection opens, and the server answers with an HTTP **403** error. An ACL on an interface would give no answer at all. This difference tells you which filter to examine:

| Symptom in the browser | Filter |
| --- | --- |
| Error 403, forbidden | `ip http access-class` |
| No response, then a timeout | ACL on an interface, a firewall or the route |
| Login page, then a refusal | Not a filter: authentication or authorization (chapter 81) |

> **Exam trap.** Adding the guest VLAN to `WEB-ADMIN` "so that the portal works" is wrong twice: the portal doesn't need it, and the web server no longer refuses guests on the login page of the administrators.

<!-- section: netconf-snmp | objectives: 8.3.1 -->
## NETCONF, SNMP and the access points themselves

If NETCONF is enabled without a list, it accepts connections from any address. Its list must be **named**; numbered lists aren't supported:

```text
WLC-1(config)# ip access-list standard NETCONF-IN
WLC-1(config-std-nacl)# permit host 10.10.50.20
WLC-1(config-std-nacl)# exit
WLC-1(config)# netconf-yang ssh ipv4 access-list name NETCONF-IN
WLC-1(config)# access-list 98 permit host 10.10.50.30
WLC-1(config)# snmp-server community Ex4mpleRO RO 98
```

Here, 10.10.50.20 is Catalyst Center and 10.10.50.30 a monitoring server. If you forget Catalyst Center in the list, its NETCONF sessions are refused.

An access point also has a management plane. Since IOS XE 17.18.1, the controller can push an ACL to it, through the AP join profile:

```text
WLC-1(config)# ip access-list extended AP-MGMT
WLC-1(config-ext-nacl)# 10 deny tcp 10.10.40.0 0.0.0.255 any eq 22
WLC-1(config-ext-nacl)# exit
WLC-1(config)# ap profile WARD-JOIN
WLC-1(config-ap-profile)# access-list access-list-v4 AP-MGMT
```

This list is unusual: its default action is **allow**. Write only what you refuse, without a final `permit`. Never block UDP source ports 5246 and 5247 in it. The access point would lose the controller as soon as it receives the list. To recover it, you must correct the controller and reset the access point to factory settings.

Two checks: `show ap profile name WARD-JOIN detailed` on the controller shows the list in the profile, and `show ip access-lists` on the access point shows that it arrived.

<!-- section: interface-acl | objectives: 8.3.1 -->
## Filtering on an interface

Access classes protect one service each. An ACL on an interface can protect all of them, but it sees much more traffic, and an error is much more expensive.

| Applied to | What it evaluates, according to the 17.18 guide |
| --- | --- |
| SVI (`interface Vlan20`) | Only the traffic **routed** through this interface |
| Physical interface | **All** traffic that passes through it, including the management plane |

Before you write such a list, know what the controller must receive. This is an extract of the port matrix in the release notes:

| From | To the controller | Purpose |
| --- | --- | --- |
| Access points | UDP 5246, 5247, 5248 | CAPWAP control, data, multicast |
| Access points | TCP 8443 | Image download over HTTPS |
| Other controllers | UDP 16666, 16667 | Mobility |
| RADIUS server | UDP 1700 | Change of authorization (CoA) |
| Catalyst Center | TCP 830, 32222 | NETCONF, discovery |
| Administrators | TCP 22, 443; UDP 161 | SSH, web interface, SNMP |

The replies of the RADIUS, TACACS+, DNS and NTP servers come in as well. So do those of Catalyst Center for the telemetry, on TCP 25103: the port list of Catalyst Center says that the controller opens this connection, although the matrix shows the other direction. A list that permits only "what we know" and ends with the implicit deny often forgets one of these lines. The safer form is that of an **infrastructure ACL**: permit the trusted sources, deny the management ports of the controller to everyone else, then permit the rest.

```text
WLC-1(config)# ip access-list extended PROTECT-WLC
WLC-1(config-ext-nacl)# 10 permit tcp 10.10.60.0 0.0.0.255 host 10.10.20.10 eq 22
WLC-1(config-ext-nacl)# 20 permit tcp 10.10.60.0 0.0.0.255 host 10.10.20.10 eq 443
WLC-1(config-ext-nacl)# 30 deny tcp any host 10.10.20.10 eq 22
WLC-1(config-ext-nacl)# 40 deny tcp any host 10.10.20.10 eq 443
WLC-1(config-ext-nacl)# 50 permit ip any any
```

On the physical uplink, `ip access-group PROTECT-WLC in` applies it. A complete list treats TCP 80 and 830 and UDP 161 in the same way.

**Concrete case.** An engineer applies this list without line 50. SSH works, and the change is approved. Soon after, every access point leaves the controller: the implicit deny drops UDP 5246 and 5247.

Two simpler measures often make this list unnecessary:

- Don't create an SVI for client VLANs: central switching needs only the Layer 2 VLAN. If an SVI is required, for example for DHCP relay, put an ACL on it so that clients can't manage the controller through this address.
- Keep management over wireless disabled (`no wireless mgmt-via-wireless`, the default).

<!-- section: cpu-protection | objectives: 8.3.1 -->
## Limiting how much traffic reaches the CPU

An ACL answers yes or no. It can't stop a flood that comes from permitted sources, such as thousands of clients that send ARP requests. This is the role of **rate limits**.

**Control plane policing (CoPP), the IOS XE principle.** A QoS policy is attached to the control plane, as if it were an interface. Classes, often based on ACLs, separate the punted traffic, and a policer limits each class. In these ACLs, `permit` means "put this traffic in the class" and `deny` means "not in this class". `deny` therefore doesn't drop the packet: it is used to **exempt** trusted hosts from the limit.

**What Cisco documents on the Catalyst 9800** is a set of protections that already work:

| Protection | What it does | Your action |
| --- | --- | --- |
| **Punt policers** | Limit the packets punted to the CPU, for each cause (ARP, for example) | Read the counters; change nothing without Cisco support |
| **Wireless call admission control** | Drops part of the incoming messages when the wireless processes (WNCD) are loaded: levels at 80, 85 and 89 %. Stops as soon as the load decreases | None: enabled, no setting |
| **Client exclusion** | Blocks a client that misbehaves, for 60 seconds by default | Keep it enabled in the policy profile |

Client exclusion acts after repeated association or authentication failures, the reuse of another client's IP address, or an ARP flood.

| Command | What to look for |
| --- | --- |
| `show platform software punt-policer drop-only` | Causes whose packets have been dropped |
| `show wireless stats cac` | Drops of association, probe or mDNS messages at levels L1 to L3 |

**Concrete case.** Clients of a university wait a long time before they connect at 8:55. `show wireless stats cac` displays drops at level L3, and the punt policers show dropped ARP packets. The protections do their work: they keep the controller alive. Raising the limits would move the flood to the CPU. The right step is to find the source of the ARP traffic or the reason for the mass of associations. Cisco says that L2 and L3 events shouldn't occur in a healthy network.

> **Exam trap.** A dropped packet in a policer isn't a fault to correct by a higher limit. It is the proof that something sends too much.

<!-- section: method | objectives: 8.3.1 -->
## Applying filters without locking yourself out

1. List the sources: administrators, Catalyst Center, monitoring, access points, other controllers.
2. Keep a console session open, and a second SSH session.
3. Apply one filter at a time, then test from a permitted address **and** from a refused one.
4. Check that access points stay joined and that a guest still sees the portal.
5. Save the configuration only after these tests.

<!-- section: key-points -->
## Key points

- No single "CPU ACL" on the Catalyst 9800: one filter for each service, plus ACLs on interfaces.
- VTY: numbered or named ACL, all lines, `vrf-also` for the service port. NETCONF: named ACL only.
- `ip http access-class` covers HTTP and HTTPS and answers 403. Access point subnets in (HTTPS image download), guest subnets out.
- ACL on an SVI: routed traffic only; on a physical interface: everything, CAPWAP included.
- ACL pushed to access points: default allow; never block UDP 5246 and 5247.
- CoPP principle: `permit` puts traffic in the class, `deny` exempts it.
- Punt policers, admission control and client exclusion work by default: read their counters, look for the source.
