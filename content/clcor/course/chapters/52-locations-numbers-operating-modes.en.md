Before a user of Webex Calling can make a first call, three things must exist: a location, a way out to the public network, and numbers. This chapter builds them in Control Hub, then adds the **operating modes**, which send incoming calls to different places by day, at night and on holidays. It is a **cloud** chapter. The order in which Webex Calling tests a number is in chapter 51, trunks and dial plans are in chapter 53, and call permissions in chapter 54.

<!-- section: locations | objectives: 5.4.2 -->
## What a location decides

A **location** is a site of the company, as Webex Calling sees it. Every user, every number and every service (auto attendant, call queue) belongs to one location. A **workspace**, a shared place with a phone such as a meeting room or a lobby, belongs to one too.

| Setting of the location | What depends on it |
| --- | --- |
| **Country** | Format of the address and numbers, and the national numbering plan applied to calls from this location |
| **Address** | The information used for the site and its emergency calls |
| **Time zone** | The time of the site |
| **Announcement language**, **email language** | Voice prompts, and messages to new users |
| **PSTN connection** | The way out to the public network |
| **Main number** | The identity of the site |
| **Routing prefix**, **outbound dial digit** | How users dial |

Some changes don't affect what already exists:

- a new **announcement language** applies to new users and services; Control Hub asks if you also want to change the existing ones;
- a new **time zone** doesn't change the time zone of the auto attendants, call queues and hunt groups that already exist. Cisco's pages disagree on the repair: one edits it in the general settings of the service, another says that it can't change after creation. Set the right zone before you create the services.

> **Exam trap.** The time zone of a location was wrong and has been corrected, but its auto attendant still opens one hour late. Look at the time zone of the **auto attendant** itself.

To delete a location, first delete its users and workspaces. Its numbers go back to the PSTN provider, so move first those that you want to keep.

<!-- section: pstn-choice | objectives: 5.4.2 -->
## One PSTN choice for each location

The **PSTN** is the public telephone network. Each location has **exactly one** PSTN connection, but two locations of the same company can have different ones.

| Choice | Who carries the calls | Equipment on site | Choose it when |
| --- | --- | --- | --- |
| **Cisco PSTN** (Cisco Calling Plan) | Cisco | None | The country is covered, and the company wants one supplier for calls and numbers |
| **Cloud Connected PSTN** | A partner provider, connected to the Webex cloud | None | The company wants a cloud solution, but another provider or another country |
| **Premises-based PSTN** (Local Gateway) | The company's present provider | A Local Gateway: a session border controller, for example CUBE | The company keeps its contract, or must also connect a telephone system on site |

With a Cloud Connected PSTN provider, two forms exist. In the **integrated** form, you order numbers directly in Control Hub. In the **non-integrated** form, you obtain them from the provider, then enter them in Control Hub.

While a location changes to the Cisco PSTN, its numbers keep working and can be assigned, but not added, deleted or moved.

> **Exam trap.** A location can't use the Cisco PSTN for some calls and a Local Gateway for others: it has one PSTN choice. But a location with a cloud PSTN can still reach the telephone system of another site. That isn't PSTN: it is a **dial plan** that points to a trunk (chapter 53).

<!-- section: main-number | objectives: 5.4.2, 5.4.3 -->
## The main number

The **main number** represents the site. You can assign it to an auto attendant, which guides the callers. Users can also present it as their caller ID when they call outside.

It is mandatory in two cases:

- the location has a **trunk**, even if it has no user;
- the location has **extension-only** users, workspaces or services, without their own telephone number.

Without it, the trunk isn't usable, and extension-only users can't make or receive any call, **internal or external**. Control Hub shows a warning symbol beside a location without a number.

> **Exam trap.** A new location has only extension-only phones. They can't even call each other. Before you look at the dial plan, check that the location has a main number.

If the main number is a toll-free number, Cisco recommends another number for the **emergency callback**, because a toll-free number has no address for the emergency services. This is the number that the emergency services call back. A person must answer it, never an auto attendant.

<!-- section: internal-dialing | objectives: 5.4.2, 5.4.3 -->
## Extensions and location prefixes

Inside the company, users dial **extensions**, short numbers of a fixed length. Three settings for the whole organization make them work across sites:

| Setting | Example | Meaning |
| --- | --- | --- |
| **Internal extension length** | 4 | Number of digits of every extension |
| **Steering digit in routing prefix** | 8 | First digit of every location prefix. It tells the phone that an inter-site call begins |
| **Location routing prefix length** | 4 | Length of the prefix, **steering digit included** |

Each location then receives its own prefix, unique in the company. The prefix followed by the extension is the **enterprise significant number (ESN)**.

```text
Site        Prefix   Extensions    ESN of extension 4012
San Jose    8140     4000-4999     81404012
New York    8121     4000-4999     81214012
```

Both sites use 4000 to 4999, so extension 4012 exists twice. From San Jose, `4012` rings in San Jose, and `81214012` rings in New York. Three digits of the prefix identify the site.

**Allow extension dialing between locations** is on by default: a user can dial the extension of another site without a prefix. Keep it only if no extension exists twice. If sites share the same extensions, as here, turn it off: `4012` then stays in the site of the caller, and the ESN is needed for the other one.

**The outbound dial digit** is an option for each location. It lets users keep the habit of dialing 9 before an outside number. By default, it isn't mandatory. **Enforcing** it makes it so. Three consequences:

- emergency numbers work with and without the digit;
- a forwarding destination outside the company, saved without the digit, stops working. Numbers written with `+` and the country code don't need the digit;
- a national number that begins with this digit loses it. Dial the digit once more, before the number.

