This chapter first presents the services of the Webex Suite. It then answers one question: a user of Webex Calling dials a number, so where does the call go, and in which order does the cloud decide? The objects named here are configured in chapters 52 and 53, and the call permissions in chapter 54. Everything here is **cloud**, managed in Control Hub. The routing of Unified CM is in chapter 31, and its rules don't apply here.

<!-- section: webex-suite | objectives: 5.1.1 -->
## The Webex Suite

The **Webex Suite** is a set of collaboration services in one subscription, used through the **Webex App** and managed in **Control Hub**.

| Service | What it does | Typical need |
| --- | --- | --- |
| **Calling** (Webex Calling) | The company's telephone system in the cloud: numbers, extensions, desk phones, voicemail, call queues | Replace a telephone system in the building |
| **Meetings** | Scheduled or immediate meetings with audio, video and content sharing | A project meeting with customers |
| **Messaging** | Persistent conversations between two people or in team spaces, with files and whiteboards. Without this service, a user keeps calls and meetings, but has no spaces | Follow a project between meetings |
| **Webinars** | Events for a large audience, with a few presenters and many attendees. The webcast view limits attendees to chat, questions and polls: no raised hand, no breakout session | Present a product to all customers |
| **Slido** | Polls, questions and quizzes, inside a meeting or beside it | Collect the audience's questions |
| **Vidcast** | Recorded video messages that each person watches when they want. With **Open link**, anyone can watch, but a comment needs a free account | Explain a change to teams in several time zones |
| **Webex Events** | Organization of events, on site, online or both: registration, check-in, event app | An annual conference |

Cisco's page on the Webex Suite lists Vidcast only for free online users: look at what the service does, and check the offer.

To choose:

- **Live or not.** Calling, Meetings and Webinars are live. Messaging and Vidcast don't need people at the same time.
- **Meeting or webinar.** In a meeting, everyone can normally take part. In a webinar, roles separate those who present from those who watch.
- **Webex Webinars was formerly called Webex Events (new).** Today's Webex Events (formerly Socio) is another product.

<!-- section: calling-in-the-app | objectives: 5.1.1 -->
## Calling in the Webex App isn't always Webex Calling

The Webex App can place several kinds of calls.

| Kind of call | Who can be reached | Service needed |
| --- | --- | --- |
| **Call on Webex** | Anyone who has a Webex App account, in the company or outside, and video (SIP) addresses | None for telephony: no phone number is used |
| **Call with Webex Calling** | Extensions, colleagues, any telephone number | Webex Calling, with access to the public network |
| **Call with Unified CM** | The same, through the company's servers | Unified CM, with the Webex App as its client (chapter 22) |

A user without Webex Calling, Unified CM or a provider's calling service doesn't see the dial pad. They can still call a colleague by name with Call on Webex.

> **Exam trap.** "Users can call each other in the Webex App, but have no dial pad" isn't a fault of a trunk or of the dial plan. These users have no calling service.

**Calling needs a way out.** Webex Calling connects users of the company. To reach the rest of the world, it needs the **PSTN**, the public telephone network. Each location has one of three choices: the **Cisco PSTN**, a **Cloud Connected PSTN** provider, or **premises-based PSTN** through a **Local Gateway**, a session border controller of the company (chapter 52).

<!-- section: three-steps | objectives: 5.2.1 -->
## Three steps for every call

Cisco describes the routing of Webex Calling in three steps:

1. **Source classification**: who is calling? A user, the premises, or the outside?
2. **Route selection**: where does the dialed number lead?
3. **Screening and routing**: is this caller allowed to reach this destination? If so, the call leaves.

A permission is examined **after** the destination has been found.

<!-- section: source-classification | objectives: 5.2.1 -->
## Step 1: who is calling

| The call comes from | Class |
| --- | --- |
| A phone, a room device or the Webex App of a Webex Calling user | **User** |
| A cloud PSTN (Cisco PSTN or Cloud Connected PSTN) | **External** |
| A trunk (the link to a Local Gateway) | **Premises** or **External**, according to the caller's number |

