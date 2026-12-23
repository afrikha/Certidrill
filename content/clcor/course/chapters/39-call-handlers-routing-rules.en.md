"Welcome to the clinic. For an appointment, press 1. For the pharmacy, press 2." At night, the same number gives another message, and doctors who call it are asked for their PIN. Two objects of Cisco Unity Connection produce this. **Routing rules** decide where a call enters. **Call handlers** decide what the caller hears and what happens next. This chapter covers objective 3.6.3 for release 15, on premises. The link with Unified CM is in chapter 38: here, the call has already arrived.

<!-- section: handlers | objectives: 3.6.3 -->
## Three kinds of handlers

A **handler** is an object that answers a call and does something with it, without a person.

| Handler | What it does | Example |
| --- | --- | --- |
| **System call handler** | Plays a greeting, reacts to keys, transfers, takes a message | Automated attendant, information line, department mailbox |
| **Directory handler** | Lets the caller find a user by name, with the keypad or by voice | "Spell the last name" |
| **Interview handler** | Asks recorded questions one after the other and records each answer | A repair request: name, address, problem |

An **automated attendant** is one or several call handlers that offer a menu.

Two limits to know:

- a directory handler has **no greeting**. Put a call handler before it to explain what to do;
- when a call is forwarded to Unity Connection, an interview handler isn't found by its extension. Send the call to it with a routing rule.

**Default call handlers.** Three exist after the installation. You can change them, not delete them.

| Handler | Role | Messages go to |
| --- | --- | --- |
| **Opening Greeting** | The greeting of the company, for callers that no other rule has placed | The list of undeliverable messages |
| **Operator** | Reached with 0, or when the caller presses nothing in the opening greeting | The operator's mailbox |
| **Goodbye** | A short message, then the call ends | None by default |

A new handler is created from a **call handler template**. As with users, a later change of the template changes only the handlers created afterwards.

<!-- section: greetings | objectives: 3.6.3 -->
## Which greeting plays

A call handler has several greetings, like a user. Several can be enabled at once, and a fixed priority chooses:

| Priority | Greeting | Plays when it is enabled and |
| --- | --- | --- |
| 1 | **Alternate** | Always: it replaces all the others |
| 2 | **Busy** | The extension is busy |
| 3 | **Internal** | The caller is an internal user |
| 4 | **Holiday** | The date is in the holiday schedule |
| 5 | **Closed** | The hour is outside the schedule |
| 6 | **Standard** | No other greeting applies |

The **Error** greeting is separate: it plays after an invalid key. Standard and Error can't be disabled.

The hours come from a **schedule**, attached to the handler. It defines the standard hours; the rest is closed. A **holiday schedule** lists dates.

**Case.** On 26 December, a holiday in the schedule, an outside caller reaches a handler at 10:00. Standard, Closed and Holiday are enabled: Holiday plays. A colleague calls at the same moment, and hears Holiday too if Internal isn't enabled.

> **Exam trap.** An **Alternate** greeting that somebody forgot after a storm hides everything: closed, holiday, busy. If a handler says the same thing at every hour, look at the Alternate greeting before you look at the schedule.

After the greeting, an **action** follows: take a message, hang up, go to another handler, play the greeting again, or return to the routing rules (see below).

<!-- section: caller-input | objectives: 3.6.3 -->
## Caller input: what each key does

**Caller input** gives an action to each key pressed during the greeting:

| Action | Use |
| --- | --- |
| Ignore | The key does nothing |
| Go to a handler, a user or a conversation | The choices of a menu; the sign-in with `*` |
| Skip the greeting, restart the greeting | Impatient or lost callers |
| Take a message | Leave a message at once |
| Transfer to an alternate number | A number that belongs to no user and no handler |
| Hang up | End the call |

**One key or an extension?** After a key, Unity Connection waits for a moment: 2 can be the pharmacy, or the first digit of 2145. If you **lock** the key, the action starts at once. That is quicker, but if the extensions begin with 2, nobody can dial them during this greeting. Lock only keys that begin no extension.

**Short extensions.** With **Prepend Digits to Dialed Extensions**, a handler adds digits in front of what the caller dials. Unity Connection tries the longer number first, then the number as dialed.

A greeting can also ignore **all** keys, for example for a legal message that must be heard to the end.

**Two ways to go to a handler or a user.** Choose between:

- **attempt the transfer**: the transfer rule applies, so a phone can ring;
- **go directly to the greeting**: the phone doesn't ring, and the caller hears the greeting.

> **Exam trap.** "Callers press 2, the pharmacy's phone never rings, and they hear the greeting at once." The transfer rule isn't used: the key goes directly to the greeting.

<!-- section: transfer-rules | objectives: 3.6.3 -->
## Transfer rules and transfer types

A **transfer rule** says what to do when a call is transferred to the handler: ring an **extension**, or play the **greeting**. There are three:

| Rule | In effect |
| --- | --- |
| **Standard** | During the standard hours of the schedule |
| **Closed** | Outside these hours, and on holidays |
| **Alternate** | Always, if it is enabled: it replaces the other two |

To ring the pharmacy during the day and take messages at night: Standard rule to extension 2160, Closed rule to the greeting.

When a phone must ring, a second choice appears, the **transfer type**:

| | Release to switch | Supervise transfer |
| --- | --- | --- |
| Unity Connection | Gives the call to Unified CM and leaves | Stays on the line until somebody answers |
| Phone busy or no answer | The forwarding rules of the **phone** decide | **Unity Connection** takes the call back and plays the greeting |
| Voice port | Free at once | Occupied during the ringing |

