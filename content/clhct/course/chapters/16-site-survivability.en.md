With Webex Calling, call control is in the cloud. If a site loses its internet access, two phones on the same floor can no longer call each other. **Site Survivability** covers this case: a router on the site, the **Survivability Gateway**, takes over the registrations and gives a basic telephone service until the connection returns. This chapter explains what happens at the moment of failure, how to prepare the gateway, how calls leave the site, and what users lose in the meantime.

<!-- section: active-and-survivability | objectives: 1.5.1 -->
## Active mode and Survivability mode

| | Active mode | Survivability mode |
| --- | --- | --- |
| Situation | Normal | The site no longer reaches Webex |
| Phones registered to | The Webex cloud | The Survivability Gateway |
| Call control | Cloud | Gateway |
| Calls inside the site | Yes | Yes, **without any routing configuration** |
| Calls to other sites and to the PSTN | Yes | Only with a **local** circuit or SIP trunk on the gateway |
| Features | All | A basic set |

The switch is automatic:

1. In normal times, each phone receives in its **configuration file** the address, the host name and the port of the gateway.
2. Once a day, Webex sends the gateway what it needs to replace the cloud: authentication and routing information of the users of the location.
3. The connection breaks. The phone finds that Webex no longer answers, and registers to the gateway, over TLS.
4. In Survivability mode, the phone keeps trying to reach Webex.
5. When the connection has been back for at least **30 seconds**, registrations and call control return to the cloud.

> **Exam trap.** The phone finds the gateway in its configuration file, not in the DNS and not by DHCP. A phone that never downloaded its file **after** the gateway was assigned to its location doesn't know the gateway, even if the router is perfectly configured.

Survivability protects against the loss of the **connection to Webex**. It doesn't replace the power of the switches or a redundant internet access. For phones registered to Unified CM, Unified SRST plays the same role; the two functions can share one router.

<!-- section: design | objectives: 1.5.1 -->
## Designing the site

- The gateway is on the **local network** of the phones. If it were behind the same broken link as Webex, it would be useless.
- Several small locations of the same LAN can share one gateway (at most 50 ms of latency to the endpoints). A distant site needs its own.
- The gateway needs its own path to the provider: a voice card or a SIP trunk that **doesn't depend on the failed internet access**.

This last point decides many cases. A company has a gateway, but its PSTN comes from the cloud (Cloud Connected PSTN). During a failure, internal calls pass and external calls fail, emergency calls included. The gateway isn't broken: it has no local PSTN connection.

| Endpoint | Survivability |
| --- | --- |
| Cisco desk phones for Webex Calling (6800, 7800, 8800, 9800 series, 8875) | Yes |
| Conference phones 7832 and 8832 | Yes |
| Webex App on Windows and Mac | Yes |
| Webex App on a mobile | Not in the list |
| Cisco analog gateways and adapters (VG400 series, ATA 190 series) | Yes, with fewer features |
| Third-party phones | No |

<!-- section: control-hub | objectives: 1.5.1 -->
## Preparing the gateway in Control Hub

1. **Enroll** the router as a managed gateway. A small program, the connector, runs on the router and talks to Control Hub over HTTPS.
2. Assign the **Survivability Gateway** service to it.
3. Fill in three fields:

| Field | Value |
| --- | --- |
| **Location** | The location or locations to protect |
| **Host Name** | The name written in the CN or SAN of the gateway's certificate. It doesn't have to exist in the DNS |
| **IP Address** | The IPv4 address to which the phones register |

4. Download the configuration template, complete it and apply it to the router.
5. Launch a synchronization if you can't wait for the daily one.

The phone connects to the **IP address**, then compares the **host name** with the certificate. A new certificate with another name, without a correction in Control Hub, therefore breaks the registration in Survivability mode only.

> **Exam trap.** A user is added in the morning, and the internet access fails at noon. This user can't register to the gateway: the daily synchronization hasn't run since the creation. After an important change, use the **Sync** button. It can take several minutes.

