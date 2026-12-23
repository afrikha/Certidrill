A caller hears the closed message at ten in the morning. A new employee can't be reached on a number that Control Hub shows as assigned. A branch dials a four-digit extension and a stranger answers. The network is healthy and the call does arrive: a setting sends it to the wrong place. This chapter starts from the symptom, looks for the evidence in Control Hub and names the setting to correct, for operating modes, for locations and for numbers. The running case is a garden-supply retailer with stores in Denver and Boston.

<!-- section: method | objectives: 3.2.1, 3.2.2, 3.2.3 -->
## Three questions before you change a setting

A call that ends in the wrong place leaves a trace. Open the call history (chapter 31) and read the record before the configuration.

| Question | Where to look | What it separates |
| --- | --- | --- |
| Was the call redirected? | **Original reason** and **Redirect reason** | `TimeOfDay`: a mode, or a selective forwarding. **Related reason** separates them: `CallForwardModeBased` or `CallForwardSelective`. `Unconditional`: a forwarding that is always active |
| Was the call refused? | **Call outcome** and its reason | `UnassignedNumber`: the number isn't assigned to any user or service |
| Who is affected? | Compare one feature, one location, all locations | Feature: its forwarding. Location: main number, PSTN connection, dialing options. All: organization settings |

> **Exam trap.** "The call fails" and "the call is answered by the wrong destination" need different evidence. A call that is answered by a closed message is a success in the call history. Look at the redirection fields, not only at the outcome.

<!-- section: mode-ignored | objectives: 3.2.1 -->
## A mode exists, and the feature ignores it

An operating mode does nothing until a feature uses it. Auto attendants, call queues and hunt groups can use modes, and three conditions must be true together:

1. call forwarding is turned on for the feature;
2. the forwarding type is **Forward calls by modes**, not "always" and not "selectively";
3. the mode is in the list of modes assigned to this feature.

The retailer creates a mode named Stocktake, and nothing changes for the callers of the queue Garden Advice.

| Evidence | Cause | Correction |
| --- | --- | --- |
| The queue forwards selectively, with a schedule of its own | The queue uses another type of forwarding, so modes aren't read | Select **Forward calls by modes** |
| The forwarding type is right, the mode isn't in the list | The mode was created, not assigned | Assign it, then place it in the right order |
| The mode can't be found in the list of choices | It was created for another location | Use a mode of the organization, or one of the feature's own location |
| The mode is in the list, with **Normal operation** turned off | The schedule no longer takes part in the normal operation of the feature | Turn the toggle on |

In each feature, an assigned mode uses either the **default destination** of the mode or a destination of its own. If you change the default, the features with their own destination don't follow.

The type of a mode's schedule can't be changed after creation. If it was the wrong choice, create another mode and assign it.

A manager who switches modes from the Webex App can meet the first cause too. If an administrator selects another type of forwarding, the feature stays in the manager's list, marked as having mode-based forwarding disabled. Restore the forwarding type, not the manager's rights.

> **Exam trap.** A manager who doesn't see a feature at all has another problem. **Mode Management** is assigned to the user, feature by feature. Being an agent of the queue doesn't give it, and it doesn't require being an agent. On a desk phone, the **Mode Management** line keys also need a **custom layout**. The phone of a workspace doesn't support them: they stay open keys.

<!-- section: mode-wrong | objectives: 3.2.1 -->
## The wrong mode is active

When several modes cover the same moment, the **order of the list** decides: the highest one wins.

```text
Hunt group: Orders Denver     Feature time zone: America/Denver
Forwarding: Forward calls by modes

Order  Mode       Schedule               Normal operation  Destination
1      Open       Mon-Fri 08:00-18:00    on                do not forward
2      Stocktake  Mon-Fri 12:00-13:00    on                +1 303 555 0150
3      Weekend    Sat-Sun 00:00-24:00    on                voicemail
```

On Tuesday at 12:30, the agents' phones ring although the stocktake has started. Both Open and Stocktake cover 12:30, and Open is higher. Its action is "do not forward", so the call follows the normal treatment of the hunt group. The correction is to drag Stocktake above Open.

