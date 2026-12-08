# C-ccst-net-4 — course, CCST Networking, chapters 52, 53, 61, 62 (English and French), 2026-12-08

## Files written

- `content/ccst-net/course/chapters/52-capture-diagnostics.en.md` / `.fr.md`: 5.2.1 (packet-analyzer, capture-save-open), 5.3.1 (ping, ip-configuration, traceroute, nslookup, firewall-effects), key points.
- `content/ccst-net/course/chapters/53-device-access-show.en.md` / `.fr.md`: 5.4.1 (access-methods, nms-cloud-scripts), 5.5.1 (cli-modes, cli-help, show-commands), key points.
- `content/ccst-net/course/chapters/61-security-concepts.en.md` / `.fr.md`: 6.1.1 (firewall-rules, firewall-types), 6.2.1 (cia, aaa, mfa-passwords, encryption-certificates, identity-stores, threats), key points.
- `content/ccst-net/course/chapters/62-wireless-security.en.md` / `.fr.md`: 6.3.1 (wpa-versions, personal-enterprise, home-router-setup, wireless-concepts), key points.

No links in the chapters, `course.yaml` untouched.

## Checks

- `npx tsx factory/check-cert.ts ccst-net 52-capture-diagnostics 53-device-access-show 61-security-concepts 62-wireless-security`: 0 problems (all chapters: 0).
- `npm run -s content:validate -- --cert ccst-net --course --chapters …`: 0 problem(s); 25/25 objectives covered.
- French spacing before `: ; ? !`, guillemets and straight apostrophes checked by a script (outside code).

## Length (`wc -w` of the whole file / prose without code blocks and table rules)

| Chapter | EN | FR |
| --- | --- | --- |
| 52 | 2,004 / 1,565 | 2,197 / 1,698 |
| 53 | 1,864 / 1,402 | 2,098 / 1,561 |
| 61 | 1,795 / 1,477 | 2,118 / 1,749 |
| 62 | 1,284 / 1,100 | 1,488 / 1,265 |

All under 2,200 even by raw `wc -w`. Above the 600–1,200 fundamentals range, like the sibling CCST chapters: 5.3.1, 5.5.1 and 6.2.1 each bundle many terms.

## Sources fetched (2026-12-08)

