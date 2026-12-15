Topics 6.3 and 6.4 are the configuration side of network access control: 802.1X and MAC Authentication Bypass (MAB) on a Catalyst switch running IOS XE with Cisco ISE as the RADIUS server, then Change of Authorization (CoA), which lets ISE change a session that is already up. Exam items show a partial switch configuration, an ISE policy set or a session output, and ask for the missing command, the order of methods, the rule that matches, or the CoA type that applies.

<!-- section: dot1x-model | objectives: 6.3.1 -->
## How 802.1X and MAB work

802.1X has three roles: the **supplicant** (the endpoint's 802.1X client), the **authenticator** (the switch port or wireless controller) and the **authentication server** (Cisco ISE). The supplicant and the switch exchange EAP over LAN (EAPOL) frames; the switch relays the EAP conversation to ISE inside RADIUS. The EAP method (EAP-TLS with certificates, PEAP with a password inside a TLS tunnel, EAP-FAST, TEAP) is negotiated between the supplicant and ISE; the switch does not need to understand it.

Until the client is authenticated, a port in `auto` mode passes only EAPOL, CDP and STP traffic. The `authentication port-control` keywords:

| Keyword | Port behavior |
| --- | --- |
| `force-authorized` | No authentication, normal traffic; the default on every port |
| `force-unauthorized` | Port stays unauthorized, ignores every authentication attempt from the client, and provides no authentication service through the port |
| `auto` | Port starts unauthorized and authenticates each client, identified by its MAC address |

**MAB** serves endpoints without a supplicant (printers, cameras, badge readers). If 802.1X times out waiting for EAPOL and MAB is enabled, the switch learns the client's MAC address from its first frame and sends ISE a RADIUS Access-Request whose user name and password are built from that MAC address. If the switch sees an EAPOL frame on the link, it treats the device as an 802.1X supplicant and uses 802.1X, not MAB. MAB proves nothing about the device: a MAC address can be spoofed, so MAB clients get narrow authorization (a downloadable ACL or VLAN for that device type), usually from profiling.

IOS XE defaults on Catalyst 9300 (17.15 guide): 802.1X disabled globally and per port (force-authorized), MAB disabled, single-host mode, periodic reauthentication disabled (3600 seconds when enabled without a value), quiet period 60 seconds, maximum retransmission 2. The switch-to-client retransmission time is 30 seconds in the guide's defaults table, but its configuration procedure shows the reauthentication command with a default of 5: do not rely on that value. The same guide states that SISF-based device tracking, disabled by default, must be enabled to use 802.1X authentication.

> **Exam trap.** MAB is a fallback, not an authentication method for the user. A stem with a printer that never answers EAP needs `mab` on the port and an ISE rule on the MAB condition; a stem with a laptop that has a supplicant but fails credentials needs an 802.1X fix, and MAB will not run because the switch has seen EAPOL.

<!-- section: switch-configuration | objectives: 6.3.1 -->
## Switch configuration for 802.1X and MAB

```text
SW1(config)# aaa new-model
SW1(config)# radius server ISE1
SW1(config-radius-server)# address ipv4 10.10.1.20 auth-port 1812 acct-port 1813
SW1(config-radius-server)# key Rad1usK3y
SW1(config-radius-server)# exit
SW1(config)# aaa authentication dot1x default group radius
SW1(config)# aaa authorization network default group radius
SW1(config)# aaa accounting dot1x default start-stop group radius
SW1(config)# dot1x system-auth-control
SW1(config)# interface GigabitEthernet1/0/5
SW1(config-if)# switchport mode access
SW1(config-if)# authentication port-control auto
SW1(config-if)# dot1x pae authenticator
SW1(config-if)# mab
SW1(config-if)# authentication host-mode multi-auth
```

| Command | Role |
| --- | --- |
| `aaa new-model` | Enables AAA; nothing else works without it |
| `aaa authentication dot1x default group radius` | 802.1X method list; only `group radius` is supported |
| `aaa authorization network default group radius` | Lets the switch apply what ISE returns (VLAN, per-user ACL) |
| `aaa accounting dot1x default start-stop group radius` | Sends accounting to ISE (session tracking, device sensor data, profiling) |
| `dot1x system-auth-control` | Enables 802.1X globally; without it, port commands have no effect |
| `authentication port-control auto` | Enables authentication on the port |
| `dot1x pae authenticator` | The port acts only as an authenticator |
| `mab` | Enables MAC Authentication Bypass on the port |

The RADIUS ports are written explicitly because two pairs coexist: the Catalyst guide lists 1645 and 1646 as the switch defaults, RFC 2865 and RFC 2866 assign 1812 and 1813, and ISE listens by default on 1812 and 1645 for authentication, 1813 and 1646 for accounting.

**Host modes** (`authentication host-mode`):

| Mode | Sessions on the port |
| --- | --- |
| `single-host` (default) | One client; another MAC address is a violation |
| `multi-host` | The first client authenticates, the others ride on its authorization |
| `multi-domain` | One client in the data domain and one in the voice domain (PC behind an IP phone) |
| `multi-auth` | Every client authenticates separately; the 17.15 guide describes it both as one authentication on the voice VLAN with several on the data VLAN, and as several authenticated clients on both the data and voice VLANs |

**Violation modes** (`authentication violation`): `shutdown` err-disables the port, `restrict` generates a syslog message, `protect` drops traffic from the new device, `replace` removes the current session and authenticates the new host.

**Order and priority.** Flexible authentication uses three methods: `dot1x` and `mab` (Layer 2) and `webauth` (Layer 3, usually the last fallback). `authentication order` sets the sequence in which the port tries them; `authentication priority` adds methods to the port's priority list. Cisco's example `authentication order mab dot1x` with `authentication priority mab dot1x` makes MAB the first method and gives it priority over the others; without these commands, the port tries 802.1X first and falls back to MAB when 802.1X times out.

**Open mode.** `authentication open` lets traffic through before authentication, according to the port ACL (Cisco calls it Open1x): useful to deploy 802.1X in monitor mode, logging results before enforcing them. Open authentication takes precedence over other authentication controls: the port grants access to the host whatever the `authentication port-control` setting.

**IBNS 2.0.** Newer configurations use the Identity-Based Networking Services 2.0 style: a `policy-map type control subscriber` describes events and actions (for example `authenticate using dot1x priority 10`), applied with `service-policy type control subscriber` and `access-session port-control auto` on the port; `show access-session` displays the sessions. `authentication display new-style` switches a legacy configuration to the new display.

<!-- section: ise-policy-sets | objectives: 6.3.1 -->
## ISE policy sets for 802.1X and MAB

ISE evaluates a **policy set** (matched on conditions such as device type, location or protocol), then inside it, in order: the **authentication policy** (which identity source checks the credentials), local exceptions, global exceptions and the **authorization policy** (which permissions the session receives). Each policy set has one allowed protocols service (or a proxy sequence) at its top level.

The default policy set uses the Default Network Access allowed protocols service: Process Host Lookup enabled (required for MAB), PAP/ASCII, EAP-MD5, EAP-TLS, PEAP, EAP-FAST and EAP-TTLS allowed. Its predefined authentication rules:

| Rule | Condition | Identity source | If user not found |
| --- | --- | --- | --- |
| MAB | `Wired_MAB` OR `Wireless_MAB` | Internal Endpoints | Continue (the request goes on to authorization) |
| Dot1X | `Wired_802.1X` OR `Wireless_802.1X` | The ISE 3.4 table says the internal endpoints database (the same text as the MAB row); in practice set to Active Directory or an identity source sequence | Reject |
| Default | None | `All_User_ID_Stores` | Reject |

The "continue" option on the MAB rule is what makes unknown MAC addresses usable: authentication finds nothing, but authorization still runs and can return a guest redirection or a profiled-device permission.

An **authorization profile** carries the result: access type (ACCESS_ACCEPT or ACCESS_REJECT), downloadable ACL, VLAN (`Tunnel-Private-Group-ID`), security group (SGT), Voice Domain Permission (`device-traffic-class=voice` for IP phones in multi-domain or multi-auth mode), and Web Redirection (Centralized Web Auth, Client Provisioning (Posture), Hot Spot, MDM Redirect, Native Supplicant Provisioning) with the redirect ACL name.

> **Exam tip.** Authentication rules are first match within the policy set, and so are authorization rules. A broad rule placed above a specific one (for example "any Domain Users → Employee VLAN" above "Domain Users and non-compliant → Quarantine") hides it.

<!-- section: verify-sessions | objectives: 6.3.1 -->
## Verifying sessions on the switch

Each session has a **common session ID**, built from the NAD's IP address, a counter and a timestamp; the switch, ISE and reports all use it to identify the client.

```text
SW1# show authentication sessions
Interface   MAC Address     Method  Domain  Status         Session ID
Gi1/0/5     0050.56a1.2b3c  mab     DATA    Authz Success  0A0A01050000001F2C3D4E5F
Gi1/0/7     0050.56a1.7f10  dot1x   DATA    Authz Success  0A0A010500000021A1B2C3D4
```

The matching syslog messages read `%AUTHMGR-5-START: Starting 'mab' for client (0050.56a1.2b3c) on Interface Gi1/0/5`, then `%MAB-5-SUCCESS` and `%AUTHMGR-7-RESULT: Authentication result 'success' from 'mab'`, each with the AuditSessionID. The `show authentication sessions interface` command with `details` adds the host mode, the downloadable ACL received, and, for a guest or posture redirect, the URL Redirect ACL and the URL Redirect (for CWA it contains `action=cwa`). In ISE, the same session appears in Operations > RADIUS > Live Logs with the policy set, the authentication and authorization rules matched and the authorization profile returned.

<!-- section: coa-model | objectives: 6.4.1 -->
## Change of Authorization (CoA)

RADIUS is normally client-driven: the switch asks, ISE answers. **CoA** (RFC 5176) reverses the direction: ISE sends a request to the switch about an existing session. The switch acts as the listener and replies CoA-ACK or CoA-NAK; a Disconnect-Request is answered with Disconnect-ACK or Disconnect-NAK. The request identifies the session by Acct-Session-Id, the Cisco Audit-Session-Id or Calling-Station-Id (the MAC address); an unknown session returns a NAK with "Session Context Not Found".

| CoA command | Cisco VSA | Effect on the switch |
| --- | --- | --- |
| Reauthenticate | `subscriber:command=reauthenticate` | Reruns authentication on the session (last successful method by default); the endpoint keeps its link and IP address |
| Bounce host port | `subscriber:command=bounce-host-port` | Disables the port for about ten seconds, then reenables it; the endpoint renews DHCP |
| Disable host port | `subscriber:command=disable-host-port` | Shuts the port; re-enabled only by a non-RADIUS action (CLI, SNMP) |
| Session terminate | Standard Disconnect-Request, no VSA | Clears the session without disabling the port; the authenticator restarts |
| Session query | `subscriber:command=session-query` | Returns session information |

**Ports and integrity.** Cisco ISE sends CoA to UDP 1700 for Cisco devices and to UDP 3799, the RFC 5176 port, for non-Cisco devices; the port is set in the network device profile and can be overridden on an individual network device. The profile's **Send Message-Authenticator** option is enabled by default. RFC 5176 requires the NAD to silently discard (no ACK, no NAK) a request from an untrusted source or one whose Message-Authenticator does not match.

**Third-party devices.** For devices without RADIUS CoA, ISE also supports SNMP CoA. The ISE 3.4 guide is not consistent about which one complex flows need: one passage says RADIUS or SNMP CoA support is required for complex flows, others say guest, BYOD and posture require the CoA types of RFC 5176. Profiler CoA through SNMP is supported.

| Event in ISE | Why ISE sends a CoA |
| --- | --- |
| Posture assessment finished (Unknown to Compliant or Noncompliant) | The session is authorized again and matches the compliant or noncompliant rule |
| Guest logged in through CWA, BYOD onboarding finished | The session is authenticated again so the final permissions apply |
| Profile changed (profiler CoA set to Port Bounce or Reauth) | Port Bounce on a single-session port, Reauth with several sessions, Packet-of-Disconnect for a wireless endpoint |
| MDM compliance changed | The session picks up the new MDM attributes |
| Adaptive Network Control (ANC) policy: Quarantine, Re_Authenticate, Port_Bounce, Shut_Down | The matching CoA; Shut_Down disables the switch port |

**ANC** runs on the Administration node: an administrator, or a third-party system through pxGrid, assigns an ANC policy to an endpoint's MAC or IP address, ISE sends the CoA, and an exception authorization rule on the `ANCPolicy` attribute returns the quarantine permissions. Quarantine and Re_Authenticate are the only two actions that can be combined.

> **Exam trap.** Port bounce is required when the new authorization changes the VLAN of a clientless device: only a link flap makes it request a new IP address. With several sessions on one port, ISE sends Reauth instead so the other sessions are not cut. A VLAN change for a device with a supplicant works with Reauth, because the supplicant renews DHCP itself.

<!-- section: coa-configuration | objectives: 6.4.1 -->
## Configuring CoA on the switch and ISE

```text
SW1(config)# aaa server radius dynamic-author
SW1(config-locsvr-da-radius)# client 10.10.1.20 server-key Rad1usK3y
SW1(config-locsvr-da-radius)# port 1700
SW1(config-locsvr-da-radius)# auth-type any
SW1(config-locsvr-da-radius)# exit
SW1(config)# radius-server vsa send authentication
```

`aaa server radius dynamic-author` makes the switch a CoA listener; `client` names each ISE node allowed to send CoA, with its key (or `server-key` sets one key for all clients); `port` sets the port on which the switch listens for CoA requests (set it explicitly so it matches the CoA port ISE uses for the device); `auth-type {any | all | session-key}` sets how the switch authorizes requests from CoA clients; the optional `ignore server-key` makes the switch ignore the server key. `authentication command bounce-port ignore` and `authentication command disable-port ignore` make the switch refuse those two CoA commands. `radius-server vsa send authentication` makes the switch recognize and use vendor-specific attributes (RADIUS attribute 26, such as cisco-av-pair) in authentication messages.

On ISE, the switch is a network device (Administration > Network Resources > Network Devices) with RADIUS enabled, the same shared secret, and the CoA port of its network device profile (Cisco: 1700).

**Reauthentication without CoA.** The switch also reauthenticates when the Session-Timeout attribute (27) from ISE expires. The Termination-Action attribute (29) decides what happens then: `RADIUS-Request` (ReAuthenticate) keeps the session up during reauthentication, `DEFAULT` or no value (Initialize) ends the session, so connectivity is lost during reauthentication (switch guide). In ISE this is the Reauthentication common task of the authorization profile, whose own description says the default "RADIUS-Request (0)" disconnects the session and "RADIUS-Request (1)" maintains connectivity: rely on the switch behavior of the two attribute values, not on the ISE numbering.

**Troubleshooting CoA.** The posture or guest flow stalls at the redirect: check that ISE is a `client` under `dynamic-author` with the right key and that no ACL or firewall blocks UDP 1700 from ISE to the switch. ISE Live Logs show the CoA event and its result; a NAK with Session Context Not Found means the switch no longer has the session.

> **Exam trap.** `aaa server radius dynamic-author` is the CoA listener, not the RADIUS server definition. A switch with `radius server` and `aaa authentication dot1x` but no `dynamic-author` authenticates users correctly and then never leaves the posture or guest redirect, because ISE's CoA is ignored.

<!-- section: key-points -->
## Key points

- Supplicant, authenticator, authentication server; EAPOL on the link, RADIUS to ISE. Ports default to `force-authorized`; `auto` allows only EAPOL, CDP and STP before authentication.
- Required commands: `aaa new-model`, `aaa authentication dot1x default group radius`, `dot1x system-auth-control`, `authentication port-control auto`, `dot1x pae authenticator`; `mab` for MAB; `aaa authorization network` to apply ISE results.
- MAB runs after 802.1X times out without EAPOL; it never runs once EAPOL is seen. `authentication order` sets the sequence, `authentication priority` the winner.
- Host modes: single-host (default), multi-host, multi-domain (data and voice), multi-auth (each client separately). Violation modes: shutdown, restrict, protect, replace.
- ISE: policy set, then authentication, exceptions, authorization; default MAB rule continues to authorization when the MAC is unknown; Process Host Lookup must be allowed.
- CoA (RFC 5176): Reauthenticate, Bounce host port, Disable host port, Session terminate (Disconnect-Request); CoA-ACK or CoA-NAK; UDP 1700 for Cisco devices, 3799 for others.
- Switch CoA listener: `aaa server radius dynamic-author` with `client`, `server-key` and `port`; ISE CoA port per profile, overridable per device; Send Message-Authenticator on by default. ANC: Quarantine, Shut_Down, Port_Bounce, Re_Authenticate.
- `authentication open` (Open1x) overrides `authentication port-control`. Termination-Action `RADIUS-Request` keeps the session during reauthentication, `DEFAULT` ends it.
