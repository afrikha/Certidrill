A bank moves its meetings to Webex. In the first week, three complaints arrive. A stranger listened to a budget meeting. An employee can't join the meeting of a supplier. A user has no chat in one meeting and has it in the next. No server is broken: each time, a setting decides, and the administrator must know **where** it lives. This chapter configures Webex Meetings in Control Hub: the site, the accounts, the levels of settings, the security of a meeting, the limits on external meetings, the audio and the recordings. Everything here is cloud. The Webex Suite as a whole is in chapter 51, and the synchronization of users in chapter 58.

<!-- section: site-accounts | objectives: 5.5.1 -->
## The site and the accounts

Webex Meetings is organized around a **Webex site**, with its own address, such as `example.webex.com`. A company can have several, for example one for each region. The administrator adds a site in Control Hub and gives its name, its time zone and the way its users are managed. The name must be unique in the whole of Webex. It contains letters, digits and hyphens: no space, no underscore, and no hyphen at the beginning or the end.

> **Exam trap.** Deleting a site isn't a cleaning operation. Its recordings are lost, its scheduled meetings no longer work, and the action can't be undone. Download the recordings first, and tell the users.

Then each user needs an account on the site:

| Account | What the user can do | License |
| --- | --- | --- |
| **Host** | Schedule and start meetings, manage them | Uses a host license |
| **Attendee** | Join meetings; the host may make this user presenter | Doesn't use one |

An account is assigned to one user, with a CSV file, or automatically. An **automatic license assignment** gives the chosen services to new users of the organization or of a group. It can also be applied to existing users. A user who belongs to two groups, one with host and one with attendee for the same site, becomes a host. If no host license is left, this user becomes an attendee.

> **Exam trap.** A user can join every meeting but can't schedule one. The network and the client are fine: this user has an attendee account on that site. A person can also be host on one site and attendee on another.

<!-- section: levels | objectives: 5.5.1 -->
## Where a setting lives, and which one wins

| Level | What it covers | Example |
| --- | --- | --- |
| Meeting settings of the organization | All users, internal and external meetings | Block external sites |
| **Settings template** | A group of users, or a location | No recording for the call center |
| User | One setting of one user | Chat for one trainer |
| Site | Everything held on this site | Password for phone callers |
| **Session type** | Meetings that a host starts with this type | A type without file transfer |
| Host, when scheduling | One meeting, within what is allowed above | Automatic lock of the meeting |

For the features of a meeting, a template replaces the organization's value for its group, and a user setting replaces the template. The site and the session type then act as **limits**: between site, session type and user setting, the most restrictive wins.

A user belongs to a group whose template allows chat. The company has two sites:

| Meeting hosted on | Chat in the template | Chat on the site | Result |
| --- | --- | --- | --- |
| Site A | On | On | Chat |
| Site B | On | Off | **No chat** |

A template can remove a feature from a group, but it can't give back what the site removes.

When a user belongs to several groups with templates, only one meeting template applies: the one with the best **rank**. Rank 1 is the highest. Put the most restrictive template at the top, so that it wins a conflict. Templates apply to security groups, not to distribution groups. A change through a template or a user setting isn't immediate: it can take up to 8 hours.

Session types are the older tool, and apply only when the user is the **host**. A template applies to hosts and to participants, in internal and external meetings.

<!-- section: security | objectives: 5.5.1 -->
## Who can enter a meeting

Two kinds of meetings have different protections:

| | Scheduled meeting | Personal Room |
| --- | --- | --- |
| Lifetime | Created for one date or a series | Permanent address of one host |
| Security settings | Full set, with a password | Limited set: lobby, lock, CAPTCHA |
| Use | Confidential subjects | Quick calls with trusted people |

The **lobby** is a waiting room: the host sees who is waiting and admits each person. The **lock** closes the meeting after its start. They are two settings, and candidates often mix them up.

| State of the meeting | Setting | Choices |
| --- | --- | --- |
| **Unlocked** | What happens to guests | They join, they wait in the lobby (default), or they can't join |
| **Locked** | What happens to everyone | Everyone waits in the lobby (default), or nobody can join |

A guest is, first of all, somebody who didn't sign in: Webex can't check the identity. In the lobby, the host sees three groups: internal users, external users who signed in, and unverified users. An unverified name proves nothing. The site can lock meetings automatically some minutes after the start, and prevent hosts from changing this.

Other settings of the site:

| Requirement | Setting |
| --- | --- |
| The title of a meeting must not appear on the public page | **All meetings must be unlisted** |
| A phone or a video system must give a password | **Enforce meeting password when joining by phone**, and the same for video conferencing systems |
| Nobody uses a meeting before the host arrives | Clear **Allow attendees or panelists to join before host** |
| Only people with an account on the site | **Require login before site access**; a separate box covers people who join by phone. They then need a phone number and a PIN in their profile |
| Stop robots that try Personal Rooms | CAPTCHA for guests |

> **Exam trap.** A meeting has a password, but someone joined by phone without it. The password of the web client doesn't protect the phone on its own: the option for phone callers must be on. Webex then puts a numeric password in the invitation.

<!-- section: external | objectives: 5.5.1 -->
## Internal and external meetings

