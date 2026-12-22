A playbook turns an incident response plan into steps that any analyst on shift can follow, and that a SOAR platform can partly run. Topic 1.1 asks you to interpret the parts of a playbook, topic 1.2 to choose the tools a scenario needs, and topic 1.3 to apply a playbook to common cases: unauthorized elevation of privilege, denial of service and website defacement. Exam items show an extract and ask what a component does, what is missing, which tool fits or which step comes next.

<!-- section: plan-playbook-runbook | objectives: 1.1.1 -->
## Policy, plan, playbook and runbook

NIST SP 800-61 Rev. 3 describes playbooks as "actionable steps or tasks for people to perform during various scenarios or situations". They document procedures, which are based on the incident response policy and plan.

| Document | Answers | Typical content |
| --- | --- | --- |
| Policy | Who must do what, with which authority? | Management commitment, scope, definitions, roles, who may disconnect or shut down an asset, severity guidelines |
| Incident response plan | How does the organization respond in general? | Organization, communication, resources, coordination with outside parties |
| Playbook | How do we handle this type of incident? | Trigger, decisions, tasks, owners, escalation for one scenario |
| Runbook | How do I perform this one task? | Exact procedure, prerequisites, expected result, how to undo it |

Some organizations use the last two words as synonyms. The useful distinction: a **playbook** has branches (the result of a step decides the next one); a **runbook** is a procedure with a predictable result. "Handle a suspected account compromise" is a playbook; "disable an account and revoke its sessions" is a runbook it calls.

> **Exam trap.** If the stem asks where the **authority** to shut down a production server is defined, the answer is the policy. The decisions specific to ransomware are in the playbook; the exact steps to isolate a host in the EDR console are in the runbook.

<!-- section: playbook-components | objectives: 1.1.1 -->
## The components of a playbook

| Component | What it contains | What goes wrong without it |
| --- | --- | --- |
| Trigger (initiating condition) | The alert, report or threshold that starts the playbook | Started too late, or for every weak signal |
| Scope and exclusions | The incident types, assets and severities it covers, and those it doesn't | Applied to the wrong case |
| Roles and owners | Who does each task, who decides, who is informed | Two people do a task, or nobody does |
| Prerequisites | Tools, permissions, access, contacts | The analyst discovers at 3 a.m. that access is missing |
| Process steps | Ordered actions with their expected result | Results depend on who is on shift |
| Decision points | Conditions that choose a branch | False positives get the full response |
| Approval gates | Actions that need a named authority | An automated step stops a critical service |
| Escalation and notification | When, to whom, how fast; legal, management, provider, authorities | Regulatory deadlines missed |
| Evidence handling | What to collect before changing the system, where to store it | Evidence destroyed by the response |
| End state | The condition that closes the playbook | Incidents closed while the attacker is still present |
| Review data | Version, author, last test, metrics | Outdated steps and contacts |

CISA's incident response playbook for US federal agencies shows a clear scope: confirmed malicious activity for which a major incident has been declared or not yet been reasonably ruled out, such as lateral movement or a compromised administrator account. It does not apply when a user clicks a phishing email and no compromise results.

Phases group the tasks: the Cisco Managed Incident Playbook in Cisco XDR uses identification, containment, eradication and recovery. In Splunk Enterprise Security, a response plan is a template of phases whose tasks can have an owner and require a note.

Read this extract as an exam exhibit:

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

Interpretation: step 1 separates approved work from incidents, step 2 uses the phone because email may be compromised, step 3b collects evidence **before** step 4 changes the accounts, and the approval has a deputy after 15 minutes. Missing from the extract: recovery, notification and an end state.

> **Exam trap.** An owner and an approver are different roles. Tier 2 **performs** step 4; the incident manager **authorizes** it. An answer that lets the tool act alone at an approval gate ignores the playbook.

<!-- section: playbook-logic | objectives: 1.1.1 -->
## Reading the logic of a machine-readable playbook

