Two phones that share a codec send their audio directly to each other, and nothing in the network touches the voice. Sometimes that isn't enough: three people want to talk together, two devices have no common codec, or the two sides don't send digits in the same way. A **media resource** then enters the media path. This chapter describes the resources that a Cisco IOS XE router offers, who controls them, and how to recognize the one that a call needs. It is about on-premises calls: Cisco Unified Communications Manager 15 (Unified CM), IOS XE gateways and CUBE. Codecs are in chapter 12, their negotiation in chapter 24, and the preference list of CUBE in chapter 43.

<!-- section: dsp-role | objectives: 4.3.1 -->
## The DSP, and why a router needs one

A **DSP** (digital signal processor) is a chip made for sound. It encodes and decodes voice in real time, and mixes several voices. On current routers, the DSPs come on a module called **PVDM4**.

DSPs have two families of uses:

| Use | What the DSP does | Typical place |
| --- | --- | --- |
| **Voice port** | Converts between the digital or analog telephone line and IP packets | A gateway with a T1/E1 line to the PSTN |
| **DSP farm** | Offers conferencing, transcoding or termination of media to calls that don't use a voice port of this router | A gateway that helps Unified CM, or CUBE itself |

A **DSP farm** is the set of DSP resources that a router makes available for these services. You divide it into **profiles**, one for each service. The command `dsp services dspfarm`, under the voice card, gives the DSPs of this card to the farm.

A card for T1 or E1 lines therefore needs DSPs for voice. A CUBE that only connects two SIP trunks with the same codec on both sides has nothing to convert.

<!-- section: three-resources | objectives: 4.3.1 -->
## Conference bridge, transcoder, MTP

IOS XE offers three services.

| Resource | Its job | It is needed when |
| --- | --- | --- |
| **Conference bridge** | Mixes several voices. Each participant hears the others, without their own voice | Three people or more talk together |
| **Transcoder** | Receives a stream in one codec and sends it in another | The two sides have **no common codec** |
| **Media termination point (MTP)** | Receives two streams and joins them, without changing the codec | The codec is right, but something else doesn't fit |

**Conference bridge.** A conference is *ad hoc* when one person adds the others one at a time with the conference key. It is *meet-me* when everyone calls the same number. A bridge built on IOS XE DSPs accepts participants with **different codecs** in the same conference, without an extra transcoder: the DSP decodes each voice before it mixes them.

**Transcoder.** Example: a phone offers only G.729 to a recording server that accepts only G.711. Without a transcoder, the call has no codec to use. With one, each side keeps its own codec.

**MTP.** It ends the media of one side and starts it again on the other side. The Unified CM guide gives these main uses:

- **Early offer** on a SIP trunk: Unified CM must announce an address and a port in its first message. It can announce those of the MTP (chapter 24).
- **DTMF mismatch**: one side sends the digits in the RTP stream (RFC 4733), the other expects them in the signaling. The MTP converts between the two (chapter 25).
- **Trusted relay point**: the media must pass through a known point of the network. An MTP or a transcoder can have this role.
- **IPv4 and IPv6**: one side of the call uses IPv4, the other IPv6.

> **Exam trap.** Read what differs between the two sides. Different **codecs**: transcoder. Same codec, but different **digit methods**, or a trunk that must send an early offer: MTP. More than two people: conference bridge. If a call needs a codec conversion **and** the functions of an MTP, Unified CM allocates one transcoder, because it can do both. Even for a call that needs only an MTP, it can take a transcoder of the pool.

<!-- section: mtp-types | objectives: 4.3.1 -->
## Software MTP and hardware MTP

An MTP on IOS XE can work with or without DSPs.

| Type | DSP | What it can do |
| --- | --- | --- |
| **Software MTP** | No | Joins two streams with the same codec **and** the same packetization (the milliseconds of voice in each packet) |
| **Hardware MTP** | Yes | Also adapts two different packetizations. G.711 only |

In both cases, the profile has one main codec. The software MTP on IOS XE also accepts `codec pass-through`: it relays a stream without interpreting it. This allows encrypted media (SRTP) to pass through.

Unified CM has its own software resources too. The **Cisco IP Voice Media Streaming Application** service provides a software conference bridge, a software MTP, the music on hold and the annunciator, which plays recorded messages. They need no DSP, but they have limits:

| | Software conference bridge of Unified CM | Conference bridge on IOS XE DSPs |
| --- | --- | --- |
| Codecs | G.711 by default | Several codecs mixed in one conference |
| Place | In the data center of the cluster | Can be at the remote site |

If five people in a branch hold a conference on a bridge in the data center, five streams cross the WAN in each direction. With a bridge on the branch router, they stay on the local network.

> **Exam trap.** The software resources of Unified CM never transcode. A **transcoder needs DSPs**.

<!-- section: who-controls | objectives: 4.3.1 -->
## Who controls the DSP farm

The same DSPs can serve two different masters, and the last line of the profile decides which one.

| | `associate application SCCP` | `associate application CUBE` |
| --- | --- | --- |
| Who uses the resource | **Unified CM** | **CUBE**, on the same router |
| How | The router registers with Unified CM through SCCP, a Cisco control protocol | Through an internal interface, the **LTI** (Local Transcoding Interface) |
| Services | Conference, transcoding, MTP | Transcoding |
| SCCP configuration | Required | **None**, and no registration |
| Location of the DSPs | Any router that reaches Unified CM | Necessarily **in the router that runs CUBE** |

On IOS XE, CUBE can't use an SCCP transcoder: Cisco's CUBE guide accepts only LTI. In the other direction, a profile associated with CUBE isn't registered with Unified CM.

