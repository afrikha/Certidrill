An attacker with a valid password breaks no signature: the logon succeeds, the files open. User and entity behavior analytics (UEBA) looks for the difference between what an account or a machine does now and what it normally does. Topic 2.20 asks you to analyze such anomalies with SIEM data; topic 2.21 asks for the next action after a user behavior alert. Exam items show a timeline or a pair of logons with some context, and ask what it means or what to do first.

<!-- section: ueba-model | objectives: 2.20.1 -->
## How UEBA works

UEBA collects data from several sources (authentication, endpoints, network, cloud, email), extracts features such as logon hour or volume downloaded, learns what is normal, and scores deviations. An **entity** is a user, but also a host, a service account or a device.

| | Rule or signature | UEBA |
| --- | --- | --- |
| Compares with | A fixed, known pattern | The learned behavior of the entity |
| Finds | Known attack steps | Unusual use of valid access |
| Explains | "This happened" | "This is rare for this entity" |
| Needs | Correct logic and fields | History, stable identities, complete data |
| Typical error | Misses the unknown | Flags the unusual but legitimate |

Three comparisons are possible, and good analytics combine them:

- **With its own past**: this user never logged on at 3 a.m.
- **With a peer group**: nobody else in accounting opens the source code repository. The group must come from current HR or directory data: a wrong group creates false alerts and also hides real ones.
- **With the whole organization**: no account has ever used this country.

The detection list of Splunk Enterprise Security shows the idea. The same analytic, "Rare Successful VPN Login Location", exists by user, by device, by business unit and by company.

> **Exam trap.** A deviation from the user's own past that is normal for the peer group is often legitimate: a person who changed teams now does what the new team does. A deviation from **both** deserves attention first.

<!-- section: baseline-quality | objectives: 2.20.1 -->
## The baseline and its weaknesses

| Situation | Effect on the baseline | What to do |
| --- | --- | --- |
| New user, new system | No history: many alerts, or none | Accept a learning period; compare with peers |
| Role change, project, end of quarter | Legitimate shift | Check with HR data or the calendar, then let it learn |
| Service account | Very regular: any interactive logon stands out | Baseline separately from people |
| Shared or generic account | Several people mixed into one behavior | Give each person an account; the analysis is unreliable |
| One person, several names | Behavior split between accounts | Resolve identities before analysis |
| Attacker present during learning | Malicious activity becomes "normal" | Confirm with rules and hunting; rebuild the baseline after an incident |
| Slow increase of volume | The baseline follows | Add an absolute limit |
| Lost log source | False "drop in activity", gaps | Monitor data quality first: compare the number of events of each source with its usual number |

Learning takes time. Splunk states that its UEBA detections can take up to **30 days** to produce anomalies. In Microsoft Entra ID, a new user is in a learning mode of at least **five days** for the unfamiliar sign-in detection, and can return to it after long inactivity.

> **Exam tip.** "UEBA was enabled yesterday and shows nothing" is expected, not proof of a clean network. Keep the rule-based detections running.

<!-- section: risk-timeline | objectives: 2.20.1 -->
## Reading a risk timeline

Single anomalies are weak. UEBA adds them up for each entity in a **risk score**. In Splunk Enterprise Security, each anomaly is an intermediate finding with an entity, an entity type, a risk score and a risk message; the entity risk score covers the last seven days on a scale from 0 to 100. It considers how many different detections and ATT&CK tactics are involved, and gives more weight to detections that are rare for this entity.

```text
_time (UTC)          entity     risk_score  source                                              risk_message
2026-12-14 22:51:07  c.lambert          25  UEBA - Rare Successful VPN Login Location by User   First VPN logon from this country
2026-12-14 23:04:40  c.lambert          15  UEBA - Unusual Login Hour Of The Day                Usual hours 07:00-18:00
2026-12-14 23:22:18  c.lambert          40  UEBA - Unusual Volume of Cloud File Downloads       1,940 files, usual daily maximum 60
2026-12-14 23:47:55  c.lambert          30  UEBA - Anomalous usage of Archive Tools             First use on this device
```

