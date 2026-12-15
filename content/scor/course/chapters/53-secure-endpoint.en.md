Topic 5.5 asks you to configure endpoint antimalware protection with Cisco Secure Endpoint (formerly AMP for Endpoints): policies and groups, conviction modes and engines, exclusions, and the Outbreak Control lists that stop an outbreak. Topic 5.6 asks you to interpret its malware detection events: dispositions, severities, compromises versus quarantined detections, indications of compromise, Device Trajectory and File Trajectory. Exam items give a console situation ("a custom application is quarantined on every PC", "this event says Potential Dropper Infection") and ask which list, setting or view solves it, or what the event means.

<!-- section: policies-groups | objectives: 5.5.1 -->
## Connectors, groups and policies

The connector (Windows, Mac, Linux, Android, iOS) queries the Secure Endpoint cloud and enforces the **policy** of its **group**. Outbreak Control lists and exclusion sets are combined with other settings into a policy, and a policy is applied to devices through groups.

- A new group with a parent inherits the parent's policies; without a parent it gets the default policies. If the parent is deleted, child groups move to the Default Group. If you remove a child group that inherits its policy from its parent, its policy reverts to the organization default policy until you assign it to a new parent.
- Policy changes reach Windows connectors 8.1.1 and later immediately; otherwise, and when the cloud is unreachable, at the next **heartbeat interval**.
- The default policies created for a new organization:

| Default policy | Behavior |
| --- | --- |
| Audit | Detects malicious files but does not quarantine them; detects but does not block malicious network traffic |
| Protect | Standard policy: quarantines malicious files and blocks malicious network connections |
| Triage | Aggressive policy that enables the offline engine to scan computers suspected or known to be infected |
| Server | Lightweight policy for high-availability computers and servers |
| Domain Controller | Lightweight policy for Active Directory domain controllers |

Cisco's deployment strategy: inventory the environment, run an alpha of about 100 representative devices, create exclusions and Outbreak Control lists (a simple custom detection list and an allowed applications list filled from a gold image) before deploying, and start from the default policies.

> **Exam trap.** To change what a device does, you change the policy of its group or move the device to another group: policies are not assigned to individual devices. A child group follows its parent's policy until you assign one explicitly.

<!-- section: modes-engines | objectives: 5.5.1 -->
## Conviction modes, engines and connector settings

Conviction modes set how the connector responds to suspicious files, network activity and processes (Windows):

| Setting | Modes | Effect |
| --- | --- | --- |
| Files | Audit, or a protecting mode | Audit stops all quarantining: malicious files stay accessible and can run, and application blocking lists are not enforced (testing only) |
| Network (device flow correlation) | Block, Audit, Disabled | Block prevents connections to malicious hosts and reports them; IP lists work only in Block or Audit |
| Malicious Activity Protection | Audit, Quarantine, Block | Ransomware protection: Quarantine quarantines the process, Block stops it; reports the first 5 files the process modified |
| System Process Protection | Protect, Audit | Protects smss.exe, csrss.exe, lsass.exe, winlogon.exe and wininit.exe against memory injection |
| Script Protection | Quarantine, Audit | Blocks malicious script files from executing |
| Exploit Prevention | Block, Audit | Memory injection attacks on protected processes (Office, browsers, PowerShell, Windows Script Host...); blocked with an event but no quarantine; profile Standard (default) or Aggressive |
| Script Control | Block, Audit | Kills a process that loads certain DLLs from listed applications |
| Behavioral Protection | Protect, Audit | Behavioral signatures: alert, quarantine files, end processes in Protect mode |

Other engines and settings:

- **TETRA** (Windows) and **ClamAV** (Mac, Linux) are offline, signature-based full antivirus engines: never enable them if another antivirus is installed, and plan for definition update bandwidth.
- **SPERO** is the machine learning engine. Its detection threshold per hash defaults to 10: SPERO stops convicting a SHA-256 of unknown disposition once the whole community has seen it 10 times in 24 hours (keep convicting it with a custom detection). The step-up threshold defaults to 5: 5 detections in 30 seconds make the connector "massively infected" and enable extra SPERO hashes for 30 seconds.
- **On Execute Mode**: **Active** blocks files and scripts from running until a verdict or a timeout; **Passive** lets them run while the lookup happens in parallel. Active protects better but can slow the endpoint; Passive is best when another antivirus is installed.
- **Cache TTLs** (SHA-256 dispositions are cached to reduce lookups): malicious 1 hour, unknown 1 hour, clean 1 week, application blocking 1 hour.
- **Connector Protection** (enabled by default) requires a password to uninstall the connector or stop its service.
- **Scheduled scans** are optional (Flash, Full, Custom), because files are checked on copy, move and execute and reviewed again by Retrospective.

