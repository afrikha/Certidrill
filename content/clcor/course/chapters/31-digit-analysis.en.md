Someone dials 2145. One colleague hears the phone ring at once, another waits fifteen seconds in silence, and a third hears a fast busy tone. They dialed the same digits on the same system. The difference is in what Unified CM compared with these digits. This chapter covers objectives 3.1.1 and 3.3.7 for Unified CM 15, on premises. It explains the mechanism; chapter 32 covers partitions and time of day, chapter 33 route lists, chapter 34 the changes of numbers and chapter 36 the test tools.

<!-- section: process | objectives: 3.1.1 -->
## What happens between the digits and the call

Unified CM keeps all the numbers and patterns that it can reach in one table. **Digit analysis** compares the dialed digits with this table and chooses **one** entry. Everything else follows from this choice.

Three words are necessary first:

- a **pattern** is a number, or a model of numbers, such as `21XX`;
- a **partition** is a group of patterns, like a drawer with a label;
- a **calling search space** (CSS) is the ordered list of partitions in which a caller may search.

The process:

1. A call arrives with digits and with the CSS of the caller (phone, line, trunk or gateway). A trunk can first change the number received: **Significant Digits** keeps only the last digits, then **Prefix DN** adds digits in front.
2. Unified CM keeps only the patterns whose partition is in this CSS. The others don't exist for this caller.
3. It compares the digits received so far with these patterns.
4. If a longer number is still possible, it waits for the next digit.
5. When it stops waiting, it takes the **closest match** and extends the call to it.
6. If no pattern can match any more, the caller hears a fast busy tone (reorder).

What happens after step 5 depends on the type of the entry:

| The chosen entry | What Unified CM does |
| --- | --- |
| Directory number | Rings the device or devices that have this line |
| Route pattern | Sends the call out, to a gateway, a trunk or a route list (chapter 33) |
| Translation pattern | Changes the numbers, then **starts digit analysis again** with the new number and with the CSS configured in the translation pattern (chapter 34) |
| Hunt pilot | Distributes the call to a group of lines. The partitions of these member lines aren't checked: the caller needs access to the hunt pilot only |
| Pattern configured to block | Refuses the call |

So a call can go through digit analysis several times. For each pass, ask the same two questions: which digits, and which CSS?

> **Exam trap.** A pattern in a partition that isn't in the caller's CSS doesn't count at all: it can't win, and it can't make the caller wait. Cross it out **before** you compare the patterns.

<!-- section: wildcards | objectives: 3.1.1 -->
## The wildcards

| Character | Matches | Example |
| --- | --- | --- |
| `X` | One digit, 0 to 9 | `21XX`: 2100 to 2199 |
| `[2-5]` | One digit of the range | `2[2-5]XX`: 2200 to 2599 |
| `[^0-1]` | One digit outside the range | `[^0-1]XX`: 200 to 999 |
| `!` | **One or more** digits | `9.!`: 9, then any number |
| `?` | Zero or more of the preceding digit or wildcard | `12X?`: 12, 123, 1234 |
| `+` | One or more of the preceding digit or wildcard | `12X+`: 123, 1234 |
| `\+` | The real + sign of an international number | `\+15550145` |
| `.` | Nothing: it separates the access code from the number | `9.5550123` |
| `#` | The # key, often the end of dialing | `9.011!#` |
| `@` | The numbers of a national numbering plan | `9.@` |

- `.` doesn't change what matches. It marks the place where Unified CM can cut: the option that discards the **pre-dot** digits removes the 9 before the call goes to the PSTN.
- `X` has a fixed length, `!` doesn't. With `!`, Unified CM can never know that the number is complete.
- `@` stands for many patterns at once, so its effects are harder to predict.

> **Exam trap.** `+` and `\+` are different. Without the backslash, `+` is a wildcard. A number in the +E.164 format needs `\+` in the pattern.

<!-- section: closest-match | objectives: 3.1.1 -->
## The closest match

When several patterns match, Unified CM chooses the one that matches **the fewest other numbers**. Count how many numbers of the dialed length each pattern accepts:

| Pattern | Numbers accepted | Dialed 1200 | Dialed 1212 | Dialed 1234 |
| --- | --- | --- | --- | --- |
| `1XXX` | 1,000 | matches | matches | matches |
| `12XX` | 100 | **wins** | matches | matches |
| `121X` | 10 | | **wins** | |
| `1234` | 1 | | | **wins** |

All four patterns are in partitions that the caller can use.

**The order of the partitions** in the CSS matters only for a **tie**: two patterns in different partitions that match equally well. Then the first partition of the CSS wins.

| Pattern | Partition | Destination |
| --- | --- | --- |
| `23XX` | PT-A | Trunk 1 |
| `23XX` | PT-B | Trunk 2 |
| `1XXX` | PT-A | Trunk 1 |
| `12XX` | PT-B | Trunk 2 |

The caller's CSS contains PT-A, then PT-B:

- 2345: the two patterns are identical. PT-A is first, so the call uses trunk 1.
- 1234: `12XX` is closer than `1XXX`. The call uses trunk 2, although PT-B is second.

When the phone and its line both have a CSS, Unified CM joins them, and the partitions of the **line** come first. A pattern without a partition is in `<None>`, which every caller can reach and which is searched last.

Two equal patterns in the **same** partition are a design error: the administrator can't configure which one wins.

> **Exam trap.** The order of partitions isn't a search that stops at the first result. Unified CM looks in **all** the partitions of the CSS, finds the closest match, and only then uses the order for a tie.

<!-- section: waiting | objectives: 3.1.1, 3.3.7 -->
## Why the phone waits

Unified CM can receive the digits in two ways:

- **One by one.** The user lifts the handset and dials. The SIP phone reports each key with KPML (chapter 25), and Unified CM analyzes after each digit.
- **All together** (*en bloc*). The phone collects the whole number and sends it when dialing is finished.

With digits one by one, Unified CM asks after each one: "can a longer number still match?" If no, it routes at once. If yes, it starts the **interdigit timer T302**: **15 seconds** by default, a service parameter of the cluster. A new digit restarts the analysis. If the timer expires, the closest match of the digits received wins.

This example is used until the end of the chapter:

```text
Pattern   Partition    Type               Urgent priority
2145      PT-PHONES    Directory number   no
21XX      PT-SITES     Route pattern      no
214XX     PT-LAB       Route pattern      no

CSS-NURSE = PT-PHONES, PT-SITES
CSS-LAB   = PT-PHONES, PT-SITES, PT-LAB
```

| Caller | Dials, digit by digit | Result |
| --- | --- | --- |
| CSS-NURSE | 2145 | `2145` at once. `214XX` isn't in the CSS, so no longer number is possible |
| CSS-LAB | 2145 | `2145`, but **after 15 seconds**: a fifth digit could still make `214XX` match |
| CSS-LAB | 2160 | `21XX` at once: after 216, `214XX` is impossible |
| CSS-LAB | 21437 | `214XX`: the fifth digit arrives during the wait |
| CSS-NURSE | 3000 | Fast busy tone from the first digit |

The delay therefore has a precise cause: an **overlap** between a complete number and a longer pattern that the caller can reach. The usual culprit is a pattern with `!`, such as `\+!` for international calls: it overlaps every internal number in the +E.164 format.

Ways to reduce the wait:

| Solution | Effect | Limit |
| --- | --- | --- |
| Avoid the overlap in the numbering plan | No wait at all | Difficult in an existing company |
| Urgent priority on the short number | No wait for this number | See the next section |
| Lower T302 | Shorter wait everywhere | Slow users are cut off before the last digit |
| A second pattern that ends with `#` | The user presses # to finish | People must know it |
| **Enbloc Dialing** on the phone | The complete number is sent at once, without this wait | Not compatible with forced authorization codes |

A **speed dial** normally routes at once. The service parameter *Speed Dial Await Further Digits* can make it wait too if a longer number is possible.

> **Exam trap.** "Silence for 15 seconds, then the phone rings" isn't a network, codec or trunk problem. Look for a longer pattern in the CSS.

<!-- section: urgent-priority | objectives: 3.3.7 -->
## Urgent priority

**Urgent Priority** is a check box on a pattern. It says: "as soon as this pattern is the **best match**, route the call and don't wait for T302". It exists on route patterns, on translation patterns and, since release 10.0, on directory numbers.

In the example, the administrator enables it on `2145`. A caller with CSS-LAB who dials 2145 no longer waits.

**What it isn't.** Urgent doesn't mean "chosen before the others". The closest match is always chosen first, and only then does Unified CM look at the check box **of this pattern**:

```text
Pattern   Partition   Urgent priority
1XX       PT-ALL      yes
12!       PT-ALL      no
```

- The user dials 113. Only `1XX` can match. The call is routed at once.
- The user dials 123. `1XX` accepts 100 numbers of three digits, `12!` only 10. `12!` is the best match and it **isn't** urgent, and more digits could follow. Unified CM waits for T302, then uses `12!`. The check box of `1XX` changes nothing.

**What it costs.** An urgent pattern cuts the longer numbers that begin with the same digits. With `2145` urgent, a caller with CSS-LAB who dials 21450 digit by digit never reaches `214XX`: after 2145, the call has already gone. Before you check the box, look for longer numbers that must remain possible.

Good uses:

- an emergency number, which must never wait;
- internal +E.164 directory numbers in a CSS that also contains `\+!`. This is the case that Cisco describes;
- the national +E.164 route pattern, which has a fixed length and overlaps `\+!` too (chapter 33);
- the number that results from a translation pattern. The second pass is a normal analysis, so the overlap can appear there. Cisco's example translates `666X` to 7770, and a pattern `777XX` exists. Because the directory number 7770 is urgent, the call doesn't wait.

> **Exam trap.** Put urgent priority on the pattern that **should win without waiting**, not on the longer pattern that causes the overlap. Unified CM reads the check box of the best match only.

<!-- section: method | objectives: 3.1.1, 3.3.7 -->
## Solving a question on digit analysis

Always in this order:

1. **Whose CSS?** Write its partitions: line first, then device.
2. **Cross out** the patterns in other partitions.
3. **Which patterns match** all the digits? None: fast busy.
4. **Closest match**: the fewest numbers accepted. A tie: the first partition.
5. **Can a longer number still match?** If yes, and if the winner isn't urgent: T302.
6. **Translation pattern?** Start again with the new number and the CSS of the translation pattern.

**Concrete case.** After the opening of a laboratory, lab staff say that calls to the pharmacy, 2145, take a long time; the nurses have no problem. Lowering T302 to 3 seconds would shorten the wait, but also cut slow users in the whole cluster. The cause is `214XX`, which only CSS-LAB contains. If numbers 21450 to 21459 aren't used, urgent priority on `2145` solves the problem for this number alone. If they are used, one side must change its numbers, or people who dial digit by digit will wait.

<!-- section: key-points -->
## Key points

- First the CSS, then the closest match, then the order of partitions, and only for a tie.
- The closest match is the pattern that accepts the fewest numbers.
- The line's partitions come before the device's; `<None>` is last.
- A possible longer match means a wait for T302, 15 seconds by default.
- Urgent priority ends the wait only if the urgent pattern is the best match. It doesn't raise its rank, and it hides longer numbers.
- `!` is one or more digits; `\+` is the plus sign; `.` only separates.
- A translation pattern starts a new analysis with its own CSS.
