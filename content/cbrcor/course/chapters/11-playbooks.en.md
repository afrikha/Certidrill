A playbook turns an incident response plan into steps that any analyst on shift can follow, and that a SOAR platform can partly run. Topics 1.1 to 1.3 ask you to interpret its components, choose the tools a scenario needs, and apply it to unauthorized elevation of privilege, denial of service and website defacement.

<!-- section: plan-playbook-runbook | objectives: 1.1.1 -->
## Policy, plan, playbook and runbook

NIST SP 800-61 Rev. 3 describes playbooks as "actionable steps or tasks for people to perform during various scenarios or situations".

| Document | Answers | Typical content |
| --- | --- | --- |
| Policy | Who must do what, with which authority? | Scope, roles, who may disconnect or shut down an asset, severity guidelines |
| Incident response plan | How does the organization respond in general? | Organization, communication, resources, coordination with outside parties |
| Playbook | How do we handle this type of incident? | Trigger, decisions, tasks, owners, escalation for one scenario |
| Runbook | How do I perform this one task? | Exact procedure, prerequisites, expected result, how to undo it |

Some organizations use the last two words as synonyms. The useful distinction: a **playbook** has branches (a result decides the next step), and a **runbook** is a procedure with a predictable result. "Handle a suspected account compromise" is a playbook; "disable an account" is a runbook it calls.

> **Exam trap.** The **authority** to shut down a production server is defined in the policy, the decisions specific to ransomware in the playbook, and the exact steps to isolate a host in the EDR console in the runbook.

<!-- section: playbook-components | objectives: 1.1.1 -->
## The components of a playbook

| Component | What it contains | What goes wrong without it |
| --- | --- | --- |
| Trigger (initiating condition) | The alert, report or threshold that starts the playbook | Started too late, or for every weak signal |
| Scope and exclusions | The incident types and assets it covers, and those it doesn't | Applied to the wrong case |
| Roles and owners | Who does each task, who decides, who is informed | Two people do a task, or nobody does |
| Prerequisites | Tools, permissions, contacts | Access is missing at 3 a.m. |
| Process steps | Ordered actions with their expected result | Results depend on who is on shift |
| Decision points | Conditions that choose a branch | False positives get the full response |
| Approval gates | Actions that need a named authority | An automated step stops a critical service |
| Escalation and notification | When, to whom, how fast; legal, management, provider, authorities | Regulatory deadlines missed |
| Evidence handling | What to collect before changing the system, where to store it | Evidence destroyed by the response |
| End state | The condition that closes the playbook | Incidents closed while the attacker is still present |
| Review data | Version, author, last test, metrics | Outdated steps and contacts |

CISA's playbook for US federal agencies shows a clear scope: confirmed malicious activity for which a major incident has been declared or not yet reasonably ruled out, such as lateral movement. It does not apply when a user clicks a phishing email and no compromise results. In Cisco XDR, the Cisco Managed Incident Playbook groups its tasks in four phases: identification, containment, eradication and recovery.

Read this extract:

```text
PLAYBOOK  PB-07 Suspicious privileged group change      Version 3.1   Last tested 2026-10-06
Trigger   Member added to a privileged group outside an approved change
Scope     Domain and server administrator groups. Not in scope: test domain
Step  Action                                         Owner        Tool            Next
1     Match the change to an approved ticket         Tier 1       ITSM            Found: close. Not found: 2
2     Contact the account that made the change       Tier 1       Phone           Confirmed: 3a. Denied or no answer: 3b
3a    Ask for a retroactive change, record it        Tier 1       ITSM            Close
3b    Export related logons and processes            Tier 2       SIEM, EDR       4
4     Remove the member, disable both accounts       Tier 2       Directory       5
      APPROVAL: incident manager (15 min, then deputy)
5     Search for other actions by both accounts      Tier 2       SIEM            6
```

Step 2 uses the phone because email may be compromised, step 3b collects evidence **before** step 4 changes the accounts, and the approval passes to a deputy after 15 minutes. Missing: recovery, notification and an end state.

