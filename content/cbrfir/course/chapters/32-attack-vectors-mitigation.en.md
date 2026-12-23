"How did they get in?" and "where else could they get in?" are two different questions. The first asks for the **attack vector**, which you prove with evidence. The second asks for the **attack surface**, which you find with an inventory. A good recommendation answers both: it closes the path that was used, then reduces the paths that remain.

<!-- section: definitions | objectives: 3.3.1 -->
## Vector, surface, vulnerability

| Term | Meaning | Example |
| --- | --- | --- |
| **Attack vector** | The path or method used to reach the target | An email with a link |
| **Attack surface** | All the points where an attacker can try to enter, cause an effect or extract data | Every service, account, interface and device reachable |
| **Vulnerability** | A weakness that can be exploited | A missing patch, a default password |
| **Mitigation** | A measure that makes the attack fail or limits its effect | MFA, segmentation, patch |

The definition of the surface comes from [NIST](https://csrc.nist.gov/glossary/term/attack_surface). It covers **exits** as well as entries: a server that can open connections to any address on the internet has a larger surface.

A system without a known vulnerability still has a surface. And a patched service that nobody uses remains a point to attack tomorrow, so removing it is better than patching it.

Don't confuse this vector with the **Attack Vector** metric of [CVSS](https://www.first.org/cvss/v4.0/specification-document). The metric describes from where a vulnerability can be exploited: Network, Adjacent, Local or Physical. A malicious document that a user must open is often rated *Local*, although it arrives by email. The incident vector is "email", the metric is "Local", and both are right.

<!-- section: vectors | objectives: 3.3.1 -->
## The common vectors

NIST SP 800-61 Rev. 2 lists categories of vectors to prepare handling procedures. Rev. 3, which replaced it in 2025, no longer has this list, but the categories remain useful. ATT&CK describes the techniques of [Initial Access](https://attack.mitre.org/tactics/TA0001/) more precisely.

| Vector (Rev. 2) | Description | Related ATT&CK techniques |
| --- | --- | --- |
| External or removable media | Attack executed from a USB drive or another device | Replication Through Removable Media |
| Attrition | Brute force that compromises, degrades or destroys systems: passwords, DDoS | Brute Force, Network Denial of Service |
| Web | Attack from a website or web application | Drive-by Compromise, Exploit Public-Facing Application |
| Email | Attack by message or attachment | Phishing |
| Impersonation | Something harmless is replaced by something malicious: spoofing, rogue access point | Adversary-in-the-Middle |
| Improper usage | Violation of the acceptable use policy by an authorized user | |
| Loss or theft of equipment | Laptop, phone, authentication token | |
| Other | What doesn't fit elsewhere | |

Three ATT&CK techniques have no category of their own in Rev. 2, but are frequent: **External Remote Services** (VPN, remote desktop), **Valid Accounts** (stolen passwords) and **Supply Chain Compromise** or **Trusted Relationship** (a supplier's software or access).

Several vectors can follow one another. A phishing message steals a password, and the attacker then uses the VPN. The initial vector is the message; the VPN is the access that the message made possible. The recommendation must cover both.

<!-- section: determine | objectives: 3.3.1 -->
## Determining the vector from the evidence

Start from the **first malicious event** and move back in time until you find an entry from outside. For each candidate, ask which trace must exist if the hypothesis is true.

| Hypothesis | Expected evidence | Evidence against it |
| --- | --- | --- |
| Phishing attachment | Message in the gateway log, file saved, child process of the mail client | No message received by this user in the period |
| Exploited public application | Unusual requests, then a process started by the web service | Service not exposed, or first activity before its exposure |
| Remote access with a stolen account | Successful VPN logon from an unusual address, without prior failures | Logon at the user's usual place and device |
| Password guessing | Many failures, then one success | No failure, on any system |
| Removable media | Device connected just before the execution | No device connected |
| Supplier | Activity by the supplier's account or an updated component | Account disabled, component absent |

Extract from a case, where the file server SRV-FILE02 of the invented company Brightwater was the first one reported:

```text
2026-12-09T21:47:12Z  VPN gateway   logon success  user=ext-maint  src=203.0.113.88  mfa=none
2026-12-09T21:52:40Z  SRV-APP03     4624 LogonType=10  TargetUserName=ext-maint  IpAddress=10.60.0.14
2026-12-09T22:05:03Z  SRV-APP03     4697 ServiceName=wupdsvc
2026-12-09T22:19:55Z  SRV-FILE02    4624 LogonType=3   TargetUserName=svc-app03  IpAddress=10.20.5.33
```

The lines come from a consolidated timeline, not from a single product. 10.60.0.14 is an address of the VPN pool, and 10.20.5.33 is SRV-APP03.

- **Proves**: before the activity on SRV-FILE02, a maintenance account came in through the VPN without MFA, opened a remote desktop session on SRV-APP03 and a service was installed there.
- **Suggests**: external remote service and valid account. There was no password failure, so the password was already known.
- **Doesn't prove**: how the password was obtained, nor that the supplier is at fault. The word "ext" in the name isn't evidence.
- **Next step**: ask the supplier to confirm the session, search for other logons from 203.0.113.88 and other uses of this account, and preserve the VPN logs before their rotation.

SRV-FILE02 is where the incident was **seen**, not where it started. If you recommend only measures for this server, the access stays open.

> **Exam trap.** A vector that is not proven must be reported as a hypothesis with a confidence level. "The logs of that period no longer exist" is a valid finding, and it justifies a recommendation about log retention. A vector chosen because it is the most common is not.

<!-- section: surface | objectives: 3.3.1 -->
## Analyzing the attack surface

Combine an external view and an internal view, because neither is complete alone.

| Part of the surface | How to list it | Priority signs |
| --- | --- | --- |
| Services exposed to the internet | External scan compared with firewall rules and address translation | Administration, remote desktop, databases |
| Web applications and APIs | Inventory, DNS, certificates | Anonymous access, file upload, old versions |
| Identities | Directory, cloud accounts | No MFA, unused, shared or supplier accounts |
| Internal network | Flows between segments | Workstations that reach all servers |
| Endpoints | Software inventory | Unsupported system, users who are local administrators |
| Suppliers and dependencies | Contracts, list of components | Permanent access, unverified updates |
| Physical access and people | Visits, network sockets, awareness results | Active sockets in public areas |

The [OWASP cheat sheet](https://cheatsheetseries.owasp.org/cheatsheets/Attack_Surface_Analysis_Cheat_Sheet.html) recommends grouping the entry points by type instead of studying them one by one, then starting with those reachable from the internet and those that accept anonymous users. It also reminds us that backups and old versions still online are part of the surface.

Result of an external review at Brightwater:

| Service exposed | Owner | Business need | Decision |
| --- | --- | --- | --- |
| 443, customer portal | Web team | Yes | Keep: WAF, patches, outbound traffic filtered |
| 3389, SRV-APP03 | Unknown | None found | **Remove the exposure now** |
| 8443, administration of the portal | Web team | Yes, for 4 people | Accessible only through the VPN with MFA |
| 443, `old-portal` | None | None since the migration | Decommission, after preserving its logs |

The order matters: **remove, restrict, then protect** what remains. A service that is no longer reachable needs no signature, no exception and no night patching.

The surface changes. A new application, a merger, a firewall rule "for one week" or a new cloud account changes it, so the review must be repeated and each exception must have an owner and an end date.

> **Exam tip.** "Reduce the attack surface" calls for removal or restriction: close a port, disable a service (for example Smart Install with [`no vstack`](https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html) after the deployment), delete an account, limit who can connect. "Improve detection" (more logs, an IDS in passive mode) is useful, but doesn't reduce the surface.

<!-- section: mitigate | objectives: 3.3.1 -->
## Which mitigation for which vector

| Vector | Prevent the entry | Limit the effect if it succeeds |
| --- | --- | --- |
| **Phishing** | Attachment and URL filtering, SPF, DKIM and DMARC, limits on user consent to applications, training | Phishing-resistant MFA, script restrictions, no local administrator rights |
| **Public application** | Patch, remove the exposure, WAF, vulnerability scanning | DMZ, service account with least privilege, **outbound** traffic restricted |
| **Remote access** | MFA, single managed gateway, unused access disabled | Access limited to the necessary servers, segmentation |
| **Stolen or default account** | MFA, no legacy authentication, defaults changed, unused accounts removed | Least privilege, conditional access, sessions revoked |
| **Password guessing** | MFA, reasonable lockout, reset of exposed passwords | Alert on spraying, privileged accounts separated |
| **Compromised website** | Browser updated and isolated, script and ad blocking | Exploit protection, DNS filtering |
| **Removable media** | Devices limited, Autorun disabled, untrusted programs from USB blocked | Application control |
| **Unknown device on the network** | 802.1X, unused ports disabled | Segmentation |
| **Attacker on the local network** | [LLMNR, mDNS and NetBIOS disabled](https://attack.mitre.org/techniques/T1557/001/); Dynamic ARP inspection, with an ARP ACL for hosts that have a static address | SMB signing, which can stop the relay |
| **Supplier** | Named accounts with MFA, access open on request | Segmentation, recording and review of sessions |
| **Software supply chain** | Versions locked, verified repository, unused components removed | Least privilege for the build, outbound control |
| **Denial of service** | Upstream filtering agreed with the provider | Rate limits, capacity, continuity plan |
| **Lost laptop** | Disk encryption, screen lock | Remote wipe, certificates and sessions revoked |

Some choices that the exam likes:

- **SPF, DKIM and DMARC** ([RFC 9989](https://www.rfc-editor.org/rfc/rfc9989.html)) act against the spoofing of a domain. They don't stop a message sent from a compromised real mailbox or a similar domain with correct records.
- **MFA** stops a password that was guessed or stolen. It doesn't stop the exploitation of an application, nor a stolen session that is already authenticated, nor [consent phishing](https://attack.mitre.org/techniques/T1566/002/), where the user gives a malicious application access to the mailbox. In that case, revoke the consent: a new password may not be enough.
- **A lockout that is too strict** lets an attacker lock all the accounts: the mitigation becomes a denial of service. Spraying also stays below the threshold.
- **A WAF or an IPS** reduces the risk while a patch is tested. It doesn't remove the vulnerability.
- **Filtering the outbound traffic** of a server is often forgotten. It can prevent a compromised server from contacting its command server. Permit the needed destinations and deny the rest: a list of known bad addresses misses the next one.

<!-- section: choose | objectives: 3.3.1 -->
## Recommending under constraints

A recommendation is judged on four points: does it act on the **proven** vector, does it reduce more than one path, can the company apply it, and how will you check it?

| Constraint | Recommendation |
| --- | --- |
| The patch exists and the service is exposed | Restrict access immediately, patch, **then look for a compromise before the patch** |
| No patch, or an unsupported system | Isolate it in a segment, turn off the services it doesn't need, allow only the necessary flows, monitor, plan its replacement |
| The production line can't be stopped | Compensating control in front of it (ACL, IPS), patch in the next maintenance window |
| The vector is unknown | Contain what is known, reduce the main exposures, look for the missing evidence |
| Several weaknesses, limited budget | First the one that was exploited, then those reachable from the internet |

For Brightwater, the recommendations follow the evidence:

1. Disable `ext-maint`, end its sessions, change the password of `svc-app03`.
2. Require MFA for every VPN account, without exception for suppliers.
3. Give the supplier access to one server, on request, for a limited period.
4. Remove the exposure of port 3389 found during the review. It isn't the vector, and the report must say so.

Then verify: attempt a VPN logon without MFA and confirm the refusal, scan again from outside, and check that no account is exempt. A closed ticket isn't proof.

> **Exam trap.** Reinstalling the server removes the malware, not the vector. If the stem says that the attacker came back after a restoration, the entry path or the stolen account was never treated.

<!-- section: key-points -->
## Key points

- Vector: the path that was used. Surface: all the possible points of entry, effect and extraction. Vulnerability: a weakness.
- Rev. 2 categories: media, attrition, web, email, impersonation, improper usage, loss or theft, other. ATT&CK adds the precise techniques.
- Prove the vector from the first malicious event, with the evidence expected for each hypothesis; the first system reported is rarely the entry point.
- Surface: compare external scan, firewall rules, identities, suppliers and old systems. Remove, restrict, protect.
- MFA for stolen passwords, DMARC for spoofed domains, outbound filtering and DMZ for exposed servers, 802.1X for unknown devices.
- Without a patch: reduce the exposure, segment, monitor, plan a replacement.
- After patching an exposed service, look for an earlier compromise; after each measure, test it.