Two controls look alike in Control Hub. They face opposite directions.

| Control | Question it answers | Choices |
| --- | --- | --- |
| **Internal** | Who from outside may join **our** meetings? | All, approved email domains only, all except selected domains, nobody |
| **External** | Which meetings **elsewhere** may our users join? | All, approved Webex sites only, all except selected sites, none |

The first list contains **email domains**, such as `supplier.example`. The second contains **Webex sites**, such as `supplier.webex.com`.

The administrator also chooses the tools available in internal and in external meetings: chat, file transfer, screen sharing, remote control, annotation, recording. A company can allow file transfer at home and forbid it in the meetings of others.

If the **host** has a feature turned off, nobody has it in that meeting. If the host has it, each participant still depends on their own settings. In internal meetings, the template option **Override participant settings when hosting** gives all participants the settings of the host.

> **Exam trap.** These restrictions follow the account. An employee who joins as a guest, or with a private address, escapes them. To prevent this, the administrator places the **organization ID** of the company on the managed computers, phones and browsers. The policy then applies to the device too. In Webex Meetings, if the account and the device have two different organization IDs, the most restrictive policy applies.

<!-- section: audio-video | objectives: 5.5.1 -->
## Audio, callback and video systems

| Way to join the audio | Who starts the call | Remark |
| --- | --- | --- |
| **VoIP** (computer audio) | The client, over the internet | No telephone call |
| **Call-in** | The participant dials a number of Webex | **Global call-in** adds local numbers in other countries |
| **Call-back** | Webex calls the participant | The company may pay for this call |

The site chooses the default, and the user can choose another option that the site offers. The site also sets the tone played when someone joins or leaves: a beep, the spoken name, or nothing. A person who is called back normally presses 1 to enter. The site can remove this step, for telephone systems that don't send keypad tones.

Call-back brings its own **toll fraud**: someone enters a meeting and asks Webex to call an expensive number abroad. Three settings limit it:

1. Clear the countries that the company doesn't need in the list of **allowed callback countries**.
2. Keep the lobby, so that unknown people can't use the meeting.
3. Don't let attendees join the audio before the host.

Outgoing call permissions of Webex Calling (chapter 54) are the wrong tool here: the call comes from the meeting service, not from a user's line.

With **Edge Audio**, calls between Webex and the company's own call control travel over the internet instead of the PSTN. If such a callback fails, Webex tries again through the PSTN by default. The call works, but it is charged. The retry can be turned off for the site. For one suspicious call, the company's call control answers with the SIP code `608`: Webex doesn't retry it.

Video systems, such as a room device, need a right too: **Join meetings from video systems**, set for the **host** account. If everybody can join a meeting from the app but no video system can, check the host, not the room.

<!-- section: recordings | objectives: 5.5.1 -->
## Recordings, chat and retention

Cloud recording and local recording are two separate features: turning off one leaves the other. By default, a recording link is private to the organization, and the download is prevented. A host can change both for a recording.

The **retention policy** defines how long Webex keeps recordings and transcripts before it deletes them. It applies to old recordings too: a shorter period deletes what is already older. A recording that a user deletes is only hidden: a compliance officer can still find it until the end of the period. One option changes this, **Purge immediately**: a deleted recording disappears for good, even if the user is under a legal hold (chapter 56).

Chats held during a meeting follow a separate choice: keep them for users and compliance, keep them for compliance only, or delete them after the meeting.

<!-- section: diagnosis | objectives: 5.5.1 -->
## Diagnosis: from the symptom to the setting

| Symptom | First thing to check |
| --- | --- |
| One user can't schedule on one site | Account type on that site |
| Nobody in a group can record, others can | Template of the group and its rank |
| A feature is missing on one site only | Settings of that site |
| Employees can't join a partner's meeting | **External** list: is the partner's site approved? |
| A partner can't join your meetings | **Internal** list: is the partner's email domain approved? |
| Employees must be admitted by hand | Not signed in, or the meeting is locked |
| A changed setting has no effect | Time since the change, then a user setting that differs |

**Case.** The bank allows only approved email domains in its meetings, and only approved sites elsewhere. A supplier with addresses in `supplier.example` hosts on `supplier.webex.com`. The administrator adds `supplier.example` to the approved domains. The people of the supplier now join the bank's meetings, but the employees still can't join the supplier's meetings. The two directions are independent: the site `supplier` must also be added to the approved external sites.

The stranger of the introduction had the link of a Personal Room whose lobby was turned off. The bank turns the lobby on, and asks for scheduled meetings when the subject is confidential.

<!-- section: key-points -->
## Key points

- Accounts exist for each site: a host uses a license and can schedule, an attendee can only join.
- Template, then user setting; the site and the session type limit both. Among templates, the smallest rank number wins.
- The lobby receives guests of an unlocked meeting; the lock concerns everyone.
- **Internal** filters email domains that enter, **External** filters Webex sites that your users visit.
- Callback fraud is limited by callback countries, the lobby and the audio before host, not by calling permissions.
- Phone callers and video systems have their own password option.
- Retention deletes old recordings too; **Purge immediately** makes a user's deletion final.