> **Exam trap.** Don't let extensions begin with the steering digit or the outbound dial digit, and choose two different digits. If users are synchronized from a directory, their extensions there must not already contain the prefix: Webex Calling adds it a second time.

After a change of these settings, users must restart their phones.

<!-- section: numbers | objectives: 5.4.3 -->
## The life of a phone number

A telephone number is added to **one location**. It is then assigned to a user, a workspace, or a service (a toll-free number: only to a service). In this course, "number" means the full public number, in the **E.164** format (`+14085550112`). Control Hub accepts this format for all countries, and the national format for the United States.

| Operation | Condition |
| --- | --- |
| **Add** | The location exists, with its PSTN connection |
| **Activate** | A number can be added inactive (**Activate numbers later**). You can already assign it, but it stays inactive until you activate it |
| **Move** to another location | Same country, same PSTN provider (or both through a Local Gateway), number **active**, **not assigned**, and not the main number |
| **Delete** | Number not assigned. If it belongs to a block, no number of the block may be assigned |

**Activate later** serves a **port**: the transfer of existing numbers from the old provider. The administrator prepares users before the date, then activates the numbers when the port is complete. If the provider manages its numbers itself from outside Control Hub (external number management), the commands to activate, modify and delete are disabled.

A user can have a number and an extension, or only an extension. The list of numbers has a filter for each case: *Unassigned*, *Inactive*, *Extension Only*, *Toll-free*. For a location with a prefix, extensions appear as `8140-4012`.

**Worked case.** The company moves a nurse, `+14085550112`, from San Jose to a second clinic in California, and the move of the number fails.

| Check | Value | Result |
| --- | --- | --- |
| Country | United States for both | Good |
| PSTN | Same provider for both | Good |
| Status | Active | Good |
| Assignment | Assigned to the nurse | **Blocks the move** |

The repair: unassign the number, move it, then assign it in the new location. Or move the **user** with **Keep current phone number**: same country, same type of PSTN and provider, and a number that is neither in a block, nor the main number, nor the emergency callback number.

> **Exam trap.** *Inactive* and *unassigned* are two different states. An **inactive** number can be assigned to a user, who doesn't receive calls on it yet. An **unassigned** number belongs to nobody, active or not.

<!-- section: operating-modes | objectives: 5.4.1 -->
## Operating modes

A clinic wants its main number to reach the reception by day, and the doctor on call at night. An **operating mode** is a named rule: when it applies, and where calls are forwarded during this time.

You apply modes to the call forwarding of three services, with the option **Forward calls by modes**:

- an **auto attendant**, which plays a menu ("press 1 for…");
- a **call queue**, which makes callers wait until an agent is free;
- a **hunt group**, which rings several people, together or one after the other.

You create a mode for the whole **organization** or for one **location**. A service can use those of the organization and those of its own location.

| Type of mode | When it applies |
| --- | --- |
| **Same hours every day** | One time range for Monday to Friday, one for the weekend |
| **Different hours every day** | A time range for each day |
| **Holiday** | Dates, once or repeated |
| **No schedule** | When a person starts it by hand |

The type can't be changed after creation. For the hours outside every schedule, Cisco's page contradicts itself: the mode without a schedule becomes active, or the service has no current mode. Give a schedule to the night too, as in Cisco's example. Each mode has a default destination: a number, voicemail, or **Do not forward**. The service can keep this destination or replace it with its own.

**Order decides.** If two modes apply at the same time, the first in the list of the service wins:

```text
Call queue: clinic main number        time zone of the queue: Pacific
Order  Mode      Schedule              Forward to
1      Holiday   25 December           Voicemail
2      Lunch     Mon-Fri 12:00-13:00   Reception extension 4100
3      Day       Mon-Fri 09:00-17:00   Do not forward
```

- Wednesday at 10:00: only *Day* applies. "Do not forward" leaves the call in the queue, where agents answer it.
- Wednesday at 12:30: *Lunch* and *Day* both apply. *Lunch* is first: extension 4100.
- 25 December at 12:30, a working day in the calendar: all three match, *Holiday* wins.

If *Day* were placed first, *Lunch* would never act. Hours are read in the time zone of the **service**, not in the one of the caller.

**A person can change the mode.** The administrator gives a user, such as the office manager, the right to manage the modes of chosen services. This person uses the **User Hub** web page or a key on a supported desk phone, and doesn't need to be an agent of the queue. A change by hand is an **exception**:

| Color of the mode | Meaning |
| --- | --- |
| Green | Normal operation |
| Amber | Exception that ends by itself: a mode started early, at its normal start time; an extended mode, at its end time plus the extension; a mode chosen during its own hours against the order, at its end time |
| Red | Exception that lasts until someone switches back. A switch of several services at once is of this kind, and offers only their common modes |

If the administrator later turns off the forwarding by modes of a service, the service stays in this person's list, with a flag.

> **Exam trap.** On Tuesday, calls still go to the holiday voicemail, although the schedule is right. The mode is **red**: someone started it by hand on Monday, and it doesn't end by itself. Switch back to normal operation; don't edit the schedule.

> **Exam tip.** Operating modes act on **incoming** calls to a service. They don't limit what users can dial at night: that is the subject of the outgoing permissions (chapter 54).

<!-- section: key-points -->
## Key points

- A location gives users and numbers their country, PSTN connection, main number and dialing habits. It has one PSTN choice.
- Without a main number, a trunk isn't usable and extension-only users can't call at all.
- ESN = location prefix + extension. The prefix length includes the steering digit.
- Turn off extension dialing between locations if extensions exist twice.
- To move a number: same country, same provider, active, unassigned, not the main number.
- Operating modes act on auto attendants, call queues and hunt groups. The first matching mode in the list wins; a red mode must be ended by hand.
