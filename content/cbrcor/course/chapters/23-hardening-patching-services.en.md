Hardening reduces what an attacker can reach on a system, patching removes known flaws from what remains, and disabling a service is often the fastest way to do both. Topic 2.5 asks which resource gives the right recommendations for a system, topic 2.6 which patching decision fits a scenario, and topic 2.7 which services to disable. The three share one method: start from a recognized source, adapt it to the business, test, apply, verify and record the exceptions.

<!-- section: hardening-resources | objectives: 2.5.1 -->
## Resources for hardening recommendations

NIST SP 800-70 Rev. 5 (May 2026) calls the document you need a **security configuration checklist**: instructions, or machine-readable content, to configure a product, verify its settings, identify unauthorized changes and show its security posture. Hardening guide, lockdown guide, baseline, benchmark and STIG are other names for it.

| Resource | Published by | Choose it when |
| --- | --- | --- |
| National Checklist Program (NCP) repository | NIST | You need to **find** a checklist for a product, by product, authority or content type (prose, automated) |
| CIS Benchmarks | Center for Internet Security, by community consensus | A private company wants vendor-independent settings for operating systems, cloud platforms, databases or network devices |
| STIG (Security Technical Implementation Guide) | DISA, for the US Department of Defense | A contract or regulation demands it, or the environment needs the strictest settings for a precise product and version |
| Vendor guides | The vendor: Microsoft security baselines, Cisco IOS XE hardening guide | You want settings the vendor supports, or no other checklist exists |
| SCuBA baselines and assessment tools | CISA | You configure Microsoft 365 or Google Workspace |
| NIST SP 800-123 | NIST | You need the **method** for securing a server, not product settings |
| NIST SP 800-190, SP 800-82 | NIST | The subject is containers (800-190) or operational technology (800-82) |
| NIST SP 800-53 (CM-6, CM-7) | NIST | You need the **control** that requires secure settings and least functionality |

For US federal civilian agencies, SP 800-70 gives an order: government checklists first (NIST, then DISA, NSA or CISA), then the vendor's, then others in the repository. Other organizations choose according to their contracts and risk tolerance. A military checklist is generally a high-water mark: test and tailor each setting before you use it elsewhere.

CIS Benchmarks contain **profiles**:

- **Level 1**: base recommendations, quick to apply, that keep the system usable.
- **Level 2**: defense in depth, for environments where security is paramount; can cause problems if applied without care.
- **STIG**: replaces the former Level 3 and contains the STIG-specific recommendations.

> **Exam trap.** A benchmark says how to **configure** a product. NIST SP 800-53 says which **controls** an organization needs, and PCI DSS says what a card-processing entity must achieve. If the stem asks for "the exact settings of a Linux server", a control catalog is the wrong answer.

<!-- section: applying-a-baseline | objectives: 2.5.1 -->
## Applying a baseline without breaking the service

A checklist is a starting point. SP 800-70 describes the sequence:

1. Identify the product, its version, its role and the local requirements.
2. Select a checklist and read its documentation.
3. **Tailor** it, and document each deviation with its justification and risk acceptance.
4. Test on non-production systems that match the production configuration.
5. Back up the configuration, then deploy, starting with a pilot.
6. Verify the settings, then monitor for drift. When a new version of the checklist appears, compare it with the previous one and assess the changes before you deploy them.

Many scanners compare a system with a benchmark. Read this extract, a worksheet prepared by the analyst from such a scan:

```text
Host SRV-APP11   Baseline: internal server baseline v4 (from CIS Level 1)   Date 2026-12-10
Setting                                   Expected   Found     Status      Note
SMBv1 server                              Disabled   Enabled   FAIL        -
Print Spooler                             Disabled   Running   EXCEPTION   EX-114, label printing, expires 2027-03-31
Firewall logging, dropped packets         Yes        No        FAIL        -
Remote Desktop restricted to admin VLAN   Yes        Yes       PASS        -
```

- **Proves**: two settings differ from the baseline, and one deviation was approved with an end date.
- **Does not prove**: that anybody exploited SMBv1, or that the server is secure. A compliant server can still miss a patch.
- **Next**: check whether SMBv1 is really used, correct both failures through change management, and ask whether they come from the image. If ten servers fail the same check, correct the **source image**, not ten servers.

> **Exam tip.** An acceptable exception has an owner, a reason, a compensating control and an expiry date. "The application team asked for it" is not an exception, it is a gap.

<!-- section: patching-scenarios | objectives: 2.6.1 -->
## Patching: the four scenarios

NIST SP 800-40 Rev. 4 asks organizations to plan, for each group of similar assets (a **maintenance group**), what happens in four scenarios:

| Scenario | Situation | Recommendation |
| --- | --- | --- |
| Routine patching | Patch on the regular release cycle, no emergency | Phased deployment: a few **canary** assets first, then wider rounds, then forced installation after a grace period |
| Emergency patching | Severe or actively exploited vulnerability, patch available | Same approach on a very short schedule; a canary phase of minutes to hours is still useful |
| Emergency mitigation | Same crisis, but no patch, or a patch that is flawed or breaks something | Disable the feature or isolate the asset now; replace with the permanent fix later, then remove the mitigation |
| Unpatchable assets | End of life, no vendor patch, or no interruption possible | Long-term isolation such as microsegmentation, reviewed periodically; plan the replacement |

The possible risk responses are the usual four. **Mitigate**: patch, upgrade, disable the vulnerable feature or add controls. **Avoid**: uninstall the software or decommission the asset. **Transfer**: insurance, or a move to SaaS where the provider patches. **Accept**: rely on existing controls because the impact is low. Only a patch, an update or an upgrade completely eliminates the vulnerability without removing functionality.

> **Exam trap.** A WAF rule or a firewall block in front of a vulnerable server is an emergency mitigation, not a fix. The ticket stays open until the patch is installed and the temporary rule has been removed.

<!-- section: patching-decision | objectives: 2.6.1 -->
## Deciding what to patch first, and how fast

Severity alone is not enough. CISA Binding Operational Directive 26-04 (June 2026), which replaced BOD 22-01 and BOD 19-02 for US federal civilian agencies, bases urgency on four questions that any organization can reuse:

1. Is the vulnerable asset **publicly exposed**?
2. Is the vulnerability in the **Known Exploited Vulnerabilities (KEV)** catalog?
3. Can an attacker **automate** all the steps of exploitation?
4. Does exploitation give **total** or partial control of the asset?

A vulnerability enters the KEV catalog when it has a CVE identifier, reliable evidence of active exploitation and a clear remediation action. For the worst combination, the deadline is three days, and in the most urgent cases the agency must also perform a **forensic triage**: patching closes the door but doesn't tell you whether somebody already came in. At the other end, some fixes can wait for the next system upgrade.

```text
Triage worksheet, 2026-12-15
Item  Asset                        Exposed  CVSS v4.0  KEV  Patch      Constraint
A     VPN gateway, 1 appliance     Yes      9.3        Yes  Available  Reboot, 10 min outage
B     HR database server           No       9.3        No   Available  Window every Sunday
C     Production line controller   No       8.5        No   None       Vendor support ended
D     Lab workstations (12)        No       6.9        No   Available  None
```

| Item | Recommendation | Reason |
| --- | --- | --- |
| A | Emergency patching today, with a short outage approved; then look for signs of compromise | Exposed and exploited: the same score as B, but much more likely to be attacked |
| B | Next Sunday's window, after a test on an identical system; restrict access until then | Severe but internal, no known exploitation |
| C | Isolate, allow only the required flows, monitor, plan the replacement | Waiting for a patch that will never exist is not a plan |
| D | Routine cycle; use these machines as canaries | Low impact, tolerant to downtime |

The worksheet doesn't show whether A was already attacked, or whether other vulnerable systems are missing from the inventory. Unknown assets are never patched.

After deployment, verify: scan again, or check the running version, because a patch that waits for a reboot protects nothing. Then keep monitoring: a server restored from an older backup loses the patch, and a scan without credentials misses vulnerabilities. Useful metrics follow the same logic: the percentage patched **before the deadline**, with mean and median time, by importance of the asset and of the vulnerability. "92 % of systems patched" says little if the missing 8 % are the exposed ones.

> **Exam trap.** "Install the patch immediately on all production servers" and "wait for the monthly cycle" are the two extreme distractors. For an exploited flaw on an exposed asset, the usual answer is an accelerated deployment that keeps a brief test and a rollback plan.

<!-- section: services-to-disable | objectives: 2.7.1 -->
## Choosing the services to disable

The principle is **least functionality** (SP 800-53, CM-7): the system provides only the capabilities its mission requires. SP 800-123 lists the usual candidates on a server: file and printer sharing, wireless, remote access that isn't strongly encrypted (Telnet), directory services, web and email services, compilers, development tools, and management tools such as SNMP. It prefers **removal** to disabling: a removed component can't be re-enabled by an attacker or by mistake. Not installing it at all is better still.

The question is always "does this system need it for its role?". A web server in a DMZ shows:

```text
C:\> netstat -ano
  Proto  Local Address          Foreign Address        State           PID
  TCP    0.0.0.0:21             0.0.0.0:0              LISTENING       2212
  TCP    0.0.0.0:443            0.0.0.0:0              LISTENING       4
  TCP    0.0.0.0:445            0.0.0.0:0              LISTENING       4
  TCP    0.0.0.0:3389           0.0.0.0:0              LISTENING       1064

PS C:\> Get-Service FTPSVC, Spooler, W3SVC
Status   Name               DisplayName
------   ----               -----------
Running  FTPSVC             Microsoft FTP Service
Running  Spooler            Print Spooler
Running  W3SVC              World Wide Web Publishing Service
```

| Finding | Recommendation |
| --- | --- |
| 443, W3SVC | Keep: this is the role of the server |
| 21, FTP | Remove; use SFTP or HTTPS if a file transfer is really needed |
| 445, SMB | Block from the DMZ and the internet; remove file sharing if unused |
| 3389, Remote Desktop | Keep only if used for administration, reachable only from the management network |
| Spooler | Disable. Microsoft rates it "OK to disable if not a print server or a DC" |

The output proves that these ports listen on all interfaces and that the services run. It does not prove that a firewall lets the internet reach them, or that nobody uses FTP: check the firewall rules, the connection logs and the owner.

On Cisco IOS XE devices, the hardening guide gives this kind of list:

```text
no ip http server
no service pad
no ip bootp server
no ip source-route
no vstack
line vty 0 4
 transport input ssh
```

Here `no vstack` disables Smart Install; a network that uses it only for zero-touch installation disables it afterward. `transport input ssh` excludes Telnet: apply it to **all** the vty lines of the device, not only 0 to 4. Other commands depend on the network: `no service dhcp` breaks a device that relays DHCP, and `no cdp enable` belongs on interfaces toward untrusted networks rather than on every link.

> **Exam trap.** Read the role in the stem. The Print Spooler is a good service to disable on a web server and a bad one on a print server. SMBv1 should go, but SMBv2 and SMBv3 should stay enabled on a file server. They share the same stack, so disabling SMBv2 also disables SMBv3.

<!-- section: disabling-safely | objectives: 2.7.1 -->
## Disabling a service safely

1. **Identify** the service, its owner and its business purpose.
2. **Find dependencies**: `Get-Service -Name <name> -DependentServices` on Windows, `systemctl list-dependencies --reverse <unit>` on Linux (only units loaded in memory), plus the applications that call it over the network.
3. **Measure real use** before cutting. Cover the whole business cycle, because a quarterly transfer may not appear in 30 days, and set aside the connections of your own scanner. For SMBv1, enable auditing with `Set-SmbServerConfiguration -AuditSmb1Access $true`; each attempt then appears as event 3000 in the `Microsoft-Windows-SMBServer\Audit` log and names the clients to migrate.
4. **Test**, plan the rollback and get the change approved.
5. **Disable**, or better, remove.
6. **Verify** on the host and from the network that the port is closed and the application works.
7. **Record** the setting in the baseline and the image, and alert if the service returns.

On Linux with systemd, the verbs are not equivalent:

| Command | Effect |
| --- | --- |
| `systemctl stop` | Stops the service now; it can start again at the next boot |
| `systemctl disable` | No automatic start; doesn't stop a running service, and a manual start still works |
| `systemctl disable --now` | Both of the above |
| `systemctl mask` | Links the unit to `/dev/null`: no start possible, even manual |

A stopped service can start again if another unit, such as a socket, triggers it: stop and disable that unit too.

When a risky service can't be disabled, because a machine still needs it, reduce its reach: allow only the required peers, put it in its own segment, watch its logs and set an end date. During an incident, disabling may destroy evidence, so collect the network connections and the running processes first.

> **Exam tip.** "What should the analyst do **first**?" about an unknown service on a critical server usually means identify its function and dependencies. "What is the **best long-term** action?" means remove it and correct the baseline.

<!-- section: key-points -->
## Key points

- Settings come from a checklist: CIS Benchmarks (consensus, Levels 1 and 2), STIG (US defense), vendor guides; the NCP repository helps to find them. SP 800-53 gives controls, SP 800-123 the server method.
- Tailor, document deviations, test, back up, pilot, verify, monitor drift. Correct the image, not only the server.
- SP 800-40 Rev. 4: routine patching, emergency patching, emergency mitigation, unpatchable assets. Canaries are useful even in an emergency.
- Priority: exposure, KEV listing, automation and technical impact, not the CVSS score alone. Patching an exploited, exposed asset also calls for a compromise check.
- A mitigation is temporary; an end-of-life system needs isolation and a replacement date.
- Disable what the role doesn't need, prefer removal, check dependencies and real use first, then verify from the network.
- `disable` doesn't stop a running service, and `mask` prevents every start.
