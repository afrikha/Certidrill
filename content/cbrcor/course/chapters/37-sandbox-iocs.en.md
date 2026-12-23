A sandbox shows what a file did once, on one virtual machine. Topic 3.7 asks you to turn that run into indicators of compromise (IOCs) that find the same malware on real hosts, including complex indicators that combine several conditions. Exam items show a report extract and ask which entries are usable, which are noise, how to combine them, and why an indicator finds nothing or too much. Running the sample is chapter 33; telling IOCs from indicators of attack is chapter 35.

<!-- section: observable-to-indicator | objectives: 3.7.1 -->
## From an observable to an indicator

Everything in the report is an **observable**: a fact of the run. An **indicator** is an observable, or a combination, whose presence elsewhere means "suspect this malware". Four questions separate them:

1. **Did the sample cause it?** The operating system, the browser and the sandbox itself also create files and query names. Compare with a run of a clean file on the same image.
2. **Is it specific?** A legitimate program can create the same entry.
3. **Is it stable?** Another run, or another victim, should show the same value.
4. **Can one of your tools search for it?** A memory string is useless if nothing scans memory.

| In the report | Usually | Why |
| --- | --- | --- |
| SHA-256 of the sample and of dropped files | Keep | Very specific, but one changed byte gives another hash |
| Path and name of a dropped program | Keep, often combined | Stable if the author fixed it; useless if random |
| Autorun value, service or scheduled task | Keep | Specific when name and target are read together |
| Mutex (a named lock that prevents a second instance) | Keep if the name is unusual | Often constant within a malware family |
| Domain, URL path, user agent | Keep after checking who else uses it | Can be a shared or legitimate service |
| IP address | Keep for a short time | Shared hosting, content delivery networks and quick changes |
| Temporary file whose name contains a process ID | Drop | Different at each run |
| User name, computer name, sandbox addresses | Drop | They describe the sandbox, not the victim |
| Time synchronization, certificate checks, "what is my IP" sites | Drop alone, keep as context | Many legitimate programs do the same |

> **Exam trap.** "Every address contacted during the run goes on the block list" is always the wrong answer. The run contacts legitimate services too, and blocking them causes an outage without stopping the malware.

<!-- section: read-report | objectives: 3.7.1 -->
## Reading the report as a source of indicators

This extract follows the sections of a Cisco Secure Malware Analytics report; the values are invented and the hashes shortened.

```text
Metadata    OS: Windows 10   Duration: 0:07:12   Filename: viewer_setup.exe
            Magic Type: PE32 executable   SHA-256: 3b7e...a914
Indicators  [red]    Process modified an autorun registry value    sev 80  conf 95
            [orange] Executable created in a public folder         sev 60  conf 95
Processes   viewer_setup.exe (3316) -> netcfg.exe (4180)
Artifacts   #7  C:\Users\Public\Libraries\netcfg.exe               SHA-256: c05d...19fb
            #9  C:\Users\analyst\AppData\Local\Temp\~vs3316.tmp    SHA-256: 77a2...d0c3
Registry    HKCU\...\CurrentVersion\Run  "NetCfg" = C:\Users\Public\Libraries\netcfg.exe
DNS         time.example.com -> 192.0.2.10    update.example.net -> 203.0.113.61
HTTP        GET http://checkip.example.org/
TCP/IP      4180: 203.0.113.61:443, 8 sessions
```

| Entry | Decision |
| --- | --- |
| Both SHA-256 values of the programs | Keep: block and search |
| `netcfg.exe` in `C:\Users\Public\Libraries` | Keep the **full path**: the name alone could be a legitimate tool elsewhere |
| Run value `NetCfg` that points to that path | Keep: it is the persistence, and it stays after a reboot |
| `update.example.net` | Keep: contacted by the dropped program (same address as the sessions of process 4180) |
| 203.0.113.61 | Keep for a limited time, linked to the domain |
| `~vs3316.tmp` | Drop: the name contains process ID 3316, and `analyst` is the sandbox user |
| `time.example.com` | Drop: probably the operating system; confirm with a clean run |
| `checkip.example.org` | Context only: legitimate service, but unusual from a program in a public folder |

- **What the extract proves**: on this image, the file installed a second program that starts at logon and opened eight sessions to one address.
- **What it does not prove**: that a user of yours ran it, what the encrypted sessions carried, or that the malware always behaves this way.
- **Next**: run it a second time, on another image, before you distribute anything.

