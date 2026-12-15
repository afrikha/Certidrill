Topic 2.6 asks you to configure Cisco TrustSec end to end: security groups and the egress policy matrix in Cisco ISE 3.5, the TrustSec settings of each network device, and the Catalyst 9000 commands that download policy, carry tags and enforce SGACLs. SCOR taught the idea (classify, propagate, enforce); SISE items show an ISE matrix, a switch configuration or a `show cts` output and ask why a tag is missing, why traffic is not filtered, or which command or setting completes the design.

<!-- section: trustsec-model | objectives: 2.6.1 -->
## TrustSec building blocks

TrustSec replaces address-based rules with role-based ones. A **security group** is a set of users, endpoints or resources with the same access policy; its **security group tag (SGT)** is a 16-bit number, unique in the TrustSec domain. The tag rides with the traffic of the **source**; the destination group (DGT) is never in the packet and is looked up by the enforcing device.

| Function | How it is done | Where it is configured |
| --- | --- | --- |
| Classification (dynamic) | ISE returns an SGT in the Access-Accept after 802.1X, MAB or web authentication (Endpoint Admission Control, EAC) | ISE authorization rule or profile |
| Classification (static) | IP or subnet to SGT, VLAN to SGT, port SGT, ISE IP-SGT static mappings | Switch CLI or ISE |
| Propagation | Inline tagging (Cisco metadata, EtherType 0x8909) between capable hardware, or SXP (IP-to-SGT bindings over TCP) toward devices without tagging hardware | Switch CLI, ISE SXP |
| Enforcement | SGACLs applied on egress, chosen from the source-by-destination matrix | ISE egress policy, downloaded by the switch |

Network devices join the domain through **Network Device Admission Control (NDAC)**: the first device (the **seed**) authenticates directly with ISE; later devices authenticate through a peer using 802.1X with EAP-FAST, and a Protected Access Credential (PAC) is provisioned. Endpoints join through EAC. Each TrustSec device downloads **environment data** from ISE: the server list, its own device SGT, the security group name table and an expiry timer.

SGACL enforcement applies only to IP traffic and only to traffic between two hosts, not to traffic that the switch itself sends to a host. The **Unknown** group has tag 0: a device that cannot classify the source or the destination uses the cells with Unknown on that axis.

> **Exam trap.** Ingress tagging, egress enforcement. A rule that blocks contractors from PCI servers is enforced by the switch closest to the PCI servers, which must know both the source tag (from the packet or an SXP binding) and the destination tag (from its own binding table). Configuring enforcement only on the contractors' access switch does nothing for traffic leaving another switch.

<!-- section: ise-trustsec-config | objectives: 2.6.1 -->
## Security groups, SGACLs and the matrix in ISE

TrustSec objects live under **Work Centers > TrustSec**.

- **General TrustSec Settings** (Settings): SGT numbering (ISE assigns numbers, optionally except a reserved range, or the administrator enters them), automatic creation of security groups from authorization rules (disabled by default), tunnel PAC time to live (default 90 days, proactive update when 10 % of the TTL remains), and the HTTP service that sends TrustSec data to devices over port 9063.
- **Security Groups** (Components): name, tag and description. ISE ships default groups such as SGT_TrustSecDevices, SGT_Employee, SGT_Contractor, SGT_Guest, SGT_BYOD, SGT_PCIServers and SGT_Quarantine. A group still used as a source or destination cannot be deleted, and neither can the groups mapped to an ISE function (BYOD, Guest, TrustSec Devices, Unknown).
- **Security Group ACLs** (Components): an SGACL has no addresses, only protocols and ports, for example `permit tcp dst eq 443` then `deny ip`. IP version IPv4, IPv6 or Agnostic. Four SGACLs are predefined (Permit IP, Permit IP Log, Deny IP, Deny IP Log); they are usable in the matrix but do not appear on the SGACL list page.
- **IP and hostname SGT static mapping** (Components): up to 10,000 IP-to-SGT mappings, grouped and deployed to chosen devices, device groups or SXP domains.
- **Egress Policy** (TrustSec Policy): the matrix, shown as Source Tree, Destination Tree or Matrix view. Each cell is a source SGT and a destination SGT holding SGACLs.

