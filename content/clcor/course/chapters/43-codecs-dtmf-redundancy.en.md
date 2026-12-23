A call can be routed to the right place and still fail: the two sides share no codec, the digits typed in a voice menu get lost, or the server doesn't answer. This chapter configures these three points on CUBE. The theory is elsewhere: codecs in chapter 12, their negotiation in SDP in chapter 24, DTMF methods and payload types in chapter 25.

<!-- section: codec-list | objectives: 4.1.3 -->
## The codec preference list

A VoIP dial peer accepts **one** audio codec by default: **G.729** (`g729r8`). The command `codec g711ulaw` replaces it with another one, still alone. To accept several, create a list, a **voice class codec**, and apply it:

```text
voice class codec 10
 codec preference 1 g722-64
 codec preference 2 g711ulaw
 codec preference 3 g729r8
!
dial-peer voice 200 voip
 voice-class codec 10
```

The number is the rank: 1 is the first choice. Note the spelling: `voice class codec` creates the list, and `voice-class codec` applies it to a dial peer. The inbound and outbound dial peers can have different lists. With a list, CUBE can't change the packetization, the amount of voice in each packet.

> **Exam trap.** A new dial peer without any codec command isn't "open to everything". It accepts G.729 only. If the provider offers only G.711, the call fails, although the routing is right.

<!-- section: codec-filter | objectives: 4.1.3 -->
## What CUBE sends to the other side

By default, CUBE **filters**: on the outbound leg, it offers only the codecs common to the offer received and to its lists. The order surprises many people. When the incoming SDP contains these codecs, CUBE follows **the order of the incoming offer**, not the preferences of the outbound list.

**Worked case.** Unified CM sends an offer to CUBE. The inbound dial peer accepts the three codecs. The outbound dial peer has this list: first `g729r8`, second `g711ulaw`.

| Step | Codecs, in order |
| --- | --- |
| Offer of Unified CM | G.722, G.711 mu-law, G.729 |
| List of the outbound dial peer | G.729, G.711 mu-law |
| Offer sent to the provider | **G.711 mu-law, G.729** |

G.722 disappears, because it isn't in the outbound list. The two others keep the order of Unified CM. To have G.729 first, change the order in the offer that CUBE receives, or leave only G.729 in the outbound list.

**offer-all.** With `voice-class codec 10 offer-all`, CUBE offers all the codecs of the outbound list, even those that the caller didn't offer. Then the provider can choose a codec that the caller doesn't have, and CUBE needs a **transcoder** to convert the audio (chapter 44). The keyword concerns calls with **early offer**, where the SDP is in the first INVITE. In a delayed-offer call, there is nothing to filter: CUBE offers all the codecs of the list.

**transparent.** With `codec transparent` in the list, CUBE passes the received offer without filtering it. It still filters the answer.

| Requirement | Configuration |
| --- | --- |
| One codec for the whole trunk | `codec g711ulaw` |
| Several codecs, no transcoder | `voice-class codec` with the same codecs on both dial peers |
| Offer G.729 to the provider although the phone has only G.711 | `voice-class codec` with `offer-all`, and a transcoder |

If the two legs have no codec in common and there is no transcoder, the call isn't established. The usual SIP answer to an offer that can't be accepted is `488 Not Acceptable Here`. For a call in progress, `show call active voice brief` gives the codec of **each leg**: two different codecs mean that a transcoder is working.

<!-- section: dtmf-config | objectives: 4.1.1 -->
## DTMF relay on a dial peer

DTMF is the tones of the keypad. To *relay* them is to send the digit as information, not as sound. On CUBE, relay is **disabled by default**: without a command, digits travel only as sound in the audio, and a compressed codec such as G.729 can distort them.

```text
dial-peer voice 200 voip
 session protocol sipv2
 dtmf-relay rtp-nte sip-kpml
```

The SIP keywords of `dtmf-relay` appear only after `session protocol sipv2`.

| Keyword | Path of the digit | Remark |
| --- | --- | --- |
| `rtp-nte` | In the RTP stream, as named events (RFC 4733, formerly 2833) | The usual choice toward a provider |
| `sip-kpml` | In SIP: SUBSCRIBE and NOTIFY with XML | Standard (RFC 4730), used by Unified CM |
| `sip-notify` | In SIP: NOTIFY | Cisco only |
| None needed | In SIP: INFO | Always enabled on SIP dial peers |

