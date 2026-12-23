With a certificate-based trunk, the gateway doesn't log in to Webex. Each side presents a certificate, and Webex accepts the gateway because the **name** in the certificate is the name of the trunk. This one name must therefore be identical everywhere: in Control Hub, in the public DNS, in the certificate and in the SIP messages. This chapter follows it through the whole configuration, up to the OPTIONS messages that bring the trunk online. The choice between the two types, and what both have in common, are in chapter 14.

<!-- section: one-name | objectives: 1.4.1 -->
## One name in five places

A company creates a trunk for the gateway `cube1.lgw.example.com`, port 5061:

| Place | What it contains |
| --- | --- |
| Control Hub, domain | `lgw.example.com`, **verified** or claimed by the organization |
| Control Hub, trunk | The address `cube1` + the domain + port 5061 |
| Public DNS | An **A record** for `cube1.lgw.example.com`, toward the public IPv4 address |
| Certificate | `cube1.lgw.example.com` as common name (CN) or in the subject alternative names (SAN) |
| SIP `Contact` header | `sip:cube1.lgw.example.com:5061;transport=tls` |

Most faults of this trunk are a difference between two of these lines. When a stem shows several of them, compare the names character by character before you look at anything else.

> **Exam trap.** Control Hub converts the trunk name to **lowercase**. A certificate issued for `CUBE1.lgw.example.com` doesn't match, and the trunk can't come up. Ask for the certificate in lowercase.

<!-- section: control-hub-trunk | objectives: 1.4.1 -->
## Creating the trunk in Control Hub

1. Verify the domain: Control Hub gives a token, you publish it in a DNS TXT record, and Webex checks it.
2. Create a trunk in a location, with the type **Certificate-based**.
3. Choose the **Device Type**: CUBE, or another supported border controller.
4. Enter the address: an **FQDN** (host, domain and port) or an **SRV** name.
5. Enter the maximum number of concurrent calls.
6. Note the **Webex Calling edge proxy address** displayed at the end. The gateway sends its messages there.

The address must be unique in the organization, **even with a different port**. If the **Save** button isn't available, look first for another trunk that already uses this name.

The maximum number of calls can be changed later. The FQDN, the SRV name and the port can't: create a new trunk, move the traffic to it, and delete the old one. Control Hub deletes only a trunk that isn't in use.

| | FQDN | SRV |
| --- | --- | --- |
| Points to | One gateway | One or several gateways |
| DNS | One A record | An SRV record with the prefix `_sips._tcp`, then the A record of each target |
| Port | Written in Control Hub | Read in the SRV record |
| Distribution of the calls from Webex | None | Priority and weight of the SRV records |

```text
_sips._tcp.lgws.lgw.example.com. 300 IN SRV 10 50 5061 cube1.lgw.example.com.
_sips._tcp.lgws.lgw.example.com. 300 IN SRV 10 50 5061 cube2.lgw.example.com.
cube1.lgw.example.com.           300 IN A   203.0.113.10
cube2.lgw.example.com.           300 IN A   203.0.113.11
```

Here the trunk is named `lgws.lgw.example.com`, and the calls are shared between two gateways of equal priority and weight. Cisco recommends the same listening port on all the gateways of one SRV name.

An SRV name distributes new calls. It doesn't save the calls in progress on a gateway that fails. For that, use a CUBE **high availability** pair: an active and a standby router share virtual addresses, and Webex sees a single Local Gateway.

> **Exam trap.** The FQDN of the trunk must be an **A record**. A CNAME alias that leads to the right address, and that every browser follows, isn't accepted for a trunk.

<!-- section: reachability | objectives: 1.4.1 -->
## Making the gateway reachable

Webex opens connections **toward** the gateway. This is the great difference with the registration-based trunk:

| Direction | Signaling (TLS) | Media (SRTP) |
| --- | --- | --- |
| Webex to gateway | To the port chosen in Control Hub, for example TCP 5061 | To the UDP range of the gateway |
| Gateway to Webex | To TCP 5062 | To the UDP ports of Webex |

The gateway needs a public IPv4 address, or a private address with **static one-to-one NAT**. A shared public address with dynamic ports (PAT) doesn't suit this trunk, because Webex could never open the connection. The complete list of ports is in chapter 23.

