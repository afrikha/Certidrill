Users dial the same person in many ways: four digits from the same site, nine and a national number, a `+` from the call log. Providers also want their own formats. **Globalized call routing** puts order in this: convert every number to +E.164 when the call enters, route on +E.164, and convert again only at the exit. Two objects with similar names do the work. A **translation pattern** changes the number and **routes the call again**. A **transformation pattern** changes a number and **routes nothing**. All of it is on-premises, on Cisco Unified Communications Manager (Unified CM) 15.

<!-- section: globalized-routing | objectives: 3.3.2 -->
## Three stages: globalize, route, localize

The **called number** is the number that the caller wants to reach. The **calling number** is the number of the person who calls. Each one has its own settings.

| Stage | Called number | Calling number |
| --- | --- | --- |
| **Globalize** at the entrance | Translation patterns convert what a user dials | Incoming calling party settings of the gateway, trunk or device pool |
| **Route** | Directory numbers and route patterns in +E.164 (chapter 33) | Not used to choose the destination |
| **Localize** at the exit | Called party transformation patterns, for the provider | Calling party transformation patterns, for the provider or for the display of a phone |

Between the entrance and the exit, one person has one number, whatever the site and the dialing habit.

The examples use a company with two sites:

| Site | Directory numbers | Extensions that users dial |
| --- | --- | --- |
| San Jose | +1 408 555 0100 to 0199 | 4100 to 4199 |
| Dallas | +1 972 555 0100 to 0199 | 5100 to 5199 |

<!-- section: digit-tools | objectives: 3.3.2 -->
## The tools that change digits

Translation patterns, route patterns, route lists and transformation patterns use the same few tools. If several are set, Unified CM applies them in the order of the table: discard, mask, prefix.

| Tool | What it does | Example |
| --- | --- | --- |
| **Discard digits** | Removes a part of the number, usually what is before the dot of the pattern | `9.1[2-9]XX[2-9]XXXXXX`: 912125550123 becomes 12125550123 |
| **Transform mask** | Rewrites the number, aligned **on the right**; each `X` keeps the digit in its place | Mask `+140855501XX` on 4142: +14085550142 |
| **Prefix digits** | Adds digits in front | Prefix `+`: 12125550123 becomes +12125550123 |

To read a mask, write the number under it, aligned on the right:

```text
Mask      + 1 4 0 8 5 5 5 0 1 X X
Dialed                    4 1 4 2
Result    + 1 4 0 8 5 5 5 0 1 4 2
```

The two `X` keep 42. The digits 4 and 1 are replaced by the digits of the mask, 0 and 1.

One more tool exists for the calling number: the **external phone number mask**, written on the line of the phone. It gives the full external number of an extension. A route pattern can then send it with the option **Use Calling Party's External Phone Number Mask**. With +E.164 directory numbers, the full number is already there.

<!-- section: translation-patterns | objectives: 3.3.2 -->
## Translation patterns: change, then search again

A translation pattern uses the same wildcards as a route pattern and is in a partition. It has no gateway and no route list. When it is the best match, Unified CM:

1. transforms the number;
2. searches the dial plan **a second time** with the new number;
3. uses for this second search the calling search space (CSS) configured **in the translation pattern**.

The normalization patterns of San Jose:

| Partition | Pattern | Transformation of the called number | Dialed, then result |
| --- | --- | --- | --- |
| `PT_SJC_Intra` | `41XX` | Mask `+140855501XX` | 4142, then +14085550142 |
| `PT_US_Dial` | `9.1[2-9]XX[2-9]XXXXXX` | Discard before the dot, prefix `+` | 912125550123, then +12125550123 |
| `PT_US_Dial` | `9011.!` | Discard before the dot, prefix `+` | 9011442079460123, then +442079460123 |

**Which CSS for the second search?** This is the setting that most cases test.

| Choice | Effect |
| --- | --- |
| A fixed CSS | All callers who match the pattern get the rights of this CSS for the second search |
| **Use Originator's Calling Search Space** | The second search uses the CSS of the caller, as the first one did |

With a fixed CSS, normalization needs a copy of each pattern for each class of service. With the originator's CSS, one copy serves everybody, and each caller keeps their own rights.

**Case.** A lobby phone may call national numbers but not international ones. Its CSS contains `PT_US_Dial`, so `9011.!` matches and the number becomes +442079460123.

- With the originator's CSS, the second search doesn't find `PT_PSTN_Intl`, and the call fails. The class of service is respected.
- With a fixed CSS that contains `PT_PSTN_Intl`, the call goes out. The translation pattern has given the lobby phone a right that nobody wanted to give.

A translation pattern can also **block** a call, or send a public number to an internal one: a published number becomes the number of the reception.

**Waiting time.** The validated design sets the normalization patterns as urgent. On those of fixed length, it also sets **Do Not Wait For Interdigit Timeout On Subsequent Hops**, so that the second search doesn't wait for digits that will never come. `9011.!` has no fixed length and doesn't get this option.

> **Exam trap.** The match of a translation pattern isn't yet a permission to call. The call needs two successes: the translation pattern in the CSS of the caller, then the final pattern in the CSS of the second search.

<!-- section: transformation-patterns | objectives: 3.3.2 -->
## Transformation patterns: change, and nothing else

A transformation pattern exists in two types, **calling party** and **called party**. It has a pattern, a partition and the digit tools, but no destination. A device applies it to the numbers of a call.

How it is put to work:

1. Create a partition that is used only for this purpose.
2. Create the transformation patterns in this partition.
3. Create a CSS that contains the partition.
4. Select this CSS in the field **Calling Party Transformation CSS** or **Called Party Transformation CSS** of a gateway, a trunk, a device pool or, for the calling number, a phone.

