With Unified CM, an administrator opens a trace. With Webex Calling, the call control belongs to Cisco: you see neither its servers nor its logs. You have a record of each call, a quality measured at each hop, and a tool that says how a number *would be* routed. This chapter gives a method to use them. The chapters that follow correct what you find: operating modes (32), translation and dial plans (33), trunks and permissions (34).

<!-- section: method | objectives: 3.1.1 -->
## A method in five questions

"The phone doesn't work" isn't a symptom. Ask, in this order:

1. **Which call?** Who called whom, from which device, at what time (and in which time zone)?
2. **Which phase fails?** The device isn't registered, the call doesn't leave, it is refused, it goes to the wrong person, it has no sound, or the sound is bad.
3. **Who is concerned?** One user, one location, everybody? One direction only? One type of destination?
4. **What changed?** Read the audit log of the administrators.
5. **Which tool shows this phase?** Then change one thing, and test again.

The phase decides the tool:

| Phase | Tool | What it can't tell |
| --- | --- | --- |
| Device doesn't register | State of the device in Control Hub, then the network (chapter 23) | Anything about calls |
| Call not yet made, or doubt about the routing | **Verify Call Routing** | Whether the phone rings, whether the sound is good |
| Call refused, failed or gone elsewhere | **Troubleshooting** view: status, reason, segments | Why an administrator chose this setting |
| No sound or bad sound | **Hop details** of the same view | The cause inside the user's network |
| "It happens often" | **Analytics**, **Detailed Call History** report | The detail of one packet |
| App or phone behaves strangely | Logs of the client, or problem report | The other side of the call |

> **Exam trap.** Several tools could help. Choose the one that shows the **phase that failed**. Verify Call Routing is useless for a choppy call.

<!-- section: search | objectives: 3.1.1 -->
## Find the call

The **Troubleshooting** view of Control Hub keeps 21 days of calls, according to Cisco's page. A full, read-only or support administrator can open it (chapter 22). Search by:

- email address, phone number or MAC address;
- **Call ID** or **Correlation ID**, when you have them from a report.

Three details to know:

- A Webex Calling call appears only **after it ends**. During the call, an empty list is normal.
- A number that you paste must have its country code, such as `+1`.
- The filters don't work on a search by number or by Correlation ID.

Meetings, Webex Calling and *Call on Webex* have separate tabs.

For an older call, or for a period, use the **Detailed Call History** report. Its times are in **UTC**; the view shows the time zone that you choose. In winter, 09:05 in Lyon is 08:05 in the report.

<!-- section: segments | objectives: 3.1.1 -->
## Segments, legs and one Correlation ID

Each direct connection between two participants is a **call segment**. A caller who reaches an auto attendant, then Bruno, creates two segments: caller to auto attendant, auto attendant to Bruno.

A segment normally has two records, one for each side:

| Record | Meaning |
| --- | --- |
| `ORIGINATING` | The side that makes the call |
| `TERMINATING` | The side that receives it |

A call that comes from the PSTN has only the `TERMINATING` record: the external caller isn't a Webex Calling user.

The **Correlation ID** ties the records of one call together. Here is a call from Ana to Bruno, with some columns of the report:

```text
Correlation ID 9d52-77aa (shortened)
Rec Direction    User   Dialed digits Called number Related reason Redirecting number
1   ORIGINATING  Ana    2145          +15550145     -              -
2   TERMINATING  Bruno  -             +15550145     Deflection     -
3   ORIGINATING  Bruno  2162          +15550162     Deflection     +15550145
4   TERMINATING  Chloe  -             +15550162     -              +15550145
```

Ana dials the extension 2145. Bruno answers, then sends the call to Chloe: `Deflection` on record 2, a new call dialed by Bruno on record 3. The **Redirecting number**, Bruno's, says who sent the call to Chloe. It is a blind transfer, not a fault.

Useful columns:

| Column | Question that it answers |
| --- | --- |
| **Dialed digits** | What did the user really dial, *before* the translations? Only on the originating side |
| **Called number** | Which number was called in the end, after translations? |
| **User type** | Which object handled the call: `User`, `HuntGroup`, `AutomatedAttendantVideo`, `LocalGateway`... |
| **Answer indicator** | Was the call answered? `Yes`, `No`, or `Yes-PostRedirection`: answered at the place where it was redirected, such as a voicemail |
| **Related reason**, **Redirect reason** | Why did the call change direction: `CallForwardAlways`, `CallForwardBusy`, `CallQueue`, `TimeOfDay`...? |
| **Inbound trunk**, **Outbound trunk**, **Route group** | Did the call use the premises, and by which way? |

