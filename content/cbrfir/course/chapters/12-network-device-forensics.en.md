A compromised router, switch or firewall sees all the traffic, runs no endpoint agent, and loses most of its evidence at the first reload. Topic 1.2 asks you to describe how such a device is examined: what to protect first, what to collect, in which order, and how to read the results. Cisco publishes a forensic data collection procedure for each operating system; this chapter follows the IOS XE one, compares it with ASA, Secure Firewall Threat Defense (FTD) and NX-OS, then adds the evidence kept outside the device.

<!-- section: device-evidence | objectives: 1.2.1 -->
## What is different about a network device

You can't image the disk of a core switch on a bench. The examination relies on commands run on the suspect device itself, on files copied off it, and on what other systems recorded about it.

| Where | Evidence | Survives a reload? |
| --- | --- | --- |
| Device memory | Running processes and code, running configuration, routing and ARP tables, NAT translations, ACL counters, buffered log | No |
| Device storage | System images and packages, startup configuration, `tracelogs`, crashinfo and core files | Yes |
| Boot settings | Configuration register, ROMMON variables, boot statements | Yes |
| Other systems | Syslog server, TACACS+ accounting, NetFlow collector, configuration archive, change tickets | Yes, out of the attacker's direct reach |

Three rules follow:

- **Do not reboot.** Cisco's guides open with this warning: RAM, routing and ARP tables, NAT translations and ACL counters would be lost. An implant that lives only in memory would disappear with its evidence.
- **Isolate the device before the examination.** Cisco recommends it, so that an attacker can't watch the commands or unload an implant remotely. Isolation means moving traffic to a standby device and restricting access, not cutting the power. Use the console or an out-of-band network.
- **Trust the device's own answers with care.** A modified system can lie about itself. Cisco's integrity document notes that a hash computed on the device "implies trust in the onboard" command: repeat the check on a copy, on another machine.

> **Exam trap.** "Reload the router to clear the malicious code, then collect `show tech-support`" is wrong twice: the volatile evidence is gone, and if the image on flash was modified, the reload starts it.

<!-- section: iosxe-procedure | objectives: 1.2.1 -->
## The IOS XE procedure, step by step

The order goes from harmless commands to the one that may crash the platform:

| Step | What you do | Main commands |
| --- | --- | --- |
| 1. Problem description | Write why the device is suspect (unexplained configuration change, unusual traffic, odd logs); check its release in the Cisco Software Checker | none |
| 2. Runtime environment | Collect the state of the system, its hosted applications and shell logs; read the memory maps of the IOS process | `show tech-support`, `show iox`, `show app-hosting list`, `dir harddisk:/tracelogs`, `show platform software process memory rp active name iosd smaps` |
| 3. Image hashes | Identify the image that booted, hash every image, compare with Cisco's published values | `show version`, `dir all-filesystems`, `verify`, `verify /sha512` |
| 4. Digital signatures | Compare the signature of the file with that of the running software | `show software authenticity file`, `show software authenticity running` |
| 5. Text memory export | Copy the code section of memory off the device; hash it on both sides | `dir system:memory`, `copy system:memory/text`, `verify /md5 system:memory/text` |
| 6. Core file | Generate a core of the IOS process, hash it, copy it. **May reboot the platform** | `request platform software process core ios rp active` |

Practical points that questions use:

- The guide enables `service internal` for some commands and removes it at the end. That is a **configuration change made by the examiner**: record it with its time, or it will look like the attacker's.
- `show tech-support` can be redirected to a server. Write outputs off the device; filling its flash may overwrite deleted files.
- A `.bin` system image is verified as one file. If the device boots from `packages.conf`, verify `packages.conf` itself and **each unique** package file that it lists (the same file often appears on several lines).
- Before step 6, every other step is finished, a maintenance window is agreed and, if possible, a standby route processor or device carries the traffic.

> **Exam tip.** Ordering questions follow this logic: describe and isolate, collect the runtime state, verify files, verify signatures, export memory, and only then force a core. The outputs and hashes go to a Cisco TAC service request.

<!-- section: reading-results | objectives: 1.2.1 -->
## Reading the results

First result, step 4, trimmed. The router has been running for 212 days:

```text
R1# show software authenticity file bootflash:isr4300-universalk9.SPA.bin
Image type                    : Production
    Signer Information
        Common Name           : CiscoSystems
        Organization Unit     : IOS-XE
        Organization Name     : CiscoSystems
    Certificate Serial Number : 64C1F20A
R1# show software authenticity running
SYSTEM IMAGE
Image type                    : Production
    Signer Information
        Common Name           : CiscoSystems
        Organization Unit     : IOS-XE
        Organization Name     : CiscoSystems
    Certificate Serial Number : 5A94807E
```

