At a travel agency, some outside calls are answered, then drop after about half a minute. Others fail at once with a busy tone, although the person isn't on the phone. The answers are in the SIP messages. This chapter teaches you to read them: who speaks, which response came back, and which message is missing. The rules come from RFC 3261 and are the same on premises, on CUBE and in the cloud.

<!-- section: basic-call | objectives: 2.2.1 -->
## A complete call in seven messages

A SIP device that sends a request is a **client** (UAC, user agent client). The one that answers is a **server** (UAS). The roles belong to one request, not to a device: the phone that is called becomes the client when it hangs up first.

```text
Caller 192.0.2.10                         Called party 192.0.2.20
   |---- INVITE ------------------------------>|
   |<--- 100 Trying ---------------------------|
   |<--- 180 Ringing --------------------------|  the phone rings
   |<--- 200 OK (for INVITE) ------------------|  the user answers
   |---- ACK --------------------------------->|
   |<============ RTP: voice =================>|
   |<--- BYE ----------------------------------|  the called party hangs up
   |---- 200 OK (for BYE) -------------------->|
```

- **INVITE** asks for a call. It normally carries an SDP block with the codecs and ports (chapter 24).
- **ACK** confirms the final response to an INVITE. It is the only request that never receives a response.
- **BYE** ends an established call. Either side can send it.

The setup is a **three-way handshake**: INVITE, 200 OK, ACK. Other requests need only two messages.

By default, SIP uses port 5060 on UDP or TCP, and 5061 with TLS.

<!-- section: headers | objectives: 2.2.1 -->
## The headers that identify the call

```text
INVITE sip:+15550145@sip.example.com SIP/2.0
Via: SIP/2.0/UDP 192.0.2.10:5060;branch=z9hG4bK74bf9
Max-Forwards: 70
From: "Lee" <sip:2145@example.com>;tag=9fxced76
To: <sip:+15550145@sip.example.com>
Call-ID: 3848276298@192.0.2.10
CSeq: 101 INVITE
Contact: <sip:2145@192.0.2.10:5060>
Content-Type: application/sdp
```

| Element | Role | What to check |
| --- | --- | --- |
| Request line | The **current** destination; a server can rewrite it on the way | The number after transformation |
| `To` | The destination that the caller wanted | Doesn't route the message |
| `Via` | The path back for the **responses**; `branch` identifies the transaction | `received`: the server adds the real source address if it differs, and answers there |
| `Contact` | The address for the **next requests** (ACK, BYE) | A private address sent to the internet |
| `CSeq` | A number and a method; tells which request a response answers | `200 OK` for INVITE or for BYE? |
| `Max-Forwards` | Falls by one at each hop | `483 Too Many Hops` = probably a loop |
| `Record-Route` | A proxy that wants to stay on the path adds itself | The route of the ACK and the BYE |

Three terms organize a trace:

- A **transaction** is one request with all its responses.
- A **dialog** is the relationship between two devices. Its identity is `Call-ID` + the tag in `From` + the tag in `To`. The caller creates the first tag, the called side adds the second in its response.
- A **session** is the exchange of voice or video that the dialog controls.

Unified CM and CUBE stand between two dialogs (chapter 11). So the same call has **two different Call-ID values**, one per side. The `Session-ID` header solves this problem: it holds two identifiers, one per end, that intermediate devices keep for the whole call. On CUBE, `show call active voice session-id` finds the call with it.

> **Exam trap.** You search the Call-ID of the phone in the trace of the provider side of CUBE and find nothing. This doesn't prove that the call was never sent. Search by session identifier, or by number and time.

<!-- section: provisional | objectives: 2.2.1 -->
## From the INVITE to the answer

A response has a code of three digits. The first one gives the class.

| Class | Meaning | Is the INVITE finished? |
| --- | --- | --- |
| **1xx** | Provisional: work in progress | No |
| **2xx** | Success | Yes |
| **3xx** | Redirection: try another address | Yes |
| **4xx** | This request fails here | Yes |
| **5xx** | The server fails | Yes |
| **6xx** | Refused everywhere | Yes |