> **Exam trap.** "The calls to reception arrive on a mobile phone at night." Read the related reason before you suspect the trunk. A forwarding or a schedule leaves its name in the record (chapter 32).

When a queue or a hunt group offers a call to several agents at once, the records of the agents who didn't take it show `Yes` in the column **Answered Elsewhere**. These aren't missed calls.

A parked call is the exception: its retrieval has *another* Correlation ID, with the related reason `CallParkRetrieve`. The **Call summary**, the timeline above the hops, puts these related pieces together.

<!-- section: outcome | objectives: 3.1.1 -->
## Refusal or failure?

Point at the status of a call to read its reason.

| Status | Examples of reasons | What it suggests |
| --- | --- | --- |
| **Success** | `Normal`, `UserBusy`, `NoAnswer` | The service did its job |
| **Refusal** | `CallRejected`, `UnassignedNumber`, `AdminCallBlock`, `UserCallBlock`, `LocalGatewayLoop`, `TemporarilyUnavailable` | Somebody or a rule said no, or nobody could answer |
| **Failure** | `NoRouteToDestination`, `DestinationOutOfOrder`, `SIP503`, `Internal` | The call couldn't be delivered |

Some reasons lead directly to an action:

| Reason | Look at |
| --- | --- |
| `AdminCallBlock`, `UserCallBlock` | The block list of the **organization**, or of the **user** |
| `UnassignedNumber` | The number dialed, then the assignment of the numbers |
| `CallRejected` | Permissions, call intercept, rejection of anonymous calls or selective rejection |
| `NoRouteToDestination` | Dial plans, trunk or route group of the destination |
| `DestinationOutOfOrder`, `SIP503` | The state of the destination: gateway, trunk, provider |
| `LocalGatewayLoop` | A number that the premises sends back to Webex Calling (chapter 33) |
| `MaxConcurrentTerminatingAlertingRequestsExceeded` | Too many simultaneous unanswered calls to a Local Gateway, with the same calling and called numbers |

> **Exam trap.** A busy line and an unanswered call are **Success**. A report "without failures" doesn't prove that customers were answered. Look at the `NoAnswer` reasons.

<!-- section: hops | objectives: 3.1.1 -->
## Quality: the person or the hop?

Open one segment, and the **hop details** show the way of the voice. Two measurements exist:

- The **end-to-end experience**, measured by the *endpoint* at the end of the call. Good below 5% of loss, 400 ms of round trip and 150 ms of jitter.
- The **quality of a hop**, measured by the *media relay* in the Webex Calling cloud. Good below 2.5%, 200 ms and 75 ms.

In a list, **Overall quality** is poor if either person had a bad experience, and **Personal quality** concerns only one side. "Overall poor, personal good" means: it was the other one.

```text
Segment   Ana (Webex App, Wi-Fi, site Lyon)  ->  Bruno (desk phone, Ethernet, Porto)
Path      no optimization, media through Webex Calling

Hop Ana -> cloud      sent by Ana, received by cloud    loss 6.1%  jitter 88 ms   poor
Hop cloud -> Ana      received by Ana                   loss 0.1%  jitter  6 ms   good
Hop Bruno -> cloud    sent by Bruno, received by cloud  loss 0.0%  jitter  4 ms   good
Hop cloud -> Bruno    received by Bruno                 loss 6.1%  jitter 90 ms   poor
```

Who complains? **Bruno**, who receives a stream with holes. Who has the problem? **Ana**: the packets were already missing when they arrived in the cloud. Test Ana's connection with a cable instead of Wi-Fi. Replacing Bruno's phone would change nothing.

The rule: **follow the stream from the sender, and stop at the first place where it is bad**.

| Observation | Place to investigate |
| --- | --- |
| Bad from A to the cloud | A's device, Wi-Fi or upload |
| Good in the cloud, bad on arrival at B | B's download or local network |
| All the users of one location | The internet link of the site |
| Only the calls to the PSTN | The provider or the local gateway, or the mobile network of the other person |
| Media directly between the two sites (ICE) | The network between these sites: the cloud doesn't carry this voice |