- **Proves:** the software in memory isn't the one in that file. Cisco expects the two certificate serial numbers to be the same.
- **Doesn't prove:** a compromise. An administrator may have copied a new image under the same name and not reloaded yet. Both are signed by Cisco.
- **Next:** check the change records and the file date, hash the file and compare it with Cisco's value, export the text section. Don't reload to "make them match".

Second result, step 3. `verify` prints an embedded hash and a computed hash:

| Result | Reading |
| --- | --- |
| Embedded = computed, and equal to Cisco's published value | The file on storage is genuine. It says nothing about the code running in memory |
| Embedded different from computed | The file is corrupt or modified. Copy it to a safe place and verify the copy |
| Hash on the device matches, hash of the copy doesn't | Bad transfer or a lying device: copy again, and treat the device's own checks as unreliable |

Third result, step 2, the memory map (`smaps`) of the IOS process. Each segment has permissions and a `Private_Dirty` value, the private memory written since it was mapped:

```text
address               perms offset   dev   inode  pathname
10b0000000-10b04c1000 rwxp  00000000 00:00 0
Private_Dirty:       96 kB
```

Program code is normally readable and executable, not writable (`r-xp`). The guide looks for executable segments with a non-zero `Private_Dirty`: this one is writable **and** executable, with 96 kB written, which may indicate tampering. Data segments (`rw-p`) with dirty pages are normal. Next: continue the procedure, export the memory, send it to TAC.

MITRE ATT&CK names the behavior **Modify System Image** (T1601), with two sub-techniques, Patch System Image and Downgrade System Image: the change can be made in storage, for the next boot, or live in memory.

> **Exam trap.** A correct image hash clears the **file**, not the **device**. If the memory map is suspicious and the hash is good, the answer is an in-memory modification, not "false positive".

<!-- section: boot-config-shell | objectives: 1.2.1 -->
## Boot settings, configuration and shell access

`show version` answers several questions at once.

| Observation | Normal | Suspicious |
| --- | --- | --- |
| Uptime and reload reason | Matches a maintenance window | Unscheduled reload; Cisco asks to investigate it |
| Configuration register | `0x2102`, the default | Another value, such as `0x2142`, which ignores the startup configuration |
| System image file | The approved image and location | Another file name, or an image loaded from the network |
| ROMMON variables | `BOOT` points to the approved image | Extra variables. Reading them needs a reload, so do it last |

Then compare configurations: running against startup (a change never saved), and both against the last archived copy. Look for new local users, tunnels, mirroring sessions, changed ACLs, logging or AAA servers, and new `boot` statements.

Access to the underlying Linux shell is rare and leaves a trace. IOS XE logs a message like this one, and keeps a `system_shell` file in `tracelogs`:

```text
*Jun 18 19:06:34.630: %IOSXE-5-PLATFORM: SIP0: %SYSTEM-3-SYSTEM_SHELL_LOG: Shell ended: con 0
```

It proves that a platform shell session ended on the console line. It doesn't tell who opened it: ask for the change ticket; without one, investigate. The leading asterisk is also a clue: the device didn't consider its clock authoritative, so check this time stamp before you use it. Note the difference between the device clock and UTC, and the time zone of each source, then convert every record to UTC.

<!-- section: other-platforms | objectives: 1.2.1 -->
## ASA, FTD and NX-OS

