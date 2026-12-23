An employee dials a short number and reaches the wrong desk. Another dials the factory and the call leaves through the paid PSTN connection, although a gateway leads there for free. In both cases Webex Calling followed its rules, and the dialed string left the expected path at one step. CLCOR teaches the order of the steps. This chapter uses it to find that step. The running case is an equipment maker with offices in Chicago and Dallas on Webex Calling, and a factory that keeps its own telephone system behind a Local Gateway.

<!-- section: order | objectives: 3.2.4, 3.2.6 -->
## The order, as a checklist

| Step | Question | Effect on the string |
| --- | --- | --- |
| 1 | Is it an emergency number? | None, the call leaves at once |
| 2 | Does a translation pattern match? | Replaced, then back to step 1 if it changed |
| 3 | Does it begin with the outbound dial digit? | The digit is removed, once per call, then back to step 1 |
| 4 | Is it a feature access code, an extension, an on-net number or a telephone number of Webex Calling? | None, the call goes to the user or feature |
| 5 | Does a dial plan match? | None, the call goes to the trunk or route group of the plan |
| 6 | Is it valid in the national plan of the caller's country? | Normalized to +E.164, then back to step 1 if it changed. If it doesn't change: PSTN |
| 7 | Is it still unknown? | Unknown number handling of the location |

Virtual extensions are left out of this table. The outbound dial digit, the national plan and some translation patterns depend on the **location of the caller**. The same digits can take two paths from two offices.

Outgoing permissions are checked after this search, when the destination is known. A refusal by a permission is the subject of chapter 34. Calls that arrive from a trunk with an unknown extension belong to chapter 53.

<!-- section: evidence | objectives: 3.2.4, 3.2.6 -->
## Three sources of evidence

| Source | What it shows | What it doesn't show |
| --- | --- | --- |
| **Test Pattern**, in the form of a translation pattern | The result of this one pattern on a sample number, or the error "Pattern doesn't match" | The other patterns, the level that wins, the route |
| **Verify Call Routing** | For a chosen source (user, workspace, virtual line or trunk): the translations applied, then the routing result, with permissions, digit patterns and call intercept | A real call: it is a simulation |
| Call history | What happened to a real call: **Dialed digits**, **Called number**, call type, outbound trunk, route group | Why another pattern lost |

In the call history, compare two fields. **Dialed digits** is what the user typed, before the translations. **Called number** is what Webex Calling tried to reach. If they are identical, no translation had an effect. If they differ, a translation is only one possible reason: a dialed extension or an outbound digit changes the string too. **Verify Call Routing** tells which one.

The history on the phone or in the Webex App displays the **translated** number. A user who says "I never dialed that number" is right.

> **Exam trap.** A pattern that passes **Test Pattern** can still never be used. Only **Verify Call Routing**, run with the caller as the source, applies all of them.

<!-- section: translation-selection | objectives: 3.2.4 -->
## The wrong translation pattern wins

Two rules decide, in this order: patterns of the location take precedence over patterns of the organization, then the pattern with the fewest possible expansions is chosen.

```text
Level            Name         Matching    Replacement
Organization     Reception    0           2000
Location Dallas  Front desk   0           2450
Organization     Factory      31(XX)      83611$1
Organization     Old desks    3[0-4]XX    2999
```

**Dialing 0.** In Chicago the string becomes `2000`. In Dallas it becomes `2450`. If a Dallas user must reach the central reception, the organization pattern isn't the one to edit: the Dallas pattern hides it.

**Dialing 3142.** Two organization patterns match. Count the numbers that each could match. A digit counts 1, a range counts its number of digits, X counts 10, and `!` counts 10 for each digit that it covers. The values are multiplied.

| Pattern | Expansions | Result for 3142 |
| --- | --- | --- |
| `31(XX)` | 1 × 1 × 10 × 10 = 100 | Chosen: `$1` is `42`, the string becomes `8361142` |
| `3[0-4]XX` | 1 × 5 × 10 × 10 = 500 | Not used |

**Dialing 3242.** Only `3[0-4]XX` matches, so the call goes to `2999`. An administrator who expected the factory finds the cause here: `31(XX)` doesn't cover `32`.

When two patterns have the same number of expansions, the exact digit wins over the range, the range over X, and X over `!`, at the first position where they differ. The last tie goes to the first pattern in character order. A pattern with `!` isn't always the loser: for `1234`, `123!` counts 10 and wins over `XXXX`, which counts 10,000.

> **Exam trap.** The order of creation and the order on the page play no role. Moving or recreating a pattern doesn't change the choice. Making it more specific does, or creating it at the level of the location.

The level of an existing pattern can't be edited. To limit an organization pattern to one office, create a pattern in this location, then delete the first one if nobody else needs it.

<!-- section: translation-effects | objectives: 3.2.4 -->
## A pattern matches, and the call still goes wrong

| Symptom | Cause | Correction |
| --- | --- | --- |
| **Test Pattern** gives `2999`, the call arrives elsewhere | The result went back to the top, and another pattern translates `2999` again | Read all the translations in **Verify Call Routing**, then correct the second pattern |
| The replaced number has too many digits | `$0` is the whole matched number, `$1` only the first group | With the match `31(XX)`, write `83611$1`, not `83611$0` |
| The pattern doesn't match a longer number | X is exactly one digit | Use `!` at the end for a variable length |
| The pattern is refused | `!` isn't at the end, or `+` isn't at the beginning | `!` is allowed only as the last character, and `+` only as the first, apart from the parentheses of a group |
| An emergency call, a call-center callback or a retrieval with `*88` isn't translated | Translation patterns don't apply to these calls, nor to the few access codes that join an existing call | This is normal: don't look for a fault |
| A forwarded or transferred call is translated unexpectedly | Patterns apply to redirected calls too | Check the forwarding destination as a dialed string |