<!-- section: certificate | objectives: 1.4.1 -->
## Installing the certificate

The certificate of the gateway must be:

- signed by a **public certification authority** that Webex supports. A certificate of the company's own authority, or self-signed, is refused;
- valid, with a complete chain, and not revoked;
- issued for the exact name of the trunk. **Wildcard** certificates (`*.lgw.example.com`) aren't supported.

With an SRV trunk, the SRV name must be in the CN or SAN. Add the names of the gateways behind it too: the certificate is then correct in every reading of the documentation.

```text
crypto key generate rsa general-keys exportable label lgw-key modulus 4096
!
crypto pki trustpoint LGW_CERT
 enrollment terminal pem
 fqdn none
 subject-name cn=cube1.lgw.example.com
 subject-alt-name cube1.lgw.example.com
 revocation-check none
 rsakeypair lgw-key
 hash sha256
!
crypto pki enroll LGW_CERT
crypto pki authenticate LGW_CERT
crypto pki import LGW_CERT certificate
!
sip-ua
 crypto signaling default trustpoint LGW_CERT
 transport tcp tls v1.2
!
crypto pki trustpool import clean url https://www.cisco.com/security/pki/trs/ios_core.p7b
```

| Command | What you paste or obtain |
| --- | --- |
| `crypto pki enroll` | Produces the signing request (CSR) to send to the authority |
| `crypto pki authenticate` | You paste the certificate of the **intermediate authority** that signed yours |
| `crypto pki import … certificate` | You paste the certificate of the **gateway** |
| `crypto signaling default trustpoint` | SIP now presents this certificate |
| `crypto pki trustpool import` | Installs the public roots that verify **Webex** |

The two directions of trust are separate. The trustpoint `LGW_CERT` proves the gateway to Webex; the trustpool lets the gateway verify Webex. If one of the two is missing, mutual TLS fails.

> **Exam trap.** A trunk that worked for months and stops one morning, with no change on the network: check the **expiry date** of the certificate first. After the renewal, import the new certificate and check that `sip-ua` still names the right trustpoint.

<!-- section: sip-names | objectives: 1.4.1 -->
## Putting the name in the SIP messages

By default, CUBE writes its IP address in `Contact`. Webex wouldn't find the name of the trunk there. A SIP profile replaces it:

```text
voice class uri 100 sip
 pattern cube1.lgw.example.com
!
voice class sip-profiles 100
 rule 10 request ANY sip-header Contact modify "@.*:" "@cube1.lgw.example.com:"
 rule 20 response ANY sip-header Contact modify "@.*:" "@cube1.lgw.example.com:"
!
voice class tenant 100
 no remote-party-id
 sip-server dns:us25.sipconnect.bcld.webex.com
 srtp-crypto 100
 localhost dns:cube1.lgw.example.com
 session transport tcp tls
 no session refresh
 error-passthru
 rel1xx disable
 asserted-id pai
 bind control source-interface GigabitEthernet0/0/1
 bind media source-interface GigabitEthernet0/0/1
 no pass-thru content custom-sdp
 sip-profiles 100
 privacy-policy passthru
```

Compare it with the tenant of chapter 14:

| Line | Registration-based | Certificate-based |
| --- | --- | --- |
| `registrar`, `credentials`, `authentication` | Yes | **No** |
| `outbound-proxy` | Yes | No: `sip-server` is the edge proxy address |
| `localhost dns:` | No | The name of the trunk |
| Recognizes a call from Webex by | `dtg=` in the request URI | The name of the trunk in the request URI |
| Identifies itself by | `otg=` in `From` | The name in `Contact` and in the certificate |

An extract with `credentials` and a signed certificate for the same trunk mixes the two models: one of them is wrong.

By default, CUBE doesn't forward the headers that it doesn't process. If the provider needs the `Geolocation` header for the emergency calls of mobile workers, add `pass-thru headers unsupp`.

For the Webex side, `sip-server` takes the **SRV** address of the edge proxy given by Control Hub. The older addresses of single hosts are no longer supported here.

**Behind static NAT**, the messages also contain the private address, in the SDP in particular. Webex would send the audio to an address that it can't reach. The outbound profile then replaces the private address by the public one, and an inbound profile does the opposite:

```text
voice service voip
 sip
  sip-profiles inbound
!
voice class sip-profiles 100
 rule 41 request ANY sdp-header Audio-Connection-Info modify "IN IP4 10.80.13.12" "IN IP4 203.0.113.10"
 rule 40 response ANY sdp-header Audio-Connection-Info modify "IN IP4 10.80.13.12" "IN IP4 203.0.113.10"
!
voice class tenant 100
 sip-profiles 110 inbound
```

This extract shows one pair of rules. The full profile treats every line that carries the address: session owner, connection, RTCP and ICE candidates.

<!-- section: options-keepalive | objectives: 1.4.1 -->
## The OPTIONS keepalive

Without registration, how does Webex know that the gateway is alive? By SIP `OPTIONS` messages. Both sides send them, and both must answer. They are **necessary** for the trunk to be online.

```text
voice class sip-profiles 115
 rule 10 request OPTIONS sip-header Contact modify "<sip:.*:" "<sip:cube1.lgw.example.com:"
!
voice class sip-options-keepalive 100
 description Keepalive for Webex Calling
 up-interval 5
 transport tcp tls
 sip-profiles 115
!
dial-peer voice 100 voip
 description Webex Calling
 destination-pattern BAD.BAD
 session protocol sipv2
 session target sip-server
 incoming uri request 100
 voice-class codec 100
 voice-class stun-usage 100
 voice-class sip tenant 100
 voice-class sip options-keepalive profile 100
 dtmf-relay rtp-nte
 srtp
 no vad
```

The keepalive needs **its own** SIP profile. Profile 115 writes the name in the `Contact` header of the OPTIONS sent by the keepalive. If it is missing, the OPTIONS leave with an IP address, and Webex can't link them to the trunk.

The keepalive also works for CUBE: if Webex no longer answers, or answers `503` or `505`, the dial peer goes to busyout and calls take another route (CLCOR chapter 43). Any other error code, such as `400`, proves that the other side is active.

> **Exam trap.** On the registration-based trunk, the REGISTER keeps the connection alive. On the certificate-based trunk, a perfect certificate and an open firewall aren't enough: without OPTIONS in both directions, the trunk isn't online.

<!-- section: troubleshooting | objectives: 1.4.1 -->
## Finding the broken link

Follow the order in which Webex uses the name: DNS, network, TLS, SIP.

| Evidence | Cause | Correction |
| --- | --- | --- |
| The name isn't resolved | Record missing, or CNAME | Publish the A record, or the SRV and its targets |
| Name resolved, no connection | Inbound rule, NAT or port different from the trunk | Open the port chosen in Control Hub |
| TLS refused: unknown authority | Private or unsupported authority, chain incomplete | Certificate of a supported public authority |
| TLS refused: name | Name absent from CN and SAN, wildcard, capital letters | New certificate with the exact name |
| TLS established, OPTIONS from Webex without an answer | CUBE isn't set up to receive and answer them | Trusted list, then the Webex dial peer and tenant |
| No OPTIONS received from the gateway | Keepalive absent from the dial peer, or without its profile | `options-keepalive profile`, `sip-profiles 115` |
| Calls connect, no audio, NAT present | Private address left in the SDP | Rules of the NAT profiles |

On the gateway, `show crypto pki certificates LGW_CERT` displays the name, the issuer and the dates of the certificate, and `show sip-ua connections tcp tls detail` the TLS connections. The exact messages of Control Hub are in chapter 34.

<!-- section: key-points -->
## Key points

- One name everywhere: domain verified, trunk, public DNS, certificate, `Contact`.
- FQDN: an A record, never a CNAME. SRV: `_sips._tcp`, for several gateways with priority and weight.
- Another name or port means a new trunk. The maximum number of calls can be changed.
- Public address or static one-to-one NAT, with inbound rules for signaling and media.
- Certificate from a supported public authority, exact name in lowercase, no wildcard. The trustpoint proves the gateway, the trustpool verifies Webex.
- No `registrar` and no `credentials`. `sip-server` is the SRV address of the edge proxy.
- Behind NAT, SIP profiles replace the private address in both directions.
- OPTIONS in both directions bring the trunk online, with a profile that writes the name in `Contact`.
