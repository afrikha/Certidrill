A patient calls a doctor, nobody answers, and a voice says: "Please leave a message for Doctor Lopez." How did the voicemail system know that the call was for Doctor Lopez? And how does the red lamp on the doctor's phone come on a minute later? Both answers are in the **integration** between Cisco Unity Connection and Cisco Unified Communications Manager (Unified CM). This chapter covers objectives 3.6.1 and 3.6.2, on premises, release 15. What callers hear once inside is in chapter 39.

<!-- section: path | objectives: 3.6.1, 3.6.2 -->
## The path of a voicemail call

**Unity Connection** is the voicemail server. For Unified CM, it is another system at the end of a SIP trunk (chapter 33).

1. The patient calls 2145. Nobody answers. The line has a forwarding rule: "no answer, go to voicemail".
2. The **voice mail profile** of the line names the **voice mail pilot**, the number of the voicemail system, here 2999.
3. A **route pattern** 2999 sends the call to the SIP trunk of Unity Connection.
4. A **port** of Unity Connection answers. It reads who was called, who calls and why the call was forwarded, then plays the right greeting.
5. The patient leaves a message. Unity Connection asks Unified CM to turn on the lamp of 2145.

When the doctor presses the messages key, the phone calls the same pilot, but **directly**. Unity Connection recognizes the calling number, 2145, and asks for the PIN.

Three facts travel with each call:

| Fact | Forwarded call of the patient | Direct call of the doctor |
| --- | --- | --- |
| Calling number | The patient's number | 2145 |
| Number that forwarded the call | 2145 | None |
| Reason | No answer | None |

If the call was forwarded several times, Unity Connection can use the first or the last number that forwarded it. The advanced setting **Use Last (Rather than First) Redirecting Number for Routing Incoming Call** decides. In SIP, the second and third facts are in the **Diversion** header:

```text
INVITE sip:2999@cuc1.example.com:5060 SIP/2.0
From: <sip:5550187@ucm1.example.com>;tag=71
To: <sip:2999@cuc1.example.com>
Diversion: <sip:2145@ucm1.example.com>;reason=no-answer
```

> **Exam trap.** All forwarded callers hear the **opening greeting** of the company in place of the user's greeting. The call arrives, so the trunk and the route pattern work. The number that forwarded the call is missing: look at the Diversion header, then at the extension of the mailbox.

<!-- section: ucm-side | objectives: 3.6.2 -->
## Settings on Unified CM

Configure in this order, because each object uses the previous one.

| Object | What matters |
| --- | --- |
| **SIP trunk security profile** | Three boxes to check, see below; security mode |
| **SIP profile** | A copy of a standard one |
| **SIP trunk** | Destination: the Unity Connection server, port 5060 without encryption; both options **Redirecting Diversion Header Delivery**, inbound and outbound |
| **Route pattern** | The pilot number, towards the trunk or a route list |
| **Voice mail pilot** | The **same** number as the route pattern, with a calling search space (CSS) that contains its partition |
| **Voice mail profile** | Refers to the pilot; assigned to the lines, or default for the system |

Cisco's integration guide asks for three boxes in the security profile. Each one makes Unified CM accept something more on this trunk:

| Box | What Unified CM then accepts |
| --- | --- |
| **Accept unsolicited notification** | A NOTIFY that no subscription asked for. The message lamp needs it |
| **Accept out-of-dialog refer** | A REFER (chapter 25) outside an existing dialog |
| **Accept replaces header** | A new dialog that replaces an existing one |

The trunk also has several CSS, all able to reach the users' phones:

- the **inbound** CSS, for calls that Unity Connection places, such as a transfer from the automated attendant;
- the **rerouting** CSS and the **out-of-dialog refer** CSS, for calls that Unity Connection asks Unified CM to send elsewhere.

Give them no more than necessary: with the outside patterns, a caller could use the voicemail system to call abroad at your expense (chapter 35).

