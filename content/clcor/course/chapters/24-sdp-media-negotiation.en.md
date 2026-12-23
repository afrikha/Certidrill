A SIP call can be set up perfectly and stay silent, lose its picture or drop one second after the answer. SIP invites and answers; the Session Description Protocol (SDP, RFC 8866) says where the sound and the picture go, in which format and with which keys. This chapter covers objective 2.2.2 for on-premises calls on Unified CM 15 and CUBE. Chapter 23 explains the SIP messages, chapter 12 the codecs, chapter 25 the digits and hold, and chapter 15 the security design.

<!-- section: reading-sdp | objectives: 2.2.2 -->
## Reading an SDP body line by line

An SDP body is text at the end of a SIP message, announced by `Content-Type: application/sdp`. It doesn't carry sound. It says "**here is where I want to receive, and what I understand**". Alice's phone at 10.20.10.21 sends this one:

```text
v=0
o=alice 2890844526 1 IN IP4 10.20.10.21
s=-
c=IN IP4 10.20.10.21
t=0 0
m=audio 20482 RTP/AVP 9 0 18 101
a=rtpmap:9 G722/8000
a=rtpmap:0 PCMU/8000
a=rtpmap:18 G729/8000
a=rtpmap:101 telephone-event/8000
a=fmtp:101 0-15
a=ptime:20
a=sendrecv
```

| Line | Meaning |
| --- | --- |
| `o=` | Who made the session. The last number before `IN` is the version: it goes up by one when the SDP changes |
| `c=` | The IP address where the sender wants to receive media. A `c=` line under an `m=` line replaces the general one for that stream |
| `m=` | One media stream: type, UDP port, transport, then the formats **in order of preference** |
| `a=rtpmap` | Which codec a format number stands for |
| `a=fmtp` | Parameters of one format |
| `a=ptime` | Milliseconds of sound per packet that the sender wants to receive |
| `a=sendrecv` | Direction: both ways. It is the default if no direction is written |

The format numbers are **RTP payload types**. Each RTP packet carries one, so that the receiver knows how to decode it. Some are fixed by RFC 3551: 0 is G.711 mu-law (PCMU), 8 is G.711 A-law (PCMA), 9 is G.722 and 18 is G.729. Numbers **96 to 127 are dynamic**: they mean nothing without their `a=rtpmap` line. Here 101 is the format for telephone digits (chapter 25).

RTCP, the companion of RTP, normally uses the next port: 20483.

> **Exam trap.** The address and port in an SDP body say where its sender **receives**. They don't say from where it sends. For silence at Alice's side, look at the address in **Alice's** SDP: can the other device reach it?

Unified CM and CUBE take part in two dialogs, so one call has two negotiations. Between two phones, Unified CM normally passes on the media addresses, and the RTP goes from phone to phone. CUBE normally puts its own address in the SDP on each side, because the media crosses it.

<!-- section: offer-answer | objectives: 2.2.2 -->
## The offer and the answer

RFC 3264 defines the negotiation: one side sends an **offer**, the other an **answer**. Bob's phone answers Alice:

```text
v=0
o=bob 3890844730 1 IN IP4 10.20.10.34
s=-
c=IN IP4 10.20.10.34
t=0 0
m=audio 18366 RTP/AVP 0 101
a=rtpmap:0 PCMU/8000
a=rtpmap:101 telephone-event/8000
a=fmtp:101 0-15
```

The result: G.711 mu-law, 20482 on Alice's side, 18366 on Bob's side, both ways, digits with payload type 101. The rules are few:

- The answer has the **same number of `m=` lines, in the same order**. The first one answers the first one.
- An accepted stream contains **at least one format of the offer**.
- To refuse a stream, the answer sets its **port to 0**. The other streams can go on.
- If no codec is common, the stream must be refused. If nothing is acceptable, the called side should reject the invitation with **488 Not Acceptable Here**.
- The answer should use the same number for the same codec. If it uses another number, each side sends with the number that the **other** side announced.
- The answer can keep several formats. The first one is preferred.

The direction is always written from the point of view of the sender of the SDP:

| Offer | Possible answer |
| --- | --- |
| `sendrecv`, or nothing | Any of the four |
| `sendonly` | `recvonly` or `inactive` |
| `recvonly` | `sendonly` or `inactive` |
| `inactive` | `inactive` |