A trunk can carry both the calls of the old telephone system and those of the public network. Webex Calling separates them with the number of the caller. If this number is in a **route list** that uses the trunk, the caller is treated as a **User** (see step 2). Otherwise, the call is **Premises** if one of these conditions is true:

- the caller's number matches a pattern of a dial plan that uses this trunk, directly or through a route group;
- the caller's number is a short extension, and the location of the trunk sends its unknown extensions to this trunk;
- the policy for unknown numbers is set to **Legacy Behavior**, which Cisco doesn't recommend: every call from the trunk then becomes Premises, even one from the public network.

If none is true, the call is **External**. For a forwarded call, the number in the `Diversion` header is compared before the one in `From`.

<!-- section: route-selection | objectives: 5.2.1 -->
## Step 2: where the number leads

Webex Calling tests the dialed number in a fixed order and stops at the first type of destination that matches.

| Order | Test | If it matches |
| --- | --- | --- |
| 1 | **Emergency number** of the country of the caller's location | Emergency call, at once |
| 2 | **Translation pattern** (location first, then organization) | The number is replaced, and the search starts again from the top |
| 3 | **Outbound dial digit** of the location at the start of the number | The digit is removed once, and the search starts again from the top |
| 4 | **Feature access code**, such as a star code | The feature is executed. A translation pattern can therefore keep the codes of an old system |
| 5 | **Extension**, then location prefix plus extension, then telephone number, **in Webex Calling** | The user or the service rings |
| 6 | **Virtual extension** (a short number that represents an outside number) | The call goes to the outside number |
| 7 | **Dial plan** pattern | The call goes to a trunk or a route group, to the premises |
| 8 | **National numbering plan** of the caller's country | Valid number: PSTN call. See below |
| 9 | **Unknown number** | Unknown extension routing, or the call is blocked |

Two more tests exist: the **route list**, between 5 and 6, and ranges of virtual extensions, after the dial plans. A route list contains public numbers of a location that are used on the premises, by a Dedicated Instance (Unified CM hosted by Cisco) or by the company's own telephone system. It sends their calls to a route group.

The **outbound dial digit** is the digit, often 9, that users dial before an outside number by habit. The **location prefix** makes an extension unique in the company: chapter 52 builds it.

A number dialed with the national prefix, such as `14085550123` in the United States, is already compared with the users' telephone numbers in line 5.

**The national plan can restart the search.** Users rarely dial a number in the international format, `+` followed by the country code (the +E.164 format). When the national plan recognizes a number, it converts it to +E.164. If this conversion changes the number, Webex Calling starts again from the top with the new form. If nothing matches in the second pass, the call goes to the PSTN.

> **Exam trap.** The **internal** destinations are tested before the public network. A user who dials the full public number of a colleague in Webex Calling reaches this colleague in the cloud (line 5). The call doesn't leave through the PSTN, and doesn't need a dial plan.

> **Exam trap.** Emergency numbers are tested **before** translation patterns, so no pattern can divert them. With the outbound dial digit 9, `911` and `9911` are both emergency calls. Without it, `9911` is an unknown number.

<!-- section: worked-case | objectives: 5.2.1 -->
## A complete case

A company has moved its San Jose office to Webex Calling. Its New York office still uses Unified CM.

```text
Caller               user in San Jose, extension 4120
Location             San Jose, United States, prefix 8140
Outbound dial digit  9
PSTN of location     Cloud Connected PSTN
Extension length     4 digits
Translation pattern  0 -> 4100        (location San Jose)
Dial plan NY-CUCM    +121255501XX and 8121XXXX -> route group RG-NY
```

| The user dials | What happens | Result |
| --- | --- | --- |
| `4155` | Extension of a San Jose user (line 5) | The colleague rings |
| `0` | Translated to `4100`, new search, extension found | The reception rings |
| `81214033` | No extension with this prefix in Webex Calling. Dial plan pattern `8121XXXX` matches | Route group RG-NY, to Unified CM |
| `912125550147` | See the trace below | Route group RG-NY, to Unified CM |
| `914155550120` | Same path, but no pattern matches in the last pass | PSTN of San Jose |
| `911` | Emergency number (line 1) | Emergency call |

