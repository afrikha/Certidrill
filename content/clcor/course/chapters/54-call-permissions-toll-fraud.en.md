On Monday a company finds four hundred calls to expensive foreign numbers, all made at the weekend from one phone in a reception hall. The phone was simply allowed to make them. This is **toll fraud**: someone uses the phone system of a company to place calls that the company pays for. In Webex Calling, the main protection is the **outgoing call permissions**. This chapter explains their three parts (call types, digit patterns, authorization codes), their order, and a method to protect a location. Everything here is cloud: chapter 35 covers Unified CM, and chapter 51 the full order of the routing decisions.

<!-- section: toll-fraud | objectives: 5.3.1 -->
## What toll fraud looks like in the cloud

An ordinary calling right is enough, if it is wider than the job requires.

| Situation | Why it costs money | Setting that limits it |
| --- | --- | --- |
| A phone in a public area can call any country | Anyone who walks past can dial | Stricter permissions for that workspace |
| A user forwards their line to a foreign number | Each incoming call creates an expensive outgoing one | **Allow transfer/forwards** turned off |
| A whole country is open, but the company has one supplier there | Every other number of that country is open too | Digit patterns |
| An account is misused right now | Calls continue until someone stops them | Call intercept |

A **premium number** gives information or entertainment for a fee, charged to the caller.

> **Exam trap.** Toll fraud concerns the calls that **leave** the company. Control Hub also has settings against spam, for suspicious calls that **come in**. If the question speaks of unexpected charges, the answer is an outgoing permission, not a spam setting.

<!-- section: call-types | objectives: 5.4.7, 5.3.1 -->
## Permissions by call type

Webex Calling puts each outgoing call in a **call type**. The administrator opens the location in Control Hub, then **Outgoing call permissions**, and chooses one action for each type. These are the initial values of a location:

| Call type | What it contains | Default | Transfer and forward |
| --- | --- | --- | --- |
| **Internal** | Calls inside the company, including through a dial plan (chapter 51) | Allow | Yes |
| **National** | Calls in the country, inside and outside the local area code | Allow | Yes |
| **Toll Free** | Numbers paid by the called party | Allow | Yes |
| **International** | Numbers that need an international code | **Block** | **No** |
| **Operator Assistance** | Calls that need an operator | Allow | Yes |
| **Chargeable Directory Assistance** | Directory services with a fee | Allow | Yes |
| **Special Services I and II** | Special destinations of a carrier | Allow | Yes |
| **Premium Services I and II** | Information or entertainment with a fee | **Block** | **No** |

Remember the logic: International and Premium are closed at the start, and the rest is open. **Reset All** restores these values. Two points are often misunderstood.

- **National** is one type. Older pages show separate local and long-distance permissions: they were merged. To allow the city and block the rest of the country, use digit patterns.
- Calls between the United States, Canada and Puerto Rico aren't treated as international. **Block** on International doesn't stop a call from Chicago to Toronto.

The settings of a location are the default for its users, workspaces, virtual lines and features.

<!-- section: actions | objectives: 5.4.7, 5.3.1 -->
## The actions, and what must exist first

The same actions are available for a call type and for a digit pattern.

| Action | What the caller experiences | Prepare first |
| --- | --- | --- |
| **Allow** | The call goes out | Nothing |
| **Block** | The call is refused | Nothing |
| **Require Authorization Code** | Must enter a valid code before the call is placed | At least one code |
| **Auto-transfer to number 1, 2 or 3** | Reaches another number instead, chosen by the administrator | The transfer number |

An **authorization code** is a string of digits with a description, such as "Export team". Control Hub keeps codes for a location, and others for one user, workspace or virtual line. A single code for the whole company is weak: nobody knows who used it, and removing it disturbs everybody. Use one code for each person or team.

**Allow transfer/forwards** is a separate check box, next to the action. It decides whether a user may transfer or forward a call to this kind of number. With **Allow** and an empty box, the user can call these numbers, but can't transfer or forward to them.

> **Exam trap.** A sales team must call customers abroad, but its lines must never be forwarded abroad. Don't block International. Set it to **Allow**, or to **Require Authorization Code**, and leave **Allow transfer/forwards** unchecked.

<!-- section: digit-patterns | objectives: 5.4.7, 5.3.1 -->
## Permissions by digit pattern

A **digit pattern** is more precise than a call type: one country, one range, one number. It has a name, an action and its own transfer and forward setting.

| Character | Matches |
| --- | --- |
| `0` to `9`, `*`, `#` | Itself |
| `+` | Itself, only at the first position |
| `X` | One digit |
| `[2-4]` or `[089]` | One digit of the list, written in increasing order |
| `!` | One or more digits, only at the last position |

**A digit pattern wins over a call type.** So two strategies are possible:

- open the type and close the exceptions: National is allowed, and a pattern blocks a range;
- close the type and open the exceptions: International is blocked, and a pattern allows the country of a supplier. This is safer: a forgotten destination stays closed.

When several patterns match, Webex Calling takes the most specific one. It counts how many numbers each pattern could represent, and keeps the **smallest** count: an exact digit counts for 1, a range for the number of its digits, `X` for 10, and `!` for 10 for each digit that it covers. Then it multiplies.

Take the number `+449098790123` and three patterns of one location:

```text
Name            Pattern          Action                       Count
UK-ALL          +44!             Allow                        10^10 = 10000000000
UK-PREMIUM      +449!            Block                        10^9  = 1000000000
UK-HOTLINE      +4490987901XX    Require authorization code   10^2  = 100
```

All three match. UK-HOTLINE has the smallest count: the user is asked for a code. The number `+449098795555` doesn't match UK-HOTLINE. UK-PREMIUM is then the best match: the call is blocked. The number `+442079460123` matches only UK-ALL, and goes out, even if the International type says **Block**.

