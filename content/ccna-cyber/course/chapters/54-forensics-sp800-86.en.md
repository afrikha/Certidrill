When an incident may end in court, in a disciplinary hearing or simply in a dispute about what happened, the data the SOC collects must be complete, unaltered and accounted for. NIST SP 800-86, *Guide to Integrating Forensic Techniques into Incident Response* (August 2006), describes how. The exam topics take four concepts from it: the order in which evidence is collected, data integrity, data preservation and volatile data collection. RFC 3227, *Guidelines for Evidence Collection and Archiving* (2002), gives the classic order of volatility and is taught alongside it.

<!-- section: forensic-process | objectives: 5.6.1, 5.6.2, 5.6.3 -->
## The forensic process

SP 800-86 defines digital forensics as the application of science to the identification, collection, examination and analysis of data **while preserving the integrity of the information and maintaining a strict chain of custody** for the data. Its process has four phases:

| Phase | What happens | Transformation |
| --- | --- | --- |
| Collection | Data related to the event is identified, labeled, recorded and collected, and its integrity is preserved | Media |
| Examination | Forensic tools and techniques extract the relevant information from the collected data while protecting its integrity | Media to data |
| Analysis | The results of the examination are analyzed to answer the questions that started the collection | Data to information |
| Reporting | The results are reported: actions performed, actions still needed, recommended improvements to policies, procedures and tools | Information to evidence |

