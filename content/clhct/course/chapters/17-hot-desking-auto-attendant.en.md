Two needs return in almost every deployment. People without a fixed desk want their own number on any phone: Webex Calling has three answers, with names that look alike. Callers want to reach the right person without knowing the extension: this combines an auto attendant, hunt groups and call queues. This chapter helps you choose, configure and check each feature. Operating modes, which can change where these features send their calls, are in chapter 32.

<!-- section: hot-desking-choice | objectives: 1.6.1 -->
## Three ways to share a phone

| | Hot desking on a workspace | Hot desk only device | Hoteling |
| --- | --- | --- | --- |
| What it is | A shared phone of a workspace, that a user borrows | A phone that exists only to be borrowed | A user's phone declared as **host** |
| Number without a user | The one of the workspace, if it has one | None: **emergency calls only** | The one of the host user |
| How the user joins | QR code or voice portal | QR code or voice portal | An association between a user and the host phone |
| Assigned to | A workspace | A location | A user |
| Choose it when | The phone must also work alone (meeting room, reception) | A row of free desks, no permanent number | A colleague's phone serves as host, and the visitor keeps their main phone |

The decisive question is what the phone must do when **nobody** is signed in:

- it must make and receive calls: workspace with a number;
- it must only allow emergency calls: hot desk only device.

> **Exam trap.** A phone in hot desk only mode refuses an ordinary call, and nobody can call it. It isn't a fault of registration or of calling permissions: no user is signed in. The remedy is to sign in, or to convert the device to a workspace.

<!-- section: hot-desking-workspace | objectives: 1.6.1 -->
## Hot desking on a workspace phone

The administrator turns on **Hot desking** in the scheduling settings of the workspace. The phone, a supported desk phone model, then displays a QR code. The user has two ways to sign in:

| Way | Needs |
| --- | --- |
| Scan the **QR code** | The Webex App, or a browser, on a mobile |
| **Voice portal** (9800 Series and 8875 only) | Voice mailbox number and PIN, typed on the phone |

After the sign-in, the phone is provisioned again with the settings of the user: their own number as the primary line, their calendar and their call history. The user needs a Webex Calling licence, on a hot desk only device too. **Configure lines**, in the settings of the user, adds other lines. At the end of the booking, or when the user signs out, the phone forgets this information. If a call is in progress at that moment, the automatic sign-out waits for its end. An administrator can also end the session from Control Hub.

The voice portal needs no mobile, but it has more conditions:

1. **Hot desk sign in using voice portal** is on for the **location** and for the **user**. Both are on by default.
2. The voice portal of the **device's** location has a number or an extension.
3. The user has replaced the initial PIN by their own, and the organization has no default voicemail passcode.
4. A user who comes from another location types a number that is unique in the organization: site code with extension, or the full number. A short extension works only if it is unique and **Allow extension dialing between locations** is on.

| Symptom | Setting to check |
| --- | --- |
| QR code works, voice portal refuses one user | The option of the user, the PIN never changed, or the mailbox locked after three wrong PINs |
| QR code works, voice portal refuses everyone on the site | The option of the location, or a voice portal without a number |
| Only the visitors from another site fail | They type a short extension |
| No QR code on the phone | **Hot desking** off for the workspace, or model not supported |

<!-- section: hot-desk-only | objectives: 1.6.1 -->
## Hot desk only devices

This phone belongs to a location, without a user or a number. The location must be ready first:

- it is enabled for Webex Calling;
- it has a **main number**;
- it has an **emergency callback number**.

The last two are the reason for most failures when the device is added. The phone has no number of its own, but an emergency call must display a number that the emergency center can call back.

You add the device with an activation code or its MAC address, or in bulk with a CSV file. In the file, the type is `HOT_DESK_ONLY`, and the extension and telephone number stay **empty**.

A device can be converted later, from hot desk only to workspace and back. In hot desk only mode, the history, the contacts and the personal keys appear only during a session.

**Hoteling** is the older association model. The administrator allows a user to act as host, and can limit the length of the association. The visitor uses the host phone while their main phone keeps its functions.

<!-- section: aa-hg-queue | objectives: 1.6.2 -->
## Auto attendant, hunt group or call queue

| Need in the stem | Feature |
| --- | --- |
| "Press 1 for sales, 2 for support" | **Auto attendant** |
| "Ring the five colleagues, one after the other or all together" | **Hunt group** |
| "If everybody is busy, wait with music and keep your place" | **Call queue** |
| "Send the call to the agent who knows this product best" | Call queue, skill-based routing |
| "Offer to call back instead of waiting" | Call queue, with **Estimated wait message for queued calls** on |
| "Let supervisors listen or join in" | Call queue |

They are often linked: key 1 of the auto attendant leads to a queue, key 2 to a hunt group.

> **Exam trap.** A hunt group **doesn't hold callers**. When all members are busy, it follows its diversion rule or gives the busy treatment. "Callers must wait their turn" eliminates it, even if its distribution patterns have the same names as those of the queue.

<!-- section: auto-attendant | objectives: 1.6.2 -->
## Configuring an auto attendant