The provisional responses don't mean the same thing:

| Response | Tells you |
| --- | --- |
| `100 Trying` | The **next hop** has received the INVITE and works on it. It stops the repetition of the INVITE. It doesn't say that a phone rings |
| `180 Ringing` | The called device alerts the user. The caller's side can play its own ringing tone |
| `181`, `182` | The call is forwarded; the call is in a queue |
| `183 Session Progress` | Information on the progress, often with SDP: the caller can hear a tone or an announcement from the far side before the answer |

A provisional response with a tag in `To` creates an **early dialog**. The 200 OK makes it a **confirmed** dialog.

Provisional responses aren't acknowledged by default. When both sides support the option `100rel`, a **PRACK** request confirms them. If a side demands it with `Require: 100rel` and the other doesn't know it, the answer is `420 Bad Extension`.

**Where does the call stop?** On UDP, an INVITE without any response is repeated after 0.5 s, then at intervals of 1, 2, 4 s and so on. The client gives up after 32 s.

| Last message seen | Conclusion |
| --- | --- |
| INVITE repeated, no response | Next hop not reached, or it ignores the source: address, port, filter, transport |
| `100 Trying`, then nothing | The next hop is alive; the problem is **after** it |
| `180 Ringing`, then nothing | The destination was found; nobody answers |
| `200 OK` repeated | The **ACK** doesn't arrive |

<!-- section: ack | objectives: 2.2.1 -->
## The ACK, and the call that drops after 32 seconds

After the 200 OK, the called side waits for the ACK. If it doesn't come, it repeats the 200 OK for 32 s (64 times the timer T1 of 0.5 s). Then it should end the call with a BYE.

This is the trace of the travel agency, on the provider side of CUBE1. The provider has the address 203.0.113.20:

```text
10:15:00.000  CUBE1 -> provider   INVITE        CSeq: 101 INVITE
10:15:00.040  provider -> CUBE1   100 Trying
10:15:01.200  provider -> CUBE1   180 Ringing
10:15:06.000  provider -> CUBE1   200 OK        Contact: <sip:203.0.113.20:5060>
10:15:06.010  CUBE1 -> provider   ACK
10:15:06.500  provider -> CUBE1   200 OK        (same CSeq: 101 INVITE)
10:15:06.510  CUBE1 -> provider   ACK
10:15:07.500  provider -> CUBE1   200 OK
  ...
10:15:38.000  provider -> CUBE1   BYE
```

The people hear each other for 32 s, so the codec and the RTP path are good. CUBE1 sends its ACK, but the provider continues to send its 200 OK: the ACK is lost on the way. Look for a firewall rule, a NAT or a wrong route for the address in `Contact`. 

The ACK follows two rules:

| Final response | Path of the ACK | Belongs to the INVITE transaction? |
| --- | --- | --- |
| 200 OK | End to end, to the address in `Contact` (and the `Record-Route` path) | No: new `branch` |
| 3xx to 6xx | To the next hop only | Yes: same `branch` |

So failed calls can end cleanly while successful calls drop: their ACKs don't take the same path.

<!-- section: failures | objectives: 2.2.1 -->
## Read a failure response

| Response | Meaning | Where to look |
| --- | --- | --- |
| `401 Unauthorized`, `407 Proxy Authentication Required` | Credentials requested, by a server or by a proxy | Normal **once**; repeated: wrong user name or password |
| `403 Forbidden` | Understood and refused; the same request will fail again | Permission, caller not trusted |
| `404 Not Found` | The user doesn't exist at this domain | Dialed number after transformation |
| `408 Request Timeout` | No user found in time | A device further on the path |
| `480 Temporarily Unavailable` | The user is known, but can't be reached now | Phone not registered, do not disturb |
| `481 Call/Transaction Does Not Exist` | Request for an unknown dialog | Wrong tags, call already ended, restart |
| `484 Address Incomplete` | Digits are missing | Dial plan |
| `486 Busy Here` | The user is busy on this device | Not a fault |
| `488 Not Acceptable Here` | Media not accepted | Codecs, encryption (chapter 24) |
| `500`, `503 Service Unavailable` | Internal error; overload or maintenance | The server; with 503 the client should try another one |
| `603 Decline` | The user refuses, everywhere | Not a fault |