<!-- section: certificate | objectives: 1.5.1 -->
## The certificate of the gateway

The phones register over TLS and verify the gateway. The certificate must come from a **publicly known** authority. A certificate of the company's private authority isn't supported, even if the company's computers trust it. Neither is a **wildcard** certificate.

```text
crypto pki trustpoint webex-sgw
 enrollment terminal
 fqdn sgw1.lyon.example.com
 subject-name cn=sgw1.lyon.example.com
 subject-alt-name sgw1.lyon.example.com
 revocation-check crl
 rsakeypair webex-sgw
!
sip-ua
 no remote-party-id
 retry invite 2
 transport tcp tls v1.2
 crypto signaling default trustpoint webex-sgw
 handle-replaces
```

The steps are those of chapter 15: request (`crypto pki enroll`), certificate of the issuing authority (`authenticate`), certificate of the gateway (`import`). The name must equal the **Host Name** of Control Hub.

| | Certificate of a Local Gateway | Certificate of a Survivability Gateway |
| --- | --- | --- |
| Verified by | Webex | The phones and the Webex App |
| Name compared with | The trunk in Control Hub | **Host Name** of the service |
| Public DNS record | Necessary | Not necessary |

<!-- section: ios-xe | objectives: 1.5.1 -->
## The configuration on IOS XE

```text
voice service voip
 ip address trusted list
  ipv4 <provider-address> <mask>
 allow-connections sip to sip
 supplementary-service media-renegotiate
 no supplementary-service sip refer
 no supplementary-service sip moved-temporarily
 sip
  asymmetric payload full
  registrar server
!
voice register global
 mode webex-sgw
 max-dn 50
 max-pool 50
!
voice class codec 1
 codec preference 1 g711ulaw
 codec preference 2 g711alaw
!
voice register pool 1
 id network 0.0.0.0 mask 0.0.0.0
 dtmf-relay rtp-nte
 voice-class codec 1
```

| Command | Role |
| --- | --- |
| `ip address trusted list` | SIP sources that don't register, such as the provider |
| `asymmetric payload full` | Needed for video calls between local devices |
| `registrar server` | CUBE accepts registrations. Without it, no phone can register |
| `mode webex-sgw` | Activates the function; the gateway listens for TLS on port **8933** |
| `max-pool` | Maximum number of **devices** |
| `max-dn` | Maximum number of **directory numbers**, each shared-line appearance included |
| `voice register pool` | Which devices are accepted, with which codecs and DTMF method |

`max-dn` is a calculation trap. Five phones that all share the same five numbers count for 5 × 5 = **25** numbers, not five. The advice is to set both limits to the maximum of the platform. If only the first phones of a large site register during a failure, compare the number of devices and appearances with these two values.

Don't add a SIP `bind` under `voice service voip`: it makes the registrations fail.

<!-- section: pstn-emergency | objectives: 1.5.1 -->
## External and emergency calls

Internal calls use the synchronized routing information. External calls use ordinary dial peers:

```text
voice class tenant 300
 sip-server ipv4:192.0.2.20:5060
 session transport udp
 bind all source-interface GigabitEthernet0/0/1
!
dial-peer voice 300 voip
 description Provider, outbound
 destination-pattern +1[2-9]..[2-9]......$
 translation-profile outgoing 300
 session protocol sipv2
 session target sip-server
 voice-class codec 1
 voice-class sip tenant 300
 dtmf-relay rtp-nte
 no vad
```

An inbound dial peer and the translation rules that the provider requires complete it (CLCOR chapters 41 and 42).

An emergency call must show a number that leads to the right place. The gateway deduces it from the caller's IP subnet:

```text
voice emergency response location 1
 elin 1 15550100
 subnet 1 192.168.100.0 /26
!
voice emergency response zone 1
 location 1
```

- The **location** links a subnet to an **ELIN**, a real number that the emergency center receives instead of the extension.
- The outbound dial peer for emergency numbers carries `emergency response zone 1`.
- The inbound dial peer for the ELIN carries `emergency response callback`: if the emergency center calls back, the gateway rings the **last device** that made the call.

