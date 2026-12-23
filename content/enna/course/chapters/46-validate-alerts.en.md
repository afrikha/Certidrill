An alert rule that was never tested is a hope. It can be silent during an outage, wake up the team for nothing, or trigger correctly and send its message to nobody. Validation checks the whole chain: the data, the conditions, the alert, the notification and the return to normal. This chapter gives a procedure and the usual errors. Chapters 41 to 44 explain the conditions, and chapter 15 the integrations.

<!-- section: chain | objectives: 4.4.1 -->
## What must be validated

ThousandEyes [separates three things](https://docs.thousandeyes.com/product-documentation/alerts) that are easily confused:

| Term | Meaning | Where to see it |
|---|---|---|
| Anomaly | One result that meets the location condition, in one round | Test view |
| Alert | State that becomes active when the global condition is met | **Active Alerts**, then **Alerts History** |
| Notification | Message sent when the state of the alert changes | Mailbox, chat, ITSM tool |

So an alert problem is always in one link of a chain:

| Link | Validation question |
|---|---|
| 1. Data | Does the test produce the metric used by the rule, from the right agents? |
| 2. Assignment | Is the rule assigned to the test, and are alerts enabled on it? |
| 3. Location condition | Does a bad result meet the metric, operator and threshold? |
| 4. Global condition | Are there enough agents, for enough rounds? |
| 5. Notification | Is a recipient, webhook or integration selected on this rule? |
| 6. Reception | Does the other system accept the message and create the ticket? |
| 7. Clearing | Does the alert end, and does the other system know it? |

> **Exam trap.** "I see errors in the test view, but no alert" isn't a malfunction in itself. The anomalies exist, but the global condition isn't met yet: too few agents or too few rounds.

<!-- section: check-configuration | objectives: 4.4.1 -->
## Step 1: check the configuration

| Check | Frequent error |
|---|---|
| Rule assigned to the test, **Alerts** enabled on the test | Rule created and never assigned |
| Type of alert | Rule for HTTP server while the metric is a network metric |
| Direction, for an agent-to-agent test | Only source to target, while the loss is on the return |
| Agents: **All agents**, **All agents except**, **Specific agents** | A new branch isn't in the list of specific agents |
| All conditions or any condition | "All" with two metrics that never fail together |
| Severity | A new rule starts with Info, a [default rule](https://docs.thousandeyes.com/product-documentation/alerts/default-alert-rules) with Minor |
| Notifications | Recipients configured on another rule |

Default rules are added automatically to new tests of the matching type. If you clear the **Default** option of a rule, new tests don't receive it, but the existing tests keep it. Look for duplicates: a custom rule and a default rule on one test are evaluated independently and can both trigger.

**Agents behind a proxy.** They collect no loss, latency or jitter. They can neither trigger nor clear an alert based on these metrics. Separate their tests and rules from those of the other agents. To end an alert blocked in this way, unassign the rule from the test and wait for a round.

<!-- section: replay-data | objectives: 4.4.1 -->
## Step 2: replay real data on paper

Before any live test, apply the rule to rounds already recorded. Rule: loss of 10 % or more, 2 agents, 2 of 3 rounds.

| Agent | Round 1 | Round 2 | Round 3 |
|---|---|---|---|
| Branch-A | **12 %** | 0 % | 0 % |
| Branch-B | 0 % | **14 %** | 3 % |
| Branch-C | **15 %** | **11 %** | 0 % |

| Version of the rule | Result |
|---|---|
| **any of** 2 agents, 2 of 3 rounds | Alert: A and C in round 1, B and C in round 2 |
| **the same** 2 agents, 2 of 3 rounds | No alert: only C fails twice |
| **the same** 1 agent, 2 of 3 rounds | Alert: C in rounds 1 and 2 |

With "any of", the details of a new alert list only the agents that still fail when it starts. An agent that counted in an earlier round can be [missing from the list](https://docs.thousandeyes.com/product-documentation/alerts/creating-and-editing-alert-rules/global-and-location-alert-conditions).

Three other calculations avoid surprises:

- **Percentage of agents.** A fraction is [rounded up](https://docs.thousandeyes.com/product-documentation/alerts/creating-and-editing-alert-rules/global-and-location-alert-conditions). 25 % of 13 agents is 3.25, so 4 agents must fail.
- **Delay.** With a test every 5 minutes and 3 of 3 rounds, three bad rounds are needed. Don't promise detection in 5 minutes.
- **DNS server test.** In a manual rule, each DNS server is evaluated separately. Three agents failing on the first server and one on the second don't make four agents.

Offline agents are not counted, nor are Cloud Agents in the "local problem" state.

> **Exam trap.** Isolated failures at different sites satisfy "any of" and not "the same". Use "the same" to detect a persistent fault at the same sites, and "any of" to count a fault that moves.

<!-- section: force-an-alert | objectives: 4.4.1 -->
## Step 3: trigger a real alert

Waiting for an outage isn't a test. The documented method is a **temporary rule** whose condition is almost always true:

| Field | Value for the test |
|---|---|
| Condition, network test | Latency above 1 ms |
| Condition, web test | Response time above 1 ms |
| Agents | 1 of all the agents assigned to the test |
| Rounds | 1 |
| Notifications | Same recipients and integrations as the production rule |

After the next completed round, the alert must appear in **Active Alerts** and the message must arrive. Then remove the rule: it would stay active because its condition is always met.

What this test proves, and what it doesn't:

| Proved | Not proved |
|---|---|
| Alerts are enabled on the test | The production threshold is right |
| The notification leaves and arrives | The number of agents and rounds is right |
| The ticket opens with useful content | The production rule is assigned to every test |

For the right column, use the replay of step 2 and the history of step 6.

**Don't edit the production rule to test it.** A change to its conditions [clears its active alert](https://docs.thousandeyes.com/product-documentation/alerts/creating-and-editing-alert-rules), and a new one triggers later. The threshold might also never be restored. Duplicate the rule, change the copy, then delete it.

> **Exam trap.** A severity changed during an alert doesn't affect that alert. Only alerts triggered later take the new severity. To validate the severity seen by the ITSM tool, trigger a new alert.

<!-- section: notifications | objectives: 4.4.1 -->
## Step 4: validate the notification

**E-mail.** The message leaves when the alert starts. The message at the end is an option: **Send an email when the alert clears**. "We never know when it is over" is often this option.

**Custom webhook.** Its **Test** button sends a sample alert and checks the URL, the authentication and the format of the payload. The [documentation](https://docs.thousandeyes.com/product-documentation/integration-guides/custom-webhooks) says clearly that this isn't a complete verification: the best test is a real alert.

| Status of the operation | Meaning | Action |
|---|---|---|
| Pending | Never tested, or changed since the last test | Test, then save |
| Connected | The last saved test succeeded | Send a real alert |
| Failing | The last saved test failed | Read the error: URL, authentication, payload |

The platform doesn't check the endpoint regularly. **Connected** describes the last saved test, not the present state of the server.

The classic case: the test succeeds, tickets open, but they never close. The sample is a **triggered** alert. If the template uses a field that exists only for a triggered alert, the payload of a **cleared** alert can become invalid JSON. Validate both events.

With [classic webhooks](https://docs.thousandeyes.com/product-documentation/alerts/standard-notification-methods/classic-webhooks-for-alert-notifs), the payload names the event. Two messages of one alert, reduced to three fields:

```json
[
  { "eventType": "ALERT_NOTIFICATION_TRIGGER", "eventId": "8101-2783", "alert": { "alertId": 2783 } },
  { "eventType": "ALERT_NOTIFICATION_CLEAR", "eventId": "8164-2783", "alert": { "alertId": 2783 } }
]
```

`WEBHOOK_TEST` comes from the test, `ALERT_NOTIFICATION_TRIGGER` from the start and `ALERT_NOTIFICATION_CLEAR` from the end, or from a rule deleted or removed from the test during the alert. Every `eventId` is unique. The receiver must therefore use **`alertId`** to associate the end with the start.

If a custom webhook can't be delivered, ThousandEyes retries for up to two hours after the first failure, then drops the notification. If the receiver filters by source address, allow the addresses that ThousandEyes publishes for your region.

> **Exam trap.** An alert visible in **Active Alerts** with no message received: the conditions work. Look at the **Notifications** tab, the integration and the receiver, not at the threshold.

<!-- section: clearing-suppression | objectives: 4.4.1 -->
## Step 5: validate clearing and suppression

**Clearing.** The [page about clearing](https://docs.thousandeyes.com/product-documentation/alerts/alert-clearing) says that an alert remains active as long as **one** of its agents still meets the location condition, even if the rule needed three agents to start. The general page on alerts gives a shorter rule, so rely only on the certain case: when no agent meets the condition any longer, the alert clears. If an agent stops sending data, ThousandEyes clears the alert automatically after 12 hours without data, and the history shows "N/A (No Longer Valid)".

**Suppression windows.** There are [two kinds](https://docs.thousandeyes.com/product-documentation/alerts/alert-clearing/alert-suppression-windows):

| | Scheduled | Real-time |
|---|---|---|
| Created | Before the event, on **tests** | After the alert, on the **alert** |
| Applies to | Cloud and Enterprise Agent tests | Most alert sources, Endpoint and BGP included |
| Rules evaluated during the window | No | Yes, but without notification |
| Active alert | Stays active: no data can clear it before the end | Moves to the history with the label **Suppressed** |

A suppressed alert is announced as "cleared", with data showing that it was suppressed. That doesn't mean that the fault is repaired. If the alert is still active when a real-time window ends, it returns to **Active Alerts** with the same Alert ID and a new "triggered" notification.

**Case.** A test runs every 5 minutes. The rule needs 2 of 2 rounds. A scheduled window ends at 02:00, and the service is still down.

| Round | Result | Counted |
|---|---|---|
| 01:58 | Error | No, inside the window |
| 02:03 | Error | First round |
| 02:08 | Error | Second round: the alert triggers |

The absence of an alert at 02:03 is normal. Check also the time zone, the assigned tests, and the change to or from daylight saving time: windows don't follow it, so a recurring window is shifted.

<!-- section: tune | objectives: 4.4.1 -->
## Step 6: compare with reality and adjust

Validation continues in production. After a few weeks, compare **Alerts History** with the incident tickets:

| Observation | Meaning | Adjustment |
|---|---|---|
| Alert and incident | Correct | None |
| Alert without incident | False positive | More agents or rounds, higher threshold, dynamic baseline |
| Incident without alert | Missed detection | Find the broken link of the chain |
| Alert long after the users' calls | Too slow | Fewer rounds, shorter test interval |
| Same alert opened and closed many times | Flapping | "The same" agents, more rounds, or adaptive alerting |

For an adaptive rule, there is no fixed threshold to replay. The details of a **cleared** alert explain the decision under **Why Did This Alert Trigger?**: agents with anomalies against the expected number, and probability against the threshold. The sensitivity (low, medium, high) is the setting to adjust. For manual rules on Network & App Synthetics tests, [**Alert Optimizations**](https://docs.thousandeyes.com/product-documentation/alerts/alert-optimizations) can recommend a change to adaptive alerting when alerts open and close rapidly. **Apply Changes** then changes the rule for all its tests.

Change one parameter at a time, and replay the known incidents after each change: a rule that is quieter must still detect them.

> **Exam trap.** To reduce noise, removing the notification or suppressing the alert for a week isn't a correction. The rule remains wrong. Adjust its conditions.

<!-- section: key-points -->
## Key points

- Chain: data, assignment, location condition, global condition, notification, reception, clearing.
- Anomaly without alert: read the number of agents and rounds. Alert without message: read the notification.
- Force an alert with a temporary rule: latency or response time above 1 ms, 1 agent, 1 round. Then remove it.
- A successful webhook test isn't enough. Validate a real alert, at the start **and** at the end.
- `alertId` links the two messages of one alert.
- Rounds inside a scheduled suppression window don't count.
- After a few weeks, compare the history with the incidents: false positives, missed detections, delay.