After a 401 or a 407, the client sends the INVITE again with its credentials, the **same** Call-ID and a **higher** CSeq number. Two INVITEs in a trace don't always mean two calls.

A `Reason` header can add the cause of the telephone network, with a **Q.850** code: 16 = normal end, 17 = busy, 1 = number not assigned, 34 = no free channel.

```text
SIP/2.0 503 Service Unavailable
Reason: Q.850;cause=34;text="No circuit available"
```

Here the provider's SIP server answers, but the lines behind it are full. The users hear a tone like "busy", while the person called was never contacted. Compare with `486` and cause 17, a person who is really on the phone.

> **Exam trap.** `404` and `480` look alike for the user. With 404, the number is unknown: correct the dial plan. With 480, the number is right and the phone isn't available: correct the registration.

<!-- section: tear-down | objectives: 2.2.1 -->
## Ending a call: CANCEL, BYE or a refusal

| Situation | Message | Result |
| --- | --- | --- |
| The caller hangs up while it rings | **CANCEL** | `200 OK` for the CANCEL, then `487 Request Terminated` for the INVITE, then ACK |
| The called user refuses while it rings | A final response, for example `486` or `603` | ACK |
| Either side hangs up after the answer | **BYE** | `200 OK` |

```text
Caller                                   Called party
   |---- INVITE (CSeq 1 INVITE) ------------->|
   |<--- 180 Ringing -------------------------|
   |---- CANCEL (CSeq 1 CANCEL) ------------->|
   |<--- 200 OK (CSeq 1 CANCEL) --------------|
   |<--- 487 Request Terminated (1 INVITE) ---|
   |---- ACK (CSeq 1 ACK) ------------------->|
```

The CANCEL has the same `branch` and the same CSeq number as its INVITE. The client must first have received a provisional response. A `487` in the logs is therefore an abandoned call, not a failure of the server.

If the 200 OK crosses the CANCEL on the network, the call is established. The caller must send an ACK, then a BYE.

**Who hung up?** Look at the **first** BYE of the call. If CUBE sends a BYE to both sides without receiving one, neither person hung up: CUBE ended the call. Read the `Reason` header, if there is one.

<!-- section: collect | objectives: 2.2.1 -->
## Where to see the messages

| World | Tool | Remark |
| --- | --- | --- |
| CUBE (IOS XE) | `show voip trace` | Keeps recent SIP messages in memory, on by default, also for failed calls; not for calls with a single SIP leg |
| CUBE (IOS XE) | `debug ccsip messages` | Shows the messages live; use with care on a busy router |
| Unified CM | Session trace in RTMT, the monitoring tool | Draws the ladder of a call (chapter 36) |
| Webex Calling | Troubleshooting view of Control Hub | Most calls show two legs, caller and called party |

The method:

1. Find the call by number and time, or by session identifier.
2. Draw the two dialogs separately.
3. In each one, find the **last expected message** that is missing, or the first error.
4. Find which side **created** the error. A `503` that CUBE received from the provider and passed to Unified CM isn't a fault of CUBE.

<!-- section: key-points -->
## Key points

- INVITE, 200 OK, ACK sets up; BYE, 200 OK ends. The ACK gets no response.
- `Via` brings responses back, `Contact` receives the next requests, `Call-ID` + two tags = dialog.
- `100` = next hop alive. `180` = the phone rings. `183` = progress, often with sound from the far side.
- 200 OK repeated and a drop after 32 s = the ACK doesn't arrive.
- CANCEL before the answer (487), BYE after it.
- 401/407 credentials, 403 refused, 404 unknown number, 480 not available, 486 busy, 488 media, 503 server or lines full.
- One call through Unified CM or CUBE = two dialogs and two Call-IDs; `Session-ID` joins them.