> **Exam trap.** A SHA-256 added to a list does not take effect instantly on a connector that has it cached: wait for the TTL (for a clean file, up to a week) or, for a blocked application, stop the connector and delete `cache.db`. With On Execute Mode Passive, the first execution after blocking can still be allowed if the file is not cached.

<!-- section: outbreak-control | objectives: 5.5.1 -->
## Outbreak Control lists and exclusions

| List | Action | Key facts |
| --- | --- | --- |
| Custom Detections - Simple | Detect and quarantine files by SHA-256 | Also quarantines earlier copies through Retrospective; add one SHA-256, upload a file (up to 20 MB) or a text file with one SHA-256 per line; files on Cisco's global allowed list or signed by a non-revoked certificate cannot be added |
| Custom Detections - Advanced | User-written signatures (ClamAV formats: MD5, PE section, body-based, extended, logical, icon) | Click Build a Database from Signature Set after every change; works only on files of unknown disposition |
| Custom Detections - Android | Warns the user, who must uninstall the app | Added by uploading the APK |
| Application Control - Blocked Applications | Prevents execution without quarantining | Only executable files are prevented from opening; for unauthorized or vulnerable software awaiting a patch |
| Application Control - Allowed Applications | Never convicts the file | For false positives on custom applications or the standard image |
| Network - IP Block and Allow Lists | Custom IP detections with device flow correlation | IPv4 addresses, CIDR blocks, address and port; up to 60,000 items per policy; allow entries override block entries and the Cisco Intelligence Feed |
| IP Isolation Allow Lists | Addresses reachable during endpoint isolation | Up to 200 IPv4 addresses, no ports |

An IP list entry can include a port. Cisco's example list, whose redundant addresses are combined when processed:

```text
192.168.1.0/23
192.168.1.15:80
192.168.1.135
192.168.1.200
```

The result keeps `192.168.1.0/23` and `192.168.1.15:80`: the plain addresses fall inside the /23, but the address-and-port entry is a different item.

The policy's **Blocked List Data Source** selects Custom (your lists only), Cisco (the Cisco Intelligence Feed, Talos addresses with a poor reputation, flushed every 24 hours) or Custom and Cisco. **Terminate and Quarantine** ends the parent process of a connection to a malicious host if the process came from a file of unknown disposition (Block mode only).

**Endpoint isolation** (Management, Devices, Start Isolation) blocks all network traffic except the Cisco cloud and the IP isolation allow list, so the connector still reports and can be released from the console. Isolation policy options:

- **Allow DNS**: the connector automatically adds the DNS server configured in the endpoint's network settings to the allow list; with the option off, add your DNS servers to the IP isolation allow list by hand.
- **Allow DHCP** (UDP 67 and 68): lets the endpoint obtain or renew a lease; safe to turn off with static addresses, otherwise add the DHCP servers to the allow list by hand.
- **Allow isolation when endpoint is using a proxy**: if the proxy is in the IP isolation allow list, the endpoint can still send and receive traffic through it, which in most cases negates the isolation.

Isolation is supported on Windows connector 7.0.5 and later (x64), Mac connector 1.21.0 and later and Linux connector 1.27.0 and later.

