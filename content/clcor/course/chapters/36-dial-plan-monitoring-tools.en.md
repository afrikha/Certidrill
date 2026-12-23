On ward 3, a nurse dials an outside number and hears a fast busy tone. The next phone reaches the same number. Nothing is broken in the network: an object of the dial plan is missing, wrong or in the wrong list. This chapter covers objective 3.4.1 for Cisco Unified Communications Manager (Unified CM) 15, on premises. The rules of digit analysis are in chapters 31 to 34; here you learn which tool gives the evidence, and how to read it.

<!-- section: which-tool | objectives: 3.4.1 -->
## Which tool answers which question

An outside call has two parts. First Unified CM **decides** where to send it. Then it **sends** it, and another system answers. Each tool sees one part better than the other.

| Tool | What it gives you | Real call needed? |
| --- | --- | --- |
| **Route Plan Report** | The list of patterns, directory numbers, partitions and route details; it can be exported to a CSV file. It also finds, and can delete, the directory numbers left without a device | No |
| **Dialed Number Analyzer** (DNA) | The decision of digit analysis for a caller and a number: patterns matched, new numbers, chosen trunk or gateway | No |
| **RTMT**, Session Trace | What happened to calls already made: numbers, devices, cause of the end, SIP messages | Yes |
| **RTMT**, device search and counters | Registration of phones and gateways, activity of trunks, alerts | No, but it shows the present state |
| **Call traces** | Every step of digit analysis, digit by digit | Yes |

RTMT is the **Real-Time Monitoring Tool**, a program that the administrator installs on a computer.

Start with this question: did the call **leave** Unified CM?

- No, or you don't know: DNA first. It places no call and disturbs nobody.
- Yes, but it failed later: Session Trace.
- DNA says that the call is routed, and the user still hears a fast busy tone: Session Trace too.

> **Exam trap.** DNA doesn't prove that a call works. It proves what Unified CM **would decide**. The provider can still refuse the number, and DNA can't know it.

<!-- section: dna | objectives: 3.4.1 -->
## Dialed Number Analyzer

DNA is installed with Unified CM as a feature service. Before the first use, activate two services in Cisco Unified Serviceability: **Cisco Dialed Number Analyzer** and **Cisco Dialed Number Analyzer Server**. In a cluster, Cisco recommends one node only, the one that processes the fewest calls. DNA synchronizes with the database by default. If somebody disabled this, enable it again, then stop and start the service. The tool has its own web address on this node: `https://ucm1.example.com/dna`.

Use it to test a dial plan before it goes into service, or to find an error afterwards. Choose the entry point that looks like the real call:

| Entry point | You give | Use it for |
| --- | --- | --- |
| **Analyzer** | The digits, a calling search space (CSS) and, if you want, a time | A question on a CSS, before any phone uses it; a rule that depends on the hour |
| **Phones** | A phone, its line if it has several, the digits | A complaint from one user. The CSS of the line and of the device are applied for you |
| **Gateways** | A gateway and the digits that it receives | An incoming call that doesn't reach its destination |
| **Trunks** | A trunk and the digits that it receives | The same, on a trunk: it shows the incoming CSS and the significant digits |
| **Multiple Analyzer** | A CSV file with many numbers, made from the DNA template | A regression test after a change |

**Significant digits** are the last digits that a gateway or trunk keeps from the number received. If the provider sends 12125550123 and the trunk keeps four digits, digit analysis receives 0123.

**A wrong test.** You test a user's number in **Analyzer** with the CSS of the line. The result differs from the real call, because the phone also has a device CSS, and you left it out. **Phones** takes both.

> **Exam trap.** An incoming call uses the CSS of the **gateway or trunk**, not the CSS of the phone that should ring. Test it with **Gateways** or **Trunks**.

<!-- section: read-the-result | objectives: 3.4.1 -->
## Reading a result

The result has a summary and a call flow. The summary shows the calling number, the digits dialed and the decision. `RouteThisPattern` means that the call is routed. The call flow shows, in order, each pattern matched, the called number after each change, and the gateway or trunk at the end.

