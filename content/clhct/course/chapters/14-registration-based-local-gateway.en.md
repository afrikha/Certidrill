A company moves its phones to Webex Calling but keeps its telephone provider, or keeps part of its users on Unified CM. It needs a **Local Gateway**: a border element at the company, joined to the cloud by a **trunk**. There are two types of trunk, and the type is chosen once, when the trunk is created. This chapter gives the criteria of that choice, what every Local Gateway needs, then the full configuration of the registration-based trunk on CUBE. Chapter 15 does the same for the certificate-based trunk.

<!-- section: choosing-the-type | objectives: 1.4.2 -->
## Choosing the type of trunk

| Question | Registration-based | Certificate-based |
| --- | --- | --- |
| Who opens the connection? | The gateway only | Both sides |
| How does the gateway prove its identity? | Username and password (digest) | Signed certificate, mutual TLS |
| Address of the gateway | Private address behind any NAT, or public | Public, or static one-to-one NAT |
| Firewall | Outbound rules only | Inbound and outbound rules |
| Public DNS name | Not needed | Needed, in a domain verified in Control Hub |
| Which equipment? | CUBE only | CUBE and the other border controllers listed in Control Hub |
| Concurrent calls on one trunk | Up to 250 | More than 250 |
| **Config Validation** in Control Hub | Yes | No |

Read the stem and look for the requirement that eliminates one column:

- "The security team refuses any inbound rule", "the gateway has a dynamic public address": **registration-based**.
- "The border controller comes from another vendor", "one trunk must carry 600 calls", "one CUBE is shared by several customers of a partner", "Webex for Government": **certificate-based**.
- "Several hundred calls, but no public address": registration-based, with **several trunks** in a route group. The limit applies to one trunk, not to the company.

Beyond the limit of the trunk, Webex Calling refuses the extra call with `403 Forbidden`. The registration stays active, so the trunk isn't down: some calls pass and others don't, at the busiest hour. On the gateway, `show call active voice` helps to count the calls.

> **Exam trap.** The trunk type doesn't change what the trunk can reach. Both types carry calls to the PSTN and to Unified CM, and both encrypt signaling and media. "We need encryption" never decides between them.

<!-- section: common-needs | objectives: 1.4.2 -->
## What every Local Gateway needs

| Need | Detail |
| --- | --- |
| A location | Every trunk belongs to a location in Control Hub. Route groups are in chapter 33 |
| Signaling | SIP over TLS 1.2 |
| Media | SRTP with `AES_CM_128_HMAC_SHA1_80`, the only suite accepted by the commercial Webex Calling service |
| Address | IPv4 on the interface toward Webex |
| Time and names | NTP, because a wrong clock invalidates certificates, and DNS, because the Webex side uses SRV names |
| Trust | The Cisco root CA bundle, which contains the root that signs the Webex certificates |
| Access list | The Webex Calling networks, the Unified CM servers and the provider in the **trusted list** |
| Firewall | No SIP inspection (SIP ALG) that rewrites the messages. The ports are in chapter 23 |

This part of the configuration is almost the same for both types:

```text
crypto pki trustpool import clean url https://www.cisco.com/security/pki/trs/ios_core.p7b
!
voice service voip
 ip address trusted list
  ipv4 <webex-calling-network> <mask>
 mode border-element
 allow-connections sip to sip
 no supplementary-service sip refer
 stun
  stun flowdata agent-id 1 boot-count 4
  stun flowdata shared-secret 0 <password>
 sip
  asymmetric payload full
  early-offer forced
!
voice class codec 100
 codec preference 1 g711ulaw
 codec preference 2 g711alaw
!
voice class stun-usage 100
 stun usage firewall-traversal flowdata
 stun usage ice lite
!
voice class srtp-crypto 100
 crypto 1 AES_CM_128_HMAC_SHA1_80
```

- `trustpool import clean` replaces the old bundle. It is the trust in **Webex**, and it is needed even when the gateway has no certificate of its own.
- By default, CUBE blocks SIP messages from addresses outside the trusted list. The IP addresses written as a dial peer's session target are trusted automatically. Webex is reached by name, so its networks must be added.
- STUN packets sent on the media path open the firewall for the return media.
- **ICE Lite** lets the media take the direct path between a phone on the site and the gateway, when the call needs no media service in the cloud. The phone must reach the gateway's Webex-facing interface without NAT. A recorded call, for example, stays in the cloud. ICE works only between two IP call legs: with an ISDN PRI, internal loopback dial peers are needed.
- Behind a web proxy, `ip http client proxy-server` must come before the `trustpool import`.

