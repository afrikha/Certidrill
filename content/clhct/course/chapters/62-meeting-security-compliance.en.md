Marlow & Reed is a law firm. On Monday, a partner asks for "the most secure meeting possible" with a client who is buying a competitor. On Tuesday, the same partner complains: no recording, no transcript, and a guest who can't join by phone. On Wednesday, a court asks the firm to keep every message about another case. CLCOR (chapters 55 and 56) covers the lobby, the passwords and the principle of retention. Here you choose the *type* of a meeting, then you organize compliance.

<!-- section: ordinary-meeting | objectives: 6.1.3 -->
## Protect an ordinary meeting first

Before you change the encryption, check the door.

| Risk | Setting |
| --- | --- |
| A stranger uses a known link | **Scheduled meeting** with a password, instead of a Personal Room. The address of a Personal Room is permanent |
| Someone enters without being noticed | Lobby for people who haven't signed in, automatic lock after the start |
| The phone is a way around the password | Require the password for people who join **by phone** and for **video systems** too |
| The title of a meeting reveals a secret | Unlisted meetings |
| Participants start without the host | Turn off joining before the host |
| Automatic attempts on Personal Rooms | CAPTCHA |

The lobby separates three groups: **internal** people, **external** people who have signed in, and **unverified** people. For each group, an unlocked meeting has three possible behaviours: they join directly, they wait until the host lets them in, or they can't join.

An unverified participant can type *any* name, even the name of a judge.

> **Exam trap.** Administrators require a password on the site, but someone enters by phone without it. The password for the *phone* is a separate setting. The same is true for video systems. And if the invitation was forwarded, the password isn't enough: another setting requires an **account** to join by phone, with a phone number and a PIN in the profile.

For the whole company, the administrator decides with whom people can meet: which external users can enter your meetings, and which external sites your users can join. Employees can avoid the restrictions by joining as guests or with a personal address. So Cisco recommends placing the **organization ID** on the managed devices: the restrictions then follow the computer. If the account and the computer belong to different organizations, the most restrictive policy wins.

<!-- section: two-encryptions | objectives: 6.1.3 -->
## Two kinds of encryption with nearly the same name

Webex documents use "end-to-end encryption" for two different things. The difference is one question: **who can obtain the key?**

| | Webex End-to-End Encryption | Zero-Trust End-to-End Encryption |
| --- | --- | --- |
| Protects | Messages, files, whiteboards, recordings | Audio, video and shared content of a **meeting** |
| Keys come from | The key management service (KMS) of the organization | The participants' own clients, together |
| Can a Webex service use the key? | Yes, for defined functions: search, previews, eDiscovery, malware scanning | **No** |

And a **standard** meeting? Its signalling uses TLS and its media SRTP, between each participant and the Webex cloud. The cloud decrypts the media in order to work on it. That is how it can record, transcribe and connect a phone.

In a **Zero-Trust** meeting, the clients create the key as a group, with a protocol named **MLS** (Messaging Layer Security). They encrypt the media again with it, using **SFrame**. The cloud forwards packets that it can't open.

Every consequence comes from this sentence:

| Function | Zero-Trust meeting | Why |
| --- | --- | --- |
| Recording in the cloud | No | The cloud would have to read the media |
| Transcript, captions, AI Assistant from the cloud | No | Same reason |
| Joining or being called back by phone | No | The telephone network doesn't have the key |
| SIP video devices | No | Only a client that supports this encryption can hold the key |
| Recording on the computer | Yes | The computer is a participant and has the key |
| Lobby, Personal Room | Yes | They don't need the content |
| Chat and files in the meeting | Yes, but not saved after it | They are encrypted for the participants only |
| Webex App on computers and mobiles, room devices registered to the cloud | Yes | They can hold the key |

So the partner's complaints on Tuesday aren't faults. They are the price of the choice.

> **Exam trap.** "The meeting must be protected with Zero-Trust encryption **and** recorded in the cloud for the archive." The two requirements exclude each other. Local recording, or a standard meeting with strict access: one requirement must change.

<!-- section: deploy-zero-trust | objectives: 6.1.3 -->
## Put Zero-Trust meetings into service

The encryption belongs to a **session type**, which works like a permission to host a kind of meeting.

1. In Control Hub, check that the session type **Pro-End to End Encryption_VOIPonly** is available on the site.
2. Give it to users: one by one, by a CSV file, or as a default for new users.
3. Allow video systems on the site and for these users, if room devices must join.
4. The host selects this **meeting type** when scheduling. It can also be the default of the host, and it then applies to the Personal Room. A default doesn't stop the host from choosing another allowed type.

Two names are close. The older type **Pro-End to End Encryption**, without *VOIPonly*, lets people join with telephone audio, and that audio isn't encrypted end to end. If the requirement is "nothing in clear", choose the *VOIPonly* type.

Do you want to make it mandatory for a team? Leave this session type and remove the others from these users.

```text
Exhibit: a host at Marlow & Reed
Session types    Pro Meeting: on
                 Pro-End to End Encryption_VOIPonly: on
Default type     Pro Meeting
Meeting          "Project Larch", scheduled from the calendar
Participants see "connection secure, not end-to-end encrypted"
```

The permission is there, but the meeting used the default type. Correct the meeting type of *this* meeting, then the default of the host.

<!-- section: identity | objectives: 6.1.3 -->
## Who holds the other key?

Zero-Trust meetings also verify identities, with certificates.

| Label in the list of participants | Meaning |
| --- | --- |
| Verified by an **external** authority | A public certificate authority, or an identity provider, confirms the identity |
| Verified by **Webex** | The internal Webex authority issued the certificate, after sign-in |
| **Unverified** | Nobody confirmed the name |

