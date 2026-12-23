"Turn on the AI" isn't a request that an administrator can execute. Which AI feature, for whom, in internal or external meetings, with what warning to the participants, and where is the result kept? This chapter describes what the AI features of the Webex Suite do, and what you control in Control Hub. Prices, languages and licences change often: check them on the day of the project. Settings templates come from chapter 42, and compliance from chapter 62.

<!-- section: map | objectives: 4.2.1 -->
## The families of features

| Family | What it does | Who meets it |
| --- | --- | --- |
| **AI Assistant** in messaging, meetings and calls | Summarizes, rewrites, translates, answers questions | The users of the Webex App and of devices |
| **AI Receptionist** | Answers a phone number, gives information, transfers the call | The callers |
| **AI Assistant in Control Hub** | Answers the administrator's questions | You |
| Smart audio | Removes noise and background voices | Everybody in a call or meeting |
| Captions and translation | Turns speech into text, in one or several languages | Participants |

The names look alike, and the question often plays on that. A caller who hears a virtual voice speaks to **AI Receptionist**. An employee who reads a summary of a meeting uses **AI Assistant**. An administrator who asks "which devices of the Porto office are offline?" uses the assistant *in Control Hub*.

<!-- section: messaging | objectives: 4.2.1 -->
## AI Assistant in messaging

| Option in Control Hub | What the user gets |
| --- | --- |
| **Space summaries** | A summary of a space for a chosen period, or of a thread |
| **Rewrite message** | Another tone, corrected or shorter text, *before* sending |
| **Message translation** | Messages of a space in the user's own language |
| **Ask AI Assistant** | Answers to questions, with links to the sources |

Each option is separate. A company can allow translation and forbid summaries.

<!-- section: meetings | objectives: 4.2.1 -->
## AI Assistant in meetings

During the meeting, a participant who arrives late can ask what was missed. Others ask whether their name was mentioned, or which actions were decided. After the meeting, the host can keep a summary, the action items and the transcript.

Four facts are worth remembering:

- **A recording isn't necessary.** The summary comes from the transcript of the speech. An option can also start the assistant automatically each time a meeting is recorded.
- **The host or a cohost starts it.** Other participants can request it, if the administrator lets them.
- **Everybody is informed**, by a visual notice and an announcement.
- **Private questions stay private.** Only the person who asks sees the question and the answer.

The administrator's options:

| Option | Effect |
| --- | --- |
| **Enable AI Assistant in meeting** | The main switch. Without it, the others have no effect |
| **AI Assistant while recording a meeting** | Starts with the recording, in *internal* meetings only |
| **Allow external participant for AI Assistant** | People from outside may use it too |
| **Allow meeting participants to request AI Assistant** | A participant can ask the host to start it |
| Audio announcement | Can be turned off for *internal* meetings only |
| Content after the meeting | Keep the summaries, the transcripts or the meeting messages, or not |

The audio announcement has two limits. The visual notice stays, and people who joined by telephone always hear the announcement: they have no screen. In a meeting with outside people, everybody hears it.

If the host stops the summary and starts it again, the part in between is missing from the summary and from the transcript.

> **Exam trap.** In a meeting hosted by your company, a customer sees the AI Assistant button but can't use it. Nothing is broken on the customer's side. The option for **external participants** is off in *your* organization.

**Explicit consent** goes further than a notice. When the administrator enables it, each participant must accept recordings, transcripts and AI Assistant. A person who declines can stay in the meeting, but only listens. People who call in, or who use an old client or a standalone device, aren't asked: they join as before.

One incompatibility explains many "missing" buttons: in a meeting with **Zero-Trust end-to-end encryption**, the cloud can't read the media. So there is no AI Assistant, no transcript and no cloud recording. The user must choose between the two when scheduling.

> **Exam tip.** The older **Webex Assistant** for meetings, with its voice commands and highlights, isn't AI Assistant. When AI Assistant is available, the older one no longer is.

<!-- section: calling | objectives: 4.2.1 -->
## AI in Webex Calling

For the calls of the users, AI Assistant offers:

- **Summary and transcript after the call**, in the call history of the user.
- **Share a summary** when transferring or adding a person: the colleague knows the subject before speaking.
- **Caller intent**: before answering, the user sees why this person is probably calling, based on their earlier exchanges. For a redirected call, it concerns the person who redirected it.
- **Summaries of call recordings**, for the calls that are recorded.

Shared lines and virtual lines have no summaries.

The administrator enables the assistant for calling, then each function, and decides on the notifications for internal calls and for external calls separately.

**AI Receptionist** is different: it is a feature of a location, with its own number or extension. It has three parts:

| Part | Role | Typical fault |
| --- | --- | --- |
| **Knowledge base** | Documents and company information: opening hours, address, parking | Old document, wrong answer. The pages of a website aren't refreshed automatically: use **Sync now** |
| **Intents** | A name, a *description in plain language* and a destination: "invoices, payments, reminders" → billing queue | Vague description: calls aren't transferred. Two descriptions that overlap: calls go to the wrong team |
| **Default action** | What happens when no intent fits: a message, or a transfer | A message that ends the call, when customers expected a person |