Video through a Local Gateway isn't supported. `voice-class sip audio forced` on the Webex dial peer keeps the calls to audio.

<!-- section: control-hub-side | objectives: 1.4.2 -->
## What Control Hub gives you

Create the trunk first: choose the location, a name and the type **Registering**. The device type, the address and the number of calls are asked only for the certificate-based type. Control Hub then displays values that belong to this trunk only.

| Value in Control Hub | Example | Where it goes in CUBE |
| --- | --- | --- |
| **Register Domain** | `10203040.us10.bcld.webex.com` | `registrar`, `sip-server`, second `realm` |
| **Trunk Group OTG/DTG** | `lyon4821_lgu` | URI class, `From` rule |
| **Line/Port** | `Lyon7304_LGU@10203040…` | `credentials number` (the part before `@`) |
| **Outbound Proxy Address** | `dfw04.sipconnect-us.bcld.webex.com` | `outbound-proxy` |
| Username and password | `Lyon4821_LGU` | `credentials`, `authentication` |

The password is shown when the trunk is created. If it is lost, **Retrieve Username and Reset Password** generates new credentials. The gateway still holds the old ones, so the trunk stops until it is updated: do it outside business hours.

**Dual Identity Support** decides which caller identities Webex sends on an outbound call:

| Setting | `From` | `P-Asserted-Identity` |
| --- | --- | --- |
| Enabled | The number to display, for example the main number of the location | The user's direct line; the two may differ |
| Disabled | The number to display | Same value as `From` |

This is what **Webex** sends. What the provider receives also depends on CUBE. With `asserted-id pai` in the Webex tenant, as below, CUBE copies the `P-Asserted-Identity` of Webex into both headers toward the provider. Without it, both headers take the value of `From`.

<!-- section: registration | objectives: 1.4.2 -->
## The registration on CUBE

The tenant (CLCOR chapter 42) holds everything that belongs to Webex:

```text
crypto pki trustpoint EmptyTP
 revocation-check none
!
sip-ua
 timers connection establish tls 5
 transport tcp tls v1.2
 crypto signaling default trustpoint EmptyTP cn-san-validate server
 tcp-retry 1000
!
voice class tenant 100
 registrar dns:10203040.us10.bcld.webex.com scheme sips expires 240 refresh-ratio 50 tcp tls
 credentials number Lyon7304_LGU username Lyon4821_LGU password 0 <password> realm BroadWorks
 authentication username Lyon4821_LGU password 0 <password> realm BroadWorks
 authentication username Lyon4821_LGU password 0 <password> realm 10203040.us10.bcld.webex.com
 no remote-party-id
 sip-server dns:10203040.us10.bcld.webex.com
 connection-reuse
 srtp-crypto 100
 session transport tcp tls
 no session refresh
 url sips
 error-passthru
 rel1xx disable
 asserted-id pai
 bind control source-interface GigabitEthernet0/0/1
 bind media source-interface GigabitEthernet0/0/1
 no pass-thru content custom-sdp
 sip-profiles 100
 outbound-proxy dns:dfw04.sipconnect-us.bcld.webex.com
 privacy-policy passthru
```

| Line | Role |
| --- | --- |
| `EmptyTP` | An empty trustpoint. The command needs a name, but this trunk needs **no** certificate |
| `cn-san-validate server` | The gateway accepts the connection only if the expected name is in the certificate of the Webex proxy |
| `registrar` … `expires 240 refresh-ratio 50` | Refreshes the registration at half of 240 seconds |
| `credentials` | Answers the challenge of the REGISTER |
| `authentication`, second line | Answers the challenge of the **calls**, whose realm is the register domain |
| `outbound-proxy` | Where the messages are really sent. The register domain is an identity, not the destination |
| `connection-reuse` | Uses the open connection in both directions |

What happens on the network:

1. The gateway asks DNS for the SRV record of the outbound proxy, then for its address.
2. It opens the TLS connection and checks the certificate of Webex.
3. It sends a REGISTER without credentials and receives `401 Unauthorized`.
4. It repeats the REGISTER with the digest response and receives `200 OK`.
5. Calls from Webex arrive on this same connection. That is why no inbound rule is needed.