A Wi-Fi network that doesn't follow the subnets can give the wrong place to a mobile user.

<!-- section: user-experience | objectives: 1.5.1 -->
## What users keep and what they lose

| Works in Survivability mode | Doesn't work |
| --- | --- |
| Calls inside the site, by extension | Conference and three-way calls |
| Hold, resume, attended and blind transfer | Park, pickup, barge, call pull (their softkeys don't look disabled) |
| Caller name and number | State of the monitored lines |
| Point-to-point video between compatible devices | Messages and meetings of the Webex App |
| Shared lines: a call rings on all the devices | On shared lines: line state, remote hold and resume, synchronized Do Not Disturb |

- The Webex App displays a banner. A Webex Calling call in progress at the moment of the switch **is ended**.
- A user who signs out of the app during the failure can't sign in again: the sign-in is in the cloud.
- A mobile with cellular data still reaches Webex. It stays in Active mode, and it may fail to reach the colleagues who are registered to the gateway.
- Call forwarding, hunt groups and a simple auto attendant need IOS XE 17.18.2 or later. They aren't copied from Control Hub: the administrator writes them **by hand** on the gateway. A `voice hunt-group` is `sequential` for **Top Down**, `parallel` for **Simultaneous**, `peer` for **Circular** and `longest-idle` for **Longest Idle**. **Weighted** has no equivalent.

> **Exam trap.** "The hunt group works every day but stays silent during the failure" isn't a synchronization fault. The daily synchronization brings users and extensions, not the call features.

<!-- section: colocation | objectives: 1.5.1 -->
## Local Gateway and Survivability Gateway on one router

A small site often wants one router for both. It is possible with CUBE, with these conditions:

- In Control Hub, the managed gateway has the **Survivability Gateway** service, not the Local Gateway service: unassign that one first. **Config Validation** isn't available for its trunk.
- High availability of CUBE isn't supported in this design.
- A border controller of another vendor can't do it: add a separate Cisco router for survivability.

Routing changes too. In normal times, a call from the provider goes to Webex. During the failure, it must go to the phone registered locally. A dial-peer group (chapter 14) can't make this choice: its destination is fixed. Only calls from Webex keep theirs. Calls from the provider and from the registered phones are routed by **number and preference**:

| Preference | Destination | Used when |
| --- | --- | --- |
| 0 | Phone registered on the gateway (dial peer created automatically) | Survivability mode |
| 2 | Trunk to Webex | Normal operation |
| 3 | Provider | A local phone calls outside while Webex is unreachable |

<!-- section: troubleshooting | objectives: 1.5.1 -->
## Symptoms during a test

| Symptom | Cause to check |
| --- | --- |
| No phone registers | Certificate name or authority, `registrar server`, port 8933, SIP `bind` |
| Only the newest users fail | No synchronization since their creation: `show voice register webex-sgw users brief` lists the users received |
| Registrations stop at a fixed number | `max-pool` or `max-dn` |
| Internal calls pass, external calls fail | No local trunk, or missing dial peer |
| Phones don't return to Webex | Connection not stable for 30 seconds |

Test before the real failure: cut the access to Webex for one test subnet, then make an internal, an external and an inbound call.

<!-- section: key-points -->
## Key points

- The Survivability Gateway is a Cisco router on the LAN. Phones learn it from their configuration file and switch alone, in both directions.
- Synchronization is daily, or immediate with **Sync**. It brings authentication and routing information, not features.
- Internal calls pass automatically. External and emergency calls need a **local** circuit or trunk.
- Public certificate whose name equals **Host Name**. No DNS record is necessary, no private authority is accepted.
- `mode webex-sgw`, `registrar server`, port 8933, `max-pool` for devices, `max-dn` for all line appearances.
- No conference, park or pickup. The call in progress in the Webex App ends at the switch.
- Together with a Local Gateway: Survivability Gateway service, CUBE only, routing by preference for calls from the provider and from local phones.