> **Exam tip.** The behavioral indicators explain **why** the file is suspicious. They are not IOCs you can load into a tool: "modified an autorun value" matches thousands of installers. The IOC is the value itself, with its name and target.

<!-- section: compare-runs | objectives: 3.7.1 -->
## Two runs show what is stable

```text
                   Run 1 (Windows 10)                  Run 2 (Windows 11)
Dropped program    C:\Users\Public\Libraries\netcfg.exe  C:\Users\Public\Libraries\netcfg.exe
  SHA-256          c05d...19fb                         e8b1...402a
Temporary file     ~vs3316.tmp                         ~vs5072.tmp
Run value          NetCfg                              NetCfg
Domain             update.example.net                  update.example.net
Address            203.0.113.61                        198.51.100.140
```

The dropped program has a different hash each time, although the sample is the same: the program it writes varies from run to run, so the hash `c05d...19fb` will probably match no victim. The address changed as well. Path, value name and domain are stable: they are the basis of a useful indicator.

If you have several samples of the same family, compare them the same way: what they share describes the family, what differs describes one build.

| Observation | Conclusion |
| --- | --- |
| Same value in every run | Good candidate |
| Different value, same form (`~vs` plus digits) | Describe the form, not the value, and only in combination |
| Present in one run only | Depends on the environment or on time: note it, don't rely on it |
| Present in the run of a clean file | Noise |
| Nothing at all in the second run | A missing condition or sandbox detection (chapter 33), not proof that the file is harmless |

<!-- section: complex-indicators | objectives: 3.7.1 -->
## What makes an indicator complex

The exam topic doesn't define "complex". In this course, a **simple** indicator is one value to compare (a hash, a domain), and a **complex** indicator joins several observations with logic, order or time.

| Construct | Effect | Use it when |
| --- | --- | --- |
| AND on the same object | More precise | Name and path are weak alone: `netcfg.exe` **in** the public folder |
| OR | Broader coverage | Several known domains or hashes of the same family |
| Two events, no order | More precise | Both are suspicious only together |
| Event followed by another | More precise; convert times to one time zone and correct the known error of each clock first | The sequence is the evidence: program created, then connection |
| Time window | Removes coincidences | Always, when several events are combined |
| Count | Separates one connection from a repeated one | Regular contact with a server |
| Pattern (wildcard, regular expression) | Broader coverage | The value changes but its form is constant |
| NOT (exclusion) | Fewer false positives | A known tool does the same: exclude it by path **and** signer, not by name alone |

STIX 2.1 can express most of these constructs in the `pattern` of an indicator:

```text
([file:name = 'netcfg.exe' AND
  file:parent_directory_ref.path = 'C:\\Users\\Public\\Libraries']
 FOLLOWEDBY [domain-name:value = 'update.example.net']) WITHIN 600 SECONDS
```

Read it from the inside out. Each pair of brackets is one observation, so name and folder must belong to the **same file**. `FOLLOWEDBY` requires the domain at the same time or later. The parentheses matter: `WITHIN` then covers both observations. Without them, it would apply to the last one only, and the domain could appear weeks after the file. `REPEATS 3 TIMES` follows the same rule.

> **Exam trap.** `AND` between two separate brackets doesn't mean "same host". It only requires two different observations. If the platform doesn't group events by host, a file on one computer and a query from another can satisfy it.

<!-- section: correlation-rule | objectives: 3.7.1 -->
## The same idea as a SIEM rule

Sigma, a vendor-neutral rule format, separates simple rules from the **correlation** that joins them. `group-by` answers the "same host" problem:

```yaml
title: Program created in the public libraries folder
name: public_lib_program
logsource:
  product: windows
  category: file_event
detection:
  selection:
    TargetFilename|startswith: 'C:\Users\Public\Libraries\'
    TargetFilename|endswith: '.exe'
  condition: selection
---
title: Program in the public libraries folder resolves a name
name: public_lib_dns
logsource:
  product: windows
  category: dns_query
detection:
  selection:
    Image|startswith: 'C:\Users\Public\Libraries\'
  condition: selection
---
title: New program in the public libraries folder contacts the network
correlation:
  type: temporal
  rules:
    - public_lib_program
    - public_lib_dns
  group-by:
    - Computer
  timespan: 10m
level: high
```

