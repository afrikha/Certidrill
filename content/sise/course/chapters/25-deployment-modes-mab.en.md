Turning on 802.1X on every switch port in one step is the classic way to lock a company out of its own network: printers, phones and badge readers without a supplicant lose access at once. Cisco recommends a **phased deployment** through three modes: **monitor** (open), **low impact** and **closed** (high security in Cisco's older TrustSec deployment guides). Topics 2.4.1 to 2.4.3 ask you to configure each, and topic 2.5.1 asks you to implement **MAC Authentication Bypass (MAB)**, the method that lets devices without a supplicant authenticate with their MAC address. Exam items give a deployment stage or a requirement ("see who would fail without blocking anyone", "let PXE boot work before authentication", "badge readers lose DHCP after VLAN assignment") and ask for the mode, command or ISE setting. The IBNS 2.0 syntax is in chapter 24.

<!-- section: phased-deployment | objectives: 2.4.1, 2.4.2, 2.4.3 -->
## Three modes, one direction

| Mode | Traffic before authentication | Enforcement after authentication | Purpose |
| --- | --- | --- | --- |
| Monitor (open) | All allowed | None: pass or fail, access is the same | Visibility: find who would fail |
| Low impact | Limited by a port ACL (DHCP, DNS, PXE, other time-critical traffic) | Downloadable ACL per session; no VLAN change | Partial enforcement while migrating |
| Closed (high security) | Nothing but 802.1X (EAPOL), CDP and STP until 802.1X or MAB succeeds | Full: VLAN, downloadable ACL, SGT | Full enforcement |

The difference between monitor and low impact on one side and closed on the other is **open access**. The current Catalyst 9300 IOS XE 17.15 guide gives the switch behaviour: a legacy 802.1X port starts in the unauthorized state and drops everything except 802.1X, CDP and STP until authentication succeeds (closed); **open authentication** (open1x) lets a new host pass traffic according to the ACL defined on the port, and applies the RADIUS policies once the host is authenticated; an IBNS 2.0 port is **open access by default** until `access-session closed` is added. Open access with no port ACL gives monitor mode; open access with a port ACL gives low impact mode.

The current Cisco SD-Access design guide describes three IBNS deployment modes for fabric edges, roughly aligned with closed (full enforcement), low-impact or staged (partial enforcement while you migrate) and open/monitor (no enforcement, visibility only). The finer points below (what to do with monitor-mode results, no VLAN change on open ports, the MAB timers) come from Cisco's TrustSec 802.1X and MAB deployment guides, written in 2011 and still on cisco.com. For a **brownfield** network, the SD-Access guide says to start in open/monitor mode, then move segments to low impact and finally closed mode as supplicants and policies are validated. For a **greenfield** network with all identity services in place, start directly in closed mode.

> **Exam tip.** The order of migration is always monitor, then low impact, then closed. An answer that starts with closed mode in an existing network with unknown devices is the disruptive option the phased model exists to avoid.

<!-- section: monitor-mode | objectives: 2.4.1 -->
## Monitor mode

Monitor mode authenticates every endpoint but enforces nothing. The port stays open; ISE sees every 802.1X and MAB attempt and logs the result.

| Switch style | Configuration |
| --- | --- |
| IBNS 2.0 | `access-session port-control auto` without `access-session closed` (ports are open by default) |
| Legacy | `authentication port-control auto` with `authentication open` |

Both styles also need `dot1x pae authenticator`, `mab` and the global AAA configuration of chapter 24.

What to do with the results:

- In **Operations > RADIUS > Live Logs** and the authentication reports, look for failed 802.1X attempts (misconfigured supplicants, missing certificates) and for MAB requests from unknown MAC addresses. Parsing MAB authentication and accounting records is the quickest way to build the MAC address list for MAB.
- Keep authorization simple. Do **not** return VLANs: in open mode the endpoint already has an address in the static access VLAN, and a VLAN change after the fact leaves it with an address from the wrong subnet.
- A failed authentication still gives access. Monitor mode is never the end state; it is the inventory phase.

> **Exam trap.** "The network team wants to know which endpoints would fail 802.1X without affecting anyone" is monitor mode. An Access-Reject from ISE has no effect on an open port, so an answer that changes the ISE policy to permit everything is unnecessary.

<!-- section: low-impact-mode | objectives: 2.4.2 -->
## Low impact mode

Low impact mode keeps the port open but filters it. A **port ACL** permits only what endpoints need before authentication, typically DHCP, DNS, TFTP and PXE, plus access to remediation servers. After authentication, ISE returns a **downloadable ACL** (dACL) that defines the access of that session.

This mode helps MAB endpoints most: devices that need network access during boot get their DHCP lease immediately instead of waiting for 802.1X to time out.

In IBNS 2.0, the Catalyst configuration guide builds low impact mode with a **service template** that is activated at session start and removed when authentication succeeds:

```text
ip access-list extended LOW_IMPACT_ACL
 permit udp any any eq bootps
 permit tcp any any eq www
 permit tcp any any eq 443
 permit ip any 172.30.0.0 0.0.255.255
!
service-template LOW_IMPACT_TEMPLATE
 description Service template for Low impact mode
 access-group LOW_IMPACT_ACL
 inactivity-timer 60
 tag LOW_IMPACT_TEMPLATE
!
class-map type control subscriber match-all DOT1X_MAB_FAILED
 no-match result-type method dot1x success
 no-match result-type method mab success
!
policy-map type control subscriber CONCURRENT_DOT1X_MAB_LOW_IMP_MODE
 event session-started match-all
  10 class always do-until-failure
   10 authorize
   20 activate service-template LOW_IMPACT_TEMPLATE
   30 authenticate using mab
   40 authenticate using dot1x
 event authentication-success match-all
  10 class always do-until-failure
   10 deactivate service-template LOW_IMPACT_TEMPLATE
 event authentication-failure match-first
  10 class DOT1X_MAB_FAILED do-until-failure
   10 authorize
   20 terminate dot1x
   30 terminate mab
```

Hosts get the limited access as soon as the session starts, keep it if both methods fail, and get the policy downloaded from ISE when one succeeds. In the legacy style, the same result uses `authentication open` with a static ACL on the port (`ip access-group` in the inbound direction).

Rules for downloadable ACLs:

- ISE sends the dACL by name; the switch downloads its content. The switch needs `aaa authorization network` and the RADIUS VSAs.
- If ISE sends no ACL, the static port ACL keeps applying to the host.
- With several hosts on a port (MDA or multi-auth), the switch replaces the source `any` of the dACL with the host IP address, which it learns through SISF device tracking. On an open port without a static ACL, the switch always inserts the host address.
- The authorization profile common task is **DACL Name**; **PERMIT_ALL_IPV4_TRAFFIC** is the predefined dACL that opens everything.

> **Exam trap.** Low impact mode does not use VLAN assignment, for the same reason as monitor mode: the endpoint got its address in the access VLAN before authenticating. Differentiation comes from dACLs (and SGTs), not VLANs.

<!-- section: closed-mode | objectives: 2.4.3 -->
## Closed mode

Closed mode is the traditional 802.1X model: until 802.1X or MAB succeeds, an unauthorized port drops all traffic except 802.1X (EAPOL), CDP and STP. It is the default of legacy ports and requires `access-session closed` on IBNS 2.0 ports. Because no traffic passes before authentication, ISE can safely assign **VLANs** to the data and voice domains, along with dACLs and SGTs.

Three design points:

1. **MAB delay.** With 802.1X first, a device without a supplicant waits for 802.1X to time out before MAB starts: timeout = (`dot1x max-reauth-req` + 1) x `dot1x timeout tx-period`. With the values Cisco's MAB deployment guide gives as defaults (tx-period 30 seconds, max-reauth-req 2), that is **90 seconds**, long enough for many devices to give up on DHCP. Lower the timers (the Cisco wired access point example uses a tx-period of 7 and a max-reauth-req of 3), or run MAB first.
2. **MAB first or concurrent.** In legacy mode, `authentication order mab dot1x` runs MAB first, and `authentication priority dot1x mab` lets 802.1X still take over when a supplicant appears. In IBNS 2.0, the control policy starts MAB and 802.1X at session start with different priorities (802.1X 10, MAB 20), or starts 802.1X again on the agent-found event.
3. **ISE unreachable.** A closed port with no policy for a dead RADIUS server blocks everyone when ISE is down. Configure **critical authorization**: in IBNS 2.0, the `aaa-timeout` class activates critical service templates, and the aaa-available event clears those sessions when ISE returns (chapter 24). In legacy mode, `authentication event server dead action authorize vlan` does the same.

> **Exam tip.** "After moving to closed mode, printers take more than a minute to come online" is the 90-second 802.1X timeout before MAB. The fixes are shorter tx-period and max-reauth-req, MAB first, or low impact mode.

<!-- section: mab-process | objectives: 2.5.1 -->
## How MAB works

MAB authenticates a device by its MAC address, for endpoints with no 802.1X supplicant. It is enabled per port with `mab` (or `mab eap`, which sends it as EAP-MD5).

1. After link up (and after 802.1X times out, if 802.1X runs first), the switch opens the port to **one packet** and learns its source MAC address. Almost any Layer 2 or Layer 3 packet works, except bridging frames such as CDP, LLDP, STP and DTP. Packets sent during the 802.1X timeout phase are discarded.
2. The switch sends a RADIUS Access-Request, by default a **PAP** request, with the MAC address as **User-Name** (attribute 1), **User-Password** (attribute 2) and **Calling-Station-Id** (attribute 31). Cisco's MAB deployment guide (2011) gives the default formats as 12 lowercase hexadecimal digits without punctuation for the user name and password, and six uppercase pairs separated by hyphens for the Calling-Station-Id; no current IOS XE page restates the user name format. `radius-server attribute 31 mac format ietf upper-case` sets the Calling-Station-Id format explicitly.
3. The request carries **Service-Type** (attribute 6) = **10, Call-Check**. That is how the RADIUS server recognizes a MAB request and refuses to treat a typed MAC address as a valid password. With `mab eap`, Cisco's guides give the Service-Type as **Framed** (they write it "1 (Framed)", while RFC 2865 numbers Framed 2 and Login 1), which adds no security because the MAC address is still sent in clear in attribute 31.
4. On Access-Accept, the port opens, with any VLAN or dACL that ISE returned. If the MAC address is unknown, the next step depends on the policy: Access-Reject, or a guest or restricted result.

There is **no timeout** in the MAC learning phase: the switch waits indefinitely for the endpoint to send a packet, so a quiet device (for example one whose DHCP client gave up during the 802.1X timeout) may not trigger MAB for a long time. Critical VLANs bring a related problem: a MAB endpoint that got its address in the critical VLAN does not know that ISE is back, so if reinitialization places it in a different VLAN, it keeps the old address, now invalid there.

MAB authenticates a device, not a user, and a MAC address can be spoofed. Compensate with narrow authorization (a dACL that only allows what a printer needs), profiling to check that the device behaves like what it claims to be (chapter 41), and multi-auth or MDA host modes so that each MAC address is authenticated separately.

> **Exam trap.** MAB reauthentication does not relearn the MAC address or check that the endpoint is still there; the switch resends the MAC address it already has. Use an **inactivity timer** (RADIUS Idle-Timeout, attribute 28) to remove sessions of endpoints that left, and avoid absolute session timers on MAB endpoints, which restart authentication and cut access until MAB succeeds again.

<!-- section: mab-ise | objectives: 2.5.1 -->
## MAB on ISE

| ISE element | MAB setting |
| --- | --- |
| Allowed Protocols | **Process Host Lookup** enabled (it is in Default Network Access). ISE processes a host lookup for PAP or CHAP when Service-Type is 10 (Call-Check) and the user name equals the Calling-Station-ID, and for EAP-MD5 with Service-Type Framed |
| Authentication rule | The predefined **MAB** rule matches the **Wired_MAB** and **Wireless_MAB** smart conditions and uses **Internal Endpoints** |
| Failure options | Authentication failed: reject; **user not found: continue** to authorization; process failed: drop |
| Authorization | Conditions on the endpoint identity group, the endpoint profile or other endpoint attributes, ending with **DenyAccess** |

Because the MAB rule continues when the endpoint is unknown, an unknown MAC address reaches the authorization policy. That is what makes guest redirection, BYOD onboarding or a restricted profile possible for devices ISE has never seen. Known endpoints are placed in endpoint identity groups, statically (an administrator or a portal registered them) or by profiling.

For third-party switches, the **network device profile** of the NAD defines how ISE recognizes MAB in its **Host Lookup (MAB)** settings: **Process Host Lookup**, **Check Password**, **Check Calling-Station-Id equals MAC Address**, and the protocol (PAP/ASCII, CHAP or EAP-MD5). Some vendors use the same Service-Type for MAB and web authentication, so the profile must narrow the match.

On the 9800 wireless controller, MAB is **MAC filtering** on the WLAN (`mac-filtering` with an authorization method list): the controller sends the client MAC address to ISE at association. Private and random MAC addresses on phones and laptops make MAC-based policies less reliable on wireless.

<!-- section: key-points -->
## Key points

- Phased deployment: monitor (open, no enforcement) to low impact (open with port ACL and dACLs) to closed (nothing before authentication, full enforcement); brownfield starts in monitor, greenfield can start closed.
- Monitor mode: IBNS 2.0 ports without `access-session closed`, or legacy `authentication open`; collect failures and MAC addresses; no VLAN assignment.
- Low impact mode: open port with a pre-authentication ACL (or a service template carrying it), dACLs after authentication, no VLAN changes.
- Closed mode: `access-session closed` (default in legacy), VLAN assignment allowed, plan the 90-second MAB delay and critical authorization.
- MAB learns the MAC from the first packet (not CDP, LLDP, STP or DTP), sends PAP with Service-Type 10 Call-Check, user name and password as 12 lowercase hex digits.
- ISE: Process Host Lookup, the MAB rule against Internal Endpoints with user not found set to continue, authorization by endpoint identity group or profile.
- MAB is weak authentication: pair it with narrow dACLs, profiling and per-device host modes; use inactivity timers rather than reauthentication.
