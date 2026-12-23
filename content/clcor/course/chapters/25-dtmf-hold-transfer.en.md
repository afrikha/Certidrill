A patient calls the clinic, hears "press 1 for an appointment" and presses 1. Nothing happens. Another is put on hold, comes back and can't hear the nurse any more. A third is transferred and gets silence. Each call failed **after** its setup. This chapter covers objectives 2.2.3 and 2.2.4, mainly on premises: Unified CM 15 and CUBE. Chapter 24 explains the offer and the answer; chapter 43 configures DTMF on CUBE, and chapter 44 describes the MTP.

<!-- section: dtmf-methods | objectives: 2.2.3 -->
## Two ways to carry a key press

**DTMF** (dual-tone multifrequency) is the sound of a telephone key: two tones at once for each of the 16 signals 0 to 9, `*`, `#` and A to D. Voice menus, conference codes and voicemail use them.

On an IP call, sending the tone as sound is risky. A codec such as G.729 compresses speech and can deform the tones. **DTMF relay** therefore sends the digit as data. There are two families:

- **in-band**: the digit travels with the media, in the RTP stream;
- **out-of-band** (OOB): the digit travels in the signaling, in SIP messages.

| Method | Family | How | Keyword on a SIP dial peer |
| --- | --- | --- | --- |
| Tone in the voice | In-band | Ordinary sound, G.711 necessary | None: used when no relay is negotiated |
| **Named telephone events** (NTE), RFC 4733 | In-band | Special RTP packets with the digit | `rtp-nte` |
| **KPML**, RFC 4730 | Out-of-band | SIP SUBSCRIBE, then NOTIFY with a small XML document | `sip-kpml` |
| Unsolicited NOTIFY | Out-of-band | SIP NOTIFY without a subscription, Cisco method | `sip-notify` |
| SIP INFO | Out-of-band | SIP INFO message with the digit | `sip-info` |

RFC 4733 replaced RFC 2833 in 2006, but Cisco screens and commands still say "RFC 2833". Both names mean the same method.

On Cisco products:

- **Unified CM doesn't support SIP INFO.** CUBE accepts it without configuration and converts it to `rtp-nte` (from IOS XE 16.6.1), but not in calls that use DSP resources, such as a transcoder.
- KPML is mostly used by SIP phones registered to Unified CM.

> **Exam trap.** NTE is **in-band**, although it isn't a sound: the data packet takes the path of the RTP stream. If the RTP doesn't cross a device, this device doesn't see the digit.

<!-- section: rfc4733 | objectives: 2.2.3 -->
## RFC 4733 in the SDP and on the wire

The two sides announce the method in the SDP, as if it were a codec:

```text
m=audio 20482 RTP/AVP 0 101
a=rtpmap:0 PCMU/8000
a=rtpmap:101 telephone-event/8000
a=fmtp:101 0-15
```

`telephone-event` is the name to look for. `0-15` lists the events that the side accepts: 0 to 9, then 10 for `*`, 11 for `#` and 12 to 15 for A to D. The payload type is dynamic, between 96 and 127. 101 is the usual value on Cisco equipment, not a rule of the standard.

When the user presses 5, the phone sends several RTP packets with payload type 101, on the same addresses and ports as the voice:

| Field | Role |
| --- | --- |
| Event | The digit: 5 |
| Marker bit of RTP | 1 on the first packet of the event |
| Duration | Grows from packet to packet, while the timestamp stays that of the beginning |
| E bit | End of the event. The last packet is sent three times in total, in case one is lost |

So several packets with the same timestamp are **one** key press.

**Payload types that differ.** Alice announces 101 and Bob announces 98 for `telephone-event`. RFC 3264 permits it: Alice sends with 98, because that is what Bob expects, and Bob sends with 101. This is an **asymmetric** payload type. Some devices don't accept it. Three solutions:

- configure the same number on both sides;
- on CUBE, the command `asymmetric payload dtmf`;
- on Unified CM, an MTP that receives one number and sends the other.

> **Exam trap.** A payload type can also collide. By default, Cisco devices use 96 and 97 for fax. If the provider requires 96 or 97 for DTMF, Cisco recommends moving the fax payload types or using the asymmetric feature.

<!-- section: dtmf-negotiation | objectives: 2.2.3 -->
## Which method is used

