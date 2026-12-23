An alert says that an endpoint may be compromised. The questions are the same for a desktop, a laptop, a camera or a phone, but the evidence, the tools and the ways to isolate differ. Exam items give a platform and one constraint, such as no agent, a personal device or a user who travels, and ask for the next step.

<!-- section: common-steps | objectives: 3.5.1 -->
## The same steps for every platform

| Step | Question | Output |
| --- | --- | --- |
| 1. Validate | True positive? Is there an approved change, a test, a second source? | Decision to open a case |
| 2. Identify | Which device, owner, function, location, data? Managed or personal? | Priority, and what you are allowed to do |
| 3. Preserve | What disappears first? | Volatile data, logs exported, hashes recorded |
| 4. Contain | How to stop the damage with the least loss? | Isolation, account and address blocks |
| 5. Analyze | What started it, with which account, what persists, what left? | Timeline and root cause |
| 6. Scope | Which other devices show the same signs? | List of affected assets |
| 7. Eradicate and recover | Clean, rebuild, reset or replace? | Trusted device, changed credentials |
| 8. Record and learn | What was missing? | Report, new detection, updated playbook |

Steps 3 and 4 compete. Collect volatile data first when the device is stable and the collection takes minutes; contain first when damage is in progress, such as files being encrypted or data leaving. **Network isolation** usually reconciles them: the device stays on, memory survives, and the attacker loses access.

SP 800-61 Rev. 3 also asks you to look for signs on **other potential targets**, not only on the known device.

> **Exam trap.** Isolation isn't a guarantee. SP 800-83 warns that some malware causes additional damage when connectivity is lost, for example by overwriting the disk. Isolate, then keep watching the device and eradicate soon.

<!-- section: platform-matrix | objectives: 3.5.1 -->
## What changes with the platform

| | Desktop | Laptop | IoT device | Mobile device |
| --- | --- | --- | --- | --- |
| Main evidence | EDR, OS logs, memory, disk | The same, plus activity off the network | Network records, management console, configuration | MDM and mobile threat defense, app list, cloud and sign-in logs |
| Agent possible? | Yes | Yes, reports when online | Usually not | An app with limited visibility |
| Memory and disk image | Yes | Yes, with the encryption key | Rarely; vendor tools or hardware access | Specialized tools, often needs the unlock code |
| Isolation | EDR, switch port, quarantine VLAN | EDR, through any network | Switch port, access list, VLAN | Block access to company resources; airplane mode or shielded container |
| Recovery | Rebuild from a trusted image | The same | Reset, trusted firmware, new password, or replace | Remove the app, reset the device |
| Typical constraint | None | Remote user, sleep, battery | Physical function, no logs, no patch | Privacy, personal ownership, data carrier |

> **Exam tip.** Look for the word that eliminates options: "unmanaged" removes EDR, "camera" removes the agent and usually the disk image, "personally owned" removes the full wipe without authority, "currently traveling" removes the switch port.

<!-- section: desktop | objectives: 3.5.1 -->
## Desktop: from the process to the cause

Event 4688 records a process creation on Windows. The values are invented; the second extract comes from the same computer:

```text
4688  A new process has been created.      2026-12-16 13:04:12 UTC   WS-2231
  Creator Subject       Account Name: h.vogel   Account Domain: EXAMPLE   Logon ID: 0x5C21F
  New Process ID        0x1a2c
  New Process Name      C:\Users\h.vogel\AppData\Local\Temp\lblview.exe
  Token Elevation Type  %%1938
  Creator Process Name  C:\Program Files\Microsoft Office\root\Office16\WINWORD.EXE
  Process Command Line

C:\> netstat -ano
  Proto  Local Address        Foreign Address      State        PID
  TCP    10.20.14.52:50388    198.51.100.61:443    ESTABLISHED  6700
```

- **Proves**: Word started a program from a temporary folder in `h.vogel`'s session. `0x1a2c` is 6700 in decimal, so if the process hasn't been restarted, it is the one connected to 198.51.100.61. A process ID is unique only while the process runs: compare start and end times before you link two events, also for the creator process. `%%1938` is a limited token: the program did not start with administrator rights.
- **Does not prove**: that the user acted knowingly, or what was sent. The empty command line isn't suspicious: Windows leaves this field empty until a policy enables it.
- **Next**: isolate through EDR, collect volatile data, find the document and its origin, search other computers for the same file hash, path and address.

The Logon ID links the process to its logon event (4624), whose type and source address show how the session was opened: 2 at the keyboard, 3 over the network, 7 screen unlocked, 10 Remote Desktop.

