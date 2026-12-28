Access control answers three questions in order: who is this, what may they do, and is that still justified? The auditor finds most weaknesses in the third one. Accounts outlive the need that created them, rights accumulate, and reviews are signed without being read. This chapter gives the criteria for each question and the tests that show whether the control really operates.

<!-- section: authentication | objectives: 5.2.1 -->
## Identification and authentication

**Identification** claims an identity. **Authentication** verifies the claim. A unique identifier for each person comes first: without it, logs cannot attribute an action to anyone, however strong the password is.

| Factor | Examples | Typical weakness |
| --- | --- | --- |
| Something you know | Password, PIN | Guessed, reused, phished |
| Something you have | Hardware key, smart card, registered phone | Lost, stolen, or its code relayed |
| Something you are | Fingerprint, face | Matching is approximate, and a characteristic cannot be replaced |

Multi-factor authentication needs factors of **different** kinds. A password followed by a secret question is two proofs of the same kind.

**Password rules have changed.** Many internal policies, and many old audit programs, still ask for a change every 90 days and a mixture of character types. [SP 800-63B-4](https://csrc.nist.gov/pubs/sp/800/63/b/4/final) (July 2025) goes the other way:

| Topic | Current guidance in SP 800-63B-4 |
| --- | --- |
| Length | At least 15 characters when the password is the only factor, at least 8 when it is one part of multi-factor authentication |
| Composition | No required mixture of character types |
| Periodic change | Not required; a change is forced when there is evidence of compromise |
| Choice | Refused if it appears in a list of common, expected or compromised passwords |
| Attempts | Limited in number for each account |
| Password managers | Allowed, with autofill |

These rules are written for United States federal services and are a reference for others. The auditor tests against the criteria that apply to the organization: its policy, its contracts, its regulator. If the policy itself is outdated, that is an observation about the policy, distinct from a failure to follow it.

> **Exam trap.** "Passwords do not expire" is not automatically a finding. Look at the whole: length, screening against compromised passwords, limits on attempts, a second factor, and a forced change after compromise.

**Resistance to phishing.** A code typed by the user, received by text message or shown by an application, can be typed into a false site and relayed. A push notification can be approved by a tired user. Methods based on a cryptographic key tied to the genuine site, such as a FIDO2 security key, resist because the user has nothing to hand over. For administrators and remote access, that difference decides many questions.

**Biometrics.** Two error rates move in opposite directions when the threshold changes:

| Error | Meaning | Consequence |
| --- | --- | --- |
| False match (false acceptance) | An impostor is accepted | Security |
| False non-match (false rejection) | The right person is refused | Convenience, workload, workarounds |

For a high-security area, a low false acceptance rate matters most, at the price of more refusals. In SP 800-63B-4, a biometric characteristic is not an authenticator by itself: it is used with something the person has. The data are sensitive, need protection, and an alternative must exist.

**Single sign-on** (SSO) lets a user authenticate once for several applications.

- Benefits: fewer passwords, one place to enforce strong authentication, faster removal at departure.
- Risks: one compromised session opens many applications, and an outage of the service blocks them all.
- Test: multi-factor authentication on the central service, its availability arrangements, and the applications that still accept a **local** password beside it.

<!-- section: authorization | objectives: 5.2.2 -->
## Authorization models, least privilege and duties

| Model | Who or what decides | Strength | Point for the auditor |
| --- | --- | --- | --- |
| Discretionary (DAC) | A person with access may pass it on | Flexible | Rights spread without central view |
| Mandatory (MAC) | A central policy compares labels with clearances; users cannot change it | Strict and uniform | Correct labels, few exceptions |
| Role-based (RBAC) | Rights attached to a role, users assigned to roles | Easy to administer and review | Role content, too many roles, rights granted outside roles |
| Attribute-based (ABAC) | Rules on attributes of the user, the resource and the context | Fine and dynamic | Quality and protection of attributes, readability of the rules |

A context such as "only from a managed device, for customers of the user's own region" points to attributes. "All cashiers have the same rights" points to roles. "Neither the user nor the file owner may relax the rule" points to mandatory control.

**Least privilege** gives each person or process only what the task requires. Compare the rights with the job, not with those of a colleague. New accounts created by copying an existing user inherit everything that user accumulated.

**Separation of duties** prevents one person from committing and hiding an error or a fraud. The conflict often spans several applications: create a supplier in one, approve payment in another. A review application by application will not see it. Test it with a matrix of incompatible duties, applied to the **effective** rights of each person across systems, including rights inherited from groups.

Two people administering access and reviewing the audit logs of that access should also be distinct from one another.

> **Exam trap.** In a small team, conflicting rights may be unavoidable. Before you report a serious weakness, look for a **compensating control**, for example an independent review of the transactions made by that person. Then test that it operates. A review done by the same person, or never evidenced, compensates nothing.

Finding a conflict shows that an abuse was possible, not that one took place. The next step is to examine whether the combination was used.

<!-- section: account-life-cycle | objectives: 5.2.3 -->
## Testing the account life cycle

| Event | Control expected | Audit test |
| --- | --- | --- |
| Arrival | Request, approval by the **business owner** of the data or system, creation by someone else | From a sample of accounts in the system, trace back to the approval |
| Transfer | Old rights reviewed and removed, new ones added | From the list of transfers, compare rights with the new job |
| Departure | Access disabled within the set time, authenticators and badge recovered | Match the leavers list from human resources with active accounts, and compare dates |
| Inactivity | Dormant accounts disabled after a set period | List last sign-in dates, look for exceptions |
| Periodic review | The owner confirms or removes each right | Check that removals requested were really made |

**Direction matters.** To find accounts that nobody approved, begin with the **system** and look for the approval. To find leavers who were not removed, begin with the **human resources list** and look at the system. Starting from the requests proves only that approved requests were processed.

The source of the list matters as well. If the administrator supplies an extract, verify that it is complete, for example by observing the extraction. Contractors and trainees are often missing from the human resources list, and need another source.

**Privilege creep** is the classic result of transfers: the employee moves from purchasing to payments and keeps both sets of rights. Removal of old rights is forgotten because nobody complains about having too much.

> **Exam trap.** The periodic review belongs to the **business owner**, who knows whether the person still needs the right. IT can prepare the list and apply the corrections. An IT administrator who confirms every right, or an owner who approves 2,000 lines in four minutes, does not provide a working control.

A good review is readable by a business person, covers all accounts (including privileged and service accounts), leaves evidence, and ends with changes in the system. The last point is the one most often missing.

When a leaver's account is still active, the first question is whether it was **used** after the departure date. The answer separates a delay from a possible incident, and determines how quickly to inform management.

<!-- section: privileged-accounts | objectives: 5.2.4 -->
## Privileged, shared, service, emergency and supplier accounts

These accounts can bypass or disable other controls, so they need more than the ordinary life cycle.

| Account | Main risk | Controls to look for |
| --- | --- | --- |
| Administrator | Broad power, logs that can be altered | Named account separate from daily use, multi-factor authentication, rights limited in time, logs sent where the administrator cannot change them |
| Shared | No individual accountability | Avoid; otherwise check-out from a vault, record of the person, change of the secret when a member leaves |
| Service (application) | Secret known by many and rarely changed, excessive rights | Named owner, minimum rights, no interactive sign-in, managed secret |
| Emergency ("break glass") | Use without justification | Sealed or vaulted secret, alert at each use, review afterwards, new secret |
| Supplier | Access open all the time, identity unknown | Activation on request, named users, monitored session, closure at the end |

A **vault** stores secrets, releases them to an authorized person for a limited time, records the use and can change the secret afterwards. It restores accountability for accounts that technically cannot be personal. It is also a concentrated target, so its own administrators, backups and emergency procedure are in scope.

Temporary elevation, where a right is granted for a task and expires, reduces the time during which a stolen account is dangerous. Test the **duration** and the approval: elevation approved by the requester, or renewed without end, is permanent access under another name.

**Monitoring.** Privileged actions should be logged, sent to a protected place and reviewed by someone who does not perform them. A log reviewed by the administrator concerned offers weak assurance.

> **Exam trap.** Emergency access that bypasses the usual approval is not in itself a weakness: a crisis may require it. The weakness is the absence of an alert, of a **later review**, or of a change of the secret after use.

For a **service account** with an old password, forcing an immediate change may stop production. The auditor reports the risk and the cause (no owner, no inventory). Management plans the change with a test.

<!-- section: decide-access | objectives: 5.2.1, 5.2.2, 5.2.3, 5.2.4 -->
## Choosing between two defensible answers

| Situation | Better answer | Why the other one loses |
| --- | --- | --- |
| Best evidence that leavers lose access on time | Compare departure dates with deactivation dates in the system | The procedure and the manager's statement describe the intention |
| Best protection of remote administrators against phishing | Authentication with a cryptographic key bound to the site | A longer password, or a code by text message, can still be captured |
| Three administrators share one account, with a log of all actions | Lack of individual accountability is the concern | A detailed log does not say who acted |
| Users hold rights from their former jobs | Weak transfer process: correct the cause and the existing rights | Cleaning the accounts found leaves the process unchanged |
| A review was done and signed each quarter | Check that requested removals were applied | The signature proves that the form exists |

<!-- section: key-points -->
## Key points

- Unique identities make accountability possible. Factors must be of different kinds.
- Current NIST guidance favours length, screening against compromised passwords and a change after compromise, not periodic change.
- A typed code can be relayed. A key tied to the genuine site resists phishing.
- Read separation of duties across systems, on effective rights, and look for a compensating control before concluding.
- Start from the system to find unapproved accounts, and from the leavers list to find accounts not removed.
- The business owner approves and reviews access. IT applies the decision.
- Privileged access: named, limited in time, monitored by someone else. Emergency use is reviewed afterwards.