CACAO Security Playbooks 2.0, an OASIS specification, is an open JSON format for sharing playbooks between organizations and tools. You don't need the syntax, but its vocabulary helps you read any automated playbook:

| CACAO element | Meaning |
| --- | --- |
| Playbook types | Attack, detection, engagement, investigation, mitigation, notification, prevention, remediation |
| Step types | `start`, `end`, `action`, `playbook-action` (calls another playbook), `parallel`, `if-condition`, `while-condition`, `switch-condition` |
| `on_success`, `on_failure`, `on_completion` | The next step when this one succeeds, fails, or finishes whatever the result |
| `timeout` | Time in milliseconds after which the step is considered failed |
| Agent and target | The agent executes the command; the target is what it acts on |
| `severity` and `priority` | Seriousness of the condition (100 is the highest); order among playbooks (1 is the highest, 100 the lowest) |
| `impact` | The effect that **running the playbook** may have on the organization, not the damage of the incident |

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

This step is **manual**: a person isolates the machine. Without success within 900,000 ms (15 minutes), the step counts as failed and the playbook follows `on_failure`, for example an escalation. The extract doesn't prove that isolation happened; only the execution record does.

In a SOAR platform, the approval gate is a step too: the Prompt block of Splunk SOAR asks a user or role and waits, until the required response time has passed. A good design states what happens then: escalate, not silently continue.

> **Exam tip.** A purely investigative playbook has a low `impact` and suits full automation. One that changes firewall rules or moves laptops to a quarantine VLAN has a higher `impact`: keep human approval, at least for critical assets.

<!-- section: tools-for-scenario | objectives: 1.2.1 -->
## Choosing the tools a scenario needs

Start from the question the step must answer, then choose the tool that holds that data or can take that action.

| The step must… | Tool category | Not enough on its own |
| --- | --- | --- |
| Correlate events from many sources, search history | SIEM | Doesn't see what was never logged |
| See processes, files and command lines on a host; isolate it | EDR | Needs an agent: blind on unmanaged devices |
| Know who talked to whom, how much, when | Flow records (NetFlow, IPFIX) | No payload |
| Read the content of an exchange | Full packet capture | Storage cost; encrypted payload stays unreadable |
| Test a suspicious file safely | Sandbox | Malware may detect the sandbox |
| Know whether an address, domain or hash is known | Threat intelligence platform | "Unknown" doesn't mean harmless |
| Detect a user who departs from normal behavior | UEBA | Needs a baseline; an anomaly is not a proof |
| Disable an account, revoke sessions, change group membership | Directory or identity provider | Doesn't clean the host |
| Detect a changed web page or system file | File integrity monitoring | Shows the change, not who made it |
| Block malicious HTTP requests to an application | Web application firewall (WAF) | Doesn't absorb a saturated link |
| Absorb a volumetric flood | Upstream DDoS mitigation service, ISP, CDN | Must be arranged before the attack |
| Establish which data left | DLP, proxy and storage access logs | Encrypted content escapes inspection |
| Track tasks, approvals and evidence | Case management or ticketing | Doesn't act |
| Chain these tools through their APIs | SOAR | Automates decisions you have already defined |

Then check the constraints: is an agent possible (IoT, contractor laptop)? Is the tool independent of the compromised system? CISA advises out-of-band communication, and notifying users of compromised systems by phone rather than email.

> **Exam trap.** Match the tool to the **step**, not to the incident. In a phishing case, the email gateway finds the other recipients, the sandbox analyzes the attachment, the EDR shows who ran it and the identity provider stops the stolen password.

<!-- section: privilege-elevation | objectives: 1.3.1 -->
## Applying a playbook: unauthorized elevation of privilege

MITRE ATT&CK describes the Privilege Escalation tactic as techniques used "to gain higher-level permissions on a system or network": exploitation of a flaw, abuse of an elevation mechanism, account manipulation or use of valid accounts. The analyst sees the result in the logs:

```text
2026-12-14 02:11:48  SRV-FILE02  EventID 4672  Special privileges assigned to new logon.
  Subject: Account Name: svc-backup2   Account Domain: EXAMPLE   Logon ID: 0x5A31C7
2026-12-14 02:13:05  SRV-FILE02  EventID 4732  A member was added to a security-enabled local group.
  Subject: Account Name: svc-backup2   Account Domain: EXAMPLE   Logon ID: 0x5A31C7
  Member:  Security ID: EXAMPLE\t.moreau   Account Name: -
  Group:   Group Name: Administrators     Group Domain: Builtin
```

- **Proves**: `svc-backup2` opened a session with sensitive privileges and, in that same session (same Logon ID), added `t.moreau` to the local Administrators group.
- **Does not prove**: that the change was unauthorized, who was using the service account, or that `t.moreau` knows about it. Event 4672 alone is common: every logon of the Local System account generates it.
- **Next**: look for an approved change, then find the logon that opened session `0x5A31C7` (event 4624) and its source.

On Linux, `sudo` logs successful and failed attempts:

```text
Dec 14 02:20:31 web01 sudo: tmoreau : user NOT in sudoers ; TTY=pts/0 ; PWD=/home/tmoreau ; USER=root ; COMMAND=/usr/bin/id
```

This is a **refused** attempt: evidence of an intention or a mistake, not of an elevation.

| Step | Action |
| --- | --- |
| 1. Validate | Compare with change tickets; call the owner of the account that made the change |
| 2. Scope | Same account and same source on other systems; new accounts, scheduled tasks, services, keys |
| 3. Preserve | Export logs; capture memory and disk image if the host needs forensic analysis |
| 4. Contain | Remove the added membership, disable the accounts involved, revoke their sessions, isolate the host if needed |
| 5. Eradicate | Fix the cause: patch the exploited flaw, correct the rights, rotate exposed passwords, keys and service account secrets; remove persistence |
| 6. Recover and learn | Restore legitimate access with least privilege, monitor the accounts, add a detection, update the playbook |

> **Exam trap.** Removing the user from the group is containment, not eradication. If the service account's password is still known to the attacker, the membership comes back. "Why did it recur?" points to the root cause.

<!-- section: dos-ddos | objectives: 1.3.1 -->
## Applying a playbook: DoS and DDoS

A **DoS** attack comes from one or a few computers; a **DDoS** attack comes from many, often a botnet. CISA sorts the techniques into three types, which can be combined, and the type decides the response:

| Type | Exhausts | What you see | First effective action |
| --- | --- | --- | --- |
| Volumetric | Bandwidth | Saturated internet link, large inbound volume, often UDP from reflectors | Filtering **upstream**: ISP, DDoS mitigation service, CDN |
| Protocol (layers 3 and 4) | Connection state on servers, firewalls, load balancers | Many incomplete connections, moderate bandwidth | SYN cookies, filtering at the edge, mitigation service |
| Application (layer 7) | CPU, threads, database of one application | Normal bandwidth, many valid-looking requests to one costly URL | WAF rules, rate limiting, challenge for bots, caching |

```text
14:02:11.100231 IP 198.51.100.17.40122 > 203.0.113.20.443: Flags [S], seq 118240551, win 1024, length 0
14:02:11.100244 IP 192.0.2.201.51877 > 203.0.113.20.443: Flags [S], seq 90411873, win 1024, length 0
14:02:11.100260 IP 198.51.100.93.10244 > 203.0.113.20.443: Flags [S], seq 730021944, win 1024, length 0
14:02:11.100271 IP 192.0.2.14.33019 > 203.0.113.20.443: Flags [S], seq 401177265, win 1024, length 0
```

If thousands of such lines arrive per second and no handshake completes, this is a SYN flood, a protocol attack. The capture doesn't prove who sends it: source addresses can be spoofed, so blocking them one by one may hit innocent hosts. In a reflection attack, the visible sources are usually legitimate public servers.