- Wireshark User's Guide: "Saving Captured Packets" (pcapng default since 1.8, File → Save / Save As, pcap = libpcap format, other formats may lose comments, Export Specified Packets), "Open Capture Files" (File → Open, drag and drop, automatic file type detection, other tools' formats), "Start Capturing" (double-click interface, Capture → Start / first toolbar button, Capture Options), "Filtering while capturing" (libpcap filter language, `tcp port 23 and host 10.0.0.5` example).
- learn.microsoft.com windows-commands: `ping` (4 requests, `/t`, `/n`, `/a`, `/4`/`/6`, 4000 ms timeout, "Request timed out", IP works but name fails = name resolution), `tracert` (ICMP echo with incrementing TTL, Time Exceeded, 30 hops, `*`, `/d`, `/h`, 4000 ms, sample output format), `nslookup` (non-interactive `name server`, interactive `>` prompt, `-type=AAAA`, error messages table).
- man7.org: `traceroute(8)` (UDP default, first port 33434, `-I` ICMP, `-T` TCP SYN "intended to bypass firewalls", 30 hops, 3 probes, `*`, firewalls filter unlikely UDP ports), `ping(8)` (runs until SIGINT without `-c`, `-c count`, loss statistics).
- Cisco Catalyst 9300 IOS XE 17.15 Security Configuration Guide, "Controlling Switch Access with Passwords and Privilege Levels" (16 levels 0–15, level 1 user EXEC, level 15 privileged EXEC, `enable`, `disable`, `show privilege`, `Device>` / `Device#`).
- Cisco IOS XE Fundamentals, "Using the Cisco IOS Command-Line Interface" (help table `?`, `abbreviated-command-entry?`, Tab completion, `command ?`; unique abbreviations; `% Incomplete command.`; `% Invalid input detected at '^' marker.`; Ctrl-P / Up arrow; `--More--` Space/Return; `| include/begin/exclude`).
- Cisco Catalyst 9300 IOS XE 17.12 Stack Manager guide, "Managing Switch Stacks" (`show switch` columns Switch#, Role, Mac Address, Priority, Version, State; Ready; priority 1–15 default 1; up to eight members; active switch = single point of management).
- Cisco tech note 12223-14 (console terminal settings: 9600 baud, 8 data bits, no parity, 1 or 2 stop bits depending on router, no hardware flow control).
- documentation.meraki.com, "Meraki Cloud Architecture" (only management data in the cloud, user data does not flow through it, last known configuration kept, browser-based dashboard, APIs).
- learn.microsoft.com, "Active Directory Domain Services overview" (directory objects, domain controllers each hold a full copy and replicate, single username and password, policy-based administration).
- wi-fi.org, Wi-Fi security page (WPA3 mandatory for Wi-Fi CERTIFIED devices, PMF required for new certified devices, Enhanced Open = unauthenticated encryption).
- Reused from earlier reports (not refetched): Cisco WPA3 Deployment Guide via `C-ccst-cyber-2.md` and the CCNA reports (SAE, offline dictionary resistance, forward secrecy, optional 192-bit mode, transition mode, no WPA2 on 6 GHz); NIST SP 800-63B-4 (15 characters single factor, blocklist, no periodic change) and RFC 2865 (UDP 1812) via `C-ccst-cyber-1.md`; Windows Firewall defaults via `C-ccst-cyber-2.md`.

## Doubts (written from established knowledge, not seen on a page fetched in this run)

- Console "1 stop bit" and "no flow control" for current Catalyst switches: the fetched tech note is old and says 1 or 2 stop bits depending on the router; 9600 8N1 is the usual Catalyst value. USB console port mentioned without detail.
- `% Ambiguous command` (not on the fetched CLI page; classic IOS message). Caret placed under the first non-matching character (`e` of `bref`), as IOS does.
- Exhibit formats written from known IOS XE / Windows formats, not copied from a fetched sample: `show ip interface brief`, `show interfaces status`, `show mac address-table address …`, `show ip route | begin Gateway`, `show privilege` ("Current privilege level is 15"), Windows `ping`/`ipconfig` output lines, the `tracert` header line with an IP target. `show inventory` fields (NAME, DESCR, PID, VID, SN) and `show version` contents (last reload reason, serial) described, not shown.
- Interface numbering switch/module/port in a stack (`GigabitEthernet2/0/1` on member 2): the stack page uses such names but does not state the rule.
- `Destination host unreachable` meaning, `ipconfig /flushdns`, `Autoconfiguration IPv4 Address` label: standard Windows behaviour, not on the fetched pages (ipconfig page not refetched; an earlier QZ-ccna report verified `/release`, `/renew`, `/displaydns`, APIPA).
- macOS `traceroute` and `ping` behaviour: only the Linux man pages were fetched; the chapter attributes UDP probes to "Linux traceroute" only.
- Port numbers RDP 3389, RADIUS 1813, TACACS+ TCP 49, SNMP/syslog (named without numbers) and the protocol port table in chapter 61: standard values, consistent with the profile and ccst-cyber chapters, not refetched.
- WPA2-Personal passphrase 8–63 characters (IEEE 802.11 pass-phrase rule): not fetched.
- Wireshark menu items `Capture → Stop` and `File → Export Specified Packets` exist in current Wireshark; "Stop" was not quoted on a fetched page. Menu names are kept in English in the French chapter (Wireshark's French interface labels not verified).
- "filtering a capture" appears only in the second, later 100-150 PDF (see `A-ccst-net.md`): the chapter teaches capture vs display filters briefly as background for saving and sharing captures.
- 6.2 passwords: the chapter gives both the traditional complexity policy (likely what the 2023 exam expects) and current NIST SP 800-63B-4 guidance; a question writer should not make "periodic change" or "composition rules" the single right answer without stating the policy.

## French terminology to review

« traçabilité » for accounting (as in `objectives.yaml`), « hameçonnage », « harponnage » (spear phishing), « rançongiciel », « confidentialité persistante » (forward secrecy), « EXEC utilisateur / EXEC privilégié » with the English names in parentheses, « dans la bande / hors bande », « serveur de rebond » (jump host), « micrologiciel » (firmware), « mode de transition », « tronçon suivant » (glossary).