The logic is the same (don't reboot, isolate, describe, collect, verify, then memory); the commands and the point of no return change:

| Platform | Particular steps | What reloads or disturbs it |
| --- | --- | --- |
| IOS XE | `packages.conf` packages, `smaps`, text export | The process core request may reboot the platform |
| ASA | `show tech-support detail`; in multiple context mode, work from the **system** context; text section hashed with `verify /sha-512 system:/text`; SSL VPN customization and plug-ins exported and hashed; ROMMON variables `ADDRESS`, `SERVER` and `IMAGE` are empty by default, and values there may point to an image loaded from the network | `crashinfo force page-fault` reloads at once; the ROMMON check needs a reload |
| FTD on the 1000, 2100 and 3100 series | FXOS and FTD collected separately; system files checked in expert mode with `verify_file_integ.sh` | Forced crashinfo, ROMMON check |
| NX-OS | `show tech-support details`, `show software authenticity`; cores of chosen processes, `show sockets connection`, guest shell, Docker containers | Dumping some processes may affect traffic; enabling `feature bash-shell` changes the configuration |

The ASA guide doesn't apply to FTD, even on similar hardware: Cisco has a guide per system, and one for the Firewall Management Center. Devices that host containers or a guest shell have **two** systems to examine: a clean NX-OS or IOS XE doesn't clear the hosted application. On NX-OS, list the packages and package history of the guest shell, then the Docker images, containers and networks. If the Docker service is stopped and bootflash holds no `dockerpart` file, don't start it.

> **Exam trap.** The core dump gives the richest evidence and is the most disruptive step. If the stem says the firewall is in production and other evidence is still missing, `crashinfo force page-fault` isn't the next step.

<!-- section: off-device | objectives: 1.2.1 -->
## Evidence the attacker can't edit

Records already sent elsewhere are the most reliable part of the case. On the device itself, the configuration logger helps if it was enabled before the incident: it is **disabled by default**, keeps 100 entries by default (1,000 at most), and records only complete commands typed in configuration mode, not those applied from a file with `copy`. Disabling the logger purges its entries, so a log that starts just after the incident deserves a question.

```text
R1# show archive log config all
 idx   sess   user@line         Logged command
  41     12   netadmin@vty2     interface Tunnel77
  42     12   netadmin@vty2     tunnel destination 203.0.113.50
  43     12   netadmin@vty2     no logging host 192.0.2.20
```

- **Proves:** one session of the account `netadmin`, on line `vty2`, created a tunnel to an outside address, then stopped sending logs to the syslog server.
- **Doesn't prove:** who used the account, or when (this table prints no time).
- **Next:** find the session in TACACS+ accounting (user, time, source address), and look at the syslog server: messages from R1 stop at that moment. The silence dates the event.

NetFlow gives an independent view. Cisco advises collecting it **before and after** the suspect device, because a compromised device may falsify its own export. This record comes from the upstream router; ports are in hexadecimal:

```text
SrcIf   SrcIPaddress   DstIf   DstIPaddress    Pr SrcP DstP  Pkts
Gi0/1   10.10.255.1    Gi0/0   203.0.113.50    06 C3F2 01BB  4182
```

10.10.255.1 is the loopback of R1. Protocol 06 is TCP, port `01BB` is 443: the **router itself** opened an HTTPS connection to the tunnel address. An infrastructure device has few legitimate destinations (NTP, syslog, AAA, monitoring), so any other is an anomaly. The record shows no content. Other signs listed by Cisco: scans from infrastructure devices, one-way ICMP or UDP flows with long payloads, traffic that leaves an interface without having entered another.

| Missing before the incident | What it costs, and the fix |
| --- | --- |
| Remote syslog | Local buffer lost with the device: `logging host` |
| Time stamps and NTP | Events can't be ordered: `service timestamps log datetime msec show-timezone`, authenticated NTP |
| Command accounting | No record of who typed what: TACACS+ accounting for EXEC and commands (command accounting isn't supported with RADIUS) |
| Configuration logger and archive | No "before" to compare with: `archive`, `log config`, `logging enable`, `notify syslog`, `hidekeys` |

<!-- section: conclude-escalate | objectives: 1.2.1 -->
## Concluding and escalating

| Finding | Conclusion | Next step |
| --- | --- | --- |
| Hashes, signatures and memory normal; unknown configuration change | Misuse of valid credentials is the likely explanation | Rotate credentials and keys, restrict management access, review other devices |
| File hash wrong | Image modified or corrupt | Preserve the file, open a TAC case, rebuild from a trusted image after collection |
| Memory modified, file correct | Implant in memory | Preserve memory; a reload would remove it but not the way in |
| Everything normal, traffic still abnormal | Not cleared: the checks have limits | Collect flows on both sides, escalate |

Cisco's escalation guidance separates three contacts: **TAC** when you don't know whether a vulnerability is involved, **PSIRT** when the compromise seems linked to a known advisory or a new vulnerability in a Cisco product, **Talos Incident Response** when an incident is active. After collection, recovery means a trusted image, a reviewed configuration (never a blind restore of the last backup) and new secrets: every password, SNMP community and key stored on the device is presumed known.

<!-- section: key-points -->
## Key points

- Never reboot first: RAM, routing and ARP tables, NAT translations and ACL counters are volatile. Isolate, use the console, record every command.
- IOS XE order: description, runtime environment, image hashes, signatures, text memory export, core file last because it may reboot the platform.
- `verify` checks a file; `show software authenticity running` against `file` compares certificate serial numbers; `smaps` shows executable memory that was changed.
- A good file hash doesn't clear the memory. A mismatch between running and stored software isn't yet a compromise: check changes, don't reload.
- `packages.conf`: verify the file itself and each unique package. Repeat hashes on another machine.
- ASA: system context, `crashinfo force page-fault` reloads. NX-OS: also guest shell and containers.
- Syslog, TACACS+ accounting, NetFlow from neighbors and configuration archives are out of the attacker's direct reach; the configuration logger is off by default.
- TAC, PSIRT or Talos Incident Response, depending on what is known. Recover with a trusted image, a reviewed configuration and new secrets.
