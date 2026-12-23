**Toll fraud** is the use of a company's telephone system to place calls that the company pays for and didn't want: expensive destinations, premium numbers, calls resold by criminals. The attacker often needs no intrusion, only a dial plan that allows too much. This chapter shows the doors that Cisco Unified Communications Manager (Unified CM) 15 can leave open and the setting that closes each one, then details the **forced authorization code** (FAC), which asks the user for a code before the call leaves. All of it is on-premises; chapter 54 treats Webex Calling.

<!-- section: fraud-paths | objectives: 3.2.1 -->
## How the fraud happens

The calls of a fraud are correct calls: Unified CM routes them because a rule allows it. So protection starts with one question: **who can reach the route patterns that lead to the public telephone network (PSTN)?**

| Path | What happens | Main protection |
| --- | --- | --- |
| A phone with too many rights | Somebody dials abroad from a lobby or meeting-room phone | Restrictive calling search space (CSS) |
| Incoming call that goes out again | A call arrives from the PSTN with an external number as its destination, and Unified CM sends it back to the PSTN | CSS of the trunk without any PSTN partition |
| Transfer | An outside caller persuades an employee to transfer them to an external number | **Block OffNet to OffNet Transfer** |
| Conference | An employee joins two outside parties, then hangs up; the call goes on | **Drop Ad Hoc Conference** |
| Call forwarding | An employee forwards their desk phone abroad, then calls it from home at the local rate | CSS of the forwarding |
| Voicemail | A caller uses the transfer functions of the voicemail system to go outside | Restriction tables in Unity Connection, rerouting CSS of its trunk |
| Unknown phone that registers itself | Autoregistration gives it a number and the rights of its device pool | Own partition, CSS and device pool, for internal calls only. Enable autoregistration while you add phones, then disable it |

No single setting closes all these paths. For each one, find who starts the call, and which object gives it its rights.

<!-- section: css-protections | objectives: 3.2.1 -->
## First line: partitions and calling search spaces

Cisco's Preferred Architecture advises the **most restrictive class of service possible**, built with partitions and calling search spaces (chapter 32). In practice:

**Phones.** One partition per type of external call, so that a phone in a public place reaches internal and emergency numbers only.

**Trunks and gateways to the PSTN.** The CSS of a trunk applies to the calls that arrive through it. It must reach the directory numbers, and no partition that contains PSTN route patterns.

```text
Trunk to the provider     Calling search space CSS_From_PSTN
CSS_From_PSTN             PT_Internal
Not in the list           PT_PSTN_National, PT_PSTN_Intl
```

With this list, an incoming call to an external number finds no match, and stops. If somebody gives the trunk the CSS of an ordinary employee "to make it work", the PSTN can call the PSTN through the company.

**Blocking patterns.** A route pattern set to **Block this pattern** refuses precise destinations: premium numbers, or area codes where the company has no business. With patterns that use `@`, a route filter can exclude a part of the numbers.

**Time-of-day routing.** The partition of the international patterns can be open during office hours only. That closes the hours when nobody watches.

**Call forwarding.** Each type of forwarding has its own CSS. For Call Forward All, the **Calling Search Space Activation Policy** decides which one is used:

| Policy | CSS used for the forwarding |
| --- | --- |
| **With Configured CSS** | The Forward All CSS written on the line. With None, a forwarding to a number that is in a partition fails |
| **With Activating Device/Line CSS** | The CSS of the line and of the phone from which the user activates the forwarding. Unified CM writes them in the Forward All fields at each activation, so a value entered by hand doesn't last |
| **Use System Default** | The choice made for the cluster by the service parameter |

With the second policy, a user who may dial abroad may also forward abroad. To refuse this, use a configured CSS without the international partition.

> **Exam trap.** The CSS of the trunk doesn't limit employees who call outside **through** this trunk. Their own CSS does. The CSS of the trunk limits those who come **from** outside.

<!-- section: offnet-transfer | objectives: 3.2.1 -->
## Transfers and conferences between outside parties

A CSS can't solve the transfer. The employee has the right to dial an external number, and the outside caller has the right to call the employee. What must be refused is the **combination** of two external parties.

**Step 1: classify.** Unified CM must know what is external. **OnNet** means internal, **OffNet** external.

| Object | Setting |
| --- | --- |
| Gateway or trunk | **Call Classification**: OnNet, OffNet or Use System Default. It also chooses the ring of incoming calls: inside for OnNet, outside for OffNet |
| Whole cluster | Service parameter **Call Classification**, OffNet by default, for the devices set to Use System Default |
| Route pattern | **Call Classification**, for outgoing calls |
| Route pattern, **Allow Device Override** | When checked, the classification of the gateway or trunk replaces the one of the pattern |
| Cisco IP phones | Always OnNet, not configurable |

For an **incoming** call, only the gateway or trunk counts; the route pattern plays no part. For an **outgoing** call, the route pattern counts, or the device if **Allow Device Override** is checked.

**Step 2: block.** Set the service parameter **Block OffNet to OffNet Transfer** to True. Its default value is **False**: classification alone blocks nothing.

Exhibit: the parameter is True, and an employee tries four transfers.

| Transferred party | New destination | Result |
| --- | --- | --- |
| External caller, trunk OffNet | Colleague's phone | Allowed: one side is OnNet |
| External caller, trunk OffNet | External number, route pattern OffNet | **Refused**, with a message on the phone |
| Colleague | External number, route pattern OffNet | Allowed: one side is OnNet |
| External caller, trunk set to **OnNet** by mistake | External number, route pattern OffNet | Allowed: Unified CM believes that the caller is internal |