With equal counts, the more precise character comes first: an exact digit, then a range, then `X`, then `!`. For the number 1234, `123X` and `X234` both count for 10, and `123X` wins, because its first character is exact.

> **Exam trap.** A **Block** pattern doesn't win because it blocks: it wins only if it is the best match.

<!-- section: levels | objectives: 5.4.7 -->
## Location, user, workspace and virtual line

Permissions exist at the location, and can be changed for one user, one **workspace** (a shared place, such as a meeting room or a lobby) or one **virtual line** (an additional line without a user of its own). The choices differ:

| Page | Choices for a user, workspace or virtual line |
| --- | --- |
| Permissions by type, auto-transfer numbers | **Location settings** or **Custom settings** |
| Permissions by digit pattern, authorization codes | **Location and custom settings**, or **Custom settings only** |

**Incoming call permissions** are another page. They control the types of calls received, such as collect calls (paid by the called person). All types are allowed by default.

With **Location and custom settings**, the custom patterns are tried first. If none matches, the patterns of the location apply. With **Custom settings only**, the location's patterns are ignored for this person.

Cisco documents two rules of precedence:

1. A custom configuration comes before the configuration of the location.
2. A digit pattern comes before a call type.

Example: the location blocks International. Its pattern `+44!` allows the United Kingdom. A lobby phone in this location has a custom pattern `+!` with **Block**, with **Location and custom settings**. The lobby phone dials `+442079460123`. Its own pattern matches, so the search ends there: the call is blocked. The location's pattern isn't considered: "most specific" compares patterns of the **same** level.

> **Exam trap.** An administrator adds a pattern at the location, and one user sees no change. Look at that user first: **Custom settings only**, or a custom pattern that already matches, hides the location's pattern.

<!-- section: prevention-plan | objectives: 5.3.1, 5.4.7 -->
## A plan against toll fraud

Go from the wide setting to the narrow one. Then test, and keep watching the reports.

| Requirement | Setting |
| --- | --- |
| Close the expensive destinations everywhere | International and Premium on **Block**, the default |
| Open one country | Digit pattern with **Allow**, type left on **Block** |
| Stop calls from the United States to Canada | Digit patterns with **Block**: the International type doesn't apply |
| Only some people call abroad from shared phones | **Require Authorization Code** |
| A public phone makes internal calls only | Custom settings of the workspace: every paid type on **Block** |
| Nobody forwards a line abroad | **Allow transfer/forwards** unchecked |
| Stop one compromised user now | **Call intercept** of the user, outgoing calls |

**Call intercept** is the emergency brake. For outgoing calls, it can stop all of them, leave only national calls, or send them to a chosen number. When it stops all of them, the user hears that the line is out of service. It exists for a location, a user and a workspace; the intercept of a user overrides that of the location.

**Verify Call Routing**, in Control Hub, simulates a call without placing it. Choose the source (a user, a workspace, a virtual line or a trunk), enter a number and read the result. It shows the permissions, digit patterns, call intercept and translation patterns applied. Test one number that must pass and one that must fail.

The **Detailed Call History** report shows what really happened: the call type (`SIP_INTERNATIONAL`, `SIP_PREMIUM`), the country of an international number and the reason for a redirection.

**Bulk manage** adds, replaces or removes patterns and codes with a CSV file. The action `ADD` keeps the existing patterns, but `REPLACE` deletes all those that aren't in the file. An empty cell means "no change", not "delete". Never remove a column or the header.

Two protections are treated elsewhere: the trusted address list of a Local Gateway (chapter 41) and the fraudulent callback of meetings (chapter 55).

<!-- section: compare | objectives: 5.3.1 -->
## Webex Calling and Unified CM side by side

| Goal | Webex Calling | Unified CM (chapters 32 and 35) |
| --- | --- | --- |
| Decide who may call where | Outgoing call permissions | Partitions and calling search spaces |
| One destination differs | Digit pattern with an action | Route pattern in its own partition |
| Ask for a code | Authorization code of a location or of a person | Forced authorization code with a level |
| Stop an outside caller from being sent outside | **Allow transfer/forwards** | Block OffNet to OffNet Transfer |

<!-- section: case | objectives: 5.3.1, 5.4.7 -->
## Case: the calls that shouldn't pass

A logistics company has a location in Boston. International is on **Block**. The purchasing team must call a supplier in London. An administrator adds the pattern `+44!` with **Allow** and checks **Allow transfers/forwards**. A month later, the report shows hundreds of calls to `+4490...` numbers during two nights, all redirected from one extension.

1. **Why did they pass?** The pattern wins over the call type, and `+44!` also covers the premium numbers of that country.
2. **Why at night, with nobody in the office?** The extension was forwarded, and the pattern allowed forwards.
3. **What to do now?** Remove the forward, and intercept the calls of the user while you investigate.
4. **What to correct?** Replace `+44!` with the range of the supplier, and uncheck the transfer and forward box. Then test a London number and a `+449` number with **Verify Call Routing**.

<!-- section: key-points -->
## Key points

- Toll fraud is about outgoing calls that the company pays for. Spam settings treat incoming calls.
- By default, International and Premium are blocked, and can't be transferred or forwarded to. National is one type, open.
- Actions: Allow, Block, Require Authorization Code, Auto-transfer. **Allow transfer/forwards** is a separate choice.
- A digit pattern wins over a call type. Among patterns of one level, the smallest number of possible expansions wins, not Block.
- Custom configuration first, then the location. **Custom settings only** ignores the location's patterns.
- Call intercept stops a compromised line, Verify Call Routing tests, Detailed Call History shows the past.
