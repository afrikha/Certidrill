Every endpoint runs an operating system with its own accounts, permissions, antimalware, firewall and command line. A support technician must know where these controls live on Windows, macOS and Linux, how to check them, and how attackers try to gain more rights than they were given. The second half of the chapter covers the three endpoint tools the exam names to gather security information: `netstat` (connections and listening ports), `nslookup` (name resolution) and `tcpdump` (packet capture).

<!-- section: os-security-features | objectives: 3.1.1 -->
## Windows, macOS and Linux security at a glance

The three systems solve the same problems with different tools. The exam expects you to recognize the name of each control and the platform it belongs to.

| Control | Windows | macOS | Linux |
| --- | --- | --- | --- |
| Accounts and admin rights | Local or domain accounts; members of the local Administrators group are admins | Standard and administrator accounts | `root` (UID 0); ordinary users gain rights through `sudo` |
| Elevation prompt | User Account Control (UAC) | Administrator password prompt | `sudo` asks for the user's own password |
| Antimalware | Microsoft Defender Antivirus (the exam topics' "Windows Defender"), in the Windows Security app | XProtect (built-in signatures), Gatekeeper (checks that downloaded apps are signed and notarized) | Not built in; an antimalware product is installed when policy requires it |
| Host firewall | Windows Firewall | Application firewall (System Settings, Network, Firewall) | Netfilter, managed with `nftables`, `iptables`, `firewalld` or `ufw` |
| Disk encryption | BitLocker | FileVault | LUKS (dm-crypt) |
| Updates | Windows Update | Software Update | Package manager (`apt`, `dnf`) |
| Logs | Event Viewer | Console app, `log show` | `/var/log/`, `journalctl` |
| Shell | Command Prompt (`cmd.exe`), PowerShell | Terminal (`zsh` by default) | Terminal (`bash` on most distributions) |

Hardening an operating system follows the same steps everywhere: install updates, remove or disable unused software and services, use standard accounts for daily work, turn on the firewall and antimalware, encrypt the disk, require a screen lock, and keep an operating system version that still receives security updates. Windows 10 reached its end of support on 14 October 2025: a Windows 10 computer no longer receives regular security updates and should be upgraded or replaced.

> **Exam trap.** An unsupported operating system is a vulnerability in itself, even fully patched to its last update: new flaws will never be fixed. "Install the latest updates" does not solve it; upgrading or isolating the system does.

<!-- section: defender-host-firewall | objectives: 3.1.2 -->
## Microsoft Defender Antivirus and host-based firewalls

**Microsoft Defender Antivirus** is built into Windows and appears in the **Windows Security** app, under **Virus & threat protection**. Its main features:

- **Real-time protection**: scans files when they are opened, downloaded or run.
- **Cloud-delivered protection**: sends suspicious items' metadata to Microsoft for a fast verdict on new threats.
- **Security intelligence updates**: the signature definitions, updated several times a day.
- **Tamper protection**: blocks changes to security settings made by malware or unauthorized tools.
- **Scans**: quick, full, custom and Microsoft Defender Offline (see the malware removal chapter).

PowerShell checks and actions (an elevated prompt may be needed):

```powershell
Get-MpComputerStatus          # protection status: real-time protection, signature age, last scans
Update-MpSignature            # download the latest security intelligence
Start-MpScan -ScanType QuickScan
Get-MpThreatDetection         # history of detections on this computer
```

A **host-based firewall** filters the traffic entering and leaving one computer, with rules that can name a program, not only addresses and ports. It protects a laptop on an untrusted network (hotel, airport) and blocks traffic between hosts of the same subnet, which never crosses the network firewall.

**Windows Firewall** (the service is still displayed as Windows Defender Firewall) is on by default. By default it **blocks inbound** traffic unless it answers a connection the computer started or matches an allow rule, and **allows outbound** traffic unless a rule blocks it. It applies one of three **profiles** depending on the network: **Domain** (a domain controller is reachable), **Private** (a network the user marked as private) and **Public** (any other network, the most restrictive).

```powershell
Get-NetFirewallProfile | Format-Table Name, Enabled, DefaultInboundAction, DefaultOutboundAction
```

On Linux, `sudo ufw status verbose` (Ubuntu) or `sudo firewall-cmd --list-all` (Red Hat family) shows the active rules.

> **Exam trap.** A host-based firewall filters connections; it does not find malware in files (that is antimalware). And a host firewall does not replace the network firewall: they are two layers of defense in depth.

<!-- section: cli-powershell | objectives: 3.1.3 -->
## Command line and PowerShell

The command line lets a technician check many settings quickly and script the checks. Windows has two shells: **Command Prompt** (`cmd.exe`, classic commands such as `ipconfig`, `netstat`, `whoami`) and **PowerShell**, whose commands (cmdlets) follow a **Verb-Noun** pattern (`Get-Process`, `Get-LocalUser`) and return objects that can be filtered and sorted. macOS and Linux use a Unix shell (`zsh`, `bash`).

| Task | Command Prompt | PowerShell | Linux / macOS |
| --- | --- | --- | --- |
| Who am I, which groups and privileges | `whoami /groups`, `whoami /priv` | `whoami /groups` | `id` |
| List local users | `net user` | `Get-LocalUser` | `cat /etc/passwd` |
| List administrators | `net localgroup administrators` | `Get-LocalGroupMember -Group "Administrators"` | `getent group sudo` (Debian, Ubuntu) or `getent group wheel` (Red Hat family) |
| List running processes | `tasklist` | `Get-Process` | `ps aux` |
| Network configuration | `ipconfig /all` | `Get-NetIPConfiguration` | `ip a` (Linux), `ifconfig` (macOS) |

Commands that change the system need elevation: **Run as administrator** on Windows, `sudo` on Linux and macOS.

PowerShell's **execution policy** decides which scripts may run: `Restricted` allows individual commands but no scripts; `RemoteSigned` requires a trusted signature on scripts downloaded from the internet. The default depends on the Windows edition and PowerShell version, so check it with `Get-ExecutionPolicy -List` rather than assume it. Microsoft states that it is not a security boundary but defense in depth: it prevents accidental script runs, and a user can easily bypass it. Attackers use PowerShell because it is already installed and trusted ("living off the land"), so its activity is logged and monitored, not just blocked.

```powershell
Get-ExecutionPolicy -List
```

> **Exam tip.** When a question asks which tool lets a technician automate a security check across Windows computers, the answer is PowerShell (a script), not a graphical console.

<!-- section: file-permissions | objectives: 3.1.4 -->
## File and directory permissions

**Windows (NTFS).** Each file and folder has an access control list (ACL) of entries granting or denying rights to users and groups. The basic permissions are **Full control**, **Modify**, **Read & execute**, **List folder contents** (folders), **Read** and **Write**. Rules to remember:

- Permissions are **inherited** from the parent folder unless inheritance is disabled.
- An explicit **Deny** wins over an Allow at the same level.
- When a folder is shared over the network, the **share permissions** and the **NTFS permissions** both apply to network users: the share must allow the access, and the NTFS permissions on the folders restrict it to what each user needs.

`icacls` displays or changes ACLs. In its output, letters show the rights (`F` full, `M` modify, `RX` read and execute, `R` read, `W` write) and `(I)` marks an inherited entry; `(OI)(CI)` means the entry applies to files and subfolders.

```text
C:\>icacls D:\Finance
D:\Finance BUILTIN\Administrators:(OI)(CI)(F)
           EXAMPLE\Finance-Staff:(OI)(CI)(M)
           EXAMPLE\Interns:(OI)(CI)(RX)
```

**Linux and macOS.** Each file has an owner, a group and three permission sets: **owner**, **group**, **others**, each with **r** (read, 4), **w** (write, 2) and **x** (execute, 1; for a directory, enter it).

```bash
ls -l /var/log/auth.log
# -rw-r----- 1 syslog adm 48213 Dec  8 09:12 /var/log/auth.log
chmod 640 report.txt        # owner rw-, group r--, others ---
sudo chown alice:finance report.txt
```

`640` = owner 6 (4+2, read and write), group 4 (read), others 0 (nothing). The **setuid** bit makes a program run with its owner's rights (for example `passwd` runs as root): a setuid program owned by root that users can modify is a privilege escalation path.

Apply **least privilege**: users get only the rights their job needs, write access to sensitive data is limited to a group, and nobody browses the web or reads e-mail with an administrator account.

> **Exam trap.** Giving "Everyone: Full control" or `chmod 777` makes a problem disappear by removing all protection. The right fix grants the specific right (read, modify) to the specific group that needs it.

<!-- section: privilege-escalation | objectives: 3.1.5 -->
## Privilege escalation

**Privilege escalation** is gaining rights beyond those an account was given. **Vertical** escalation climbs to a higher level (a standard user becomes administrator or root); **horizontal** escalation reaches another account of the same level (one user reads another user's mailbox).

| Common cause | Defense |
| --- | --- |
| Unpatched operating system or driver flaw | Patch promptly, keep a supported OS version |
| Users working as local administrators | Standard accounts for daily work; separate admin accounts; UAC left on |
| Weak permissions (a service program or script that users can modify, a setuid binary, a broad `sudo` rule) | Least privilege on files, services and `sudo` rules; periodic review |
| Reused or shared local administrator password on every computer | A unique, rotated password per computer (Windows LAPS) |
| Stored or cached credentials found on the host | Credential hygiene, MFA for admin access |

**User Account Control (UAC)** runs even administrators with standard rights until a task needs elevation: an administrator sees a consent prompt, a standard user must type an administrator's credentials. On Linux, `sudo` runs one command as root and logs it (in `/var/log/auth.log` on Debian and Ubuntu, `/var/log/secure` on Red Hat family systems); `sudo -l` lists what the current user may run.

Signs of escalation in the logs: an account added to the Administrators group (Windows Security event 4732), special privileges assigned at logon to an unexpected account (4672), `sudo` failures or a user running a root shell.

> **Exam trap.** Privilege escalation needs an existing foothold: the attacker already has an account or runs code on the host. Disabling UAC or giving users admin rights "to reduce tickets" removes a barrier against it.

<!-- section: netstat | objectives: 3.2.1 -->
## netstat

`netstat` shows the computer's **TCP connections**, the **ports it listens on**, and statistics. A technician uses it to spot an unexpected listening port (a backdoor) or an established connection to an unknown address (malware calling home).

| Windows option | Shows |
| --- | --- |
| `-a` | All connections and listening TCP and UDP ports |
| `-n` | Addresses and ports as numbers (no name lookups, faster) |
| `-o` | The process ID (PID) owning each connection |
| `-b` | The executable name (fails without sufficient rights: run elevated) |
| `-r` | The routing table (same as `route print`) |
| `-s` | Statistics per protocol |

```text
C:\>netstat -ano
Active Connections

  Proto  Local Address          Foreign Address        State           PID
  TCP    0.0.0.0:135            0.0.0.0:0              LISTENING       1040
  TCP    0.0.0.0:3389           0.0.0.0:0              LISTENING       1288
  TCP    192.168.1.25:49832     203.0.113.66:4444      ESTABLISHED     6120
  UDP    0.0.0.0:5353           *:*                                    2216
```

Reading it: `LISTENING` on `0.0.0.0:3389` means Remote Desktop accepts connections on every interface; the `ESTABLISHED` connection from local port 49832 to 203.0.113.66 port 4444 is suspicious (an unusual remote port); its PID 6120 leads to the program in Task Manager or with `tasklist /FI "PID eq 6120"`. Other states: `SYN_SENT` (connection being opened), `TIME_WAIT` and `CLOSE_WAIT` (closing).

On Linux, `netstat` (net-tools) is often replaced by `ss`: `ss -tulpn` lists TCP and UDP listening sockets with their process. PowerShell offers `Get-NetTCPConnection`.

> **Exam tip.** To find **which program** owns a suspicious connection on Windows, add `-o` (PID) or `-b` (executable). `-n` alone only removes name resolution.

<!-- section: nslookup | objectives: 3.2.2 -->
## nslookup

`nslookup` queries DNS servers. It confirms what address a name resolves to, which DNS server the computer uses, and whether a suspicious domain resolves.

```text
C:\>nslookup www.example.com
Server:  dns1.corp.example.com
Address:  10.0.0.53

Non-authoritative answer:
Name:    www.example.com
Address:  198.51.100.10
```

The first two lines name the DNS server that answered: if a laptop shows an unknown server there, its DNS settings may have been changed by malware or a rogue DHCP server. **Non-authoritative answer** means the answer came from a resolver's cache, not from the server responsible for the zone.

| Need | Command |
| --- | --- |
| Ask a specific DNS server (compare answers) | `nslookup www.example.com 198.51.100.53` |
| Ask for a record type | `nslookup -type=MX example.com` (mail servers), `-type=AAAA` (IPv6), `-type=TXT` |
| Reverse lookup of an address | `nslookup 198.51.100.10` |
| Interactive mode | `nslookup`, then `server 198.51.100.53`, `set type=MX`, names, `exit` |

Common errors: **Nonexistent domain** (the name does not exist), **timed out** or **No response from server** (the DNS server is unreachable). If the same name gives a different address from the company resolver and from a trusted public resolver, suspect DNS poisoning or a tampered resolver. `nslookup` sends its queries to a DNS server, so it does not show entries of the local `hosts` file, which the Windows DNS client loads into its cache (`ipconfig /displaydns` lists them). If `ping` or the browser reaches an address that `nslookup` does not return, suspect a modified `hosts` file.

> **Exam trap.** `nslookup` tests DNS only. It does not test whether the web server answers: a correct answer with an unreachable site points to routing, firewall or the server, not to DNS.

<!-- section: tcpdump | objectives: 3.2.3 -->
## tcpdump

`tcpdump` is a command-line **packet capture** tool for Linux and macOS (Wireshark is its graphical counterpart and reads the same files). Capturing requires root rights and, on a switched network, a position where the traffic passes (the host itself, a SPAN port or a tap).

| Option or filter | Effect |
| --- | --- |
| `-i eth0` | Capture on this interface (`-D` lists interfaces) |
| `-n` | Do not resolve addresses and ports to names |
| `-c 100` | Stop after 100 packets |
| `-w file.pcap` | Write raw packets to a file for later analysis (Wireshark) |
| `-r file.pcap` | Read a saved capture |
| `host 192.168.1.25`, `port 53`, `tcp`, `udp` | Capture filters, combined with `and`, `or`, `not` |

```bash
sudo tcpdump -i eth0 -n -c 20 port 53
```

```text
10:15:02.123456 IP 192.168.1.25.53211 > 10.0.0.53.53: 4521+ A? www.example.com. (33)
10:15:02.130211 IP 10.0.0.53.53 > 192.168.1.25.53211: 4521 1/0/0 A 198.51.100.10 (49)
```

Each line shows the time, the source address and port, `>`, the destination address and port, then the protocol details: here a DNS query for the A record of `www.example.com` and its answer. For TCP, `Flags [S]` is a SYN, `[S.]` a SYN-ACK, `[R]` a reset and `[P.]` data pushed.

A capture contains everything that crosses the interface, possibly passwords and personal data: capture only with authorization, filter to what you need, and protect the file.

> **Exam tip.** `netstat` shows **which connections exist** on this host; `tcpdump` shows **the packets themselves**; `nslookup` shows **what a name resolves to**. Match the tool to the question asked.

<!-- section: key-points -->
## Key points

- Windows: UAC, Microsoft Defender Antivirus, Windows Firewall, BitLocker, Event Viewer. macOS: Gatekeeper, XProtect, application firewall, FileVault. Linux: `sudo`, Netfilter (`nftables`, `ufw`, `firewalld`), LUKS, `/var/log`.
- An unsupported OS (Windows 10 since 14 October 2025) gets no new fixes: upgrade or isolate it.
- Windows Firewall: on by default, inbound blocked unless solicited or allowed, outbound allowed; profiles Domain, Private, Public.
- PowerShell cmdlets are Verb-Noun and scriptable; the execution policy is not a security boundary.
- NTFS: inheritance, explicit Deny wins, share and NTFS permissions both apply over the network. Linux: owner/group/others, r=4 w=2 x=1, `chmod 640`. Least privilege, never "Everyone: Full control" or 777.
- Privilege escalation: vertical (to admin) or horizontal (to a peer); defenses are patching, standard accounts, UAC, least privilege, unique local admin passwords.
- `netstat -ano` lists connections with PIDs; `nslookup` tests DNS answers and servers; `tcpdump -i -n -c -w -r` captures packets with filters such as `host` and `port`.