The first is **in-band**, in the media. The others are **out-of-band**, in the signaling.

**Configure both dial peers.** Each leg negotiates its own method, and CUBE converts between them. Cisco recommends `rtp-nte` toward a provider, and `rtp-nte` with `sip-kpml` toward Unified CM.

<!-- section: dtmf-interworking | objectives: 4.1.1 -->
## Converting between two methods

| Inbound leg | Outbound leg | What CUBE needs |
| --- | --- | --- |
| `rtp-nte` | `rtp-nte` | Nothing more, if the payload types are the same |
| `rtp-nte` | Out-of-band (`sip-kpml`, `sip-notify`) | `digit-drop` on the inbound dial peer |
| Tones in G.711 audio | `rtp-nte` | A **transcoder**, and G.711 from end to end |

**Double digits.** In the second case, CUBE could send the digit twice: once in RTP, once in SIP. The command `dtmf-relay rtp-nte digit-drop` on the inbound dial peer removes the RTP events, and only the out-of-band digit leaves.

**Tones in the audio.** To turn a sound into an event, CUBE needs the signal processors of a transcoder. The codec must be G.711, because a compressed codec damages the tones, and `digit-drop` must not be configured on either dial peer.

**Payload type.** The named events have a payload type number in the SDP. If the two sides use different numbers, digits can get lost although both chose `rtp-nte`. Set the number with `rtp payload-type nte`, or allow a different number in each direction with `voice-class sip asymmetric payload dtmf`.

```text
dial-peer voice 100 voip
 dtmf-relay rtp-nte
 rtp payload-type nte 101
```

`show sip-ua calls` shows the method that was really negotiated for a call:

```text
CUBE1# show sip-ua calls | include Dtmf
   Negotiated Dtmf-relay    : sip-kpml
```

> **Exam trap.** Digits fail, and both dial peers of the trunk have a perfect `dtmf-relay rtp-nte`. Check that the call used them. A call on dial peer 0 has no DTMF relay (chapter 41).

<!-- section: redundancy-choice | objectives: 4.1.5 -->
## Three ways to have a second server

Unified CM usually has several nodes, and a provider several addresses. CUBE can reach the second one in three ways:

| Method | Where the list is | Good for |
| --- | --- | --- |
| Several dial peers, with the same pattern and different `preference` | Dial peers | Different settings for each server |
| **Server group** | One object on the router | The nodes of a cluster, with the same settings |
| **DNS SRV** | The DNS server | Servers that the provider changes without telling you |

A server group replaces the `session target` of a SIP dial peer. It holds at most five addresses:

```text
voice class server-group 1
 ipv4 10.10.1.11 port 5060 preference 1
 ipv4 10.10.1.12 port 5060 preference 2
!
dial-peer voice 200 voip
 destination-pattern +155501..
 session protocol sipv2
 session server-group 1
```

With preferences, the lowest value is tried first. With `hunt-scheme round-robin`, calls go to each server in turn, and the preferences are ignored. With neither, the choice is random.

**Not every failure goes to the next server.** The response decides:

| Response from the first server | Next server tried? |
| --- | --- |
| `404`, `500`, `503` | Yes |
| `480`, `486`, `600` (unavailable, busy) | No: the call ends |

If the user is busy, another server would find the same busy user. To stop earlier, for example on 404, add `huntstop 1 resp-code 404` to the group. In this case, as when all the servers fail, the router goes to the next dial peer that matches.

All servers of a group must be reachable from the interface to which the dial peer is bound. For servers in two different networks, use two dial peers.

<!-- section: keepalive | objectives: 4.1.5 -->
## OPTIONS keepalive: knowing before the call

Without monitoring, CUBE learns that a server is dead only when a call fails there. With the **keepalive**, it sends a SIP `OPTIONS` request regularly. If the destination doesn't answer correctly, the dial peer goes to the state **busyout**: calls no longer use it, and go to another dial peer that matches. OPTIONS requests continue, and the dial peer comes back when an answer arrives.