On Linux, `/proc/PID/exe` still opens a program that was deleted from the disk while it runs: copy it before the process ends. On macOS, a launch agent with `KeepAlive` starts the program again when you stop it, and `RunAtLoad` starts it when the agent is loaded: unload the agent and delete its file.

For volatile data, SP 800-86 recommends this order: **network connections, login sessions, contents of memory, running processes, open files, network configuration, operating system time**. Then choose how to stop the computer, if you must:

| Method | Advantage | Risk |
| --- | --- | --- |
| Graceful shutdown | Files stay consistent: generally best when a power cut could corrupt open files | Can delete temporary files, and malware may remove its traces |
| Remove power | Keeps swap and temporary files: choose it when they matter or when malware could react to a shutdown | Can corrupt open files |
| Leave on, isolated | Keeps memory | The malware still runs |

Both ways of stopping lose the memory. With an encrypted disk, get the recovery key first.

> **Exam trap.** "Reboot and run an antivirus scan" destroys the memory and answers no question. It is almost never the first step.

<!-- section: laptop | objectives: 3.5.1 -->
## Laptop: the device that isn't there

The analysis is that of a desktop; the difficulties come from mobility:

| Difficulty | Step |
| --- | --- |
| It was compromised on another network | Use EDR data and cloud logs: your firewall saw nothing |
| It is offline or asleep | Prepare the isolation so that it applies when it reconnects; block the account and VPN access now |
| Its address changes | Search by host name, device ID or MAC address, not by IP address; use DHCP and VPN logs to translate |
| Its user signs in without a domain controller | Read the laptop's own log: logon type 11 (CachedInteractive) leaves no trace in the central logs |
| Evidence is far away | Remote collection through EDR, or shipment with a chain of custody |
| Its events reach the SIEM late, after it reconnects | Sort by the time of the event, not by the time of arrival |
| Full disk encryption | Save the recovery key before any change to its management: with Microsoft Intune, back up the BitLocker key and the local administrator credentials before you retire or delete the device |

An EDR isolation such as the one of Cisco Secure Endpoint blocks all traffic except with the vendor's cloud and the addresses on an allow list. It works on any network, for Windows, macOS and Linux connectors, and it is reversible. Prepare for VPN users: with some products, a laptop behind a **full tunnel** can't reach the vendor's cloud once isolated, so the agent's traffic needs a split tunnel.

> **Exam trap.** For an employee who works from a hotel, "disable the switch port" and "move it to the quarantine VLAN" are impossible. The valid answers are EDR isolation, revoked sessions and blocked VPN access.

<!-- section: iot | objectives: 3.5.1 -->
## IoT: investigate from the network

NIST IR 8228 explains why the usual method fails: an IoT device may not log its security events, support an agent or give access to forensic tools. So the network and the management system become the main sources.

Flow records of a surveillance camera, whose only normal peer is the video recorder 10.40.1.10 (invented values):

```text
Start (UTC)  Src IP      Src Port  Dst IP        Dst Port  Proto  TCP Flags  Packets  Bytes
02:10:00     10.40.7.19  554       10.40.1.10    50814     TCP    PA         48210    61.2 M
02:14:31     10.40.7.19  41020     203.0.113.55  8443      TCP    SPA        22       2.9 K
02:14:58     10.40.7.19  41022     198.51.100.4  23        TCP    S          1        44
02:14:58     10.40.7.19  41024     198.51.100.5  23        TCP    S          1        44
02:14:58     10.40.7.19  41026     198.51.100.6  23        TCP    S          1        44
02:15:31     10.40.7.19  41030     203.0.113.55  8443      TCP    SPA        20       2.7 K
```

- **Proves**: the camera contacted an unknown outside address twice, 60 seconds apart, and tried to open Telnet connections to consecutive addresses. It still sends video to the recorder, from its own port 554, because the recorder opened that connection.
- **Does not prove**: how it was compromised; a cloud function of the vendor could explain the sessions on port 8443, but not the scan.
- **Next**: follow this order.

1. **Baseline**: compare with an identical camera and with the vendor's list of addresses.
2. **Capture** its traffic at the switch before you touch it, and export configuration and accounts from the management console.
3. **Check the function**: what stops if this device stops? For a medical or industrial device, the operator or the safety officer decides.
4. **Contain in the network**: allow only the recorder, block everything else.
5. **Find the cause**: default password, exposed administration port, old firmware.
6. **Eradicate**: a restart may remove malware that lives only in memory, but the weakness remains. Reset, install firmware from the vendor, change the password, close the exposed service; replace the device if no correction exists.
7. **Scope**: all devices of the same model and all devices that share the password.