> **Exam trap.** An owner and an approver are different roles. Tier 2 **performs** step 4; the incident manager **authorizes** it.

<!-- section: playbook-logic | objectives: 1.1.1 -->
## Reading the logic of a machine-readable playbook

CACAO Security Playbooks 2.0, an OASIS specification, is an open JSON format for sharing playbooks. Its vocabulary helps you read any automated playbook:

| CACAO element | Meaning |
| --- | --- |
| Playbook types | Attack, detection, engagement, investigation, mitigation (when remediation isn't initially possible), notification, prevention, remediation |
| Step types | `start`, `end`; `action` (processes its commands in the listed order); `playbook-action` (calls another playbook); `parallel` (waits for all its branches); `if-condition` (two outcomes); `switch-condition` (compares one variable with several values); `while-condition` (repeats while its condition is true) |
| `on_success`, `on_failure` | The next step when this one succeeds or fails |
| `on_completion` | The single next step once the commands are completed; can't be combined with the other two |
| `timeout` | Time in milliseconds after which the step is considered failed |
| Agent and target | The agent executes the command; the target is what it acts on |
| `severity`, `priority` | Seriousness of the condition (100 is the highest); order among playbooks (1 is the highest, 100 the lowest) |
| `impact` | The effect that **running the playbook** may have, not the damage of the incident |

```json
"action--7c1e0f52-3b0a-4d55-9a53-1f2f6b1c9e01": {
  "type": "action",
  "name": "Isolate the workstation",
  "commands": [
    { "type": "manual", "command": "Disconnect the workstation from the network" }
  ],
  "agent": "individual--2f6a8a0e-9a75-4c0b-8d4e-6a1f0c3b7d02",
  "timeout": 900000,
  "on_success": "action--b8d2a6c4-51f7-4e0c-a1de-3c9e5f7a2b03",
  "on_failure": "action--d94b7e18-0c36-4f82-b7a5-8e1d2c6f4a04"
}
```

This step is **manual**. Without success within 900,000 ms (15 minutes), it counts as failed and the playbook follows `on_failure`. The extract doesn't prove that isolation happened; only the execution record does.

In a SOAR platform, the approval gate is a step too: the Prompt block of Splunk SOAR asks a user or role and waits, until the required response time has passed. A good design then escalates and doesn't silently continue.

> **Exam tip.** A purely investigative playbook has a low `impact` and suits full automation. One that changes firewall rules has a higher `impact`: keep human approval.

<!-- section: tools-for-scenario | objectives: 1.2.1 -->
## Choosing the tools a scenario needs

Choose the tool that holds the data or can take the action.

| The step must… | Tool category | Not enough on its own |
| --- | --- | --- |
| Correlate events from many sources, search history | SIEM | Doesn't see what was never logged |
| See processes, files and command lines on a host; isolate it | EDR | Needs an agent: blind on unmanaged devices |
| Know who talked to whom, how much, when | Flow records (NetFlow, IPFIX) | No payload |
| Link an address and a time to a device | DHCP and address translation (NAT) logs | A MAC address can be falsified |
| Know who did what, and when, in a cloud account | Provider's audit log | No activity inside the servers |
| Read the content of an exchange | Full packet capture | Storage cost; encrypted payload stays unreadable |
| Test a suspicious file safely | Sandbox, private for a targeted sample: a public service can alert the attacker | Malware may detect the sandbox |
| Know whether an address, domain or hash is known | Threat intelligence platform | "Unknown" doesn't mean harmless |
| Detect a user who departs from normal behavior | UEBA | Needs a baseline; an anomaly is not a proof |
| Disable an account, revoke sessions, change group membership | Directory or identity provider | Doesn't clean the host |
| Quarantine a device that accepts no agent | Network access control, by MAC or IP address | The network must enforce it |
| Detect a changed web page or system file | File integrity monitoring | Shows the change, not who made it |
| Block malicious HTTP requests | Web application firewall (WAF) | Doesn't relieve a saturated link |
| Absorb a volumetric flood | Upstream DDoS mitigation service, ISP, CDN | Must be arranged before the attack |
| Establish which data left | DLP, proxy and storage access logs | Encrypted content escapes inspection |
| Track tasks and approvals | Case management or ticketing | Doesn't act |
| Chain these tools through their APIs | SOAR | Automates only decisions already defined |

Don't use a tool that the attacker may control: CISA advises out-of-band communication, and not notifying users of compromised machines by email. An abuse report must give the source port and an accurate time, because many devices can share one public address.

> **Exam trap.** Match the tool to the **step**, not to the incident. In one phishing case, the email gateway finds the other recipients, the sandbox analyzes the attachment and the EDR shows who ran it.

<!-- section: privilege-elevation | objectives: 1.3.1 -->
## Applying a playbook: unauthorized elevation of privilege

In MITRE ATT&CK, Privilege Escalation covers the exploitation of a flaw, the abuse of an elevation mechanism, account manipulation and the use of valid accounts. The logs show the result:

```text
2026-12-14 02:11:48  SRV-FILE02  EventID 4672  Special privileges assigned to new logon.
  Subject: Account Name: svc-backup2   Account Domain: EXAMPLE   Logon ID: 0x5A31C7
2026-12-14 02:13:05  SRV-FILE02  EventID 4732  A member was added to a security-enabled local group.
  Subject: Account Name: svc-backup2   Account Domain: EXAMPLE   Logon ID: 0x5A31C7
  Member:  Security ID: EXAMPLE\t.moreau   Account Name: -
  Group:   Group Name: Administrators     Group Domain: Builtin
```

- **Proves**: `svc-backup2` opened a session with sensitive privileges and, in that same session (same Logon ID), added `t.moreau` to the local Administrators group.
- **Does not prove**: that the change was unauthorized, or who was using the service account. Event 4672 alone is common: every logon of the Local System account generates it.
- **Next**: look for an approved change, then the logon that opened this session (event 4624) and its source.

On Linux, `sudo` logs successful and failed attempts:

```text
Dec 14 02:20:31 web01 sudo: tmoreau : user NOT in sudoers ; TTY=pts/0 ; PWD=/home/tmoreau ; USER=root ; COMMAND=/usr/bin/id
```

This is a **refused** attempt, like "command not allowed" or "3 incorrect password attempts": not an elevation. A line without a reason is a command that sudo accepted.

| Step | Action |
| --- | --- |
| 1. Validate | Compare with change tickets; call the owner of the account that made the change |
| 2. Scope | Same account and source on other systems; new accounts, scheduled tasks, services, keys |
| 3. Preserve | Export logs; capture memory and disk if the host needs forensic analysis |
| 4. Contain | Remove the added membership, disable the accounts involved, revoke their sessions, isolate the host if needed |
| 5. Eradicate | Fix the cause: patch the flaw, correct the rights (such as a sudo rule `NOPASSWD: ALL`), rotate exposed passwords, keys and service account secrets; remove persistence (such as an added setuid file owned by root) |
| 6. Recover and learn | Restore legitimate access with least privilege, monitor, add a detection, update the playbook |

> **Exam trap.** Removing the user from the group is containment, not eradication. If the attacker still knows the service account's password, the membership comes back.

<!-- section: dos-ddos | objectives: 1.3.1 -->
## Applying a playbook: DoS and DDoS

A **DoS** attack comes from one or a few computers; a **DDoS** attack comes from many, often a botnet. CISA sorts the techniques into three types, which can be combined:

| Type | Exhausts | What you see | First effective action |
| --- | --- | --- | --- |
| Volumetric | Bandwidth | Saturated internet link, often UDP from reflectors | Filtering **upstream**: ISP, DDoS mitigation service, CDN |
| Protocol (layers 3 and 4) | Connection state on servers, firewalls, load balancers | Many incomplete connections, moderate bandwidth | SYN cookies, filtering at the edge, mitigation service |
| Application (layer 7) | CPU, threads, database of one application | Normal bandwidth, many valid-looking requests to one costly URL | WAF rules, rate limiting, challenge for bots, caching |

```text
14:02:11.100231 IP 198.51.100.17.40122 > 203.0.113.20.443: Flags [S], seq 118240551, win 1024, length 0
14:02:11.100244 IP 192.0.2.201.51877 > 203.0.113.20.443: Flags [S], seq 90411873, win 1024, length 0
14:02:11.100260 IP 198.51.100.93.10244 > 203.0.113.20.443: Flags [S], seq 730021944, win 1024, length 0
14:02:11.100271 IP 192.0.2.14.33019 > 203.0.113.20.443: Flags [S], seq 401177265, win 1024, length 0
```

If thousands of such lines arrive per second and no handshake completes, this is a SYN flood, a protocol attack. Source addresses can be spoofed, so blocking them one by one may hit innocent hosts. In a reflection attack, the visible sources are usually legitimate servers.

CISA lists these steps: identify the attack, activate the incident response plan, notify the ISP or hosting provider, gather evidence, filter traffic, enable the mitigation service, add capacity, communicate, learn. Contracts, contacts and a traffic baseline must exist before; "identify" includes ruling out a failed change or a legitimate peak.

Measures have side effects. A discard route protects the network but takes the attacked address offline; a limit per source address also hits the users who share this address.

> **Exam trap.** When the internet link is full, a rule on your own firewall drops packets that have already crossed it: call the provider. When bandwidth is normal and one search page is overloaded, more bandwidth changes nothing.

> **Exam tip.** During a DDoS, keep watching the other alerts: ATT&CK notes that it can distract from other malicious activity.

<!-- section: website-defacement | objectives: 1.3.1 -->
## Applying a playbook: website defacement

Defacement modifies visual content, so it is an attack on **integrity**. ATT&CK distinguishes external defacement (public sites) from internal defacement (intranet pages, desktop wallpaper), which often comes after other objectives were reached: look beyond the altered server. The page is a symptom: somebody obtained write access.

```text
$ sha256sum -c /secure/web-baseline.sha256
index.html: FAILED
contact.html: OK
js/menu.js: OK
sha256sum: WARNING: 1 computed checksum did NOT match

203.0.113.77 - editor3 [13/Dec/2026:23:41:06 +0000] "POST /cms/admin/pages/save HTTP/1.1" 200 512 "-" "Mozilla/5.0"
```

- **Proves**: `index.html` differs from the baseline, and the CMS accepted a save request authenticated as `editor3` from 203.0.113.77.
- **Does not prove**: that `editor3` acted personally, that the two facts are linked (compare the file's modification time, after converting both times to the same time zone), or that nothing else was changed. The check ignores new files, which are not in the baseline.
- **Next**: call the editor, search all requests from that address and account, and look for added files.

| Step | Action |
| --- | --- |
| 1. Confirm | Compare with the baseline; rule out a planned publication or a third-party script. If a DNS record was altered, act in the DNS zone, not on the server |
| 2. Preserve | Copy the altered page, the logs, and the disk image if required, before restoring |
| 3. Contain | Show a static maintenance page from another server; disable the account used; block the access path |
| 4. Find the cause | Vulnerable component, stolen credential, exposed administration page, storage permissions |
| 5. Eradicate | Patch, remove added files and accounts, rotate the secrets of the site and its database |
| 6. Recover | Redeploy from a clean, trusted source; verify checksums; monitor closely |
| 7. Communicate and learn | One spokesperson; add integrity monitoring, restrict administration access |

A defaced site can also prepare attacks on its visitors, so check whether scripts were added.

> **Exam trap.** Restoring the backup immediately destroys evidence and brings back the same vulnerability. Preserve, contain, fix the cause, then restore.

<!-- section: key-points -->
## Key points

- Policy gives authority, the plan organizes the response, a playbook guides one scenario, a runbook details one task.
- In CACAO 2.0, `on_failure` also follows a `timeout`, `on_completion` excludes the two others, and `impact` is the effect of running the playbook.
- Choose the tool by the step, not by the incident.
- Privilege elevation: validate, scope, preserve, contain, fix the root cause. Event 4672 alone is common.
- DDoS: the exhausted resource decides the response; a full link is filtered upstream.
- Defacement is an integrity incident: preserve, contain and fix the entry point before you restore.