| Setting | Default | Meaning |
| --- | --- | --- |
| `up-interval` | 60 seconds | Between two OPTIONS while the destination is up |
| `down-interval` | 30 seconds | Between two OPTIONS while it is down |
| `retry` | 5 | Failures before the state changes to down |

**What counts as a failure**, according to Cisco's IOS guide: no answer, `503 Service Unavailable` and `505 Version Not Supported`. Any other answer, even `400`, is valid: the destination is alive.

There are two forms. The simple one watches the only target of a dial peer:

```text
dial-peer voice 400 voip
 session target ipv4:198.51.100.10
 voice-class sip options-keepalive up-interval 60 down-interval 30 retry 5
```

A **server group needs a keepalive profile**, because there are several targets:

```text
voice class sip-options-keepalive 5
 transport tcp
 up-interval 30
 retry 3
!
dial-peer voice 200 voip
 session server-group 1
 voice-class sip options-keepalive profile 5
```

The dial peer goes to busyout only when **no** member answers. A profile can serve several dial peers to the same destination: CUBE then sends one series of OPTIONS instead of one for each. They must all have the same source interface.

```text
CUBE1# show dial-peer voice summary
TAG TYPE MIN OPER PREFIX DEST-PATTERN FER THRU SESS-TARGET     STAT PORT KEEPALIVE
200 voip up  up          +155501..    0   syst SESS-SVR-GRP: 1           busyout
400 voip up  up          9T           0   syst ipv4:198.51.100.10        active
```

Dial peer 200 is `up` but in busyout: read the last column too. `show voice class sip-options-keepalive 5` gives the state of each server.

> **Exam trap.** Every server of the group answers a ping, but the dial peer stays in busyout. ICMP proves that the machine is there, not that SIP works. Check the port in the server group and the transport in the keepalive profile.

<!-- section: dns-srv | objectives: 4.1.5 -->
## DNS SRV

An **SRV record** gives, for a service and a domain, a priority, a weight, a port and a host name.

```text
_sip._udp.sip.example.com  SRV  10  60  5060  sbc1.example.com
_sip._udp.sip.example.com  SRV  10  40  5060  sbc2.example.com
_sip._udp.sip.example.com  SRV  20   0  5060  sbc3.example.com
```

The **lowest priority** is used first. Between equal priorities, the **weight** shares the calls: here about 60 % to `sbc1` and 40 % to `sbc2`. `sbc3` receives calls only if the first two are unavailable.

```text
dial-peer voice 400 voip
 session target dns:sip.example.com
```

CUBE tries an SRV lookup first, then an ordinary A or AAAA lookup if there is no SRV record. **A port changes this**: with `session target dns:sip.example.com:5060`, CUBE makes only the A or AAAA lookup, and the redundancy of the SRV records is lost.

Without a DNS server, the records can be written on the router, each with the address of its host:

```text
ip host _sip._udp.sip.example.com srv 10 60 5060 sbc1.example.com
ip host sbc1.example.com 198.51.100.11
```

To watch SRV destinations, use a keepalive **profile**: the simple form doesn't support load balancing with SRV records. From IOS XE 17.9.1a, the profile watches every host that the SRV records give. `show hosts` displays the records in the cache.

<!-- section: symptoms | objectives: 4.1.1, 4.1.3, 4.1.5 -->
## Symptoms

| Symptom | First check |
| --- | --- |
| The call is refused with 488 | Codecs common to the two legs |
| The provider uses G.711 although the list prefers G.729 | Order of the codecs in the incoming offer |
| Each digit arrives twice | `digit-drop` on the inbound dial peer |
| No digit arrives, `rtp-nte` on both sides | Payload type; dial peer really used |
| A provider's second server is never used | Port number in `session target dns:` |

<!-- section: key-points -->
## Key points

- Without a codec command, a dial peer accepts G.729 only. A `voice class codec` gives a list with preferences.
- CUBE offers the common codecs in the order of the incoming offer; `offer-all` offers the whole outbound list.
- DTMF relay is off by default: configure it on both legs. `digit-drop` avoids double digits.
- G.711 tones to `rtp-nte` need a transcoder.
- Server group: up to five servers; 404, 500 and 503 try the next one, 486 doesn't.
- Keepalive: no answer, 503 or 505 means down. Server groups and SRV use a profile.
- A port in `session target dns:` disables the SRV lookup.