| Matrix behavior | Detail |
| --- | --- |
| Default policy | The ANY-to-ANY cell; its final catch-all rule is Permit IP, Deny IP, Permit IP Log or Deny IP Log, its status Enabled or Monitored |
| Cell evaluation | The device appends the default policy after the cell's own SGACLs; an empty cell means the default policy alone |
| Direction | Cells are directional (source to destination) and SGACLs are stateless: a reply is a new packet checked against the reverse cell, which needs its own permit |
| Multiple SGACLs per cell | Allowed only after enabling Allow Multiple SGACLs in TrustSec Matrix Settings (disabled on a fresh install) |
| Monitoring | Allow Monitoring (disabled on a fresh install) enables the Monitor option per cell and Monitor All: monitored cells show what the SGACL would drop without enforcing it |
| Publishing | Push sends a CoA so devices refresh; Verify Deployment raises alarms when the policy on a device differs from ISE |

**Assigning the SGT to endpoints.** In the network access authorization policy, each rule has a Security Groups result next to its authorization profile; the profile also has a Security Group common task. The Access-Accept then carries `cisco-av-pair=cts:security-group-tag`, and the switch shows the value in the session's server policies.

**Registering the switch.** In the network device (Administration > Network Resources > Network Devices), check **Advanced TrustSec Settings**:

| Field | Purpose |
| --- | --- |
| Device ID and Password | Must equal the `cts credentials` set on the switch |
| Download environment data, peer authorization policy, SGACL lists; Reauthentication | Refresh intervals, each one day by default |
| Other TrustSec Devices to Trust This Device | If unchecked, peers do not trust the device and tag the packets arriving from it accordingly |
| Send Configuration Changes to Device | CoA or CLI (SSH) for devices without TrustSec CoA |

For network devices themselves, **Network Device Authorization** (TrustSec Policy) assigns an SGT from device attributes; the first rule that matches wins and a default rule catches the rest.

<!-- section: switch-policy-download | objectives: 2.6.1 -->
## Switch configuration: credentials, policy download and enforcement

The switch needs RADIUS to ISE, a TrustSec authorization list, and its TrustSec credentials. `cts credentials` is entered in **privileged EXEC mode**, not in configuration mode, and the password is never displayed. The authorization list matters on the **seed** device, which talks to ISE directly; non-seed devices receive the TrustSec AAA server list from their authenticator peer in their environment data.

```text
SW1# cts credentials id SW1 password Ts3cDev1ce
SW1# configure terminal
SW1(config)# aaa new-model
SW1(config)# radius server ISE1
SW1(config-radius-server)# address ipv4 10.10.1.20 auth-port 1812 acct-port 1813
SW1(config-radius-server)# pac key Rad1usK3y
SW1(config-radius-server)# exit
SW1(config)# aaa group server radius ISE-GROUP
SW1(config-sg-radius)# server name ISE1
SW1(config-sg-radius)# exit
SW1(config)# aaa authentication dot1x default group ISE-GROUP
SW1(config)# aaa authorization network CTS-LIST group ISE-GROUP
SW1(config)# cts authorization list CTS-LIST
SW1(config)# cts role-based enforcement
SW1(config)# cts role-based enforcement vlan-list 10,20
```

| Command | Role |
| --- | --- |
| `cts credentials id ... password ...` (EXEC) | Device ID and password used with EAP-FAST; must match the ISE network device |
| `pac key` (RADIUS server mode) | RADIUS secret in PAC mode; PAC-less mode uses an ordinary `key` |
| `cts authorization list` with `aaa authorization network` | Method list the seed device uses to download environment data and SGACLs (the 17.18 command reference writes `cts authorization list MLIST`; the 17.18 TrustSec configuration guide writes the same step as `cts authorization list network cts-mlist`) |
| `cts role-based enforcement` | Enforces SGACLs on routed traffic: every Layer 3 interface except SVIs |
| `cts role-based enforcement vlan-list` | Enforces SGACLs on traffic switched inside the VLAN or forwarded to its SVI; required per VLAN |
| `cts refresh policy peer` or `cts refresh policy sgt` (EXEC) | Refreshes the peer policy or the SGACLs from ISE immediately |

