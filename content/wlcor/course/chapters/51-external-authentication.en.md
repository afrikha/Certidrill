On an Enterprise SSID, nobody shares a key. Each user or device proves its identity to a server, and the wireless network only carries the conversation. Topic 5.1 asks you to configure authentication mechanisms **outside the controller**: 802.1X with a RADIUS server such as Cisco ISE, and LDAP directories. This chapter gives the wireless side, on a Catalyst 9800 and on the Meraki dashboard. Client profiles are in chapter 54, and authentication on the controller itself in chapter 53.

<!-- section: roles | objectives: 5.1.1 -->
## Who does what

| Role | Who | Task |
| --- | --- | --- |
| Supplicant | The client | Runs the EAP method, holds the credential |
| Authenticator | The Catalyst 9800, or the Meraki access point | Relays EAP between the air and RADIUS, opens or refuses access |
| Authentication server | ISE or another RADIUS server | Runs the EAP method, checks the credential, returns the decision |

The order on the air is association first, then EAP, then the 4-way handshake. EAP gives the client and the server a common secret; the server sends the resulting key to the authenticator, and the handshake builds the encryption keys from it. If EAP fails, there is no handshake at all.

The authenticator doesn't need to know the EAP method. It copies EAP messages into the RADIUS attribute **EAP-Message** and back. So you choose PEAP or EAP-TLS on the client and on the server, **not on the WLAN**.

> **Exam trap.** With a Catalyst 9800 and central authentication, the RADIUS client is the **controller**: add its address in ISE. On the Meraki dashboard without a proxy, **each gateway access point** is a RADIUS client: the server must know all of them, or their management subnet. With FlexConnect **local authentication** on a 9800, the access points send the requests too. Cisco's note on this design (IOS XE 17.3) adds that change of authorization isn't supported.

<!-- section: eap-methods | objectives: 5.1.1 -->
## Choosing the EAP method

| Method | The client proves itself with | Certificate on the server | Certificate on the client |
| --- | --- | --- | --- |
| **PEAP-MSCHAPv2** | User name and password, in a TLS tunnel | Yes | No |
| **EAP-TLS** | Its certificate and private key | Yes | **Yes** |
| **EAP-TTLS** | An older method in the tunnel, such as PAP | Yes | Not required |
| **EAP-FAST** | Password or certificate, in a tunnel | Depends on the setup | Not required |
| **TEAP** (RFC 9930) | Inner methods in a tunnel: machine and user, one after the other | Yes | Depends on the inner method |

Read the requirement, then choose:

- "No password that can be stolen" or "managed devices with a PKI": **EAP-TLS**.
- "Users type their directory password, no certificate on the clients": **PEAP**.
- "Prove that the computer is ours **and** who the user is, in one authentication": **TEAP** with both inner methods.

**Two checks, two directions.** In PEAP, EAP-TTLS, TEAP and EAP-TLS, the client checks the server's certificate before it sends anything secret. In EAP-TLS, the server also checks the client's certificate. The failures don't look alike:

| Who refuses | What is missing | Where you see it |
| --- | --- | --- |
| The client | Trust in the CA that signed the server certificate, or the right server name | The client stops, or asks the user to accept a certificate. The server has no wrong password to report |
| The server | The CA of the client certificate, a valid date, or a certificate that isn't revoked | An Access-Reject and a reason in the server log |

> **Exam trap.** Turning off server validation on the clients "fixes" the first case, and lets a rogue access point with its own RADIUS server collect passwords. The right answer is to deliver the CA and the server name to the clients.

<!-- section: wlc-radius | objectives: 5.1.1 -->
## The 9800 configuration

Four objects follow each other: server, server group, method list, WLAN.

```text
WLC-1(config)# aaa new-model
WLC-1(config)# radius server ISE-1
WLC-1(config-radius-server)# address ipv4 10.10.1.21 auth-port 1812 acct-port 1813
WLC-1(config-radius-server)# key ExampleSharedSecret
WLC-1(config-radius-server)# exit
WLC-1(config)# aaa group server radius ISE-GROUP
WLC-1(config-sg-radius)# server name ISE-1
WLC-1(config-sg-radius)# server name ISE-2
WLC-1(config-sg-radius)# exit
WLC-1(config)# aaa authentication dot1x CORP-AUTHC group ISE-GROUP
WLC-1(config)# aaa authorization network default group ISE-GROUP
WLC-1(config)# wlan CORP 10 CORP
WLC-1(config-wlan)# no security wpa akm dot1x
WLC-1(config-wlan)# no security wpa wpa2
WLC-1(config-wlan)# security wpa akm dot1x-sha256
WLC-1(config-wlan)# security wpa wpa3
WLC-1(config-wlan)# security pmf mandatory
WLC-1(config-wlan)# security dot1x authentication-list CORP-AUTHC
WLC-1(config-wlan)# no shutdown
```

