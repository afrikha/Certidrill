Google Meet and Google Chat are configured the same way: a **Service status** to turn the app on or off per organizational unit (OU) or group, then grouped settings under **Menu > Apps > Google Workspace > Google Meet** or **Google Chat**. Exam questions ask which setting blocks external participants, who can record, why messages disappear, or how to let a team chat with a partner domain only.

<!-- section: service-status | objectives: 2.4.1, 2.5.1 -->
## Turning Meet and Chat on or off

Both apps follow the standard service status pattern:

1. Go to **Apps > Google Workspace > Google Meet** (or **Google Chat**) and open **Service status**.
2. Select the top-level OU to set it for everyone, or a child OU or a group for a subset: an **access group** for Meet's service status, a **configuration group** for Chat.
3. Choose **ON for everyone** or **OFF for everyone**, then **Save** (top-level) or **Override** (child OU). **Inherit** restores the parent value.

| Requirement | Configuration |
| --- | --- |
| Meet for everyone except the contractors OU | ON at the top level, Override OFF on the contractors OU |
| Chat only for a pilot team spread across OUs | OFF at the top level, ON for a configuration group containing the pilot users |
| A user is in an OFF OU but a group sets ON | Group setting wins: groups override OUs |

Changes can take up to 24 hours. With Meet **OFF**, users of Business and Enterprise editions can still **join** meetings created by others and receive calls; they just can't create meetings. The **Call creation** setting (configured with configuration groups), which lets users join but not create meetings, exists for Education editions only.

> **Exam trap.** Turning Chat off for an OU and setting Chat history are different controls. To stop **storage** of messages, use history settings (below); to stop **use** of Chat, use the service status.

<!-- section: meet-safety | objectives: 2.4.2 -->
## Meet safety settings

**Google Meet > Meet safety settings** (Google Meet administrator privilege) decides who can join and what participants can do:

| Setting | Controls |
| --- | --- |
| Domain | Who can join meetings **created by** your organization (for example only users in your organization, or anyone including people not signed in) |
| Access | Which meetings your users can **join** (for example only meetings from your organization) |
| Incoming call restrictions | Which calls your users can receive |
| Joining | Defaults for whether the host must join first and who must ask to join |
| Access Type | The **default** access type of new meetings (who can join without asking), separate from Domain and Access |
| Waiting rooms | Lets hosts move attendees to a waiting room |
| Host management | Default for host controls: presenting, chat, audio and video locks, ending the meeting for everyone |
| Warn for external participants | Labels outside participants as "External" in the people list |
| Chat | Off: nobody can send in-meeting messages, even in other organizations' meetings. On: the host decides |
| Continuous meeting chat | On or off by default, and whether hosts can change it |
| Present | Off: nobody can share their screen. On: the organizer decides |
| Q&A, Polls | Allow; hosts and co-hosts toggle them per meeting |

| Requirement | Setting |
| --- | --- |
| Only employees may join meetings organized by the finance OU | Domain on the finance OU: users in the organization only |
| Employees must not join meetings hosted by other companies | Access: meetings from the organization only |
| Show clearly who is external in a meeting | Warn for external participants |
| Hosts should control mute and screen sharing by default | Host management on |

> **Exam trap.** **Domain** concerns meetings *your* users organize (who comes in); **Access** concerns meetings *your* users attend (where they can go). Read the direction in the question.

> **Exam tip.** The security investigation tool can remove all users from selected meetings: a response to a compromised meeting, not a safety default.

<!-- section: meet-video | objectives: 2.4.3 -->
## Meet video settings: quality, recordings, transcripts and notes

**Google Meet > Meet video settings** and **Meet Gemini settings** control what is captured and how video behaves:

| Setting | Effect |
| --- | --- |
| Recording | Lets people record meetings (recordings are saved in the organizer's Drive); can also allow downloading and copying recordings |
| Meeting transcription | Lets users get a transcript of the meeting |
| Automatic meeting artifacts | Sets Meet to automatically record, transcribe or take notes |
| Google AI note-taking (Meet Gemini settings) | Lets Google AI take notes for users ("Take notes for me") |
| Speech translation (Meet Gemini settings) | Real-time translation of speech |
| Default video quality | The video quality used in meetings |
| Default video recording quality | Screen-share recordings up to 1080p, or capped at 720p |
| Stream | Live streaming to the organization, trusted domains or YouTube |
| Attendance reporting | Organizers track attendance |
| Telephony | Dial-in numbers in invitations; optionally dial-out and paid dial-in/out for more countries |
| Visual effects, Reactions, Integrations, Supplemental add-ons | Backgrounds, emoji reactions, joining Meet from Docs editors, Meet add-ons |

Recording, transcription and AI note-taking depend on the **edition**: the setting only appears, and only works, for users whose license includes the feature.

| Requirement | Setting |
| --- | --- |
| Legal OU must never record meetings | Recording off on the legal OU |
| Reduce bandwidth used by meetings in branch offices | Default video quality lowered on the branch OU |
| Every meeting of the sales OU must produce notes automatically | Automatic meeting artifacts (note taking) and Google AI note-taking on the sales OU |
| Recordings must not be downloaded | Recording on, downloading and copying recordings off |

> **Exam trap.** Turning recording off doesn't stop **transcription** or AI note-taking: they are separate settings. To prevent any written record, turn off all three.

<!-- section: chat-settings | objectives: 2.5.2 -->
## Chat settings: history, external chat, spaces and moderation

**History for chats** (direct and group messages, Google Chat administrator privilege): set history **On** or **Off** per OU, and decide whether users can change their history setting per conversation.

| History | Effect |
| --- | --- |
| On | New messages are saved; **Vault** retention rules apply; messages are deleted only at the end of the Vault retention period, if one is set |
| Off | New messages are deleted after **24 hours** (turning history off applies only to new messages; messages already saved stay saved); Vault can't hold, retain or search them; DLP and abuse scans still run |
| On, users can't change it | History forced on in every conversation |

History for **spaces** is a separate setting from history for chats. When users in different data regions chat, forced-on history prevents the chat, and a user-changeable setting turns history off automatically.

> **Exam trap.** "Legal must be able to retrieve all Chat messages with Vault" → history **On** and users **not** allowed to change it. With history off, Vault has nothing to retain.

**External Chat settings**: **Allow users to send messages outside your organization** On or Off per OU. When On, two options:

- **Only allow this for allowlisted domains**: external chat limited to trusted domains.
- **Auto-accept chat invites from familiar contacts**: invitations from familiar external users are accepted without a prompt.

**External spaces** (Business Standard and Plus, Enterprise Standard and Plus, Enterprise Essentials and Essentials Plus, Nonprofits): lets users create and join spaces and group messages with people outside the organization. It applies only when external chat is on. When off, users can't create external spaces or group messages but can still join existing ones created by an eligible domain. An app can create external conversations only if the setting is on at the top-level OU.

Turning external chat off doesn't delete messages, conversations or spaces, and memberships don't change; turning it back on restores access. Removing an external member's access to a space doesn't revoke files shared with them: remove them from the space.

**Moderation** (Frontline Plus, Enterprise Plus, Education Standard and Plus): in **Google Chat > Content reporting**, check **Allow users to report content in Chat** and choose the conversation types and categories. Reports go to the organization's admins, not to Google, and are handled in the **Moderation tool**. To let non-admin reviewers moderate, a super administrator creates a custom admin role with the **Moderate Chat content report** privilege. Space owners and managers can moderate content in their own spaces. Users can't report messages when history is off, in 1:1 messages with external users, or in conversations owned by external users.

| Requirement | Setting |
| --- | --- |
| Chat with one partner company only | External chat On + Only allow this for allowlisted domains |
| No spaces with external people, 1:1 external chat allowed | External chat On, external spaces Off |
| Messages must disappear after a day | History Off, users can't change it |
| Employees flag harassment to HR reviewers | Content reporting + custom role with Moderate Chat content report |

<!-- section: chat-invites | objectives: 2.5.3 -->
## Chat invite settings

When someone starts a conversation with a user for the first time, the user receives an **invitation** to accept or block. Two settings remove that friction:

| Setting | Path | Effect |
| --- | --- | --- |
| **Chat Invitations** | Google Chat > Chat Invitations | On: users automatically accept chat invitations from other people **in the organization** |
| Auto-accept chat invites from familiar contacts | Google Chat > External Chat settings (when external chat is on) | Invitations from familiar **external** contacts are accepted automatically |

Both can be set per OU (Override, Inherit). When auto-accept is off, users must accept invitations from new contacts manually.

> **Exam tip.** "New employees complain that colleagues' messages appear as invitations they must accept" → turn on **Chat Invitations** auto-accept for the organization. Don't touch external settings for an internal problem.

<!-- section: chat-apps | objectives: 2.5.4 -->
## Adding Chat apps

Chat apps (bots, integrations such as ticketing or polls) are controlled in two layers:

1. **Google Chat > Chat apps > Allow users to install Chat apps** (On/Off, per OU possible). Chat apps must be on for the **top-level OU** to work with the Chat API, and Google strongly recommends not restricting this by OU.
2. **Google Workspace Marketplace** app settings decide **which** apps users may install (any app, or only allowlisted apps).

| Requirement | Action |
| --- | --- |
| Users may install only approved Chat apps | Allow Chat apps, and restrict Marketplace installs to an allowlist of approved apps |
| A Chat app must be available to all users without them installing it | Admin-install the app from the Marketplace for the organization or OUs |
| Block every Chat app, including developers' unlisted test apps | Turn off Chat apps **and** block all Marketplace installs |

Admin-installed Chat apps appear in users' Apps section; users can turn off the app's notifications but **can't uninstall** it.

> **Exam trap.** Turning off "Allow users to install Chat apps" doesn't override the Marketplace: users who can install Marketplace apps can still install any app you allow there. Developers can also publish unlisted apps to up to 5 users for testing, so stopping those requires blocking all app installs.

<!-- section: key-points -->
## Key points

- Meet and Chat: Service status ON/OFF per OU or group (access group for Meet, configuration group for Chat); group overrides OU; up to 24 hours; Meet OFF still lets Business/Enterprise users join others' meetings.
- Meet safety: Domain (who joins your meetings) vs Access (which meetings your users join); Access Type default; host management; warn for external participants; chat and present controls.
- Meet video: recording, transcription and Google AI note-taking are separate, edition-dependent settings; automatic meeting artifacts; default video and recording quality.
- Chat history On = Vault can retain; Off = deleted after 24 hours and invisible to Vault; force it by not letting users change it; spaces have their own history setting.
- External chat On/Off, optionally allowlisted domains only; external spaces separate; content reporting and the Moderate Chat content report privilege for moderation.
- Chat Invitations auto-accepts internal invitations; familiar external contacts option sits in External Chat settings.
- Chat apps: allow installs in Chat settings, choose which apps in Marketplace settings, admin-install to force availability.