The last line is the usual cause of "the parameter is True and the transfers still work": look at the classification of the trunk on which the call **arrived**.

**Conferences.** An ad hoc conference is one that a user creates during a call. Set the service parameter **Drop Ad Hoc Conference** to **When No OnNet Parties Remain in the Conference**. When the last employee leaves, the conference ends, and two outside parties can't go on at the company's expense. The default is **Never**, and the feature guide recommends it, because any other value can end a conference by accident. The change is a choice in favor of protection against fraud.

> **Exam trap.** Block OffNet to OffNet Transfer is a setting for **transfers**. Against a direct call or a forwarding abroad, use the CSS.

<!-- section: fac-configuration | objectives: 3.3.6 -->
## Forced authorization codes: how they work

A **forced authorization code** stops an outgoing call until the user enters a valid code. The right to call then depends on the **person who knows the code**, not only on the phone. Two objects are configured.

1. **The code**: a name, which says who uses it, the digits to enter, and an **authorization level** from 0 to 255.
2. **The route pattern**: **Require Forced Authorization Code** is checked, with the level that the pattern requires.

The call goes out if the level of the code is **equal to or greater than** the level of the route pattern.

| Code (level) | National pattern, level 30 | International pattern, level 100 | Satellite pattern, level 200 |
| --- | --- | --- | --- |
| Reception (30) | Allowed | Refused | Refused |
| Sales (100) | Allowed | Allowed | Refused |
| Director (250) | Allowed | Allowed | Allowed |

**What the user sees.** The user dials the number, hears a tone, enters the code, and the call leaves. Unified CM knows that the code is complete when the user presses **#**; otherwise it waits for the end of the interdigit timer, T302, 15 seconds by default. T302 applies to ordinary dialing too, so changing it affects every call. An invalid code, or a code whose level is too low, gives the reorder tone (fast busy).

**FAC or CMC.** The **client matter code** (CMC) uses the same tone for another purpose:

| | FAC | CMC |
| --- | --- | --- |
| Question | Is this person allowed to call? | Which client or project pays for this call? |
| Level | Yes, compared with the route pattern | No |
| Both on one pattern | Asked first | Asked second |

Both are found in the call records. For a FAC, the record shows the name and the level of the code, so the name must identify a person.

> **Exam trap.** A higher level is a stronger right. A code of level 50 fails on a pattern of level 100. Don't read the level as a rank in which 1 is the best.

<!-- section: fac-design | objectives: 3.3.6 -->
## Placing the codes in a dial plan

The code belongs to the **route pattern**, so everybody who uses this pattern must enter one. To ask it of some users only, create two route patterns with the same digits, in two partitions.

```text
Pattern   Partition        FAC          In the CSS of
\+!       PT_Intl_Code     Level 100    Employees
\+!       PT_Intl_Free     Not required Managers
```

Each CSS contains one of the two partitions, never both. If the employees' CSS also contained `PT_Intl_Free`, the two patterns would be equal, and the order of the partitions would decide whether a code is asked.

The same idea adds the hour. `PT_Intl_Day`, open in office hours and without code, is listed first; `PT_Intl_Code`, always open, is listed second. During the day, the first wins the tie. At night, only the second is active, and the code is required.

**Where codes don't work:**

| Situation | Result |
| --- | --- |
| A call is **forwarded** to a pattern that requires a code | It fails: nobody is there to enter the code |
| A call arrives from a trunk or gateway and reaches such a pattern | It fails, unless the caller is configured for Cisco Unified Mobility (office calls from a mobile phone) |
| An application makes a **blind transfer** to such a pattern | No tone is played: the application must send the code itself |
| **Allow Overlap Sending** on the route pattern | Not compatible: when you check one option, the other is unchecked |
| Codes and failover calls | Not supported |

The first line is also a protection: a user can't forward a phone to an international number that requires a code.

A code has limits. If a whole team shares one, the records no longer say who called, and a former employee still knows it. Give a code to each person or small group, and delete it when they leave.

<!-- section: investigation | objectives: 3.2.1, 3.3.6 -->
## Investigating a suspicious bill

Cisco advises watching the **call detail records** (CDR), the list of calls that Unified CM keeps. Look for calls outside office hours, many calls to one foreign country, and long calls from phones that nobody uses.

| What the records show | Path | Correction |
| --- | --- | --- |
| Calls that arrive by the provider's trunk and leave by it at once, without any phone | CSS of the trunk too wide | Remove the PSTN partitions from it |
| An external call transferred to an external number | Transfer | Classification of the trunk, then the service parameter |
| Many calls to one extension, each forwarded abroad | Call forwarding | Forward All CSS and its policy |
| International calls at night from a meeting-room phone | Rights of the phone | CSS, time-of-day routing or FAC |
| Calls with a valid code, from many phones | A code is known to too many people | Delete the code, create new ones |

The edge has its own protections: call policy on Expressway-E (chapter 14), the trusted address list on CUBE (chapter 41).

<!-- section: key-points -->
## Key points

- Give each phone, trunk and forwarding the smallest CSS that works. A trunk from the PSTN never reaches PSTN route patterns.
- **Block OffNet to OffNet Transfer** is False by default and needs a correct classification: trunk for incoming calls, route pattern or device for outgoing calls.
- **Drop Ad Hoc Conference** is Never by default. It can end a conference when no internal party remains.
- FAC: the level of the code must be equal to or greater than the level of the route pattern.
- FAC controls who may call; CMC says who pays. If both are required, FAC comes first.
- The key # ends the code; without it, the user waits for T302.
- A call forwarded to a pattern that requires a code fails.