Each leg of the call negotiates its own method. One call can use two or three.

**On Unified CM**, the principle is to find a method that both sides have. If one side has only OOB and the other only RFC 2833, Unified CM inserts an **MTP** (media termination point), which receives one form and sends the other. The SIP trunk also has a DTMF preference: automatic, RFC 2833, OOB or both. "Both" can require an MTP even if one method already matched, so the automatic choice uses fewer resources.

**On CUBE**, DTMF relay is disabled by default on a SIP dial peer. You allow methods with `dtmf-relay`:

```text
dial-peer voice 200 voip
 description To the provider
 session protocol sipv2
 dtmf-relay rtp-nte
```

If several methods are configured and the other side accepts them, CUBE prefers an out-of-band method (`sip-notify`, `sip-kpml`), then `rtp-nte`. Between two out-of-band methods, the order of the configuration decides. KPML has an exception: if `sip-kpml` and `rtp-nte` are both negotiated, CUBE relies on `rtp-nte` to receive the digits, which avoids double digits. If nothing matches, the digits stay as sound in the voice.

When the two legs use different methods, CUBE converts. It normally needs no extra resources, because the media crosses it. Conversion between **sound** and RFC 2833 needs a transcoder, and G.711 from end to end.

**Double digits.** CUBE receives NTE from the phone and sends OOB messages to the other side. If the NTE packets also continue in the RTP stream, the menu hears "55" for one press of 5. The option `digit-drop` on the **inbound** dial peer removes them:

```text
dial-peer voice 100 voip
 description From Unified CM
 session protocol sipv2
 dtmf-relay rtp-nte digit-drop
```

| Symptom | Probable cause | Check |
| --- | --- | --- |
| No menu reacts, voice is good | No common method | `telephone-event` in the offer **and** in the answer; `dtmf-relay` on both dial peers |
| Digits lost with G.729 only | Tones sent as sound | Same: relay isn't negotiated |
| Each digit counted twice | In-band and OOB together | `digit-drop` |
| Digits work in one direction | Payload types that differ | The two `a=rtpmap` lines |
| Works inside, fails toward the PSTN | Method of the trunk or of CUBE | Each leg separately |

`show sip-ua calls` shows the negotiated DTMF method of each leg. `debug ccsip messages` shows the digits of KPML and INFO, but not those of NTE, because NTE isn't SIP. For NTE, use `debug voip rtp session named-event`. In an unsolicited NOTIFY, the digit is binary: `debug ccsip all` displays it.

> **Exam trap.** `debug ccsip messages` shows no digit. With `rtp-nte`, this is normal: the digits are in the RTP stream.

<!-- section: hold-resume | objectives: 2.2.4 -->
## Hold and resume

To put a call on hold, a device sends a new offer inside the existing dialog. The INVITE that carries it is a **re-INVITE**: same Call-ID, same tags, new SDP. No new call is created.

The attributes of the offer say what must stop:

| Offer of the side that holds | Meaning | Normal answer |
| --- | --- | --- |
| `a=sendonly` | "I can send, for example music. Don't send me anything" | `a=recvonly` |
| `a=inactive` | "Nobody sends" | `a=inactive` |
| `c=IN IP4 0.0.0.0` | The old method of RFC 2543, no longer recommended, but still accepted | |
| `a=sendrecv` | Resume: both ways again | `a=sendrecv` |

```text
INVITE sip:bob@10.20.10.34:5060 SIP/2.0
Call-ID: 7f3a21c0@10.20.10.21
CSeq: 102 INVITE
Content-Type: application/sdp

o=alice 2890844526 2 IN IP4 10.20.10.21
c=IN IP4 10.20.10.21
m=audio 20482 RTP/AVP 0 101
a=sendonly
```

**With Unified CM**, the held person hears music on hold, which comes from another source than the nurse's phone. Unified CM does this in two steps on the SIP trunk:

1. a re-INVITE with `a=inactive` cuts the current media;
2. a re-INVITE **without SDP** (delayed offer) asks the other side for its full offer, and the ACK connects it to the music server.

Resume works in the same way: cut the music, then a delayed offer connects the phone again.

**When the audio doesn't come back.** The offer in the second step must be `sendrecv`. Some providers keep the state of the first step and answer with `a=inactive`, `a=recvonly` or `a=sendonly`. After resume, one side then hears nothing. Check in this order:

- The SIP profile of the trunk on Unified CM. **Require SDP Inactive Exchange for Mid-Call Media Change** makes Unified CM send the `a=inactive` step. In Cisco's guide on music through CUBE, a caller who can't hear the phone after resume leads first to this option: it must not be disabled.
- **Send send-receive SDP in mid-call INVITE** is the opposite: Unified CM doesn't send the inactive step on hold. It is only for a far end that can't give a full `sendrecv` offer afterwards.
- On CUBE, a SIP profile can replace the wrong attribute by `a=sendrecv` in the provider's messages (chapter 42).
- On CUBE, `midcall-signaling block` or `passthru media-change` handles re-INVITEs on the router instead of passing them on. Cisco calls it a last resort: it can break video.

> **Exam trap.** One-way audio **from the start** points to an address, a route or a firewall. One-way audio only **after hold** points to the direction attribute in the last offer and answer.

<!-- section: transfer | objectives: 2.2.4 -->
## Transfer

Three roles: the **transferor** (the nurse) transfers the **transferee** (the patient) to the **target** (the doctor).

- **Blind transfer**: the nurse sends the call to the doctor without speaking to the doctor first.
- **Attended transfer**, or consultative: the nurse puts the patient on hold, calls the doctor, then joins the two.

SIP uses the **REFER** method (RFC 3515): "please call this address". The header `Refer-To` gives the target.

```text
Transferor              Transferee                 Target
    |---- REFER -------------->|                      |
    |<--- 202 Accepted --------|                      |
    |<--- NOTIFY (100 Trying) -|                      |
    |                          |---- INVITE --------->|
    |                          |<--- 200 OK ----------|
    |<--- NOTIFY (200 OK) -----|                      |
    |---- BYE ---------------->|                      |
```

- **202 Accepted** means only that the request was accepted. The result comes in the **NOTIFY** messages, whose body is a SIP status line. `SIP/2.0 486 Busy Here` in a NOTIFY means that the target was busy; the transferor can take the call back.
- The REFER doesn't end the first call. A **BYE** does.
- In an attended transfer, `Refer-To` also contains **`Replaces`** (RFC 3891), with the Call-ID and the tags of the call between the nurse and the doctor. The doctor's phone replaces that call by the new one and doesn't ring a second time.

A SIP phone sends its REFER to Unified CM, not to the other phone. On the side of the phones, Unified CM doesn't send a REFER itself for a transfer.

**On CUBE**, a REFER that arrives can be treated in two ways:

| Mode | Command | Effect |
| --- | --- | --- |
| Pass through | `supplementary-service sip refer` | The other side receives the REFER and makes the new call |
| Consume | `no supplementary-service sip refer` | CUBE makes the new call itself, with a dial peer that matches the `Refer-To` target |

If the provider doesn't accept REFER, let CUBE consume it. CUBE then needs an outbound dial peer for the target. When it passes a REFER on, CUBE replaces the host in `Refer-To` by its own address, unless `referto-passing` is configured.

**Concrete case.** Calls from the PSTN work, but a blind transfer from a voice menu to extension 2160 fails. CUBE has received a REFER to 2160 and passed it to the provider. The provider doesn't know this extension. CUBE must consume the REFER, with a dial peer for 2160 toward Unified CM.

> **Exam tip.** For a failed transfer, find the last NOTIFY. Its status line gives the reason: 404 the number, 486 busy, 488 the media.

<!-- section: key-points -->
## Key points

- In-band: tone in the voice, RFC 4733 (NTE). Out-of-band: KPML, unsolicited NOTIFY, SIP INFO. Unified CM doesn't support INFO.
- NTE needs `telephone-event` in the offer and the answer, with a dynamic payload type.
- OOB on one side and RFC 2833 on the other: MTP on Unified CM, conversion on CUBE. Double digits: `digit-drop` on the inbound dial peer.
- Hold is a re-INVITE with `sendonly` or `inactive`; resume needs `sendrecv` on both sides.
- REFER asks for a transfer, 202 accepts it, NOTIFY gives the result, `Replaces` makes it attended.
- CUBE passes a REFER on or consumes it; to consume it, it needs a dial peer for the target.
