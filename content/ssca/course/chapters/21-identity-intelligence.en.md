An identity provider (IdP) knows its own users, factors and logins. It does not know that the same person has a second account in another IdP, no strong factor there, and has left the company according to the HR system. Topic 2.1 asks you to describe what **identity intelligence across IdPs** brings and how it works. The Cisco product is **Cisco Identity Intelligence (CII)**, included in some Duo editions and offered with Secure Access. This is a "Describe" topic: know the inputs (sources), the processing (user profile, checks, trust level) and the outputs (alerts, remediation, access decisions).

<!-- section: why-across-idps | objectives: 2.1.1 -->
## The problem: identities spread over several IdPs

An organization rarely has a single directory. After an acquisition, employees may exist in Okta and in Microsoft Entra ID; administrators have a normal and a privileged account; developers log in to GitHub; HR data is in Workday. Each console shows a part:

| Blind spot | Why one IdP cannot see it |
| --- | --- |
| Enabled account of a person who has left | The IdP has no HR data; the leaving date is in the HR information system (HRIS) |
| Account without MFA in one of the directories | The other IdP, where MFA is enforced, looks healthy |
| Impossible travel, MFA flood, then a change of factor | The signs may be spread over the logs of several systems |
| Login directly to an application, bypassing single sign-on | The IdP never receives the request |
| Service accounts and other **non-human identities** | They have no manager and no MFA, and nobody reviews them |

Identity intelligence collects these data, attaches them to one person, evaluates them continuously, and tells people or other tools what to do. Two families of use:

- **Identity posture management**: find weaknesses **before** an attack (no MFA, inactive accounts, passwords that never expire, excessive rights).
- **Identity threat detection and response (ITDR)**: find signs of an attack **under way** (MFA flood, impossible travel, compromised session) and respond.

> **Exam trap.** Identity intelligence is not an identity provider. It does not check the password or the second factor, and does not issue SAML assertions. It works **across** the IdPs already in place, whatever their vendor, and does not replace them.

<!-- section: sources | objectives: 2.1.1 -->
## Data sources and integrations

CII is multi-sourced: it connects to each source with an API integration, and some sources can also stream their events. The more sources are connected, the more accurate the result.

| Type | Examples | What it contributes |
| --- | --- | --- |
| Identity providers and directories | Duo, Microsoft Entra ID, Okta, Auth0, Google Workspace, Active Directory, PingFederate, AWS Identity Center | Users, groups, factors, sign-in events |
| HR systems | Workday, UKG, file import | Who works here |
| Business applications | GitHub, Salesforce, Snowflake | Local accounts and activity |
| Security tools | Cisco ISE, Cisco Secure Access, endpoint detection products | Network and device context, application events |
| **Shared Signals Framework (SSF)** | Any provider that publishes signals in this open standard | Security events received in near real time |

Outputs go to email, Slack, Microsoft Teams and Webex, to webhooks, to ticketing tools (Jira, ServiceNow) and to a SIEM such as Splunk.

**Permissions decide what CII may do.** With read permissions on a source, it analyzes and alerts. To act there, it needs **write** permissions. For Duo, for example, the option **Grant write resource** lets it disable a compromised user or remove a suspicious phone.

> **Exam trap.** "Identity Intelligence shows the failing user but the action to log the user out or reset MFA fails": the integration has only read permissions. The detection does not need write access; the remediation does.

<!-- section: user-profile | objectives: 2.1.1 -->
## One person, one profile

**User 360** is the page of one identity. It aggregates what each connected source knows about the same **email address**: overview, activity, networks, devices, applications, groups and failed checks.

When the accounts of a person do not share the same email, they are **linked**:

- **Suggestions**: CII proposes a link when the user name or the employee ID is identical. The administrator accepts, rejects or postpones it.
- **Manually**: from the profile of one of the accounts.

Typical cases are the normal and the administrator account of the same person, accounts in several Active Directory domains, and accounts in separate IdPs after an acquisition. The link matters in two situations: **offboarding** (all accounts must be closed, not only the first one) and **investigation** (a compromised person may hold several accounts).

<!-- section: checks | objectives: 2.1.1 -->
## Checks: posture and threat detection

A **check** is a rule that evaluates the identities. Those that match are **failing** users. Examples from the documentation:

| Check | Family | Meaning |
| --- | --- | --- |
| No MFA Configured | Posture | The account has no second factor |
| No Strong MFA Configured | Posture | All active factors are weak: SMS, voice call, email code |
| Inactive Users | Posture | Enabled account without a successful login for more than 30 days (default) |
| User in IDP but not in HRIS | Posture | The account has no person behind it in the HR system |
| Application Login Bypasses SSO | Posture | Login to the application with a local user name and password |
| MFA Flood | Threat | Many failed authentications in a short time: 5 in 2 minutes by default |
| Impossible Travel | Threat | Two logins from places too far apart for the time between them |
| Access From Dormant Account | Threat | A **priority account** logs in after a long time (30 days by default) without a successful login in any connected source |
| Admin Role Assigned to User | Threat | New privilege to verify |

A check supports only certain providers: MFA Flood, for example, reads Duo, Microsoft Entra ID and Okta.

**Tuning.** Checks have default values that you can edit, such as the inactivity time, and lists of exceptions. On a failing user, you can:

- **Mark as normal** behavior, or as suspicious, in the checks based on **events**: for the next 30 days, an observation with the same context raises no failure, but a different context (a new address, for example) still does;
- **Exclude from check** a user, for a period of up to 180 days or without limit, such as a documented exception. In the checks based on a **state**, such as a missing factor, this is the only choice: there is no event to mark;
- send a notification to an administrator and, for some checks, to the user or the manager.