Check the **Path Optimization** field before you accuse the internet link.

Three limits of these measurements:

- Behind a **Local Gateway**, the figures of the person who receives the voice aren't sent to Webex: the record can't show what this person heard.
- The minute-by-minute view, which finds the bad moment of a long call, exists only for the Webex App and RoomOS devices.
- The access point (BSSID) or the switch port of a user appears only if the organization turned on **Allow Cisco to collect network details**. Then compare the bad calls: one common access point is a good suspect.

<!-- section: no-media | objectives: 3.1.1 -->
## No sound: who must act?

When a hop has no media, an **insight** at the top of the page names the direction, and tells who must act.

| Insight | Who acts |
| --- | --- |
| Webex isn't receiving media from the sender, the receiver, or either of them | You: firewall and network of this user (chapter 23) |
| Webex isn't receiving media from the **Local Gateway** | You: gateway, its NAT and its firewall (chapters 14 and 15) |
| Webex isn't sending media to the receiver | Cisco: open a case |
| Webex isn't receiving media from the **Cloud PSTN** | Cisco: open a case |

When the path optimization fails, the insight gives a reason: no access to the STUN server (a port), no connection between the two networks, or simply a default path that was as good as the others. In the last case, there is nothing to correct. The voice then goes through the cloud.

> **Exam trap.** No quality figure isn't bad quality. Some devices, such as analog phones, report no metrics. And for a call that nobody answered, there is no media to measure.

<!-- section: verify | objectives: 3.1.1 -->
## Before the call: Verify Call Routing

**Verify Call Routing** simulates a call. You choose the source (a user, a workspace, a virtual line or a **trunk**) and a number or an address. The result shows the translation patterns applied, the kind of destination, the route and the outgoing permissions. No phone rings.

```text
Verify Call Routing
Source          ana.lopez@example.com   (location Lyon)
Dialed          8801
Translation     Lyon-Support  8801 -> +15550180
Destination     PSTN, through route group RG-Lyon
Permissions     blocked by outgoing permission, type International
```

The route exists, but the permission stops the call.

Two habits make it reliable:

- **Choose the real source.** Location, permissions and translations depend on the caller. A test with your own account proves nothing for Ana. For a call from the premises, the source is the *trunk*.
- **Enter what the user dials.**

| | **Test Pattern**, in a translation pattern | **Verify Call Routing** |
| --- | --- | --- |
| Tests | One pattern, one match | All the steps of the routing |
| Answers | "Does my pattern change the number as expected?" | "Where does this call go, and is it allowed?" |

> **Exam trap.** Verify Call Routing says that the route is good, and the calls fail. The tool reads the configuration; it doesn't call through the gateway or the provider. Continue with the status of a real call and the state of the trunk.

<!-- section: trends-logs | objectives: 3.1.1 -->
## Trends, logs and the support case

**One call or a trend?** The Troubleshooting view explains one call. **Analytics** groups the calls by location, codec, type of device or address, and shows whether Porto is worse than Lyon. Start with the trend if nobody can name a precise call.

**The logs of the client:**

- **Webex App**: the user opens the help menu and reports an issue, with **Calling** as product area. The logs leave with the report. The user receives a **Feedback ID**: ask for it.
- **Desk phone**: from Control Hub, **Report Problem** starts the collection of a problem report, without anybody in front of the phone. The phone must be registered at this moment. A DECT base station registers its line only when a handset is connected to it.

**What to give to Cisco support:** the Correlation ID or the Call ID, the date with its time zone, the two numbers, the direction of the fault, the reason shown, the Feedback ID, and what you have already excluded.

<!-- section: key-points -->
## Key points

- Find the phase first: registration, routing, refusal, media, quality. The phase chooses the tool.
- One segment, two records; from the PSTN, one record.
- **Dialed digits** come before the translation. **Related reason** and **Redirecting number** explain a detour.
- Busy and unanswered calls: Success.
- Follow the stream from its sender: the first bad hop is the guilty one, and the victim is at the other end.
- Missing media from the Local Gateway is yours; missing media from the Cloud PSTN is Cisco's.
- Verify Call Routing tests the configuration from a given source, without a call.