With IOS XE 17.15.1 or later and ISE 3.4 or later, **PAC-less** mode removes the PAC: the RADIUS server uses an ordinary `key`, the switch still needs `cts credentials` (the device ID is what lets it download environment data), and every server of the group must use the PAC-less form (mixing `pac key` and `key` servers is not allowed). PAC-less mode has no IPv6 support and works with at most two ISE servers. The environment data then downloads as in this Catalyst 9300 output:

```text
SW1# show cts environment-data
CTS Environment Data
====================
Current state = COMPLETE
Last status = Successful
Local Device SGT:
  SGT tag = 2-00:TrustSec_Devices
Server List Info:
Installed list: CTSServerList1-0001, 1 server(s):
 Server: 10.10.1.20, port 1812, A-ID 35DE97B0FA3D6B801821DF8CD0501645
          Status = ALIVE
Environment Data Lifetime = 86400 secs
```

A state other than COMPLETE points to the credentials (device ID or password differ from ISE), the missing `cts authorization list`, or the RADIUS key. A policy downloaded from ISE overrides a conflicting local one; locally, `ip access-list role-based` and `cts role-based permissions from 10 to 20 NAME` build the same cells, and `cts role-based permissions default` sets the default policy.

```text
SW2# show cts role-based permissions
IPv4 Role-based permissions default:
        Permit IP-00
IPv4 Role-based permissions from group 16:SGT_IT to group 9:SGT_Marketing:
        ICMP-10
        Deny IP-00
RBACL Monitor All for Dynamic Policies : FALSE
RBACL Monitor All for Configured Policies : FALSE
```

This output reads: traffic from tag 16 to tag 9 matches the downloaded SGACL ICMP (version 10), then Deny IP; every other pair falls to the default Permit IP. `show cts role-based counters` shows the denied and permitted packet counts per cell.

> **Exam trap.** Two hosts in the same VLAN behind one switch are not filtered by `cts role-based enforcement` alone: that command covers routed interfaces only. Add the VLAN to `cts role-based enforcement vlan-list`. Conversely, the vlan-list without the global command still leaves routed ports unenforced.

<!-- section: propagation | objectives: 2.6.1 -->
## Propagation: inline tagging and SXP

**Inline tagging** inserts the SGT in each frame between two capable devices. It is configured per link in `cts manual` mode:

```text
SW1(config)# interface TenGigabitEthernet1/1/1
SW1(config-if)# switchport mode trunk
SW1(config-if)# cts manual
SW1(config-if-cts-manual)# propagate sgt
SW1(config-if-cts-manual)# policy static sgt 2 trusted
```

`propagate sgt` sends tags to the peer (use `no propagate sgt` when the peer cannot process them). `policy static sgt N trusted` decides what the port believes: a tagged frame on a trusted port keeps its tag; a tagged frame on an untrusted port has its tag ignored and receives the port's static SGT; an untagged frame receives the static SGT. Not trusting an access-facing link is what stops a host from claiming a privileged tag. Manual TrustSec and 802.1X can coexist on a link only when SAP (MACsec negotiation) is not configured.

**SXP** carries IP-to-SGT bindings, not tags, over TCP port 64999, from a **speaker** to a **listener**, with optional MD5 or TCP-AO protection. Typical use: an access switch or wireless controller without tagging hardware speaks to a distribution switch, firewall or ISE that enforces.

```text
SW1(config)# cts sxp enable
SW1(config)# cts sxp default password Sxp2Pass
SW1(config)# cts sxp default source-ip 10.10.20.1
SW1(config)# cts sxp connection peer 10.10.20.2 password default mode local speaker
```