Data comes from four categories of sources, each with its own chapter in the guide: **data files**, **operating systems**, **network traffic** and **applications**. Forensics supports incident response; not every incident needs it (SP 800-61 notes that most malware incidents don't merit evidence acquisition), so the decision to collect and preserve evidence for possible legal or disciplinary use is taken **before** collection starts. When in doubt, SP 800-86 says to preserve.

<!-- section: collection-order | objectives: 5.6.1 -->
## Evidence collection order

Collection follows three steps: **develop a plan** to acquire the data, **acquire** it, **verify its integrity**. The plan prioritizes sources by three factors:

| Factor | Question |
| --- | --- |
| Likely value | Which source is most likely to answer the question, from the analyst's understanding of the situation and experience? |
| Volatility | How quickly will the data be lost? Volatile data is lost when the system is powered down, with the passage of time, or through other actions on the system |
| Amount of effort required | How much time, equipment and outside help does the source need? (A router's data takes less effort than an ISP's) |

In many cases volatile data comes first, but non-volatile data can be dynamic too: log files that are overwritten as new events occur.

RFC 3227 states the principle as **proceed from the volatile to the less volatile**, with this example order for a typical system:

1. Registers, cache
2. Routing table, ARP cache, process table, kernel statistics, memory
3. Temporary file systems
4. Disk
5. Remote logging and monitoring data relevant to the system
6. Physical configuration, network topology
7. Archival media

Within the volatile operating system data, SP 800-86 gives its own recommended order, from first to last:

1. Network connections
2. Login sessions
3. Contents of memory
4. Running processes
5. Open files
6. Network configuration
7. Operating system time

Network connections and login sessions come first because connections time out and the list of connected users changes; network configuration and OS time change least and come last.

> **Exam trap.** The two lists answer different questions. RFC 3227 orders **all** evidence (CPU registers and cache before memory, memory before disk, disk before backups). SP 800-86's list orders **volatile OS data only**, and puts network connections before memory contents. In both, the backup tape or archived log comes last, and a disk image never comes before memory.

<!-- section: volatile-data | objectives: 5.6.4 -->
## Volatile data collection

Volatile OS data can be collected only from a **live** system that has not been rebooted or shut down since the event. Every action on the system alters it, and powering off or even disconnecting the system can destroy it, so the decision to collect it must be made quickly, ideally from criteria documented in advance. The risks go the other way too: files may change during collection, and a rootkit may return false information.

| Volatile data | What it shows | Tool examples named in SP 800-86 |
| --- | --- | --- |
| Network connections | Current incoming and outgoing connections, listening ports | `netstat` |
| Login sessions | Logged-on users, source address, logon time | `w` (UNIX) |
| Contents of memory | Recently accessed data and files, password hashes, recent commands | Memory acquisition utilities (copy RAM with the smallest footprint) |
| Running processes | Active services and programs, command options, security software that should be running but isn't | `ps` (UNIX) |
| Open files | Files open and the user or process that opened them | `lsof` (UNIX) |
| Network configuration | Hostname, interfaces, current IP and MAC addresses (use the current configuration, not the stored one) | `ifconfig` (UNIX), `ipconfig` (Windows) |
| Operating system time | Current time, time zone, daylight saving settings, to build and correlate timelines | `date` |

**Tool preparation.** Tools run from protected, write-once or write-protected media, never from the suspect system, because its own commands may have been replaced by malicious programs. They should be statically linked (no dependency on the system's libraries), their message digests recorded, and the exact command lines documented. Output goes to separate media (an external drive or a remote system), not to the tool media or the suspect disk.

**Then non-volatile data.** After volatile collection, the analyst decides whether to shut the system down:

| Method | Preserves | Risk |
| --- | --- | --- |
| Graceful OS shutdown | Consistent file systems | Cleanup deletes temporary files and may clear the swap file; memory-resident rootkits disappear and malware can remove its traces |
| Removing power (cord at the back of the computer, laptop battery) | Swap files, temporary data files | Some OSs corrupt open files; some portable devices lose data |

RFC 3227 adds three warnings: don't shut down until collection is complete, don't trust the programs on the system, and remember that disconnecting the network may trigger a "deadman switch" that wipes evidence. SP 800-61 gives a similar example of malware that destroys data when its pings fail.

> **Exam trap.** "Unplug the infected workstation immediately" destroys the network connections, sessions, processes and memory you are told to collect first. When the stem says evidence may be needed, collect volatile data on the live system with trusted tools, **then** decide on shutdown and imaging.

<!-- section: data-integrity | objectives: 5.6.2 -->
## Data integrity

Integrity means proving that the collected data is exactly what was on the source and that the collection did not change the source.

**Write-blockers** prevent a computer from writing to the storage media connected to it. Hardware write-blockers sit between the media and the imaging system; software write-blockers are loaded on the analyst's system before the media is connected. Write-blocking must be enabled for every connected device.

**Message digests** (cryptographic hashes) prove the copy is identical: changing a single bit produces a completely different digest. For a bit stream image, SP 800-86 gives this sequence:

1. Compute and record the digest of the **original** media before imaging.
2. Image the media, then compute the digest of the **copy** and compare it with the original's.
3. Compute the digest of the original **again**, to show the imaging did not alter it.
4. Document all results; store the digests on read-only or write-once media, or print them, and secure them.

```text
Evidence item E-014   500 GB SATA disk, model and serial recorded
SHA-256 original, before imaging   3b7e...c91f
SHA-256 image file E-014.img       3b7e...c91f   match
SHA-256 original, after imaging    3b7e...c91f   match
Imaged by J. Ortiz, 2026-03-02 14:20 UTC, hardware write-blocker in place
```

The 2006 guide names MD5 and SHA-1 as the common algorithms; NIST has since announced that it is transitioning away from SHA-1 for all applications (by December 31, 2030), and current practice uses SHA-256. For logical backups, digests are computed and compared for each file. Every tool used in the collection also gets its digest recorded.

| Copy type | What it captures | Use |
| --- | --- | --- |
| Logical backup | The directories and files of a logical volume; not deleted files or slack space; some tools change file creation times | Collecting files from a live critical server that can't be taken down |
| Bit stream image (disk imaging) | A bit-for-bit copy including free space and slack space; preserves file times | Evidence for prosecution or disciplinary action; any case where file times matter |

> **Exam trap.** A matching hash proves the copy equals the original **at the time of hashing**; it doesn't prove who handled the evidence afterwards. That is the chain of custody's job. And a bit stream image of a whole physical disk can't be validated on a running system, because its contents keep changing.

<!-- section: data-preservation | objectives: 5.6.3 -->
## Data preservation

Preservation keeps evidence usable for as long as it may be needed, and protects it from alteration, loss and accusations of mishandling.

- **Work on copies.** For possible prosecution or disciplinary action, make a bit stream image, label the original media and store it securely as evidence; all analysis uses the copy, so another analyst can always recreate it.
- **Chain of custody.** Keep a log of every person who had physical custody of the evidence, what they did with it and when, where it was stored, and every transfer. RFC 3227 asks where, when and by whom the evidence was discovered, collected, handled and examined, who had custody during which period, and when and how custody changed (including shipping numbers). Chapter 33 covers chain of custody and evidence types.
- **Document the scene.** Before touching the system, photograph or note what the screen shows (including a password-protected screen saver); photograph the setup and cabling. Ideally one **evidence custodian** photographs, documents and labels every item and records every action.
- **Secure the scene and the items.** Restrict physical access (a guard at the door), list the users who have access to the computer, inventory and label every component after power-off (model, serial number, connections), use antistatic bags and bracelets, seal and pack items for transport.
- **Store securely.** A secure storage facility with documented, restricted access (prepared in the preparation phase of SP 800-61).
- **Retain.** Keep evidence as long as legal action may need it, within data retention rules and storage cost (SP 800-61 post-incident activity).

Collected media can also hold sensitive data unrelated to the investigation (medical or financial records), so access to the copies must be restricted as well.

<!-- section: key-points -->
## Key points

- SP 800-86 forensic process: collection, examination, analysis, reporting (media → data → information → evidence), with integrity and chain of custody throughout.
- Acquisition plan priorities: likely value, volatility, effort. Plan, acquire, verify integrity.
- RFC 3227 order of volatility: registers and cache; routing table, ARP cache, process table, kernel statistics, memory; temporary file systems; disk; remote logs; physical configuration and topology; archival media.
- SP 800-86 volatile OS data order: network connections, login sessions, memory, running processes, open files, network configuration, OS time.
- Collect volatile data from the live system with trusted, statically linked tools on protected media, output to separate media; then choose graceful shutdown or power removal.
- Integrity: write-blocker, hash the original, hash the copy, re-hash the original, record the digests securely. Bit stream image for evidence; logical backup misses deleted files and slack space.
- Preservation: analyze copies, keep a chain of custody, document and secure the scene, store and retain evidence under policy.