<!-- section: unified-cm-farm | objectives: 4.3.1 -->
## A DSP farm for Unified CM

A company wants a conference bridge and a software MTP on the router of its branch. The cluster has two call processing servers, 192.0.2.11 and 192.0.2.12.

```text
voice-card 0/1
 dsp services dspfarm
!
sccp local GigabitEthernet0/0/0
sccp ccm 192.0.2.11 identifier 1 version 7.0+
sccp ccm 192.0.2.12 identifier 2 version 7.0+
sccp
!
sccp ccm group 1
 bind interface GigabitEthernet0/0/0
 associate ccm 1 priority 1
 associate ccm 2 priority 2
 associate profile 10 register BR1-CFB
 associate profile 20 register BR1-MTP
!
dspfarm profile 10 conference
 codec g711ulaw
 codec g729r8
 maximum sessions 4
 associate application SCCP
 no shutdown
!
dspfarm profile 20 mtp
 codec g711ulaw
 maximum sessions software 50
 associate application SCCP
 no shutdown
```

From the bottom to the top:

1. **The profile** says what is offered: service, codecs, number of sessions. For an MTP, `maximum sessions` has a keyword, `software` or `hardware`.
2. **The group** links profiles and servers. `associate ccm` gives the priority of each server: 1 is the highest. If the first server is lost, the router turns to the second.
3. **The name** after `register` is the name of the device in Unified CM. `BR1-CFB` must exist there as a conference bridge, and `BR1-MTP` as a media termination point, with exactly the same names. If they differ, the profile doesn't register.
4. **SCCP** itself: local interface, addresses of the servers, and the command `sccp`, which starts the protocol.

> **Exam trap.** Two defaults leave a profile without effect. `maximum sessions` is **0** until you give a number, and the profile does nothing until `no shutdown`.

**Which resource does Unified CM take?** The registration makes the resource known. It doesn't yet say who may use it:

- a **media resource group** contains resources, for example those of the branch;
- a **media resource group list** puts groups in order of preference;
- the list is applied to a **device pool** (a set of common settings for the devices of a site) or directly to a device. A device without its own list uses the one of its device pool.

Between several MTPs, Unified CM chooses the one with the fewest active streams. If no MTP is free, the call normally connects without it. The caller then notices a missing function, for example digits that the voice menu ignores. A service parameter can make the call fail instead.

<!-- section: cube-transcoding | objectives: 4.3.1 -->
## A transcoder for CUBE

A SIP provider accepts only G.711. The company's cloud application uses Opus. CUBE is between the two, with DSPs in the same router:

```text
voice-card 0/2
 dsp services dspfarm
!
dspfarm profile 2 transcode
 codec opus
 codec g711ulaw
 codec g711alaw
 maximum sessions 10
 associate application CUBE
 no shutdown
```

The profile lists the codecs of **both sides**. There is no `sccp` command. When a call arrives with codecs that don't match, CUBE reserves a session of the profile. The check is one command (extract):

```text
CUBE1# show dspfarm profile 2
Profile ID = 2, Service = TRANSCODING, Resource ID = 2
Profile Admin State : UP
Profile Operation State : ACTIVE
Application : CUBE   Status : ASSOCIATED
Resource Provider : FLEX_DSPRM   Status : UP
Total Number of Resources Configured : 10
Total Number of Resources Available : 7
Total Number of Resources Out of Service : 0
Total Number of Resources Active : 3
```

Three transcoded calls are active, and seven more are possible: 7 + 3 = 10. If `Available` is 0 while `Active` is 10, the next call that needs a conversion has no resource. Calls whose two sides share a codec still work, which explains a fault that appears only at busy hours and only for some destinations.

**Limits of this transcoder:**

- audio only, no video transcoding;
- not for calls where CUBE passes SRTP or the SDP through without touching them: it can't convert what it doesn't read;
- when CUBE terminates the encryption itself, transcoding works between RTP and SRTP, or between SRTP and SRTP.

> **Exam tip.** A transcoder repairs a mismatch, and each conversion consumes a DSP session. If both sides can use the same codec, correct the codec list or the region first (chapters 12 and 43).

<!-- section: symptoms | objectives: 4.3.1 -->
## From the symptom to the resource

| Symptom | Resource or cause | Check |
| --- | --- | --- |
| The call is refused when the two sides offer different codecs | Transcoder missing, or no free session | `show dspfarm profile`, codecs of both sides |
| Audio works, but the voice menu ignores the digits | MTP missing for DTMF | Method of each side, MTP in the media resource group list |
| The profile is active, but Unified CM shows the bridge as unregistered | Name different, or SCCP path cut | Name after `register`, `show sccp` |
| Conferences work at the head office, not in the branch | The device pool of the branch has a list without a bridge | Media resource group list |
| CUBE doesn't transcode, although the farm works for Unified CM | Profile associated with SCCP | A profile with `associate application CUBE` |

<!-- section: key-points -->
## Key points

- A DSP converts and mixes voice. The DSP farm shares this power through profiles: conference, transcode, MTP.
- Different codecs need a transcoder. An MTP joins two streams of the same codec: early offer, DTMF mismatch, trusted relay point.
- A conference bridge on IOS XE mixes participants with different codecs. The software bridge of Unified CM uses G.711 by default.
- A software MTP needs no DSP, but the same codec and packetization on both sides. A hardware MTP adapts the packetization, in G.711 only.
- For Unified CM: SCCP, a registered name identical on both sides, then media resource groups and lists.
- For CUBE: `associate application CUBE`, no SCCP, DSPs in the same router.
- `maximum sessions` is 0 by default, and a profile needs `no shutdown`.