On the peer the same line ends with `mode local listener`. `mode local` describes this device's role, `mode peer` the remote one's. Defaults: no SXP password until `cts sxp default password` is set, retry period and reconciliation period 120 seconds each. Both peers must use the same password and complementary roles; if versions differ, the connection runs at the lowest common version. `show cts sxp connections` shows the state.

**ISE and SXP.** Enable SXP Service on a node (Administration > System > Deployment, with the interface it uses); Cisco recommends running it on a standalone node. Add peers in Work Centers > TrustSec > SXP > SXP Devices (role speaker, listener or both, password type, version, connected PSNs, SGT domain). In SXP Settings, **Add Radius and PassiveID Mappings into SXP IP SGT Mapping Table** lets ISE advertise the bindings of its RADIUS sessions, so a firewall listening to ISE learns user tags without any switch SXP. Session bindings go to the default SGT domain unless SXP domain filters send them elsewhere.

**Binding sources.** When several sources give the same IP a tag, the switch keeps the highest priority, from lowest to highest: VLAN, CLI, SXP, IP_ARP, LOCAL (authenticated hosts), INTERNAL. `cts role-based sgt-map 10.20.0.0/16 sgt 11` maps a subnet; `cts role-based sgt-map vlan-list 30 sgt 12` maps a VLAN (needs an SVI and device tracking).

```text
SW2# show cts role-based sgt-map all
Active IPv4-SGT Bindings Information
IP Address              SGT     Source
============================================
10.0.0.100              16      SXP
192.168.1.203           16      SXP
IP-SGT Active Bindings Summary
============================================
Total number of CLI      bindings = 1
Total number of SXP      bindings = 2
Total number of active   bindings = 3
```

On the access switch where the user authenticated, the same address shows Source LOCAL; on the listener it shows SXP.

<!-- section: trustsec-troubleshooting | objectives: 2.6.1 -->
## Troubleshooting decisions

| Symptom | Likely cause and fix |
| --- | --- |
| Environment data never COMPLETE | Device ID or password differ between `cts credentials` and Advanced TrustSec Settings, or no `cts authorization list` on the seed device |
| User session shows no SGT | Authorization rule returns no security group; check the Live Log result |
| Listener has no binding for the user | SXP not enabled, wrong role pair or password, or ISE not adding RADIUS mappings to SXP |
| Traffic between tagged hosts not filtered | No enforcement for that VLAN or routed port on the egress switch, or the cell is monitored |
| Everything denied after a matrix change | Default policy set to Deny IP with no permit cell for infrastructure traffic |
| Tags from a server switch ignored | Link not `trusted`, so incoming tags are replaced by the static SGT |

<!-- section: key-points -->
## Key points

- SGT: 16-bit source tag; Unknown is 0; destination tag looked up by the enforcing device; SGACLs on egress, IP traffic between hosts only, stateless (replies use the reverse cell).
- ISE: Work Centers > TrustSec for security groups, SGACLs, IP-SGT mappings and the egress matrix; default ANY-ANY policy appended after each cell; multiple SGACLs per cell and monitoring are off by default.
- SGT assignment to endpoints: Security Groups result in the authorization rule, sent as `cts:security-group-tag`.
- Network device: Advanced TrustSec Settings (device ID and password, one-day refresh defaults, trusted, CoA or SSH push).
- Switch: `cts credentials` in EXEC mode, `pac key` (or PAC-less on 17.15.1 with ISE 3.4+), `cts authorization list` on the seed device, `cts role-based enforcement` (routed, not SVIs) plus `vlan-list` for switched traffic.
- Inline tagging: `cts manual`, `propagate sgt`, `policy static sgt N trusted`. SXP: TCP 64999, speaker to listener, same password, `mode local` is this device's role.
- Binding priority: INTERNAL over LOCAL over IP_ARP over SXP over CLI over VLAN.