CISA lists the response steps in this sequence: identify the attack, activate the incident response plan, notify the ISP or hosting provider, gather evidence (timestamps, addresses, captures, logs), filter traffic, enable the mitigation service, scale up capacity, use a CDN, communicate, then learn from the attack. Most of them only work if contracts, contacts and a traffic baseline existed before; "identify" includes ruling out a failed change or a legitimate peak.

> **Exam trap.** When the internet link itself is full, a rule on your own firewall drops packets that have already crossed the link. The next step is the provider. Conversely, when bandwidth is normal and one search page is overloaded, more bandwidth changes nothing.

> **Exam tip.** While the team fights a DDoS, keep watching the other alerts: ATT&CK notes that a network denial of service can serve as a distraction from other malicious activity.

<!-- section: website-defacement | objectives: 1.3.1 -->
## Applying a playbook: website defacement

Defacement modifies visual content, so it is an attack on **integrity**. ATT&CK distinguishes external defacement (public sites) from internal defacement (intranet pages, desktop wallpaper). The page is a symptom: somebody obtained write access through a vulnerable application, a stolen credential or a cloud storage permission.

```text
$ sha256sum -c /secure/web-baseline.sha256
index.html: FAILED
contact.html: OK
js/menu.js: OK
sha256sum: WARNING: 1 computed checksum did NOT match

203.0.113.77 - editor3 [13/Dec/2026:23:41:06 +0000] "POST /cms/admin/pages/save HTTP/1.1" 200 512 "-" "Mozilla/5.0"
```

- **Proves**: `index.html` differs from the baseline, and the CMS accepted a save request authenticated as `editor3` from 203.0.113.77.
- **Does not prove**: that `editor3` acted personally, that the two facts are linked (compare the file's modification time), or that nothing else was changed. New files are not in the baseline list, so the check ignores them.
- **Next**: check with the editor, search all requests from that address and account, and look for files added to the web directories.

| Step | Action |
| --- | --- |
| 1. Confirm | Compare with the baseline; rule out a planned publication, a DNS change or a third-party script |
| 2. Preserve | Copy the altered page, web server, CMS and authentication logs, and the disk image if required, before restoring |
| 3. Contain | Take the server out of rotation and show a static maintenance page; disable the account used; block the access path |
| 4. Find the cause | Vulnerable component, stolen credential, exposed administration page, storage permissions |
| 5. Eradicate | Patch, remove added files and accounts, rotate the secrets of the site and its database |
| 6. Recover | Redeploy from a clean, trusted source; verify checksums; monitor closely |
| 7. Communicate and learn | One spokesperson, agreed message; add integrity monitoring and restrict administration access |

ATT&CK also warns that a defaced site can prepare later attacks on its visitors, so check whether scripts were added, not only images and text.

> **Exam trap.** Restoring the backup immediately destroys evidence and brings back the same vulnerability: the site is defaced again. Preserve, contain, fix the cause, then restore.

<!-- section: key-points -->
## Key points

- Policy gives authority, the plan organizes the response, a playbook guides one scenario with its decisions, a runbook details one task.
- Know what each component prevents: trigger, scope, owners, prerequisites, steps, decision points, approval gates, escalation, evidence handling, end state, review data.
- In CACAO 2.0, `on_failure` also follows a `timeout`, and `impact` is the effect of running the playbook, not the damage of the incident.
- Choose the tool by the question the step asks: EDR for execution on a host, SIEM for correlation, flows for volumes, packet capture for content, identity provider to stop an account, SOAR to chain tools.
- Privilege elevation: validate against changes, scope the account, preserve, contain, fix the root cause. Event 4732 shows a member added to a local group; 4672 alone is common.
- DDoS: volumetric is filtered upstream, protocol attacks exhaust connection state, application attacks need WAF and rate limits; source addresses may be spoofed.
- Defacement is an integrity incident: preserve, contain, fix the entry point, then redeploy from a clean source.