`ISE-2` is defined in the same way as `ISE-1`. This WLAN is **WPA3-Enterprise**. A new WLAN is WPA2 with AES and 802.1X, so for **WPA2-Enterprise** you only add the authentication list. No SSID appears before a **policy tag** links the WLAN to a policy profile and the access points receive this tag (chapter 41).

| Enterprise mode | Key management | Who can connect |
| --- | --- | --- |
| WPA2 | 802.1X | WPA2 clients; not allowed in 6 GHz |
| WPA3 only | 802.1X with SHA-256, PMF required | WPA3 clients |
| WPA3 transition | Both, PMF optional | WPA2 and WPA3 clients on one SSID |
| WPA3 192-bit | Suite B, GCMP-256 | Clients with EAP-TLS only; the server must use a permitted TLS cipher suite |

What the server returns is used only if the policy profile has `aaa-override`: VLAN (attributes 64, 65 and 81), ACL, session timeout. `aaa-override vlan fallback` keeps the client on the VLAN of the policy profile when the VLAN returned by the server isn't available. Without the option `aaa-override`, the client connects, but in the default VLAN (chapter 46).

Other needs, other settings:

| Need | Setting |
| --- | --- |
| Requests leave from another address than the wireless management interface | `ip radius source-interface` in the server group. Large requests are then cut at the MTU of this interface, instead of about 1396 bytes |
| Two servers of a group share the work | `load-balance method least-outstanding`. Disabled by default; for 802.1X without accounting, not for central web authentication |
| One server authenticates, another one authorizes | `security dot1x authorization-list` in the WLAN. **Both** must return an Access-Accept |
| NAS-Identifier contains the site or the SSID, not the system name | `nas-id option1` in a wireless AAA policy, called by `aaa-policy` in the policy profile |
| The domain of the user name selects the server | `aaa-realm enable` in the same policy. An unknown domain is refused; a name without a domain goes to the default server |
| Fewer accounting messages | `no accounting-interim` in the policy profile, which must be disabled first |

> **Exam trap.** The method list needs the type `dot1x`. A `login` list is for web authentication and administrators, and a `network` list is for authorization.

<!-- section: server-failure | objectives: 5.1.1 -->
## When a server doesn't answer

Several servers in a group help only if the controller notices that one is dead:

```text
WLC-1(config)# radius-server dead-criteria time 5 tries 3
WLC-1(config)# radius-server deadtime 5
WLC-1(config)# radius server ISE-1
WLC-1(config-radius-server)# automate-tester username probe-user probe-on
```

- **Dead criteria**: how long without a valid answer (seconds), and how many timeouts in a row, before the server is marked dead. **Both** values must be reached, and only retransmissions count as timeouts.
- **Deadtime**: how many **minutes** it stays out of use; the default is 0. Then the controller marks it up and tries again.
- **Automate tester**: the controller tests the server itself. The user name can be fictitious: it doesn't have to exist on the server.

Only silence counts. A server that answers while its directory is down stays "alive", and the controller keeps it.

Since IOS XE 17.18.1, a **survivability cache** can keep successful authentications (24 hours by default) and use them while the servers can't be reached. A client without a valid entry must wait.

Cisco advises a server timeout of **at least 5 seconds**. Behind a load balancer, balance per client with the **Calling-Station-ID**, not with the UDP source port: all messages of one EAP exchange must reach the same server.

**No answer isn't a refusal.** RFC 3579 tells the server to discard a request **silently** when the integrity check made with the shared secret (Message-Authenticator) fails. A wrong secret then looks like a dead server. But a Meraki page lists it among the causes of an Access-Reject, so read the server log before you conclude:

| Evidence | Meaning |
| --- | --- |
| Access-Reject | The server is reached and refuses, generally the identity or a rule |
| Requests repeated, no answer | Route, firewall, server stopped, controller not declared on the server, or wrong secret |
| Access-Challenge, then nothing from the client | The client gave up: often certificate trust |
| Access-Accept, wrong VLAN | Authorization result ignored: look at AAA override |

The commands `wireless security dot1x` set the EAP timers for the whole controller. The defaults suit most networks. For `request timeout`, Cisco gives about 2 seconds in most cases, and up to 30 seconds for slow clients such as phones. Increase `identity-request timeout` when users must type a one-time password or insert a smart card.

<!-- section: ldap | objectives: 5.1.1 -->
## LDAP: a directory, not a RADIUS server

LDAP knows nothing about EAP. When the controller uses an LDAP directory for 802.1X, the controller itself must run the EAP method, with **local EAP** (chapter 53). The directory only holds the users. The search must return **exactly one** entry: if the filter matches several, the result is an error.

