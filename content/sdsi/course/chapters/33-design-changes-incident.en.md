Topic 3.3 asks you to modify a security design after an incident. The difference with chapter 32 is the evidence: you no longer estimate what could happen, you know which path was used and which control didn't stop it. The danger is to repair only what was visible. This chapter separates containment from redesign, reads an incident timeline to find the assumption that failed, and shows how to choose a change that would have broken the attack and still respects the business requirements.

<!-- section: containment-or-redesign | objectives: 3.3.1 -->
## Containment is not redesign

| | Containment | Eradication and recovery | Redesign |
| --- | --- | --- | --- |
| Question | How do we stop the expansion now? | How do we remove the attacker and restore trust? | Why was this possible, and what changes so that it isn't any more? |
| Example | Isolate a server, disable an account, block a domain | Rebuild from clean images, change credentials, patch | MFA on every remote access, segmentation, separate backups |
| Life | Hours or days | Until normal operation returns | Permanent, with an owner |
| If you stop there | The attacker returns by the same way | The same design is ready for the same incident | — |

NIST SP 800-61 Rev. 3 asks to think about the duration of a measure when you choose it: an emergency workaround removed within hours, a temporary one, or a permanent solution. A firewall rule that was added at night and that nobody owns is neither good containment nor design.

Read the verb of the stem. "The attack is **in progress**, what should be done first?" asks for containment. "Which change **prevents a recurrence**?" asks for redesign. An answer from the wrong column is wrong even if the action is useful.

> **Exam trap.** Blocking the attacker's IP address or domain is containment. It answers one attacker on one day. It is almost never the design change.

<!-- section: when-to-redesign | objectives: 3.3.1 -->
## When the change can start

The improvement doesn't wait for the final report. SP 800-61 Rev. 3 notes that recovery can last weeks or months, and that lessons should often be shared as soon as they are identified. But two limits exist:

- **Before the recovery**, the investigation should be good enough. NIST SP 800-184 names two objectives: a basic knowledge of what the adversary wants, or the confirmation that it isn't apparent, and high confidence about how the adversary keeps access, or that they don't try to. Without them, the recovery risks being ineffective. The same guide admits that ransomware can force a decision with incomplete information.
- **Before a restored system returns to production**, its root cause must be corrected. Otherwise you put the same weakness back online.

A sensible order follows:

1. Contain, and preserve the evidence.
2. Find the entry, the path, the persistence and the full extent.
3. Remove every access of the attacker, not only the first one found.
4. Restore from verified copies, with the root cause corrected.
5. Change the design, test it, and update detection and playbooks.

Step 5 can begin during step 4, when a new segment is ready to receive the rebuilt servers for example.

<!-- section: failed-assumption | objectives: 3.3.1 -->
## From the timeline to the assumption that failed

A design rests on assumptions: "only employees have a VPN account", "the backup server is internal, so it is safe". An incident proves one of them false. Find it, and the design change becomes clear.

```text
Day 1  09:12  VPN login with a contractor's stolen password (no MFA)
       09:40  This session scans the whole server network
       11:05  The same local administrator password opens three servers
       13:30  A domain administrator session, taken on one of them,
              opens the backup console; the copies are deleted
       22:00  File servers are encrypted
       22:20  First alert: a user calls the help desk
```

| Fact | Assumption that failed | Design change |
| --- | --- | --- |
| One password was enough | A password proves the identity | Phishing-resistant MFA on all remote access |
| The contractor saw all servers | A connected user can be trusted on the network | Access to one application; segmentation |
| One password opened three servers | Local accounts don't matter | Unique local passwords; separate administration |
| The production administrator deleted the backups | Administrators can always be trusted | Backup in another administrative domain, copies that production accounts can't delete |
| 13 hours 8 minutes before the first alert | Prevention is enough | Alert on scans, on new administrator logons and on deletion of copies |

Read this table from two sides. The **first** row stops this attacker at the door. The **others** limit the next one, who will enter differently. Defense in depth means that you don't choose only one, but a question may ask for **the** change that meets a stated requirement: "even if an account is stolen, the copies survive" designates the backup row, not MFA.

**A person is not a root cause.** "An employee clicked" describes an event. SP 800-61 Rev. 3 asks for underlying or systemic root causes: why did one click give access to the payroll? Training helps, but a design that needs everybody to be right every day has failed.

> **Exam trap.** The last visible event isn't the cause. Files were encrypted at 22:00, but an answer that only improves malware detection on file servers leaves the VPN, the flat network and the backups as they were.

<!-- section: incident-to-change | objectives: 3.3.1 -->
## Incident to design change

| Incident | First containment | Design change | What it doesn't solve |
| --- | --- | --- | --- |
| Ransomware spread from one workstation | Isolate the hosts, disable the accounts used | Segmentation between workstations and servers, least privilege, protected copies | Theft of data before encryption |
| MFA approved by a tricked user | Revoke sessions, reset the account | Phishing-resistant MFA, access that depends on device state | A session stolen from an infected device |
| New second factor registered by the attacker, with a stolen password or a call to the help desk | Remove the factor, revoke the sessions | Registration only from a managed device or a trusted place; identity confirmed by another way | A session stolen later |
| Fraudulent payment requested from a real, compromised mailbox | Block the payment, secure the mailbox | Verification of payment changes by another channel, strong authentication for mail | Fraud from a partner's mailbox, without the verification |
| Database read through a flaw of the web application | Block the attack on the WAF, take the function offline | Correct the code, limited database account, WAF kept as another layer | Copies that already left |
| Supplier's access used as an entry | Suspend the supplier's access | Named accounts, one target per supplier, recorded sessions, access open on request | Malicious update from the supplier |
| Access key published in a code repository | Revoke and replace the key | Short-lived credentials, secret scanning before the push | Use of the key before the revocation |
| Deployment tool used to install malware everywhere | Cut off its console | Few dedicated administrators with MFA, approval by a second person | A harmful package that both approve |
| Password of a service account guessed offline from a Kerberos ticket | Change the password | Managed account with a long random password and few rights | Misuse of the rights that remain |
| Script of a supplier changed to read a payment page | Remove the script | Script in an isolated frame of another domain, or integrity check of a reviewed version | Attack on the page itself |
| Flood that filled the internet link | Ask the provider to filter | Mitigation upstream, contracted before the next attack | Slow requests that look legitimate |
| Traffic to an unknown destination seen after weeks | Block the destination | Outbound filtering by default, flow records kept long enough | Transfers through allowed services |