On Tuesday at 19:00, no mode covers the time. The feature is still in normal operation, but **without a current mode**, and no mode forwards the call. If callers must hear a closed message in the evening, a mode must cover the evening.

The second cause of a wrong mode is an **exception**: somebody switched by hand. Control Hub marks the status with a colour.

| Status | Meaning | What to expect |
| --- | --- | --- |
| Green | Normal operation | The schedule and the order decide |
| Amber | An exception with *automatic* switch back: a mode was started early, extended, or chosen during its own hours although another one is higher in the list | The feature returns to its schedule by itself |
| Red | An exception with *manual* switch back: a mode was activated, or extended, until further notice | Nothing changes until somebody switches back |

So a queue that still plays the stocktake message three days later, with a correct schedule, points to a red status. An administrator can return the feature to normal operation. A bulk switch of many features must also be reverted by hand.

Outside every mode period, there is nothing to extend: the **Extend** softkey of the phone is disabled.

> **Exam trap.** With a red status, editing the hours of the mode has no visible effect. End the exception first, then judge the schedule.

<!-- section: mode-time-zone | objectives: 3.2.1, 3.2.2 -->
## The right mode at the wrong hour

The hours of a mode are read in the time zone of the **feature**. The feature has its own time zone in its general settings, separate from that of its location.

The Boston store was created with the time zone of Denver. The administrator corrected the location, and the callers still complain:

```text
Location Boston        Time zone: America/New_York
Auto attendant Boston  Time zone: America/Denver
Mode Open              Mon-Fri 08:00-18:00   (first in the list)

Local time in Boston   Result observed
08:00 to 10:00         closed message
10:00 to 18:00         menu
18:00 to 20:00         menu
```

Denver is two hours behind Boston. The mode opens at 08:00 in Denver, which is 10:00 in Boston, and closes at 18:00, which is 20:00 in Boston. A shift of the same size at both ends is the signature of a time zone. A wrong schedule would normally move one end only.

Changing the time zone of a location **doesn't update** the auto attendants, hunt groups and call queues of this location. Edit each feature.

<!-- section: location-main-number | objectives: 3.2.2 -->
## A whole location that can't call

When every phone of one site has the same problem, look at the location before the devices. Three elements belong to it: the main number, the PSTN connection and the emergency service address.

| Symptom | Evidence | Cause and correction |
| --- | --- | --- |
| The trunk of the location isn't usable; users with only an extension can't make or receive calls | A caution symbol next to the location, no main number | Add a number to the location and choose it as the **main number** |
| Internal calls work; nobody in the location reaches the PSTN | No PSTN connection chosen for the location | Choose the PSTN connection: a cloud provider, or a trunk or route group on the premises |
| The address of the location can't be edited directly | PSTN and the emergency service address are already set | Change the address through the emergency service address |

The first line reaches further than the PSTN. Without a main number, users who have only an extension can't make or receive **internal** calls either.

A location has one PSTN connection. A store that needs a second gateway uses a route group with several trunks (chapter 34). A location whose Local Gateway serves other locations can't be deleted.

Check also the **emergency callback number (ECBN)**. A toll-free main number has no emergency service address: choose another callback number. If the owner of a callback number is deleted, the users who relied on it fall back to their own number, or to the default ECBN of the location.

<!-- section: location-dialing | objectives: 3.2.2 -->
## The extension that reaches a stranger

Two stores may use the same extension. Each location then needs a routing prefix, and **Allow extension dialing between locations** must be turned off. This option is on by default, for organizations without duplicate extensions.

```text
Steering digit: 8     Allow extension dialing between locations: off

Location   Routing prefix   Extension 2100
Denver     81               Counter Denver
Boston     82               Repairs Boston

Caller in Denver dials 2100     -> Counter Denver
Caller in Denver dials 822100   -> Repairs Boston
```

With the option off, an extension is searched in the location of the caller. To reach Boston from Denver, dial the full on-net number: the prefix, which already contains the steering digit, then the extension.