This CSS gives no right to call. It is a list of rules for one device.

| Question | Translation pattern | Transformation pattern |
| --- | --- | --- |
| When does it act? | During the search for the destination | At the exit, after the destination is chosen |
| Does the call search again? | Yes, with the CSS of the pattern or of the caller | No |
| Who must contain its partition? | The CSS of the **caller** | The **transformation CSS** of the device |
| Typical use | Convert a dialing habit to +E.164 | Give a provider or a phone screen its format |

Two rules from the documentation: the partition must not be the null partition, nor one that serves for call routing; and with the transformation CSS set to **None**, nothing is transformed.

A device can also use the CSS of its device pool: the option is **Use Device Pool Calling Party Transformation CSS**, with an equivalent for the called party.

> **Exam trap.** If the partition of a transformation pattern is added to the users' CSS, nothing useful happens. If the caller must "reach" the pattern, think translation; if a device must "apply" it, think transformation.

<!-- section: localize-exit | objectives: 3.3.2 -->
## Localizing at the exit

The provider of San Jose expects 11 digits for national calls, and 011 before international numbers, without `+`. The called party transformation CSS of the gateway contains:

| Pattern | Transformation | Before | After |
| --- | --- | --- | --- |
| `\+.1!` | Discard before the dot | +12125550123 | 12125550123 |
| `\+.!` | Discard before the dot, prefix `011` | +442079460123 | 011442079460123 |

A number that starts with +1 matches both patterns, and the first is closer.

The calling number follows the same principle: `\+.140855501XX`, discard before the dot, sends 14085550142. A second, wider pattern can replace any other number by the number of the reception, so that no internal number is sent outside.

**Why not in the route pattern?** With a local route group (chapter 33), one route pattern leads to the gateways of all the sites, and each provider has its own format. The format belongs to the exit, so the transformation belongs to the gateway, the trunk or its device pool. It can also be made on the router, with voice translation rules (chapter 42): choose one place.

<!-- section: calling-number | objectives: 3.3.2 -->
## The calling number of incoming calls

**Globalize.** A call from the PSTN often arrives with a local form of the caller's number. On ISDN lines (digital telephone lines), the network also gives a **number type**: national, international, subscriber (local) or unknown. The incoming calling party settings have a prefix, and a number of digits to strip, for each type.

| Received at San Jose | Type | Prefix configured | Globalized number |
| --- | --- | --- | --- |
| 2125550123 | National | `+1` | +12125550123 |
| 5550177 | Subscriber | `+1408` | +14085550177 |
| 442079460123 | International | `+` | +442079460123 |

SIP has no number types. For a SIP trunk, Unified CM uses only the settings of the type **Unknown**: a prefix written for National has no effect there.

**Localize for the screen.** The user in San Jose is used to 912125550123, not to +12125550123. A calling party transformation pattern, `\+.1[2-9]XX[2-9]XXXXXX` with discard before the dot and prefix `9`, applied to the phones, displays the familiar form. The phone can show the localized number and keep the globalized one in its call log. The user calls back from the log without editing the number.

**Who accepts the `+`?** SIP trunks can send it. For a gateway that doesn't support it, Unified CM removes it.

**Limit.** The number is normalized when each part of a call is set up. During a transfer, a phone can show a number in another format for a moment. This isn't a dial plan error.

<!-- section: worked-example | objectives: 3.3.2 -->
## One call from end to end, and its failures

The user at +14085550142 dials 912125550123. Their CSS contains `PT_SJC_Intra`, `PT_US_Dial`, `PT_Internal` and `PT_PSTN_National`.

```text
1  First search     9.1[2-9]XX[2-9]XXXXXX    translation pattern, PT_US_Dial
                    called 912125550123 -> +12125550123
2  Second search    \+1[2-9]XX[2-9]XXXXXX    route pattern, PT_PSTN_National
                    originator's CSS -> RL_PSTN -> local route group -> gateway of San Jose
3  Gateway, called party transformation CSS
                    \+.1!                    called +12125550123 -> 12125550123
4  Gateway, calling party transformation CSS
                    \+.140855501XX           calling +14085550142 -> 14085550142
```

| Symptom | Stage to check |
| --- | --- |
| The user hears the reorder tone when dialing 912125550123, but +12125550123 works | 1: `PT_US_Dial` is missing from the caller's CSS, or the pattern is wrong |
| Both forms fail for this user and work for a colleague | 2: the caller's CSS doesn't contain the route pattern |
| A restricted user reaches numbers outside their class through one dialing habit only | 1 to 2: the translation pattern has a fixed CSS that is too wide |
| The provider refuses the called number, which starts with `+` | 3: no called party transformation CSS on the gateway or its device pool |
| The called person sees a wrong caller number | 4: calling party transformation |
| Incoming callers appear without country code on a SIP trunk | Prefix configured for National instead of Unknown |

<!-- section: key-points -->
## Key points

- Globalize at the entrance, route on +E.164, localize at the exit.
- Translation pattern: changes the number and searches again. Transformation pattern: changes the number only.
- The second search uses the CSS of the translation pattern, or the caller's with **Use Originator's Calling Search Space**.
- A fixed CSS that is too wide in a translation pattern opens calls to everybody who matches it.
- Transformation patterns need their own partition and a transformation CSS on the device, the trunk or the device pool. None means no transformation.
- A mask is aligned on the right, and each `X` keeps one digit.
- With a local route group, provider formats belong to the gateway or trunk, not to the route pattern.
- On SIP trunks, only the settings for the type Unknown apply.
