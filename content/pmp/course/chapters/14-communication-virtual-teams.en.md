A message that was sent isn't yet a message that was understood. This chapter covers the planning of information, the check that it has been received and understood, teams that rarely or never share an office, work across cultures and time zones, and the knowledge that must survive when people leave. In exam questions, the facts that decide are usually who needs what, how urgent or sensitive the matter is, and what has already been tried.

<!-- section: communication-plan | objectives: 1.4.1 -->
## Planning who needs what

Start from the people, not from the reports you already produce. Ask each important stakeholder what they decide or do with the information; the form and the frequency follow from the answer. The [Praxis page on communication](https://www.praxisframework.org/en/knowledge/communication) makes the same point: a standard document that doesn't suit the message is adapted or set aside.

```text
Who               Needs it to            What                      Form and channel         When
Sponsor           decide, remove blocks  deviations, decisions due one page, then a call    every two weeks
Operations lead   prepare the handover   dates, training needs     shared calendar          monthly, then weekly
Users             adapt their work       what changes, when        demonstration, short note before each release
Development team  coordinate             work, obstacles           board, daily meeting     every day
Regulator         verify compliance      evidence of the tests     formal document          at each milestone
```

Add who prepares each item, who approves it, and what is confidential. Then keep the plan alive: a new stakeholder, a new phase or a complaint is a reason to review it.

| Way of communicating | Example | Fits | Weak point |
| --- | --- | --- | --- |
| Interactive | Meeting, call, workshop | Complex, sensitive or disputed subjects; decisions | Costs everyone's time |
| Push | Email, report, notification | Precise information for known people | Sending doesn't prove that it was read |
| Pull | Shared space, dashboard, wiki | Large volume, many readers, reference material | Nobody is warned; people must know where to look |

Choose the channel by the content:

| Situation | Channel that fits |
| --- | --- |
| Bad news for the customer | A direct conversation, then a written summary |
| A decision that binds the parties, a contract notice | Formal writing, in the form that the contract requires |
| A misunderstanding that grows from one email to the next | A call or a meeting; stop writing |
| Progress figures for forty readers | A shared dashboard, with a short message when something important changes |
| An urgent obstacle | A direct call, then a trace in the issue log |

The number of possible links between people grows much faster than the group. With `n` people there are `n x (n - 1) / 2`:

```text
 8 people:   8 x  7 / 2 = 28 links
12 people:  12 x 11 / 2 = 66 links
Four more people: 66 - 28 = 38 additional links
```

When a group grows, don't invite everybody to everything. Work in smaller groups, with clear points of contact and a common place for the information.

> **Exam trap.** "Send more frequent reports to everyone" is rarely the answer to a communication problem. If a stakeholder says that they are badly informed, first ask what they need and why the current form doesn't work, then update the plan.

<!-- section: checking-understanding | objectives: 1.4.1 -->
## Checking that the message is understood

Models such as [Berlo's](https://www.praxisframework.org/en/library/berlo) describe a source that puts an idea into words, a channel, and a receiver who interprets it according to their knowledge, attitude and culture. The model has no return path, so you must add one: it is the receiver's understanding that counts.

| Obstacle | Sign | Response |
| --- | --- | --- |
| Jargon, acronyms | Nobody asks a question; the work done isn't what you expected | Plain words, an example, a short glossary |
| Too much information | An important decision went unread | Put the decision and the date in the first line, send details separately |
| Wrong channel | Long exchanges, irritation | Speak directly |
| Distrust or old conflict | Every message is read as an attack | Meet, listen, repair the relationship first |
| Noise, poor connection | Repeated requests, silence | Another channel, a written summary |

Useful checks:

- Ask the person to explain the point or the next step **in their own words**. "Is that clear?" almost always gets a yes.
- Close a meeting with decisions, owners and dates, and ask for corrections by a fixed time.
- Look at behavior: did the people do what the message asked?
- Ask regularly whether the reports are still useful, and stop those that nobody uses.

Consider an example. *Two weeks before go-live, the branch managers say that they didn't know about the training. The project sent them three emails.* A fourth email repeats what failed. Contact the managers, find out why the messages didn't work, agree on a channel that they really use, make sure that the training can still take place, then correct the communication plan.

> **Exam tip.** When a stem says "the report was sent on time" and somebody is still surprised, the fault to correct is in the communication, not in the person.

<!-- section: remote-hybrid-teams | objectives: 1.4.2 -->
## Setting up a remote or hybrid team

Distance removes what an office gives for free: overheard conversations, a glance at the board, a coffee. You have to rebuild these on purpose, with the team.

| Need | What to set up | Mistake to avoid |
| --- | --- | --- |
| Talk and write | One tool per use: messages, calls, documents, decisions | Four tools for the same use; decisions lost in a private chat |
| Meet | A few agreed overlapping hours, kept for exchanges | Filling them with status reports |
| See the work | One shared board, updated by those who do the work | A separate report to the manager |
| Work alone in peace | Written requests with context and a date, agreed response times | Expecting an answer at once, at any hour |
| Know each other | A launch session, in person if possible; pairs; informal time | Believing that trust comes by itself |
| Equal access | The same tools, rights and equipment for everybody; security rules explained | Discovering in week three that one site can't open the files |

**Hybrid is harder than fully remote.** People in the room talk to one another, decide in the corridor and forget those on the screen. Simple rules help: when one person is remote, everyone uses the shared board; remote people speak first; a decision counts only when it is written in the common place.

Measure results, not presence. Software that counts keystrokes, or a demand to keep the camera on all day, damages trust and says nothing about progress. If you can't see where the work stands, improve the visibility of the work.

The Agile Manifesto's [principles](https://agilemanifesto.org/principles.html) call face-to-face conversation the most effective way to convey information in a team. This doesn't forbid remote agile teams. It means choosing the richest channel available when a subject is complex: a video call with a shared board rather than a chain of messages.

> **Exam trap.** A remote member is quiet and late. "Require daily written reports" and "bring everyone back to the office" act on an assumption. Speak to the person first: the cause may be access rights, the meeting time, isolation or a lack of clarity.

<!-- section: cultures-time-zones | objectives: 1.4.3 -->
## Working across cultures, languages and time zones

Culture influences how people say no, address a manager, treat a deadline or give an opinion in public. Use this knowledge to ask better questions, never to label a person: two colleagues from the same country can be very different.

| What you see | Hasty conclusion | Better step |
| --- | --- | --- |
| "Yes, we will try" | It is agreed | Ask what could prevent it, and what they need |
| Silence in a meeting | They have no opinion | Ask for written input before the meeting, or talk one to one |
| Very direct criticism | They are hostile | Agree on how the team gives feedback |
| Members wait for the manager's opinion | They lack initiative | Speak last; ask for ideas in small groups |

**Languages.** Agree on a common working language and keep it simple: short sentences, no idioms, no unexplained abbreviations. Send material in advance, write down decisions during the meeting, and leave time to think. A fluent speaker isn't necessarily the best expert.

**Time zones.** Compare the working days before you fix a meeting. Here, everyone works from 09:00 to 17:00 local time (offsets for January):

```text
Site        Offset     Working day in UTC
Lisbon      UTC+0      09:00 - 17:00
Bangalore   UTC+5:30   03:30 - 11:30
Sao Paulo   UTC-3      12:00 - 20:00

Lisbon and Bangalore:    09:00 - 11:30 UTC
Lisbon and Sao Paulo:    12:00 - 17:00 UTC
All three:               none
```

No common hour exists for the three sites. The options are to share the inconvenience (rotate the time of the meeting), to hold two meetings with Lisbon as the link, or to replace the meeting with a recorded update and written answers. Always asking the same site to stay late isn't fair, and in the long run that site drops out. Check public holidays and changes of clock as well.

> **Exam trap.** The option that is efficient for the majority often excludes someone. Look for the one that lets each member take part, for example rotating times, written contributions or shared notes, rather than "make attendance compulsory" or "inform the absent members afterwards" when they are concerned by the decision.

<!-- section: knowledge-transfer | objectives: 1.4.4 -->
## Capturing and passing on knowledge

[Knowledge](https://www.praxisframework.org/en/knowledge/knowledge-management) takes two forms, and each one travels differently:

| Form | Example | How to pass it on |
| --- | --- | --- |
| Explicit: it can be written | Procedure, design, list of contacts, log of decisions | Documents that are easy to find, current and owned by someone |
| Tacit: it lives in people | Why this supplier needs a call on Mondays, how to feel that a test is wrong | Pairing, observation, mentoring, stories, [communities of practice](https://www.praxisframework.org/en/knowledge/communities-of-practice) |

**While the work goes on.** Record lessons when they occur, at a review, a retrospective or an incident, not only at closing: by then people have left and memories have faded. A useful entry in the [lessons log](https://www.praxisframework.org/en/method/lessons-log) says what happened, why, what effect it had, and what to do next time. Then someone must use it. A lesson that changes no checklist, estimate or working rule has only been stored.

At the **start** of a project, look for the lessons of similar ones and talk to the people who lived through them. This is one of the cheapest risk reductions available.

**When someone leaves.** Compare the two situations:

| Moment | What to do |
| --- | --- |
| Nobody has announced a departure, but one person alone knows a subject | It is a risk: pair, rotate the work, write down the essentials now |
| A departure is announced in three weeks | Plan the transfer: list the subjects, choose the successor, have them **do** the work beside the expert, check, then withdraw access on the last day |
| The person has already left | It is an issue: gather documents, ask colleagues, check whether a short return is possible, assess the effect on the plan |

The best proof of a transfer is that the successor carries out the task alone while the expert is still there. A folder of documents proves little.

Protecting knowledge also means protecting confidentiality. Share what helps others, and respect contracts, personal data and access rights: a lesson about a supplier can be written without naming a person.

> **Exam trap.** The key expert has just resigned and will leave in two weeks. "Ask them to write everything down" looks complete, but it misses the tacit part and nobody checks the result. Prefer the option in which a successor works with the expert, with documents as support.

<!-- section: situations | objectives: 1.4.1, 1.4.2, 1.4.3, 1.4.4 -->
## From the situation to the action

| Situation | Best first action | Why the tempting answer loses |
| --- | --- | --- |
| A director complains that a weekly report of 20 pages is useless | Ask what they need to decide, then adapt the form | Sending a longer explanation: the volume is the problem |
| Two sites use different versions of a specification | Establish one shared source and check which work is affected | Blaming the late site: the cause is the lack of a single source |
| Remote members learn about decisions after the event | Agree with the team that decisions are taken and written in the common space | Sending them the minutes: they are still excluded from the decision |
| The Asian site never speaks in the common call, held at 22:00 for them | Review the time and the form of the meeting with all the sites | Asking them to participate more: the obstacle remains |
| The same defect as on the previous project appears | Find the earlier lesson, apply it and build it into the checklist | Recording a new lesson at closing: too late for this project |

<!-- section: key-points -->
## Key points

- Plan communication from what each person decides or does; then choose the content, form, frequency and channel.
- Speak directly about sensitive or confused matters and confirm in writing. Sending isn't proof of understanding: ask for the message in the person's own words.
- For a remote or hybrid team, agree on tools, overlapping hours, a shared board, written decisions and informal contact. Follow results, not presence.
- Share the burden of time zones, simplify the language and offer several ways to contribute. Don't explain a person by a stereotype.
- Capture lessons during the work and use them. Pass on tacit knowledge by working together, before the person leaves.