Other dialing faults look like broken numbers:

| Symptom | Cause | Correction |
| --- | --- | --- |
| The on-net number of a synchronized user is `82822100` | The extension in Active Directory already contains the prefix, which Webex adds again | Store only `2100` in the directory |
| An employee dials a local number and reaches a colleague | The extension is identical to the national number, and the extension wins | Use an outbound dial digit for external calls |
| Forwarding to an external number stopped after a change of dialing rules | The outbound dial digit is now enforced, and the destination was saved without it | Save the destination with the digit, or in E.164 format |

> **Exam tip.** Extensions shouldn't begin with the steering digit or with the outbound dial digit. After a change of the dialing preferences, users must also restart their phones. If you make the extensions longer, the existing speed dials to extensions aren't updated.

<!-- section: numbers | objectives: 3.2.3 -->
## Numbers: assigned, active, in the right location

A number has two independent properties. It is assigned or not, and it is active or not. A call needs both.

```text
Number             Location   Status     Assigned to
+1 303 555 0110    Denver     Active     Denver store        (main number)
+1 303 555 0111    Denver     Active     Priya Shah
+1 303 555 0112    Denver     Inactive   Tom Berg
+1 303 555 0113    Denver     Active
```

Tom Berg calls colleagues by extension, and customers can't reach the direct number. The number was added with the choice **Activate Numbers Later**. It can be assigned at once, but it stays inactive until somebody activates it. Assigning it again changes nothing.

Calls to `+1 303 555 0113` are a different case. The number is active and its last column is empty: no user, workspace or feature owns it. The call history says `UnassignedNumber`. The correction is to assign the number.

Other operations on numbers are refused for precise reasons:

| Refused operation | Check | Rule |
| --- | --- | --- |
| Delete one number: no such option | Is it assigned? | Remove the assignment first |
| Delete the last number of the organization | Is there another one? | Add a temporary number first |
| Delete one number of a block | Are all the numbers of the block unassigned? | The block is deleted as a whole: select the complete range |
| Move a number to another location | Country, PSTN connection, state, role | Same country, same PSTN provider or Local Gateway, active, unassigned, and not the main number |
| Activate, delete or modify any number | Are the numbers managed by an external party? | External number management removes these actions from Control Hub |

The retailer wants to move `+1 303 555 0111` to a new warehouse that uses the same provider in the same country. The number is active, but the move is refused because it belongs to Priya Shah. Unassign it, move it, then assign it again. `+1 303 555 0110` has another blocker: it is the main number.

To move the *user* is another operation. Webex keeps the number and the extension when the new location allows it, but the user leaves the call park and pickup groups, and loses the alternate and fax numbers. A user with an ATA or a DECT phone can't be moved. In a CSV file, the name of the location is case-sensitive.

The **primary work number** in the user's record is separate from the Webex Calling number: a change of one can leave the other as it was. If Active Directory supplies it, change it there.

> **Exam trap.** The filter **Unassigned** doesn't show Tom's number, since it is assigned. Use the filter **Inactive** when a user has a number and external callers can't reach it.

<!-- section: key-points -->
## Key points

- Read the call history first: `TimeOfDay` is a redirection by time, `Unconditional` is a permanent forwarding, `UnassignedNumber` is a number without an owner.
- A mode works only if forwarding is on, the type is **Forward calls by modes**, and the mode is assigned to the feature.
- When modes overlap, the highest in the list wins. Outside all modes, the feature is in normal operation without a current mode.
- Amber returns to the schedule by itself. Red waits for somebody to switch back.
- A mode follows the time zone of the feature. Correcting the location doesn't correct its features.
- Without a main number, the trunk of a location can't be used, and users with only an extension can't call, even internally.
- With extension dialing between locations turned off, an extension stays in the caller's location. The on-net number, with the prefix, reaches the others.
- An assigned number can be inactive. A number moves only if it is active, unassigned, not the main number, and if the country and the PSTN connection are the same.