With a supervised transfer, **Rings to Wait For** gives the number of rings. Cisco asks for at least three, and for two fewer than the forwarding timer of the phone. If the phone forwards first, the caller can hear the opening greeting, or miss the beginning of the right one. If the extension is busy, Unity Connection can send the caller to voicemail, put the call on hold, or ask the caller. These choices don't exist with a release.

If somebody dials 2160 directly on a phone, Unity Connection isn't in the path, and no transfer rule is read.

<!-- section: routing-tables | objectives: 3.6.3 -->
## Routing rules: two tables

Every call that enters Unity Connection first goes through one of two tables:

- **direct** rules: somebody called a number of Unity Connection;
- **forwarded** rules: somebody called an extension, and the phone system forwarded the call.

| Table | First default rule | Last rule |
| --- | --- | --- |
| Direct | **Attempt Sign-In**: if the calling number is that of a user, ask for the PIN | **Opening Greeting** |
| Forwarded | **Attempt Forward**: if the extension that forwarded the call is that of a user, play the user's greeting | **Opening Greeting** |

Unity Connection reads the table **from top to bottom**, and the **first rule** that matches takes the call. If Attempt Sign-In or Attempt Forward finds no user, the next rule is read.

You can add rules and change their order, with two limits: the default rules can't be deleted, and Opening Greeting always stays last.

**Conditions.** A rule can test the calling number, the dialed number, the forwarding station (the extension that forwarded the call), the phone system, the port and a schedule. If a rule has several conditions, **all** must be true. A condition that you don't set accepts everything, so a rule without any condition takes every call.

> **Exam trap.** A rule placed below a more general rule is never read. When a new rule "does nothing", check its position first, then its conditions, its status and its table.

<!-- section: rules-by-example | objectives: 3.6.3 -->
## Rules by example

The clinic wants a visiting-hours line, 2950, that everybody can call. Unified CM sends 2950 to Unity Connection. The direct table:

```text
Order  Rule              Condition                 Destination
1      Attempt Sign-In   (built in)                Sign-in of the user
2      Visiting hours    Dialed number = 2950      Greeting of handler Visiting-Hours
3      Opening Greeting  (none)                    Handler Opening Greeting
```

An outside caller hears the visiting hours. A nurse who dials 2950 from extension 2104 is asked for a PIN: 2104 is a user, and rule 1 comes first. Move **Visiting hours** above Attempt Sign-In. The condition on the dialed number protects the other calls: the voicemail pilot, 2999, still reaches Attempt Sign-In.

**A shared phone.** The reception phone, 2100, has no mailbox. It forwards unanswered calls to voicemail, and callers hear the opening greeting: Attempt Forward finds no user for 2100. Add this rule to the **forwarded** table:

```text
Order  Rule              Condition                  Destination
1      Reception         Forwarding station = 2100  Greeting of handler Reception
2      Attempt Forward   (built in)                 Greeting of the user
3      Opening Greeting  (none)                     Handler Opening Greeting
```

Go directly to the greeting: with a transfer attempt, the call could ring again on the phone that has just forwarded it.

**A message for everybody.** The law requires a notice at the start of each call. Create a handler that plays it, and a first rule without conditions, in each table, that leads to this handler. As the action after the greeting, choose **Route from Next Call Routing Rule**: Unity Connection returns to the table and continues with the rule **after** the one already used. The users then reach their sign-in, and the others the opening greeting.

<!-- section: scope-restrictions | objectives: 3.6.3 -->
## Who can be reached, and which numbers

**Search scope.** Unity Connection has its own **partitions** and **search spaces**. Unified CM uses the same words for other objects. These decide which users and handlers a caller can reach by dialing an extension **inside** Unity Connection.

- The routing rule gives the call its first search space.
- A call handler can change it; during a user's greeting, the scope of this user applies.
- The partitions are searched in order. If two sites use 2145, the first one found wins.

**Restriction tables.** They decide which numbers Unity Connection may dial, for example for transfers and notifications. Each line has a pattern and says allowed or blocked. The table is read in order, and the first line that matches decides. The table **Default System Transfer** applies when a caller asks for a transfer to a number that belongs to no user and no handler. At first it blocks all numbers. Open only what is needed: it is a protection against toll fraud (chapter 35).

<!-- section: diagnosis | objectives: 3.6.3 -->
## From the symptom to the setting

| Symptom | Look at |
| --- | --- |
| The day greeting plays at night | Closed greeting enabled? Schedule of the handler |
| The same greeting at every hour | Alternate greeting |
| The phone never rings after a menu choice | Destination of the key: greeting instead of transfer; then the active transfer rule |
| Users hear the menu instead of the PIN request | A rule above Attempt Sign-In; the calling number, compared with the user's extension |
| A key acts before the caller finishes an extension | Locked key |
| The caller hears a wrong greeting after a few rings | Rings to Wait For, compared with the forwarding timer |
| Dialing 2145 reaches the wrong person | Search space and order of its partitions |
| Outside number refused from the menu | Restriction table |

Follow the order of the call: table, rule, handler, transfer rule, greeting, key, action after the greeting.

<!-- section: key-points -->
## Key points

- Routing rules choose the entrance; call handlers treat the call.
- Direct table: Attempt Sign-In first. Forwarded table: Attempt Forward first. Opening Greeting is always last.
- Top to bottom, first match; all the conditions of a rule must be true.
- Greeting priority: Alternate, Busy, Internal, Holiday, Closed, Standard.
- Alternate also replaces the other transfer rules.
- Release: the phone's forwarding decides. Supervise: Unity Connection decides.
- Transfer attempt or direct greeting: only the first can ring a phone.
- **Route from Next Call Routing Rule** continues after the rule already used.