> **Exam trap.** The first `401` is normal. A fault is a `401` **repeated** after the REGISTER that carries the credentials: compare the username, the password and the realm with Control Hub.

<!-- section: identify-the-trunk | objectives: 1.4.2 -->
## Identifying the trunk in each direction

The OTG/DTG value works like a label on each call.

```text
voice class uri 100 sip
 pattern dtg=lyon4821_lgu
!
voice class sip-profiles 100
 rule 10 request ANY sip-header SIP-Req-URI modify "sips:" "sip:"
 rule 80 request ANY sip-header From modify ">" ";otg=lyon4821_lgu>"
```

- **From Webex to the gateway**, the request URI contains `dtg=`. The URI class recognizes it, and the call matches the Webex dial peer.
- **From the gateway to Webex**, rule 80 adds `otg=` to the `From` header, so that Webex knows which trunk sends the call.
- Rule 10 is one of a series (10 to 70, and 90) that changes `sips:` into `sip:` in the headers. The connection still uses TLS.

```text
dial-peer voice 100 voip
 description Webex Calling
 max-conn 250
 destination-pattern BAD.BAD
 session protocol sipv2
 session target sip-server
 incoming uri request 100
 voice-class codec 100
 dtmf-relay rtp-nte
 voice-class stun-usage 100
 no voice-class sip localhost
 voice-class sip tenant 100
 srtp
 no vad
```

`destination-pattern BAD.BAD` is a dummy value: a dial peer needs a pattern to be usable for outbound calls, but the choice is made by **dial-peer groups**. A call that enters by one side leaves by the other, whatever the digits:

```text
voice class dpg 100
 dial-peer 100
voice class dpg 200
 dial-peer 200
!
dial-peer voice 100 voip
 destination dpg 200
dial-peer voice 200 voip
 destination dpg 100
```

Dial peer 200 is the provider, recognized by its address in the `Via` header (`voice class uri 200 sip`, then `incoming uri via 200`). With Unified CM in the middle, the principle is the same with four groups: Unified CM sends its Webex calls and its PSTN calls to CUBE on two SIP trunks with **different ports**, and the port tells CUBE which way to send them. Chapter 53 covers the dial plan of that design.

<!-- section: check | objectives: 1.4.2 -->
## Checking the result

A CUBE enrolled in Control Hub as a **managed gateway**, with the **Local Gateway** service assigned to its trunk, can use **Config Validation**. Control Hub compares the running configuration with the values of the trunk and shows, section by section, **No issues found**, **Missing**, **Misconfigured** or **Ordering**. It checks the Webex side: the tenant, the SIP profile, the global settings, the Webex dial peers. It does **not** check the provider, Unified CM or the whole dial plan. A clean result with failing PSTN calls sends you to the other side of the gateway.

| Evidence | Cause to check |
| --- | --- |
| TLS fails before any REGISTER | CA bundle missing, wrong clock, outbound port or DNS |
| `401` after the REGISTER with credentials | Password reset in Control Hub, wrong username or realm |
| Registered, but calls from Webex don't match dial peer 100 | `dtg=` pattern different from the trunk |
| Registered, no audio from the cloud | Media ports, STUN lines (chapter 23) |
| `403 Forbidden` only at the busiest hour | Concurrent call limit of the trunk |
| Calls refused by CUBE, reason **Toll fraud call rejected** (`show voice iec description`) | Source missing from the trusted list |

> **Exam tip.** Trunk **online** in Control Hub proves the registration, not the calls. The status is refreshed every few minutes: after a correction, wait before you conclude. Chapter 34 covers the statuses and their messages.

<!-- section: key-points -->
## Key points

- Registration-based: CUBE only, outbound connection, digest credentials, any NAT, no certificate on the gateway.
- Certificate-based: more calls on one trunk, other vendors' border controllers, shared CUBE, Webex for Government.
- To exceed the limit of one registration-based trunk, put several in a route group. Extra calls receive `403 Forbidden`.
- Both types need TLS 1.2, SRTP with SHA1_80, the CA bundle, NTP, DNS and the trusted list.
- Register Domain → `registrar` and `sip-server`; Outbound Proxy Address → `outbound-proxy`; OTG/DTG → `dtg=` on arrival, `otg=` on departure.
- Two `authentication` lines: realm `BroadWorks`, and the register domain for calls.
- A first `401` is normal; a repeated one points to the credentials.
- **Config Validation** covers the Webex side of a registration-based trunk, not the PSTN or Unified CM side.