Without a common codec, change the codecs of one side, or let a **transcoder** convert (chapter 44).

> **Exam trap.** `m=audio 0` and `c=IN IP4 0.0.0.0` aren't the same thing. Port 0 refuses or removes the stream. Address 0.0.0.0 with a real port says "send me nothing for now": it is the old way to put a call on hold.

<!-- section: early-delayed | objectives: 2.2.2 -->
## Early offer and delayed offer

The offer isn't always in the INVITE.

| | Early offer | Delayed offer |
| --- | --- | --- |
| INVITE | **With** SDP: the offer | **Without** SDP |
| 200 OK | The answer | The **offer** of the called side |
| ACK | No SDP | The **answer** of the caller |
| Who lists the codecs first | The caller | The called side |

With reliable provisional responses (RFC 3262), the exchange can start before the 200 OK, for example in a 183 and its PRACK.

Cisco's messaging guide says that Unified CM typically sends the INVITE without SDP: it first learns what the other side can do, and then inserts a media resource if necessary. Many telephone companies want the opposite. Two places can solve this:

- **On Unified CM**, the SIP profile of the trunk has the option **Early Offer support for voice and video calls**. *Best Effort (no MTP inserted)* never adds a resource for the offer. *Mandatory (insert MTP if needed)* can take a media termination point, a relay with its own address and port.
- **On CUBE**, `early-offer forced` converts a delayed offer from one side into an early offer on the other side. The global form is `early-offer forced`, under `voice service voip` and `sip`. For one dial peer:

```text
CUBE1(config)# dial-peer voice 200 voip
CUBE1(config-dial-peer)# voice-class sip early-offer forced
```

When CUBE makes the offer itself, it uses the codecs of its own configuration. For video, both audio and video codecs must therefore be configured under the dial peer.

**A codec failure looks different in the two cases.** With an early offer, the called side refuses with 488 and the phone isn't answered. With a delayed offer, the called side has already sent 200 OK with its codecs. The caller must send a valid ACK, then a BYE at once. The user says: "they answer, and it cuts off".

> **Exam tip.** An INVITE with `Content-Length: 0` isn't an error: it is a delayed offer. Look for the offer in the 200 OK and the answer in the ACK.

<!-- section: video | objectives: 2.2.2 -->
## Video in the SDP

A video call adds an `m=video` line to the audio line. Often a second video stream carries the shared screen.

```text
m=audio 20482 RTP/AVP 9 101
a=rtpmap:9 G722/8000
a=rtpmap:101 telephone-event/8000
m=video 20484 RTP/AVP 97
b=TIAS:2000000
a=rtpmap:97 H264/90000
a=fmtp:97 profile-level-id=42801F;packetization-mode=1
a=content:main
```

- **`profile-level-id`** gives the H.264 profile (the set of tools of the encoder) and the level (the limit on picture size and rate). The last two digits are the level in hexadecimal: `1F` is 31, thus level 3.1.
- **`packetization-mode`** says how the video is cut into packets. Without it, the mode is 0. The profile and the mode must be **the same on both sides**; only the level may differ. An answer with another level then uses another payload type number. If one of them isn't supported, the answerer must remove the whole format.
- **`b=`** limits the bandwidth. `b=TIAS` is in bits per second and doesn't count IP, UDP and RTP headers; `b=AS` is in kilobits per second and counts them.
- **`a=content`** gives the role: `main` for the person, `slides` for the presentation.

A call with sound but no picture is usually a valid negotiation in which one side refused the video:

```text
m=audio 18366 RTP/AVP 9 101
m=video 0 RTP/AVP 97
```

The next question is who wrote the 0: the endpoint (video disabled, no common H.264 mode) or a device between the two. On Unified CM, the region decides how much bandwidth a video call may use.

> **Exam trap.** Port 0 on `m=video` doesn't come from a firewall. A firewall lets the negotiation succeed and then blocks the packets: the SDP shows a real port, and no packet arrives.

<!-- section: srtp | objectives: 2.2.2 -->
## SRTP in the SDP

SRTP encrypts and authenticates each RTP packet. The two sides need keys, and SIP devices send them in the SDP with `a=crypto` lines (**SDES**, RFC 4568). Alice offers:

```text
m=audio 20482 RTP/SAVP 0 101
a=crypto:1 AEAD_AES_256_GCM inline:(key A1)
a=crypto:2 AES_CM_128_HMAC_SHA1_80 inline:(key A2)
```

Bob answers:

```text
m=audio 18366 RTP/SAVP 0 101
a=crypto:2 AES_CM_128_HMAC_SHA1_80 inline:(key B)
```

In a real message, the key is a long base64 string. The rules:

- The transport is **`RTP/SAVP`** instead of `RTP/AVP`. An `a=crypto` line belongs only with a secure transport.
- Each line has a **tag**, a **crypto suite** and a **key**. The offer can contain several lines, in order of preference.
- The answer accepts **exactly one** line and repeats its tag and its suite.
- The key isn't repeated. Each side announces the key with which **it** encrypts what it sends, so the two keys differ.
- If no line is supported, the stream must be refused.

The key is readable in the SDP. Anyone who can read the signaling can decrypt the call. SDES therefore needs **TLS on every SIP hop**; UDP and TCP aren't enough.

When both sides can, Unified CM prefers a GCM suite to a SHA1 suite. On CUBE, the leg with SRTP offers four suites by default: `AEAD_AES_256_GCM`, `AEAD_AES_128_GCM`, `AES_CM_128_HMAC_SHA1_80` and `AES_CM_128_HMAC_SHA1_32`. A `voice class srtp-crypto` list, applied with `voice-class sip srtp-crypto`, changes them.

**One side secure, the other not.** CUBE can use SRTP on one dial peer and RTP on the other. If an SRTP leg meets a device without SRTP, the call can fail, unless `srtp fallback` lets it fall back to RTP. Toward Unified CM, Cisco also asks for `srtp negotiate cisco`. This part of the call is then readable. If a leg changes from RTP to SRTP during the call, for example after a transfer, CUBE needs `supplementary-service media-renegotiate` under `voice service voip`. Without it, the audio can fail.

> **Exam trap.** TLS and SRTP are two different protections. `RTP/AVP` in an SDP body carried over TLS means encrypted signaling and **clear** media.

<!-- section: diagnosis | objectives: 2.2.2 -->
## From the symptom to the line

Put the offer and the answer of **each** call leg side by side. On CUBE, `debug ccsip messages` shows both.

| Symptom | Look at | Probable cause |
| --- | --- | --- |
| 488 after the INVITE | Formats, `RTP/SAVP`, crypto suites | Nothing acceptable in the offer |
| Answered, then BYE at once | SDP in the 200 OK and in the ACK | Delayed offer without a common codec |
| Provider refuses calls from Unified CM | Is there SDP in the INVITE? | Early offer expected |
| One person hears nothing | `c=` and port of **that person's** SDP | Address that can't be reached, or blocked port |
| No sound in one direction from the start, network good | `sendonly`, `recvonly`, `inactive` | Direction, often after hold |
| Sound, but no picture | Port of `m=video` | Refused video |
| Noise or silence with SRTP | Tag, suite and transport on each leg | Keys or suites that don't correspond |

**Concrete case.** Calls from a clinic to the PSTN are answered. The patient hears the clinic, but the clinic hears nothing. CUBE sends this to the provider:

```text
c=IN IP4 10.20.1.5
m=audio 16500 RTP/AVP 0 101
a=sendrecv
```

The provider answers with `c=IN IP4 203.0.113.40`, port 31000. The clinic's packets arrive there. But CUBE asks the provider to send to 10.20.1.5, a private address that doesn't exist on the internet. The codec and the direction are right; the `c=` line is wrong. CUBE must use its external interface for the media of this leg (`bind media source-interface`).

<!-- section: key-points -->
## Key points

- The SDP gives the address, port and formats where its sender wants to **receive**.
- Same number and order of `m=` lines; port 0 refuses one stream; 488 refuses everything.
- Payload types 96 to 127 need `a=rtpmap`.
- Early offer: SDP in the INVITE, answer in the 200 OK. Delayed offer: offer in the 200 OK, answer in the ACK.
- H.264: profile and packetization mode must be equal, the level may differ.
- SRTP: `RTP/SAVP` and `a=crypto`. The answer takes one line, with the same tag and suite but its own key. The keys need TLS.