The second line is easy to check by hand. With `3142`, `83611$0` gives `836113142`, nine digits. `83611$1` gives `8361142`, the seven digits of the on-net number.

<!-- section: dial-plan-miss | objectives: 3.2.6 -->
## The dial plan doesn't match

A dial plan names the destinations that are on the premises, and the trunk or route group that leads there. It belongs to the whole organization: there is no dial plan for one location. Its patterns are compared with the string **as it is at that moment**.

The factory uses the direct numbers `+1 214 555 0100` to `0199` and the on-net numbers `8361100` to `8361199`. Outside calls need the digit 9. A Chicago user dials the factory's number, and here is the path when the dial plan is right:

```text
Dial plan Factory:  +121455501XX   83611XX      Routing choice: RG-Factory

Pass 1  912145550142    no match; outbound digit 9 removed
Pass 2  12145550142     no user, no dial plan match; national plan -> +12145550142
Pass 3  +12145550142    dial plan +121455501XX matches -> RG-Factory
```

The dial plan matched in pass 3 only. In pass 2 the string had no `+` yet, and Webex Calling doesn't add it for the comparison with a dial plan. This explains the most frequent fault. If the administrator writes the pattern as `21455501XX`, no pass matches it: the call is a valid national number, so it leaves by the PSTN connection of the location. With `121455501XX`, pass 2 would match, but not the same number dialed in +E.164, from a contact for example.

The evidence in the call history is clear:

| Field | With the wrong pattern | With the right pattern |
| --- | --- | --- |
| Dialed digits | `912145550142` | `912145550142` |
| Call type | `SIP_NATIONAL` | `SIP_ENTERPRISE` |
| Route group | That of the PSTN connection, or none | `RG-Factory` |

> **Exam trap.** The call succeeds in both columns, since the factory's numbers can also be reached from the PSTN. A successful call isn't proof of a correct dial plan. The call type is.

Other reasons for a missing match:

| Evidence | Cause | Correction |
| --- | --- | --- |
| `8361142` is unknown, `+12145550142` works | The plan has only the +E.164 patterns | Add the on-net patterns |
| `chen@eu.example.com` isn't routed to the premises, `chen@example.com` is | The plan contains `example.com`, which covers this domain only | Add `*.example.com`. It covers the subdomains, not `example.com` itself, so keep both |
| A pattern such as `83X1XXX` is refused | X is allowed only at the end | List the ranges |
| A pattern such as `8361!` is refused | `!` is accepted only in +E.164 patterns | Use X for on-net numbers |

<!-- section: dial-plan-wrong | objectives: 3.2.6 -->
## The dial plan matches, in the wrong place

The factory replaced its old gateway. Most calls work, but some direct numbers fail:

```text
Dial plan   Pattern           Routing choice
Factory     +121455501XX      RG-Factory
Migration   +1214555014X      Trunk-Old      (status: Offline)

+12145550132 -> RG-Factory    success
+12145550142 -> Trunk-Old     failure
```

Both patterns match `+12145550142`, and the most specific one wins. The ten numbers from 0140 to 0149 still go to the retired gateway. Restarting the new gateway or testing its certificate wastes time. Delete the pattern of the plan Migration.

Two more rules help to read such a table. A pattern with X is preferred to a pattern with `!`. And one pattern can exist in one dial plan only: to send it elsewhere, remove it from the first plan, or change the routing choice of that plan.

A pattern can also be too wide. An administrator adds `+1312!`, the numbers of customers in Chicago. Three effects follow:

- the calls go to the factory's route group and not to the PSTN connection;
- they are no longer counted as PSTN calls, because the dial plan classifies them as enterprise calls;
- customers with such a number who call through a trunk are taken for premises users, because the same patterns classify the callers.

Only numbers that really belong to the premises go into a dial plan. The effect on incoming calls is detailed in chapter 53.

<!-- section: no-route | objectives: 3.2.4, 3.2.6 -->
## Nothing matches

A user in Dallas dials `5501`, an extension that exists only on the factory's system. The result depends on two settings:

| Setting | Effect |
| --- | --- |
| Routing of unknown extensions, on the **location** of the caller | If it is on and the length is allowed, the call goes to the chosen trunk or route group |
| Unknown number handling of the organization: standard or **legacy** | Legacy sends other unknown strings to a premises PSTN connection. With standard behavior they are blocked |

So `5501` can work from Chicago and fail from Dallas with the same dial plan: the first setting belongs to each location. Legacy isn't recommended with dial plans.

> **Exam tip.** Run **Verify Call Routing** twice, with one user of each office as the source. If the results differ, the cause is a setting of the location: a translation pattern, the outbound dial digit, or the unknown extensions. If they are the same, look at the dial plan and the organization patterns.

<!-- section: key-points -->
## Key points

- Follow the string through the steps and find the one where it leaves the expected path. A changed string goes back to the top.
- **Test Pattern** judges one pattern. **Verify Call Routing** shows every translation, the route and the permissions for a given source.
- Identical **Dialed digits** and **Called number**: no translation had an effect. Different values don't prove one: confirm with **Verify Call Routing**.
- A translation pattern of the location hides that of the organization. Then the fewest possible expansions win, never the order on the page.
- `$0` is the whole number, `$1` the first group. A result can be translated again.
- A +E.164 pattern in a dial plan matches only after the string has received its `+`. A national pattern sends the call to the PSTN without an error.
- The most specific dial plan pattern wins, even when it leads to an offline trunk.
- PSTN ranges don't belong in a dial plan: they change the route and the class of the calls.