1. **Location, number and extension.** The location can't be changed after the creation. The auto attendant needs a phone number, an extension or both. It has its own time zone and language.
2. **Business hours** schedule: when the day menu applies.
3. **Holiday schedule**: the closed days.
4. **Menus.** One for business hours, one for **after hours**. Each key receives an action.
5. **Greetings**, default or recorded, one for each menu.
6. **Enable** the auto attendant.

| Action of a key | Effect |
| --- | --- |
| Transfer with or without prompt | To a number: user, queue, hunt group, another auto attendant |
| Transfer to operator | To the number of the operator |
| Transfer to voicemail | Into the mailbox of the number entered |
| Dial by name, dial by extension | The caller finds the person alone |
| Play announcement | Address, opening hours |
| Exit | Ends the call |

Settings that explain most symptoms:

- **After hours applies to holidays too.** There is no third menu. On a holiday, callers hear the after-hours greeting: write it so that it fits both.
- **No input timer**: after some seconds of silence, the menu repeats, then the action for "no input" applies. For callers who hesitate, choose the operator rather than the end of the call.
- **Enable extension dialing without requiring a menu item**: the caller types an extension directly.
- **Dialing options**: the scope of the search by name and by extension, **Organization** or **Location**. If a caller can't find a colleague of another site who exists in the directory, the scope is the location.

Case. The office of Lyon opens from 8:00 to 18:00. On 14 July, a Tuesday, callers hear the day menu and wait in an empty queue. What is missing is the **holiday schedule**: either the day isn't in it, or the schedule isn't assigned to this auto attendant.

<!-- section: call-forwarding | objectives: 1.6.2 -->
## Forwarding the calls of the auto attendant

| Option | Effect |
| --- | --- |
| **Always** | Every call leaves for the number entered. The menu is never heard |
| **Selectively** | According to rules: schedule, calling number |
| By modes | According to the operating mode (chapter 32) |

With the selective option, four rules decide:

1. Without at least one rule **When to Forward**, nothing is forwarded.
2. A rule **When Not to Forward** wins over a rule **When to Forward**.
3. The rules are examined in the order of their **names**.
4. The first rule satisfied stops the search.

That is why administrators name them `01-Holiday`, `02-Closed`. Alphabetically, "Closed" would win over "Holiday" outside business hours.

<!-- section: hunt-group-queue | objectives: 1.6.2 -->
## Hunt groups and call queues

Both share the distribution patterns:

| Pattern | The next call goes to |
| --- | --- |
| **Circular** | The agent after the last one who took a call |
| **Top Down** | The first of the list, every time |
| **Longest Idle** | The agent without a call for the longest time |
| **Weighted** | According to the percentages of each agent |
| **Simultaneous** | Everybody at once |

"The first person in the list takes almost all the calls" describes **Top Down**, not a fault. For an equal share, choose Circular or Longest Idle.

The queue adds **skill-based** routing: the skill level chooses first, from 1 (highest) to 20, and the pattern decides between agents of the same level. **Weighted** doesn't exist with skills.

What happens to a call that nobody takes:

| Situation | Hunt group | Call queue |
| --- | --- | --- |
| The agent doesn't answer | **Advance after set number of rings** | **Bounced calls** settings: next agent |
| Everybody is busy | **Divert calls when all agents are busy** | The caller waits |
| Queue full, or wait too long | Doesn't apply | **Overflow**: voicemail, other number, ringing |
| Agents unreachable (network failure) | **Divert calls when all agents are unreachable** | **Stranded calls**, with **Trigger policy when all agents are unreachable** |
| All agents signed out | Doesn't apply | **Stranded calls** |
| Closed | Call forwarding | **Night service** and **Holiday service** |
| Emergency at the site | Call forwarding | **Forced forwarding**, turned on by hand |

In a hunt group, **Advance when busy** skips the busy members. If it is off, the call can wait on a member who has call waiting, while others are free.

The documented priority of the queue policies is Holiday Service, Night Service, Forced Forwarding, Stranded Calls. Stranded calls can go to voicemail or to a number, stay in the queue, or follow **Night Service**: if this service isn't enabled, they stay in the queue.

Three traps are common to both:

- The **personal call forwarding** of an agent doesn't apply to group calls. An agent who forwards their phone to a mobile doesn't receive the queue there.
- An agent with an **extension only** needs a location with a **main number**. Without it, calls of the group don't reach this agent.
- A queue that is disabled gives a **busy** signal to new callers, not music.

> **Exam trap.** Overflow and stranded calls look alike. **Overflow**: agents are working, but the queue is full or the wait is too long. **Stranded**: the queue has **no agent** signed in. "The last agent signs out and two callers stay in music": stranded policy.

<!-- section: key-points -->
## Key points

- Phone that must work without a user: workspace with a number. Phone only to borrow: hot desk only device, emergency calls only when free.
- Hot desk only needs a location with a main number and an emergency callback number.
- Sign-in by QR code, or by voice portal: option on for location **and** user, PIN changed, voice portal with a number.
- Menu: auto attendant. Ringing a team: hunt group. Waiting in line, skills, callback, supervisors: call queue.
- The after-hours menu also serves holidays, and a schedule acts only where it is assigned.
- Selective forwarding: names give the order, the first satisfied rule stops, **When Not to Forward** wins.
- Personal forwarding is ignored for group calls. Extension-only agents need a main number on their location.
- Overflow: too many callers. Stranded: no agent.