- **What it shows**: four **different** anomalies in one hour, in an order that makes sense: access, collection, preparation. This is much stronger than four logons at unusual hours.
- **What it doesn't prove**: who is behind the account. The timeline fits a stolen password and also an employee who copies files before leaving. It doesn't show that data has left either: no transfer appears.
- **Next**: look at the logon (MFA, device, address), the type of files, outgoing traffic after 23:47, and the business context: is this person traveling, on leave, or leaving the company?

Read the parts, not only the total. A score of 80 made of one noisy detection repeated is less worrying than 60 made of four detections from different sources.

> **Exam trap.** A risk score sets the **priority** of the investigation. It is not a probability of guilt, and a score alone justifies neither a dismissal nor the shutdown of a server.

<!-- section: impossible-travel | objectives: 2.20.1, 2.21.1 -->
## Impossible travel and its innocent explanations

An impossible travel alert compares two activities of one user from distant places, closer in time than the journey allows. Convert the times to UTC before you compute the speed. The alert may mean that a second person uses the same credentials.

```text
_time (UTC)           user      app      action    src             Country       device
2026-12-15 07:58:20   a.keita   sso      success   192.0.2.25      France        LT-4471 (managed)
2026-12-15 08:36:02   a.keita   sso      success   203.0.113.80    Singapore     LT-4471 (managed)
2026-12-15 09:12:47   r.osman   sso      success   192.0.2.25      France        LT-2210 (managed)
2026-12-15 09:40:31   r.osman   webmail  success   198.51.100.71   Brazil        unknown
```

The SIEM added the country from the source address and the device from the inventory. Both pairs are impossible as journeys. The context separates them:

| Check | a.keita | r.osman |
| --- | --- | --- |
| Device | Same managed laptop | Unknown device for the second logon |
| Address | 203.0.113.80 belongs to the company's own VPN exit in Singapore | Belongs to an unknown hosting provider |
| Application | Same as usual | Webmail, never used before |
| Conclusion | Benign: the VPN moved the address, not the person | Probable account compromise |

Location comes from the **source address**, not from the person. VPNs, cloud proxies, mobile operators and wrong geolocation data all move an address. The lasting repair for the first case is to declare the company's VPN ranges as known locations, not to switch off the detection.

> **Exam trap.** "The user has a VPN" does not close the case. Confirm that the address belongs to a **sanctioned** VPN. An unknown commercial or anonymous VPN is a sign of risk, because attackers use them to choose their apparent country. A **non-interactive** sign-in with unfamiliar properties also deserves more attention: it can be the replay of a stolen token.

<!-- section: next-action | objectives: 2.21.1 -->
## Choosing the next action

Ask three questions in this order: **is the activity explained**, **is access still possible**, **what is the impact if I wait?**

| Alert and context | Next action |
| --- | --- |
| One unusual logon hour, usual device, MFA passed, no other anomaly | Verify the context, record, keep watching |
| Impossible travel through the company's VPN | Confirm as safe, add the range to known locations |
| Impossible travel, unknown device, successful logon | Contain the account, then investigate |
| User refuses an MFA request they did not start | Treat the password as known to an attacker: reset it, review the sign-ins |
| Password spray, all attempts failed | Block or limit the source, check for any success; no mass reset |
| Password spray, one sign-in interrupted at the MFA step | The password was correct: reset **that** password first, even if no sign-in succeeded |
| Password spray with one success | Contain **that** account first, then look for similar sign-ins on others |
| Service account logs on interactively to a workstation | High priority: find the source host, call the owner before disabling it, because services may stop |
| Any use of an emergency administrator account | High priority: call its holders now |
| Account created, used and deleted within hours | Contain the account that created it, review its actions |
| New mailbox rule sends all mail to an external address | Contain the account, record and remove the rule, review what was sent |
| Mass download by a person who has resigned | Preserve evidence, involve HR and legal, restrict access as they agree |
| Host entity with a sudden peak of outgoing traffic | Investigate the host, not only the user; isolate it if exfiltration is probable |