Here is the dial plan of the hospital:

```text
Pattern                  Partition    Type                 Result
21XX                     PT_Internal  Directory numbers    Phones
9.1[2-9]XX[2-9]XXXXXX    PT_US_Dial   Translation pattern  Discard PreDot, prefix +,
                                                           then search with CSS_Second
\+1[2-9]XX[2-9]XXXXXX    PT_US_Out    Route pattern        Route list RL_PSTN

CSS_Office   = PT_Internal, PT_US_Dial          (line CSS of the offices)
CSS_Ward     = PT_Internal                      (line CSS of the wards)
CSS_Second   = PT_Internal                      (CSS of the translation pattern)
The phones have no device CSS.
```

A user of the offices dials 912125550123 and hears a fast busy tone. In DNA, the **Phones** entry shows this:

| Step | Pattern | Called number after the step |
| --- | --- | --- |
| 1 | `9.1[2-9]XX[2-9]XXXXXX` matched in `PT_US_Dial` | +12125550123 |
| 2 | Nothing matched | |

Step 1 worked, so the line CSS is right. The second search used `CSS_Second`, which doesn't contain `PT_US_Out`. The correction is to add `PT_US_Out` to `CSS_Second`. Adding it to `CSS_Office` would change nothing: the second search doesn't use the CSS of the line.

A nurse then dials the same number from a ward. DNA shows no match at step 1: `CSS_Ward` doesn't contain `PT_US_Dial`. Same tone, another cause, and perhaps no error at all: the wards may have no right to call outside. Ask before you change it.

Read the last line that worked, then look at what follows:

| What DNA shows | Where to look |
| --- | --- |
| No pattern at the first step | CSS of the caller, partition of the pattern, missing pattern |
| A translation pattern, then nothing | CSS of the translation pattern, the changed number, the next pattern |
| The wrong route pattern | A closer match in another partition; two equal patterns and the order of the CSS |
| The right pattern, a wrong called number | Discard digits, prefix, mask |
| The right trunk and number | Nothing to correct in the decision: continue with RTMT |
| A good result now, a failure in the evening | Test again with the hour of the complaint: a partition can have a time schedule |

> **Exam trap.** DNA can be wrong on the **calling** number. Cisco documents that DNA uses the number already transformed to choose a calling party transformation, and calls this wrong behavior. Check the calling number with a real call.

<!-- section: session-trace | objectives: 3.4.1 -->
## Session Trace in RTMT

Session Trace searches the calls that already took place. You can search by calling number or URI, called number or URI, start time and duration, with `*` as a wildcard. A search on live data covers the whole cluster, so you needn't know which node processed the call.

Each line of the result contains:

- the start time and the names of the two devices;
- the **calling**, **original called** and **final called** numbers. The original called number is taken before any forwarding: if the final one differs, look at the forwarding first;
- the **termination cause code**, a number followed by its meaning.

Codes that help with a dial plan:

| Code | Meaning | Think of |
| --- | --- | --- |
| 1 | Number not assigned | Wrong number after the transformations, or a number that doesn't exist |
| 3 | No route to the destination | Missing route in a system on the path |
| 16, 17 | Normal end; user busy | The dial plan is fine |
| 28 | Invalid or incomplete number | Too many or too few digits sent |

Then ask for the **call flow diagram**. It draws the SIP messages between the devices like a ladder, and shows the text of each message. In the INVITE sent to the trunk, compare the number after `sip:` with the format that the provider expects.

Two settings must be active **before** the call:

- the enterprise parameter **Enable Call Trace Log**, which writes the call log;
- the SIP call processing trace, in the trace configuration of Cisco Unified Serviceability, for the text of the messages.

Limits to know: a call in progress has no cause code, and an **incomplete call**, for example a handset lifted and put back before the whole number is dialed, isn't shown. For a failed call, the device names can be missing.

<!-- section: digit-by-digit | objectives: 3.4.1 -->
## Reading digit analysis in a trace