The fourth line, step by step:

```text
Pass 1  912125550147   no emergency, no translation
                       starts with 9: digit removed, start again
Pass 2  12125550147    no feature code, extension or user number
                       dial plan: no match (the pattern begins with +)
                       national plan: valid, becomes +12125550147, start again
Pass 3  +12125550147   dial plan: +121255501XX matches
                       route group RG-NY
```

The user dialed it as an outside call, but it stays inside the company. Without the pattern `+121255501XX`, it would leave through the PSTN of San Jose.

> **Exam trap.** The PSTN of a call depends on **one** thing: the location of the caller. The dialed number has no influence. A destination that must take another way needs a **dial plan**, not a second PSTN choice.

<!-- section: unknown-numbers | objectives: 5.2.1 -->
## When nothing matches

A number that is neither internal, nor in a dial plan, nor valid in the national plan is **unknown**. In general, it is an extension that exists only in the old telephone system.

| Setting | Effect on an unknown number |
| --- | --- |
| Location: **unknown extensions sent to the premises** as internal calls | A number of 2 digits up to the maximum length configured goes to the chosen trunk or route group |
| Organization: **Standard Behavior** (default, recommended) | Any other unknown number is blocked |
| Organization: **Legacy Behavior** (not recommended) | If the location uses premises-based PSTN, the unknown number is sent there as a PSTN call. Its type isn't known, so the permissions by call type can't be applied |

<!-- section: screening | objectives: 5.2.1 -->
## Step 3: is the call allowed?

Webex Calling now compares the class of the caller with the destination.

| From | To a Webex Calling user | To the premises, by a dial plan | To the PSTN |
| --- | --- | --- | --- |
| **User** | Allowed | Allowed | Allowed |
| **Premises** | Allowed, by number or extension | Allowed: Webex Calling connects two telephone systems | **Rejected** |
| **External** | Allowed by telephone number, **rejected by extension** | **Rejected** | **Rejected** |

Webex Calling isn't a transit network to the PSTN. A phone on Unified CM leaves through the PSTN access of Unified CM. The exception is **PSTN trunking**: if the phone's number is in a route list, it uses the PSTN of the route list's location, a Cloud Connected PSTN or a Local Gateway.

The **outgoing call permissions** come last. A call to an extension or through a dial plan has the type *Internal*. A PSTN call receives its type (national, international, and so on) from the national plan. Chapter 54 explains the settings.

**A frequent fault.** Phones on Unified CM reach Webex Calling users by their full number, but not by their extension: the calls are rejected. The numbers of these phones are missing from the dial plan of the trunk. Webex Calling takes the calls for **External**, and an external caller can't dial an extension: the SIP response is `604`. Add these numbers to the dial plan, and make sure that Unified CM sends the caller's number in the same format.

> **Exam tip.** **Verify Call Routing**, in Control Hub, simulates a call. Choose a source (a user, a workspace, a virtual line or a trunk) and a number: the tool shows the route, the translation patterns and the permissions applied.

<!-- section: key-points -->
## Key points

- The Webex Suite: Calling, Meetings, Messaging, Webinars, Slido and Events, in the Webex App and Control Hub. Vidcast is for recorded messages.
- Call on Webex reaches Webex App accounts without a number; a dial pad needs a calling service.
- Three steps: classify the source, select the route, screen.
- Order: emergency, translation patterns, outbound dial digit, feature codes, internal numbers, virtual extensions, dial plans, national plan, unknown numbers.
- A number changed by a translation, by the removal of the dial digit or by the national plan starts the search again.
- The caller's location decides the PSTN. A dial plan match goes to the premises instead.
- Without a route list, premises callers can't use Webex Calling to reach the PSTN. External callers can't dial extensions.