You can also be the source: an open DNS resolver takes part in floods against others. It should answer only its own clients.

Beware of the "bigger product" answer. After a flood, a larger firewall on site fails because the link in front of it is already full.

<!-- section: restore-trust | objectives: 3.3.1 -->
## Don't rebuild the same weakness

**Identities first.** SP 800-184 gives the example: if a directory is recovered but the adversary still has an account that manages it, they keep their access. Service accounts, forgotten administrator accounts, management tools with agents and certificates can all serve this purpose. So can a local account: a new password in the directory doesn't change a local account of the same name. The new design therefore treats the directory, the management tools and the backup as the most sensitive zone, with separate administrators.

**Verify copies.** Check them for signs of compromise before the restore. The attacker entered some time before the encryption, so the most recent copy isn't always the cleanest. Keep some copies longer than an intrusion can stay hidden. Copy programs and settings too, not only data: otherwise the rebuild waits for them.

**Keep the emergency rules under control.** During the crisis, someone opened a direct path for an outside expert. List such exceptions with an end date, and compare the running configuration with the design when the incident closes.

**Don't lower protection to go faster.** If the new control isn't ready, a temporary restriction, such as one application open to one office, is better than a full return on the old design.

> **Exam trap.** "Restore from last night's backup and reconnect" meets the recovery time and fails the requirement to prevent a recurrence. Without the correction of the entry and of the stolen credentials, it repeats the incident.

<!-- section: verify-the-change | objectives: 3.3.1 -->
## Prove that the change works

A change is finished when these questions have an answer:

| Check | Evidence |
| --- | --- |
| Would the same attack fail now, and at which step? | Authorized test of each step of the timeline |
| Would we see it, and how fast? | Alert received and handled during the test |
| Would we notice a silent source? | Records compared with the usual number: a sensor can run and answer without receiving any traffic |
| Can the business still work? | Users and suppliers confirm their flows |
| Is the same weakness elsewhere? | Search on the other sites, clouds and subsidiaries |
| Do documents follow? | Risk register, diagrams, playbooks and contacts updated |

The search for the same weakness is often forgotten. If one VPN gateway accepted a password alone, look for the other remote accesses, including those of an acquired company. The remaining risk goes back to its owner, as in chapter 32.

<!-- section: worked-example | objectives: 3.3.1 -->
## Worked example: a group of clinics after the incident

The timeline above happened in a group of clinics. The systems are contained and the evidence is collected. The management sets the requirements of the new design:

```text
R1  A stolen password alone opens no remote access
R2  A contractor reaches the billing application only
R3  An administrator of the production systems can't delete the
    backup copies
R4  An attempt to reach other servers raises an alert within 15 minutes
R5  Contractors use their own computers and install nothing
```

| Option | R1 | R2 | R3 | R4 | R5 |
| --- | --- | --- | --- | --- | --- |
| A. New EDR on all servers, restore, block the attacker's addresses | **Fails** | **Fails** | **Fails** | Partly | Met |
| B. VPN client with posture check for all, longer passwords | **Fails** | **Fails** | **Fails** | **Fails** | **Fails** |
| C. MFA on the existing VPN, copies protected from production accounts | Met | **Fails** | Met | **Fails** | **Fails**: the VPN client stays |
| D. Browser access to billing with phishing-resistant MFA, segmentation of servers with alerts on denied flows, backup with its own administrators and protected copies | Met | Met | Met | Met | Met |

**D** is the answer. C is the natural reaction, because it corrects the entry and the most painful loss. But a contractor's session, once open, would still see the whole server network.

**What remains open.** The clinics know little about the contractors' computers, so a session stolen there can still reach billing; short sessions and logs reduce this. R4 depends on somebody who reads the alert at night: without a night team, a managed service or an automatic block is needed. The administrators of the backup are a new sensitive group.

**In which order?** MFA first, because the entry is still open to anyone with a password. The protected copies next, then the segmentation, which needs time to observe the flows. Until it is ready, a temporary rule limits contractors to the billing server.

**Change one requirement.** If contractors received managed computers, a client with posture check would be possible, but it should still open one application and not the network.

<!-- section: key-points -->
## Key points

- Containment stops today's attack, recovery restores trust, redesign removes the condition that made it possible. Read which one the stem asks for.
- Turn each line of the timeline into a failed assumption, then into a change. A user's click is never the root cause.
- Fix the entry **and** limit the next intruder: access, spread, privilege, copies, detection.
- Correct the root cause and the stolen identities before a restored system returns to production.
- Lessons don't wait for the final report, but temporary rules need an owner and an end date.
- Prove the change: replay the path, measure the detection, check the business, look for the same weakness elsewhere.