**Contact the user** to verify, but through another channel: Microsoft's guidance notes that email or chat may be compromised. Call a number from the directory and ask open questions ("Where did you sign in from this morning?"). "Was it you?" gets a quick yes.

> **Exam tip.** The answer changes with **one** detail: known or unknown device, sanctioned VPN, failed or successful attempts, ordinary or privileged account. Find it before reading the options.

<!-- section: contain-account | objectives: 2.21.1 -->
## Containing a compromised account

Changing the password alone generally leaves the attacker connected if a session already exists. Some products also end the sessions, as the "Reset password" action of Microsoft Entra ID Protection does: check the product, then the log. A complete containment covers each way back:

1. **Block new sign-ins**: disable the account.
2. **Revoke sessions and refresh tokens.**
3. **Reset the password.** With Active Directory, Microsoft advises resetting it twice when the account may be compromised.
4. **Remove what the attacker added**: MFA methods, application consents, mailbox rules, registered devices.
5. **Look for spread**: other accounts from the same address, access to sensitive systems, new accounts.
6. **Restore access** after verifying the person's identity, then monitor closely.

If the attacker added an application, disable it in the directory rather than delete it, so that a new consent can't bring it back. A **delegated** permission gives an application the reach of its user. An **application** permission covers all the data of the permission, for example every mailbox, and doesn't depend on the user's password or sessions.

In a hybrid environment, start with the on-premises directory that feeds the cloud, so that synchronization does not undo the change.

Revocation is not immediate everywhere. In Microsoft Entra ID, access tokens last one hour by default, and an application with its own session cookie can keep the user connected until that session ends. For a sensitive application, close the session **in the application** too.

> **Exam trap.** "The password was reset at 10:00, yet the attacker read mail at 10:20." The cause is a session or token that is still valid, not a second stolen password. The missing step is revocation.

<!-- section: insider-feedback | objectives: 2.21.1 -->
## Suspected insiders, and feedback to the model

If the account is probably **stolen**, the user is a victim and helps you. If the person is probably **acting on purpose**, the procedure changes:

- Do not question or warn the person: it may lead to destroyed evidence.
- Involve **human resources and legal counsel**. SP 800-61 Rev. 3 asks to notify HR when malicious insider activity has occurred, and CISA's insider threat guide describes a team from several departments.
- Share on a strict need-to-know basis. Behavior data about people is sensitive: collect what the case needs, under the organization's policy and the law.
- Preserve logs, mailbox and device before access is removed, unless data is leaving now: then stop the transfer first.

Close every alert with a disposition, because the model and the rules learn from it:

| Conclusion | Example | Feedback |
| --- | --- | --- |
| True positive | Stolen password | Confirm the compromise; the risk stays until remediation |
| Benign positive | Approved penetration test | Dismiss, but keep the detection: similar activity must be evaluated again |
| False positive | VPN exit read as travel | Confirm as safe; correct the known locations |

For recurring, justified noise, exclude findings for **one detection and one known cause**, such as an address or an entity, with an end date. In Splunk, excluded findings also leave the risk score, so an exclusion that is too broad makes a user invisible.

> **Exam trap.** Excluding executives because "they travel all the time" removes the detection from the accounts that attackers want most. Tune their known locations and require stronger authentication in place of an exclusion.

<!-- section: key-points -->
## Key points

- UEBA detects unusual use of valid access by comparing an entity with its own past, its peers and the organization. Unusual is not malicious.
- Baselines need time and clean data; watch new users, role changes, shared accounts, slow increases and an attacker present during learning.
- Several different anomalies in a logical order are worth more than one repeated anomaly. The score sets the priority, not the verdict.
- Impossible travel measures addresses: check device, owner of the address, application and MFA. Only a sanctioned VPN explains it away.
- Next action: explained, verify and record; unexplained with valid access, contain first; attempts that all failed, no mass reset.
- Contain an account completely: disable, revoke sessions and tokens, reset, remove additions, search for spread.
- Suspected insider: discretion, HR and legal, evidence before confrontation.
- Give feedback with a disposition, and keep exclusions narrow and temporary.