- The rule no longer contains the file name, the hash or the domain. It would find the next version of this malware, as long as it uses the same folder.
- In a selection, the fields are joined by AND, and the values of a list by OR. The modifier `all` (`CommandLine|contains|all`) requires every value.
- `temporal` requires both events within 10 minutes in any order. `temporal_ordered` adds the order, but the Sigma documentation advises caution: clock differences between sources can invert events, and not every platform supports it.
- `event_count` counts events and `value_count` counts distinct values, for example one host that resolves many different names. Choose window and threshold from two measurements, the rhythm of the malware and the maximum of a healthy host, and keep `group-by`.
- The unit is case-sensitive: `10m` is ten minutes, `10M` is ten months.

If the malware waits an hour before it contacts its server, this rule stays silent.

| Symptom | Cause | Correction |
| --- | --- | --- |
| Matches on the original sample only | Relies on a hash or an exact build | Replace values by stable behavior |
| Hundreds of matches on healthy hosts | One condition, too common | Add a second condition, a window or a narrow exclusion |
| No match on a host known to be infected | One required event isn't collected, or the window is too short | Check the log sources first, then the window |
| Correct matches, but too late | Based only on the last step of the attack | Add an earlier event |

> **Exam trap.** More conditions don't make a "better" indicator. They exchange false positives for false negatives. To **find** all infected hosts, use broad indicators and review the results. To **block** automatically, use precise ones.

<!-- section: validate-deploy | objectives: 3.7.1 -->
## Validate, describe, deploy, expire

1. **Test on the malware**: the indicator must match the events of the sandbox run.
2. **Test on clean data**: a clean run, then your own logs of the past weeks. Matches here are false positives, or old infections: investigate before you call them noise.
3. **Add context**: hash of the sample, date and image of the run, malware name if known, your confidence, sharing rules (TLP).
4. **Set an end date**: in STIX, `valid_until`. If the property is absent, the indicator has no end. An address deserves days or weeks, a hash can stay for much longer.
5. **Deploy in alert mode**, then block when the results are clean.
6. **Review**: remove what expired, and adjust what produces false positives.

| Indicator | Where it works | What escapes |
| --- | --- | --- |
| Hash | Endpoint protection, email gateway | Every modified copy |
| Domain | DNS security, web proxy | Direct connections to an address |
| Address | Firewall, flow records | A change of server |
| Path, registry value, mutex | EDR queries, endpoint scans | Hosts without an agent |
| URL path, user agent | Proxy, intrusion prevention with decryption | Encrypted traffic that isn't decrypted |
| Byte sequence (YARA) | File and memory scanners | Copies packed in another way |
| Combined events | SIEM, EDR correlation | Events that aren't collected or synchronized |

Then search for victims in two ways, as NIST SP 800-83 recommends: in the evidence already collected (fast, but aging) and by checking the hosts now (accurate, but to be repeated, because hosts that are off are missed). Report those that didn't answer as "not checked", never as healthy.

| Match | Next step |
| --- | --- |
| Domain only | Identify the process that made the query: a user or a scanner may have followed a link |
| File present, never executed | Remove it, find how it arrived |
| File, Run value and domain | Treat as compromised: isolate, preserve evidence, start the malware playbook |
| Old match, nothing active today | Look for what happened between that date and now |
| No match anywhere | Check coverage (hosts and logs) before you conclude |

> **Exam tip.** A question on the "next step" after the sandbox report rarely ends with the block. Blocking protects the future; the search in past logs and on hosts tells you who is already infected.

<!-- section: key-points -->
## Key points

- An indicator is caused by the sample, specific, stable and searchable.
- Compare with a clean run to remove system noise, and with a second run to find stable values.
- Hashes are precise and fragile, addresses change quickly; path, persistence value and domain usually last longer.
- A complex indicator combines observations with AND, OR, order, count, time window and exclusions.
- In STIX, brackets hold one observation, `FOLLOWEDBY` adds order, and `WITHIN` needs parentheses to cover the whole group. In Sigma, `group-by` keeps the events of the same host together.
- Broad indicators find victims, precise ones block. Each condition trades false positives for false negatives.
- Test on the malware and on clean data, add context and an end date, alert before you block, then search history and hosts.