> **Exam trap.** The pilot is only a number. If the route pattern doesn't match it exactly, or if its partition isn't in the CSS, calls to the pilot fail and never reach Unity Connection, although the trunk is in service.

<!-- section: connection-side | objectives: 3.6.2 -->
## Settings on Unity Connection

Three objects are nested like boxes:

- the **phone system** represents Unified CM as a whole. Users belong to it;
- the **port group** contains the way to talk to it: SIP, addresses, security, codecs, lamp options;
- the **ports** are the voice channels. One port handles one call at a time.

**Port group.** For a SIP trunk, create it from the SIP template. Enter the address of the primary Unified CM server, then add the other call processing servers in the list **Servers**, each with its order.

**Codec advertising** lists the codecs that Unity Connection offers. Put the codec that the phones use in the list, to avoid a transcoder and a loss of quality.

**Ports.** Each port has check boxes for its tasks:

| Task | Direction |
| --- | --- |
| **Answer calls** | Incoming: messages, automated attendant, users who listen |
| **Perform message notification** | Outgoing: calls a phone to announce a message |
| **Send MWI requests** | Outgoing: turns lamps on and off |
| **Allow TRAP connections** | Outgoing: records and plays through a phone from a web or mail client |

If all the ports answer calls, none is sure to be free for the lamps when the traffic is high. Give the outgoing tasks to the least busy ports.

After a change, **reset** the port group if the page asks for it, then run **Check Telephony Configuration**: it tests the ports and servers, and describes the problems.

<!-- section: sip-options | objectives: 3.6.2 -->
## Options of the SIP integration

**Protection.** Signaling and media are protected separately (chapter 15). Both sides must have the **same** mode.

| Mode | Signaling | Voice |
| --- | --- | --- |
| Non secure | Clear, over TCP or UDP, port 5060 | RTP |
| Authenticated | TLS, signed but not encrypted | RTP |
| Encrypted | TLS, encrypted, port 5061 | SRTP, if it is also enabled on both sides |

For the encrypted mode:

- on Unified CM: **Encrypted** in the security profile of the trunk, the full name of the Unity Connection server, as in its certificate, in the field **X.509 Subject Name** (Secure Certificate Subject or Subject Alternate Name in the security guide), and **SRTP Allowed** on the trunk;
- on Unity Connection: TLS transport, the matching security mode, and **Secure RTP** in the port group;
- the cluster must be in mixed mode (chapter 15), and each side must trust the certificate of the other (chapter 16). The certificate of Unity Connection, or of its authority, goes into the **CallManager-trust** store of Unified CM.

**Digest authentication** is another option: a name and a password. Check **Enable Digest Authentication** in the security profile of the trunk, and **Authenticate with SIP Server** in the port group. It proves who sends, but encrypts nothing.

**Redundancy.** A Unity Connection cluster has two servers that both answer calls. Create **one SIP trunk per server**, put the two trunks in a route group with the **Top Down** order, the subscriber first, then a route list, and point the route pattern of the pilot at the route list. If one server is lost, the pilot number stays the same.

**The other integration.** Unity Connection can also register its ports on Unified CM as voicemail ports, with SCCP. That method needs directory numbers for the ports and two special numbers that turn lamps on and off. The SIP trunk needs neither.

> **Exam trap.** With a **SIP trunk**, don't look for "MWI on" and "MWI off" numbers when a lamp fails. They belong to the other method. Look at **Accept unsolicited notification**.

<!-- section: mailbox | objectives: 3.6.1 -->
## Users and mailboxes

Unity Connection has its own users, separate from those of Unified CM.