For a room device, the Webex authority issues a certificate that contains a domain of your organization. If you have several domains, choose the preferred one. A company that doesn't want to depend on the Webex authority can install its own certificate from a public authority on its **devices**. This work isn't in Control Hub, by design: the private key is encrypted with a secret that only you know. In exchange, you renew these certificates yourself, one per device.

The last control is human. All the participants see the same **security code**, and it changes when someone joins. Read it aloud, or send it by another channel. If one person sees a different code, that connection isn't safe: the person leaves and joins again.

Two other tools discourage leaks. The **visual watermark** marks the images. The **audio watermark** adds an inaudible mark to the sound: if a recording appears outside, Control Hub can analyze it and find the client or device that it came from. It works for meetings hosted by your organization.

And calls? Webex Calling has its own end-to-end encryption, for calls between two Webex App users of the same organization, on their primary lines (not on shared or virtual lines). It is off by default. The call returns to ordinary SRTP when a function needs the media, such as recording or a conference.

> **Exam tip.** A watermark *finds* the author of a leak, encryption *prevents* listening on the way, and the lobby decides *who enters*. Match the control to the verb of the request.

<!-- section: retention | objectives: 6.1.4 -->
## Retention: how long content lives

In Control Hub, the retention policy has separate values, for example for direct messages, group messages, meetings and calls.

Four rules explain most of the questions:

- The policy covers the content that your organization **owns**. A space created by another company follows the policy of that company.
- A new value applies to **old** content too. If you shorten the period, content that is now too old is purged, and it can't be recovered.
- When a **user** deletes a message, it disappears for the users, but the compliance officer can still find it until the end of the retention period.
- The data of an inactive user stays under the policy.

Recordings have one more choice, for those that users delete: **Purge immediately**, or **Follow the retention policy**. The next section shows the danger of the first one.

<!-- section: legal-hold | objectives: 6.1.4 -->
## Legal hold: stop the clock

On Wednesday, the court asks to keep everything about a case. Extending the retention for the whole firm would keep far too much. A **legal hold** protects the content of some people only.

A **compliance officer** creates a *matter*, gives it a name, and adds the people concerned, the **custodians**. From then on, their content isn't purged, even when the retention period ends. The hold covers the spaces of your organization to which they belong, even if they never wrote there, those that they join later, and those that they leave.

| Situation | Result |
| --- | --- |
| Retention ends during the hold | The content stays: the hold is stronger |
| The matter is **released** | The retention policy applies again, and old content can be purged |
| A custodian deletes a message | The compliance officer still finds it |
| A custodian deletes a recording, with **Purge immediately** | The recording is **lost**, even during the hold |
| The person was already deleted from the organization | Can't be added: only active users |

> **Exam trap.** An employee under investigation resigns. The administrator deletes the account the same evening, and the compliance officer opens the matter the next day. Too late to add this person. The order is: place the hold first, then handle the departure.

The full administrator can't create a hold. The role is separate on purpose (chapter 61).

<!-- section: ediscovery-dlp | objectives: 6.1.4 -->
## Search, monitor, block

Three tools work at three different moments.

| Tool | Moment | Use |
| --- | --- | --- |
| **eDiscovery** search and extraction | Later, on request | A compliance officer prepares a report for an investigation |
| **Events API** | Just after the event | An archiving or data loss prevention (DLP) tool reads messages, files and memberships, then reacts |
| **Real-time file DLP** | **Before** the others can open the file | The DLP tool receives a notification, inspects the file, then approves or rejects it |

**What does eDiscovery see?** It depends on the owner of the space.

| Space | Content visible to our compliance officer |
| --- | --- |
| Direct conversation with one of our users | All of it |
| Group space created by our organization | All of it, including external participants |
| Group space created by another organization | Only what **our** people wrote |

Deleted content appears while the retention or a hold keeps it. An edited message appears in its original and its new version. In a search, several addresses widen the result (one **or** another), but adding a space name to an address narrows it (one **and** the other). The searches are recorded for audit, and each officer sees only their own reports.

**Events or real time?** With the Events API, a file is visible for a short time before the tool removes it. If the requirement says that nobody may open a forbidden file, even briefly, only the real-time function answers. It needs a DLP tool that responds: without an answer in time, the file is **approved** by default. This state is final, so the tool can then only delete the message. The tool is notified by one webhook for the whole organization (`ownedBy` with the value `org`). Turning on the switch without a tool only slows down the users. And real-time DLP covers **files** only: a card number typed in a message is found with the Events API.

Don't confuse DLP with **malware scanning**. The first protects the company's data from its own users. The second protects users from infected files. It scans at upload the files sent to the spaces of your organization, and those that your users send anywhere. In the space of an unprotected organization, a file from an unprotected user is scanned only when your user downloads it.

<!-- section: key-points -->
## Key points

- First the door: scheduled meeting, password also by phone and video system, lobby, lock.
- Standard meeting: encrypted to the cloud, which can read the media. Zero-Trust: only the participants have the key.
- No key in the cloud means no cloud recording, no transcript, no phone, no SIP.
- *VOIPonly* is the type without unencrypted telephone audio. The host must select it.
- Same security code for all: good. A different code: leave and join again.
- Retention applies to old content too. Purged content doesn't come back.
- A legal hold beats retention, but not **Purge immediately**, and it accepts only active users.
- Group space of another organization: eDiscovery shows only our people's content.
- Events API reacts after. Real-time file DLP decides before.