Disabling a check is a poor way to reduce noise: a disabled check no longer contributes to the trust level, and it lowers the posture score.

> **Exam trap.** In this product, "strong MFA" is not a synonym for "phishing-resistant". The check **No Strong MFA Configured** passes with an authenticator application. To require phishing-resistant factors, use the authentication policy of the IdP (chapter 23).

<!-- section: trust-level | objectives: 2.1.1 -->
## User trust level and posture scores

CII summarizes the risk of each user in a **user trust level**, calculated from the context of the user (administrator, executive, new account), posture (factors enrolled and used, devices) and behavior (differences from the usual addresses, devices, applications and MFA patterns).

| Level | Meaning | Expected reaction |
| --- | --- | --- |
| **Trusted** | Normal behavior, low risk | None |
| **Favorable** | Mostly positive signals, minor risk | None |
| **Neutral** | Baseline; not enough signals in either direction | None |
| **Questionable** | Some risk signals | Review |
| **Untrusted** | Significant risk signals | Act |
| **Unknown** | Not calculated yet, or no recent successful login | Check that the source is active |

Points that decide questions:

- The level cannot be set by hand in CII. It changes with the events and, indirectly, with the settings of the checks.
- For a period, the **worst event** decides, not the average: ten normal logins do not hide one malicious login.
- The check **User Trust Level Alert** reports the riskiest users. By default, it leaves out users at the Questionable level.

The **identity posture score** answers another question: not "is this user risky?" but "how healthy is our identity configuration?". It goes from 0 to 100 (higher is better) and combines three scores: users (40 %), MFA (50 %) and non-human identities (10 %).

> **Exam trap.** **Unknown** and **Neutral** are not the same. Neutral is a result: the user was evaluated. Unknown means that there is nothing to evaluate yet.

<!-- section: response | objectives: 2.1.1 -->
## From detection to response

**Remediation actions** start from the profile of the user. They depend on the source and on its write permissions, and none works with every source:

| Action | Use | Sources (December 2026) |
| --- | --- | --- |
| **Send Push Notification** | Ask the user, on an enrolled device, to confirm that they are the person on the phone with the help desk | Duo, Okta |
| **Log Out User** | End the active sessions | Okta, Entra ID, Google |
| **Reset MFA** | Remove factors that an attacker may have enrolled, in all the connected IdPs of the user | Okta, Entra ID, Duo, Google |
| **Quarantine User** | Move the user to a restricted group of the IdP. The group, and policies that take precedence over the others, must exist first; the user is released in Okta, not in CII | **Okta only** |
| **Delete Guest User** | Remove an unused guest account | Entra ID |

For a compromised account, a password change alone is not enough: end the sessions, reset the password **and** the factors, then, if there is still a doubt, restrict the user: quarantine in Okta, or a disabled account elsewhere.

**In Duo**, the trust level appears as a column of the user list, which can be filtered, and an **Identity Insights** tab gives a summary. **In Secure Access**, it appears in the list and in the details of the users, with an explanation. The same IdPs must be connected to CII and to Secure Access, and the first update can take up to 24 hours.

<!-- section: secure-access-trust | objectives: 2.1.1 -->
## Access decisions based on trust in Secure Access

Secure Access can turn the trust level into an access decision, with a **user trust profile**. The profile gives each level a setting:

| Trust level (example) | Setting | Effect |
| --- | --- | --- |
| Trusted, Favorable | Allowed | Access according to the access rules |
| Neutral | Reauthentication every 7 days | The user must log in again at this interval |
| Questionable | Reauthentication every 24 hours | A shorter interval for a higher risk |
| Untrusted | Blocked | No access |

What to remember:

- It applies to **client-based Zero Trust Access** (chapter 49), not to browser-based access.
- A Full Admin must enable it and choose the default profile.
- An untrusted user who proves legitimate, such as an executive on a business trip, can be given a **bypass** of 1 to 7 days, after an investigation.
- The trust level does not grant anything. A trusted user without a matching private access rule stays blocked.

> **Exam tip.** Separate three questions. Who are you? The IdP, with MFA (chapters 23 and 25). Is the device healthy? Posture (chapter 24). Is this identity behaving normally, in all our systems? Identity intelligence.

<!-- section: requirements | objectives: 2.1.1 -->
## Requirement to function

| Requirement | Function |
| --- | --- |
| List all users of three IdPs who have no second factor | Check No MFA Configured |
| Find accounts that remain active after people leave | HR integration, check User in IDP but not in HRIS |
| Close every account of a departing administrator | Linked accounts in User 360 |
| Detect repeated push requests sent to a user | Check MFA Flood |
| Ask risky users to log in again more often for private applications | User trust profile in Secure Access |
| Require a passkey for the finance application | Not CII: Duo or IdP policy |
| Create and remove accounts in SaaS applications | Not CII: SCIM provisioning (chapter 26) |

<!-- section: key-points -->
## Key points

- Identity intelligence works across IdPs, HR systems and applications; it is not an IdP and does not authenticate.
- Two families of checks: posture (weaknesses) and threat detection (attack signs). Settings and exceptions are adjustable.
- User 360 groups data by email; accounts with the same user name or employee ID get a link suggestion.
- Trust levels: Trusted, Favorable, Neutral, Questionable, Untrusted, plus Unknown. The worst event decides.
- Read permissions are enough to detect; remediation needs write permissions.
- Secure Access uses the level in a user trust profile (allowed, reauthentication, blocked) for client-based Zero Trust Access, with a bypass of 1 to 7 days.