```text
WLC-1(config)# ldap server DIR-1
WLC-1(config-ldap-server)# ipv4 10.10.1.30
WLC-1(config-ldap-server)# bind authenticate root-dn reader@example.com password ExamplePassword
WLC-1(config-ldap-server)# base-dn CN=Users,DC=example,DC=com
WLC-1(config-ldap-server)# search-filter user-object-type Person
WLC-1(config-ldap-server)# exit
WLC-1(config)# aaa group server ldap DIR-GROUP
WLC-1(config-ldap-sg)# server DIR-1
```

The method lists aren't the same for the two uses:

| | Web authentication with LDAP | 802.1X with LDAP |
| --- | --- | --- |
| Authentication list | `aaa authentication login ... group DIR-GROUP` | `aaa authentication dot1x ... local` |
| Credential list | `aaa authorization credential-download ... group DIR-GROUP` | The same |
| Who checks the password | The directory: the controller binds as the user | The **controller**, with the password that the directory returns |
| Methods | Not applicable | PEAP-GTC works with certain directories. PEAP-MSCHAPv2 generally fails, because the password never arrives in clear text |

LDAP uses port 389 by default. `mode secure no-negotiation` adds TLS and needs certificates.

> **Exam trap.** "Point the dot1x list to the LDAP group" looks logical and is wrong: the list stays **local**, and only the credential download goes to LDAP. If users must use PEAP-MSCHAPv2 with Active Directory, place a RADIUS server such as ISE in between.

<!-- section: dashboard | objectives: 5.1.1 -->
## Enterprise SSIDs on the Meraki dashboard

In the access control settings of the SSID, choose **Enterprise with my RADIUS server**, then enter the server address, port (1812 by default) and secret. The access points send the requests.

| Need | Dashboard setting |
| --- | --- |
| Hundreds of access points, and the server can't list them | **Meraki proxy**: requests come from the Meraki cloud. The server needs a public address, and CoA must be off |
| RADIUS crosses an untrusted network | **RadSec**: RADIUS in TLS over TCP, with certificates on both sides. Not with the proxy |
| VLAN from the server | **RADIUS override** of the VLAN tag |
| Group policy from the server | An attribute such as Filter-Id whose value is the name of the group policy (chapter 46) |
| No RADIUS server at all | Accounts hosted in the Meraki cloud. New clients can't authenticate while the cloud is unreachable |

The **Test** button sends a login from every access point and lists which ones passed. Three results are easy to misread. An access point that fails alone probably isn't declared on the server. If the server accepts **only EAP-TLS, the test always fails**, even when clients connect. And the identity `meraki_8021x_test` in the server log is a periodic check by the Meraki devices: any answer, even a refusal, proves that the server is reachable.

On the Catalyst 9800, the protection equivalent to RadSec is **RADIUS over DTLS**, on UDP port 2083 by default. It is configured on the command line under `radius server`, with a trustpoint for each side. The shared secret is always `radius/dtls`. If the configuration contains a host name for the server, it must match a name in the server's certificate exactly.

<!-- section: case | objectives: 5.1.1 -->
## Case: one site, two causes

A clinic moves its SSID `CORP` to a new pair of ISE servers. Doctors with managed laptops (EAP-TLS) connect. Nurses with PEAP on tablets don't: the tablets ask to trust a certificate, then stop. The next day, the second server takes over for an hour, and nobody connects.

1. EAP-TLS works, so the controller, the secret and the WLAN are right for the first server.
2. The tablets refuse the **server certificate**: the new servers use a CA that their profile doesn't contain. Deliver the CA through mobile device management.
3. During the takeover, the controller repeats its requests without an answer. The network path to the second server is open, and its log shows requests discarded for an invalid Message-Authenticator: the shared secret was typed wrongly. No Access-Reject exists, which already excluded the users' credentials.

<!-- section: key-points -->
## Key points

- Association, EAP, then the 4-way handshake. The EAP method is chosen on the client and the server, not on the WLAN.
- RADIUS client: the controller on a 9800, each gateway access point on the dashboard, the cloud with the proxy.
- PEAP: certificate on the server only. EAP-TLS: on both sides. TEAP: machine and user in one authentication.
- 9800: server, group, `dot1x` list, WLAN; `aaa-override` to use what the server returns.
- Dead criteria (both values), deadtime in minutes, automate tester; timeout of 5 seconds or more. Only silence makes a server dead.
- Wrong shared secret: a server that follows RFC 3579 discards the request without an answer. Its log confirms the cause.
- LDAP for 802.1X: `dot1x` list local, credential download to LDAP, local EAP on the controller.
- Dashboard: the test always fails with an EAP-TLS-only server; proxy and RadSec exclude each other.