> **Exam trap.** Restarting first loses the volatile evidence, and the same password lets the infection return within minutes.

<!-- section: mobile | objectives: 3.5.1 -->
## Mobile: respect the lock, the radio and the owner

Mobile threat defense (MTD) products look for malicious or sideloaded apps, network attacks, phishing and risky configurations; mobile device management (MDM) gives inventory, compliance and remote actions. A combined alert (invented summary, not the screen of a product):

```text
Device        Android phone, personally owned, work profile     User  p.lind
MTD           Sideloaded app "Parcel Tracker" (org.example.parcel)   Risk: high
Permissions   Accessibility service: on    Notification access: on
Network       org.example.parcel -> sync.example.net, every 10 min, mobile data
MDM           Not compliant since 2026-12-16 07:31 UTC   Last check-in 09:02 UTC
```

- **Proves**: an app from outside the official store has two powerful permissions, and regular traffic that your network never sees (mobile data).
- **Does not prove**: that data was stolen. But ATT&CK describes both permissions as means to read the screen or one-time codes in notifications, so treat the user's accounts as exposed.
- **Next**: block the device's access to company resources (Conditional Access or MDM), revoke the sessions, change the passwords **from another device**, read the sign-in logs since the installation, and find how the app arrived (text message, QR code, web page).

If the phone itself is evidence, SP 800-101 gives three ways to cut the radio, each with a drawback:

| Method | Drawback |
| --- | --- |
| Airplane mode | Requires handling the device: document it; some services such as GPS can stay active |
| Turn it off | May require a PIN or code at the next start, which can block the analysis |
| Shielded container | Uses more battery; protection is not always complete |

A phone found **unlocked** deserves priority: its data may become inaccessible once it locks. Note the time it shows, keep it charged, and collect synchronized data from the computer or cloud account too.

| Action | Effect | Use it when |
| --- | --- | --- |
| Remove the app | The rest is kept | The app is identified and the platform isn't modified |
| Selective removal (*Retire* in Intune) | Removes company data and management; personal data stays | Personal device, or the employee leaves |
| Full wipe | Factory reset: **evidence is lost** | Lost device at risk, or platform compromise after collection |

Both commands need the device to connect; a phone that is off is not wiped. SP 800-124 calls remote wipe unreliable as the only protection.

> **Exam trap.** Rooting or jailbreaking disables protections of the platform, so the answers of an agent on such a device can't be trusted. Block its access and reset it; removing one app isn't enough.

<!-- section: scope-close | objectives: 3.5.1 -->
## Scope, eradicate, close

Search the signs of the first device on all the others, with the source that fits each platform: EDR query for computers, flow and DNS records for IoT, MDM app inventory for phones. Count the devices that did **not** answer: they are **unknown**, not clean.

Clean or rebuild? SP 800-83 recommends rebuilding when an attacker gained administrator access, when system files were replaced, or when the actions performed on the host are unknown. If you clean, remove **every** persistence entry, including a task whose script creates the file again. Then change the credentials used **on** the device, close the entry point, and reconnect under closer monitoring for a fixed period.

| Situation | Best next step |
| --- | --- |
| Stolen laptop, encrypted, switched off | Disable the account and certificates, queue the wipe, assess the data |
| Infusion pump with unknown traffic | Call the clinical owner; restrict the network without stopping the pump |
| Personal phone, owner refuses collection | Block company access, selective removal; ask legal for the rest |
| Alert on a device missing from the inventory | Locate it: ARP table of the gateway (IP to MAC), MAC address table (port), CDP or LLDP if the port leads to another switch, then repeat there. Then identify the owner |

> **Exam trap.** The alert disappears after cleaning, and the case is closed without the entry point. Expect a new infection.

<!-- section: key-points -->
## Key points

- Same steps everywhere; the platform changes the evidence and the method.
- Isolation usually beats a shutdown: it keeps the memory. Contain first when damage is in progress.
- SP 800-86 order for volatile data: network connections, login sessions, memory, processes, open files, network configuration, time.
- Windows 4688: the process ID is hexadecimal and can be reused later; the command line is empty until a policy enables it.
- Laptop: use EDR isolation and account blocks; search by device identity, not by address.
- IoT: no agent, few logs. Capture and flows first, contain in the network, protect the function, correct the password and the firmware.
- Mobile: check ownership, cut access to company data, isolate the radio. Retire keeps personal data; a full wipe destroys evidence.
- No closure without the entry point.