It also has a disclosure, **AI transparency**: a sentence tells the caller that they are talking to an AI. It plays first, and the caller can't interrupt it. An administrator who turns it off must give a reason, and the change is recorded.

Its report shows what to improve. Many default transfers: the requests aren't covered by the knowledge base or the intents. Few transfers by intent: the descriptions aren't clear. If its calls are recorded, this recording ends at the transfer; then the settings of the destination apply.

A clinic wants AI Receptionist to answer in the evening only. AI Receptionist has no schedule of its own. So the public number goes to an **auto attendant**, which has the schedule:

```text
+1 555 0140   Auto attendant "Clinic Marlow"
  Business hours   menu: 1 = appointments, 2 = billing
  After hours      transfer to AI Receptionist, extension 7100
AI Receptionist 7100
  Intent "Emergency"       -> +1 555 0111 (duty nurse)
  Intent "Midwife on call" -> user Ana Lopez
  Default action           -> play message, end the call
```

> **Exam trap.** Don't send the default action of AI Receptionist back to the auto attendant that sent the call. After hours, the caller goes round in a circle. Choose a destination that ends the journey: a person, a queue, a voicemail or a message.

<!-- section: devices-audio | objectives: 4.2.1 -->
## Devices, sound and captions

On Board, Desk and Room devices, AI Assistant for meetings works on the screen of the device: a person who joins late can catch up. It depends on the same main switch as the meetings, so a device has no assistant if it is off in Control Hub. **AI Notes**, on RoomOS devices, takes notes of a Webex meeting. For people who talk in the same room, without an online meeting, the function is **Notetaker**; the administrator enables it in the general AI settings.

The **smart audio** of the Webex App cleans the sound of a participant. The user, not the administrator, chooses the mode:

| Mode | Best place |
| --- | --- |
| **Noise removal** | Keyboard or traffic near one speaker |
| **Optimize for my voice** | Open office: the colleagues' voices are removed too |
| **Optimize for all voices** | Several people around one computer |
| **Music mode** | A concert or a music lesson |

> **Exam trap.** Three colleagues share one computer in a meeting, and only one is heard. The microphone works. **Optimize for my voice** treats the two others as background: choose **Optimize for all voices**. For a music lesson, **Music mode** keeps the original sound.

Captions show the speech as text. **Real-time translation** shows the captions in another language, chosen by each participant. These are two functions: captions can work while translation isn't available to the host.

<!-- section: control | objectives: 4.2.1 -->
## Who gets what: the controls

The AI options follow the priority of chapter 42: organization, then template, then user. The AI options of messaging, meetings and calling are together in the **general** template, not in the template of each service.

| Requirement | Decision |
| --- | --- |
| Summaries for everybody except the legal team | On for the organization, off in a general template for the legal group |
| A pilot with ten people | Off for the organization, on in a template for the pilot group |
| One person must not have AI in calls | User override |

**Search sources.** Ask AI Assistant can search in Webex content, such as the user's meetings and calls. It can also search in external products that the company connects, for example Microsoft SharePoint. An external source needs two actions from you, the **integration** and the **permission to use the source**, and an authorized account for the user in the external product.

**Data.** Content produced by AI for messages and meetings is kept in the same region as the other content of the user. According to Cisco, customer content isn't used to improve the models of the external provider. When a request goes to a connected external product, the data leaves Webex and follows the rules of that product.

**Errors.** A generative AI can be wrong, and the documentation says so. The host reads a summary before sending it to a customer. A summary isn't minutes, and a transcript isn't evidence.

<!-- section: admin-assistant | objectives: 4.2.1 -->
## The assistant for the administrator

In Control Hub, AI Assistant answers two kinds of questions:

- **How to**: "How do I verify a domain?" The answer comes from the Help Center, with links to its sources.
- **About your data**: the calls of a person during a period, the quality of a meeting, the status of a device, the differences between the configurations of two devices.

It **reads and explains; it changes nothing**. It shows only the data that your role lets you see: a device administrator doesn't obtain call records this way. A precise request works best: a person, an identifier and a period, not "are there problems?". For the total of the organization, use the analytics and reports.

> **Exam trap.** "Ask the assistant to assign a licence to Karim." It explains how, and you do it. For an automatic action, the answer is an automatic assignment or an API.

<!-- section: key-points -->
## Key points

- AI Assistant is for users, AI Receptionist for callers, and the assistant in Control Hub for administrators.
- A meeting summary doesn't need a recording. The host or a cohost starts the assistant.
- External participants have their own option. Telephone participants always hear the announcement.
- Explicit consent: a person who declines only listens.
- End-to-end encryption removes AI, transcripts and cloud recording.
- AI Receptionist: knowledge base, intents, default action, disclosure. No schedule: put an auto attendant in front.
- AI options follow organization, general template, user override.
- The assistant in Control Hub reads, within your role, and changes nothing.