| Type | For whom |
| --- | --- |
| User **with** a mailbox | An employee: extension, greeting, messages, PIN for the phone, password for the web (the two aren't synchronized) |
| User **without** a mailbox | An administrator: a role, no extension |

A user is created from a **user template**, which gives the class of service (the rights), the phone system and the first PIN. A later change of the template doesn't change users who already exist. A change in the **class of service** itself applies to all its members, present and future.

Ways to create them:

- **by hand**, for one person;
- **import from Unified CM**, through AXL (chapter 37). Only users with a **primary extension** in Unified CM appear in the list. Their alias, extension and names stay managed in Unified CM, and a **manual** synchronization refreshes them;
- **import from the LDAP directory**. Synchronization updates imported users, but new people must still be imported;
- a **CSV file**, for many users at once.

The **extension** links the mailbox to the phone: it must be the number that arrives in the call information. If a user also has other numbers, such as a second line or a mobile phone, add **alternate extensions**. Calls from these numbers are then treated as calls from the user.

**Mailbox size.** Three quotas follow one another: a **warning**, then the user can no longer **send**, then can no longer **send or receive**. By default, a message from an outside caller is still accepted in a full mailbox; an advanced option, the full mailbox check, changes this.

**Message aging** removes old messages by rules, for example by deleting for good, after some days, what is in the deleted items.

<!-- section: mwi | objectives: 3.6.1 -->
## The message waiting indicator

The **message waiting indicator (MWI)** is the lamp or the icon that says "you have a new message". Unity Connection decides, Unified CM carries the order to the phone.

The body of the SIP message is standard (RFC 3842):

```text
NOTIFY sip:2145@ucm1.example.com:5060 SIP/2.0
Event: message-summary
Content-Type: application/simple-message-summary

Messages-Waiting: yes
Voice-Message: 2/5 (0/0)
```

Two new messages and five old ones; no urgent ones.

| Event | Lamp |
| --- | --- |
| A message arrives in the mailbox | On |
| The user saves or deletes the last new message | Off |
| The user hears the beginning, then hangs up | Stays on |
| The user marks a message as unread in the mail client | Stays on |

The lamp shows the state of the **mailbox**, not of the phone. A user has one MWI by default, on the primary extension. An administrator can add others, for example the phone of an assistant. These settings are made for each user, not in the template.

**Synchronize All MWIs** sends the right state of all the lamps again. Use it after a restore or an upgrade, at a quiet hour, because it can slow the system.

<!-- section: diagnosis | objectives: 3.6.1, 3.6.2 -->
## Finding the fault

| Symptom | First checks |
| --- | --- |
| The call fails when a user presses the messages key | Route pattern of the pilot, CSS, trunk state |
| Every forwarded caller hears the company greeting | Diversion header options on the trunk |
| **One** user's callers hear the company greeting | Extension or alternate extension of the mailbox |
| **No** lamp works, calls are fine | **Accept unsolicited notification**; MWI enabled on the port group; ports that send MWI requests |
| **One** lamp never works | MWI of this user: enabled, right extension, right phone system |
| Lamps are late at busy hours | Not enough ports for MWI requests |
| Many lamps are wrong after a restore | Synchronize All MWIs |
| All calls fail after the change to TLS | Same mode on both sides, certificate name, trust stores, port 5061 |

To test, open **Port Monitor** in RTMT (chapter 36): it shows the port that handles each call. Leave a message for a test user: the lamp must come on. Delete it: the lamp must go off.

**Case.** After the replacement of a trunk, voicemail works, but no lamp changes. In the security profile of the new trunk, the three boxes are clear: Unified CM doesn't accept the notifications. Check them, then synchronize, so that every lamp shows the right state.

<!-- section: key-points -->
## Key points

- Line, voice mail profile, pilot, route pattern, SIP trunk, port.
- The Diversion header names the mailbox. Without it: opening greeting.
- Three boxes in the trunk security profile; unsolicited notification is for the lamps.
- Phone system, port group, ports. Keep ports for outgoing tasks.
- The two sides need the same security mode; SRTP is enabled separately.
- One trunk per server, route group, route list, one pilot.
- Quotas: warning, no sending, no sending or receiving.
- One lamp fails: the user. All lamps: the integration.