When DNA doesn't reproduce the fault, the call trace shows the analysis after each digit. RTMT collects the files with **Trace & Log Central**: **Collect Files** takes the traces of a period on the nodes that you choose, and **Query Wizard** keeps only the files that contain a text, such as a phone number. For a rare fault, **Monitor User Event**, in Real Time Trace, watches a trace and can raise an alert when a text appears.

```text
Digit analysis: match(fqcn="2104", cn="2104", pss="PT_Internal:PT_US_Dial", dd="")
Digit analysis: potentialMatches=PotentialMatchesExist
Digit analysis: match(fqcn="2104", cn="2104", pss="PT_Internal:PT_US_Dial", dd="5")
Digit analysis: potentialMatches=NoPotentialMatchesExist
```

- `cn` is the calling number and `dd` the digits received so far.
- `pss` lists the partitions that this call may search, in order. It is the CSS **really used**, already joined.
- `PotentialMatchesExist`: a pattern is still possible, Unified CM continues.
- `NoPotentialMatchesExist`: no pattern can match any more, and the caller gets the fast busy tone.

Here, 2104 wanted to call the clinic, 5300. Everything stops at the first digit. Find `53XX` in the Route Plan Report and read its partition: it isn't in the list.

The moment of the tone is a clue too. A tone **during** dialing means that no pattern is left. After the last digit, let the interdigit timer expire (chapter 31) before you decide.

<!-- section: state-of-devices | objectives: 3.4.1 -->
## When the dial plan is right and the exit is closed

RTMT also shows the present state of the system:

| Display | What it tells you |
| --- | --- |
| Device search | Which phones, gateways and trunks are known, and their status. With **Any Status**, one device can appear several times: the latest time stamp gives the present state |
| Trunk activity, gateway activity | Calls in progress and completed on each |
| Call activity | Calls attempted, completed and in progress. Lifting a handset already counts as an attempt |
| Alert **RouteListExhausted** | Unified CM found no available route in a route list |

A **RouteListExhausted** alert means that the pattern was found and the route list was used, but no member could take the call. Look at the trunks and gateways of its route groups, not at the CSS of the user.

<!-- section: method | objectives: 3.4.1 -->
## A method, and a complete case

1. Write down the facts: who calls, which digits exactly, when, and what the caller hears.
2. Compare with a phone that works. The difference is often a CSS.
3. DNA, with the entry point that matches the call and the right hour.
4. If the decision is wrong, correct **one** object, then run DNA again.
5. If the decision is right, make a test call and open it in Session Trace.
6. After a change, test the numbers that worked before, with **Multiple Analyzer**.

**Case.** Since yesterday, no call to +1 212 numbers succeeds. Other national calls work. The Route Plan Report shows a new route pattern, the second one:

```text
Pattern                  Partition    Route list    Called party transformation
\+1[2-9]XX[2-9]XXXXXX    PT_US_Out    RL_PSTN       none
\+1.212[2-9]XXXXXX       PT_US_Out    RL_PSTN       discard PreDot
```

- **DNA**: `RouteThisPattern`, pattern `\+1.212[2-9]XXXXXX`, called number 2125550123, trunk to the provider.
- **Session Trace**: the INVITE leaves with 2125550123, the provider answers with an error, cause code 28.
- **Conclusion**: the new pattern is the closest match for 212, and it removes +1, but the provider wants the complete number. Correct the transformation, or delete the pattern. The CSS and the trunk are innocent: the other national calls use them too.

<!-- section: key-points -->
## Key points

- DNA shows the decision of digit analysis and places no call. It needs its two services.
- **Phones** joins the line CSS and the device CSS; **Gateways** and **Trunks** test incoming calls; **Analyzer** takes a CSS and a time.
- A translation pattern followed by nothing: look at the CSS of the translation pattern.
- Good result in DNA, failed call: Session Trace, then the number in the INVITE and the cause code.
- Session Trace needs the call trace log before the call, and doesn't show incomplete calls.
- In a trace, `pss` lists the partitions searched and `dd` the digits received.
- Don't trust DNA for calling party transformations.