**Exclusions** stop scanning or convicting by threat name, path, file extension, wildcard, process, executable (Exploit Prevention) or IOC. Use them for conflicts with other security software (exclude each product's directory in the other) and for heavily written files such as databases. All new Windows policies include Cisco-Maintained Exclusions for operating system components. Files in an excluded directory are not subject to application blocking or custom detections. A **Threat** exclusion is for a confirmed false positive only, using the exact threat name from the event: even a true-positive detection of that threat name is then neither detected and quarantined nor reported as an event.

> **Exam trap.** One file falsely convicted: add its SHA-256 to an **Allowed Applications** list, not an exclusion, which would blind the connector to everything in that path. A file you want removed everywhere: **Simple Custom Detection** (quarantine plus retrospective). A program you want to stop from running without deleting it: **Blocked Applications**.

<!-- section: events-severity | objectives: 5.6.1 -->
## Events, dispositions and severities

Every file has a **disposition**: **Clean** (known clean or signed with a trusted certificate), **Malicious** (known malware or harmful) or **Unknown** (insufficient data). Threat severity tags are **Critical** (known malware or compromise), **High** (malicious activity with very low false-positive risk), **Medium** (malicious activity with low false-positive risk) and **Low** (an anomaly that may be related to malicious behavior); the event list adds **Informational**.

| Console view | What it shows | Action expected |
| --- | --- | --- |
| Quarantined detections | Malicious events detected and successfully quarantined | None; restore from the quarantine events if the file was a false positive (files stay in quarantine 30 days or until the folder reaches 100 MB) |
| Compromises (Inbox) | Potentially malicious activity that was **not** quarantined and may require action | Investigate, resolve, change status; items kept 30 days |
| Events | All events with type, detection, severity, MITRE ATT&CK details, hostname, time | Filter by search, time range (1 hour to 30 days), type, severity, group, hostname; export JSON or CSV (times in UTC) |

**Indications of compromise** are calculated from events of the last 7 days, and a single Cloud IOC is reported once every four hours per endpoint:

| Indication | Meaning |
| --- | --- |
| Threat Detected | One or more malware detections on the device |
| Executed Malware | A known malware sample was executed; more severe than a detection, because the payload may have run |
| Potential Dropper Infection | A single file repeatedly tries to download malware |
| Multiple Infected Files | Multiple files on the device try to download malware |
| Suspected botnet connection | Outbound connections to a suspected botnet command-and-control system |
| `[Application]` Compromise | A suspicious executable was downloaded and run by the named application, for example Adobe Reader Compromise |
| `[Application]` launched a shell | The application ran an unknown program that launched a command shell, for example Java launched a shell |
| Suspected ransomware | File names matching known ransomware patterns |
| Possible webshell | The IIS worker process (`w3wp`) launched another process such as `powershell.exe` |

Device flow correlation detections name the network threat and its risk level: `DFC.CustomIPList` (a connection to an address in your IP block list), a known botnet participant (low risk), a host previously used for bot command and control (medium risk: check Device Trajectory for files downloaded from it and executed), known ZeroAccess or Zbot command-and-control channels (high risk), and a possible phishing host (medium risk). Device flow correlation is incompatible with applications that do network tunneling, such as VPN.

A **Behavioral Protection** event lists the tactics and techniques, then Observables (files, hosts, IP addresses, with links to the trajectories), Observed Activity (file, process, registry and network events around the detection) and Action (what the connector did; actions happen only in Protect mode).

> **Exam trap.** A quarantined detection is a success, a compromise is not. "Threat Detected" alone can mean the file was caught on disk; "Executed Malware" or "Potential Dropper Infection" means the host needs investigation even if a quarantine followed. A legitimate application that triggers an IOC is fixed with an Allowed Applications entry.

<!-- section: trajectory | objectives: 5.6.1 -->
## Device Trajectory, File Trajectory and prevalence

| View | Scope | What it answers |
| --- | --- | --- |
| Device Trajectory | One device, 30 days of file events (first 500 compromise events) | What happened on this host before and after the compromise: file, network and connector events in time order, parent and child processes, remote hosts, files downloaded by malware; event details give file name, path, parent, hashes, detection name, engine and quarantine action |
| File Trajectory | One SHA-256 across all devices (about 9 million most recent file events) | Where the file is: first seen, last seen, observations, **Entry Point** (first device that saw it), **Created By** (the parent files that created it), Network Profile (IPs, ports, URLs it connected to, where it was downloaded from; empty if the Network engine is disabled) |
| Prevalence (Low Prevalence Executables) | Files executed by few devices in the organization | Targeted threats that common files would hide; Analyze sends a file to File Analysis; Automatic Analysis submits low prevalence executables of chosen groups every 4 hours |

In File Trajectory, a **double circle** around an action means the file was the **source** of the activity; a **single circle** means it was acted upon by another file. Actions include created, copied, moved, executed, opened and scanned, for benign, detected and unknown files.

Investigation order: open the event, pivot to **Device Trajectory** for the parent process and entry vector, then to **File Trajectory** for every other device with the SHA-256, then act (Simple Custom Detection, IP block list, isolation). For an Exploit Prevention event (no quarantine), Cisco advises using Device Trajectory to determine the attack vector and adding it to a Simple Custom Detection list.

> **Exam tip.** "Which device brought the file into the organization?" is File Trajectory's Entry Point. "Which process on this laptop launched it?" is Device Trajectory. "Which files run on only one or two machines?" is Low Prevalence Executables.

<!-- section: key-points -->
## Key points

- Policies apply through groups; child groups inherit the parent's policy.
- Files Audit mode quarantines nothing and does not enforce blocking lists. TETRA or ClamAV only without another antivirus. On Execute Active blocks until a verdict. Cache TTLs: malicious and unknown 1 hour, clean 1 week.
- Simple Custom Detection: SHA-256, quarantine plus retrospective. Advanced: ClamAV signatures, rebuild the database. Blocked Applications: no execution, no quarantine. Allowed Applications: fix a false positive. IP lists: IPv4, CIDR, port; allow beats block.
- Isolation keeps the connector talking to the Cisco cloud and the isolation allow list (up to 200 IPv4 addresses).
- Dispositions Clean, Malicious, Unknown; severities Critical, High, Medium, Low. Quarantined detection = handled; compromise = act.
- Device Trajectory = one host over time; File Trajectory = one file everywhere (Entry Point, Created By, double circle = source).
