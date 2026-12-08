An alert is a bundle of artifacts: addresses, ports, a process with its file and registry activity, the system calls it made, hashes and URLs. Exam topic 4.9 asks you to interpret these common artifact elements to identify an alert, and topic 4.10 to interpret basic regular expressions, the language analysts use to search logs and write detection rules. This chapter reads each artifact type in turn on one realistic endpoint alert, then covers regex syntax with the patterns the exam shows.

The alert used throughout the chapter (endpoint detection and response console, simplified):

```text
Alert: Office application spawned PowerShell that downloaded an executable   Severity: High
Time:        2026-12-08 10:16:04 UTC
Host:        FIN-WS-022 (10.1.8.22)        User: EXAMPLE\jlopez
Process:     C:\Windows\System32\WindowsPowerShell\v1.0\powershell.exe (PID 6120)
Parent:      C:\Program Files\Microsoft Office\root\Office16\WINWORD.EXE (PID 4388)
Command:     powershell.exe -nop -w hidden -enc SQBFAFgAIAAoAE4AZQB3AC0ATwBiAGoA...
Connection:  10.1.8.22:50288 -> 203.0.113.80:8080 TCP
URL:         http://203.0.113.80:8080/update/svc.exe
File write:  C:\Users\jlopez\AppData\Roaming\svchost.exe
SHA-256:     e048e62ea3a10dc6892c49966114fffecb20212038380e5e962d8342f9c63bd5
Registry:    HKCU\Software\Microsoft\Windows\CurrentVersion\Run  "Updater" = C:\Users\jlopez\AppData\Roaming\svchost.exe
API calls:   URLDownloadToFileW, CreateProcessW, RegSetValueExW
```

<!-- section: ip-addresses | objectives: 4.9.1 -->
## IP addresses: source and destination

The source and destination addresses place the event on the network: which host is involved and what it talked to.

- **Internal or external.** 10.1.8.22 is a private (RFC 1918) address: the affected endpoint. 203.0.113.80 is external: the remote side, to be checked against threat intelligence (reputation, owner, geolocation, first seen).
- **Direction.** The endpoint opened the connection to the outside: an outbound download, not an inbound attack. In network alerts, the initiator is the source of the first packet of the session, not of the packet that triggered the rule.
- **Direct IP in a URL.** User traffic normally goes to a host name resolved by DNS. A connection to a bare IP address, with no DNS query before it, is a classic malware indicator.
- **Translation and proxies.** Behind NAT or a web proxy, a log may show the translated address or the proxy instead of the endpoint; the NAT or proxy log for that time identifies the real host. A `X-Forwarded-For` header or a proxy log gives the original client.

> **Exam trap.** An IP address identifies an interface at a moment, not a person or a fixed device: DHCP leases, VPN pools and NAT reassign addresses. Correlate with the DHCP lease or the host name at the time of the alert before acting.

<!-- section: ports | objectives: 4.9.2 -->
## Client and server port identity

Of the two ports, the **server** port identifies the service and the **client** port is ephemeral, chosen by the operating system for that connection (RFC 6335 dynamic range 49152–65535; Windows uses it by default). Here 50288 is the client port of the endpoint and 8080 the server port of the remote host.

| Observation | Interpretation |
| --- | --- |
| Server port of a known service (80, 443, 25, 53) | The expected protocol, to be confirmed from the content |
| Server port 8080 or another alternate port for HTTP from a workstation | Not malicious in itself, but bypasses the expectation that web traffic uses 80 or 443 through the proxy |
| Client port in the well-known range on an outbound connection | Unusual: crafted traffic or a server-side protocol |
| A host whose **listening** port is high and unexpected | A backdoor or an unauthorised service |
| Same server port, new client port each time, regular interval | Repeated connections: beaconing |

> **Exam tip.** When an item asks which port identifies the service, pick the server (destination) port of the connection's first packet, never the ephemeral client port.

<!-- section: process-file-registry | objectives: 4.9.3 -->
## Process artifacts: file and registry

A process artifact names **what ran**: image path, process ID, parent process, command line and user. File and registry artifacts show **what it changed**.

**Parent and child.** Word does not normally start PowerShell. An Office application, a PDF reader or a browser spawning `powershell.exe`, `cmd.exe`, `wscript.exe` or `mshta.exe` is a strong sign of a malicious document or exploit. The command line confirms it: `-nop` (no profile), `-w hidden` (hidden window) and `-enc` (a Base64-encoded command; here it decodes to `IEX (New-Obj...`, the start of a download-and-execute one-liner).

**File path.** The written file is named `svchost.exe`, a genuine Windows process name, but it sits in the user's `AppData\Roaming` folder. The real `svchost.exe` lives in `C:\Windows\System32` and is started by `services.exe`. A system name in the wrong folder, a misspelled name (`scvhost.exe`) or an executable in a temporary or user-writable folder is masquerading.

**Registry.** The value written under `HKCU\Software\Microsoft\Windows\CurrentVersion\Run` makes the file run at every logon of that user. MITRE ATT&CK lists this under Registry Run Keys / Startup Folder, with the `Run` and `RunOnce` keys under both `HKEY_CURRENT_USER` and `HKEY_LOCAL_MACHINE` and the Startup folders.

| Artifact | Normal | Suspicious |
| --- | --- | --- |
| Parent of `powershell.exe` | `explorer.exe` (user started it), management agent | `WINWORD.EXE`, `EXCEL.EXE`, `OUTLOOK.EXE`, browser |
| Image path | `C:\Windows\System32\...`, `C:\Program Files\...` | `%AppData%`, `%Temp%`, `C:\Users\Public`, `/tmp` or `/dev/shm` on Linux |
| Registry change | Software installer during a change window | New `Run`/`RunOnce` value, new service under `HKLM\SYSTEM\CurrentControlSet\Services` |
| Linux persistence | Package-installed units and cron entries | New cron job, systemd unit or `~/.bashrc` line pointing to a hidden file |

<!-- section: api-calls | objectives: 4.9.4 -->
## System artifacts: API calls

Programs ask the operating system to act through **API calls** (Windows) or **system calls** (Linux). Sandboxes and EDR tools record them, and a sequence of calls reveals behaviour even when the file is packed or the name is innocent.

| API calls observed (Windows) | Behaviour |
| --- | --- |
| `URLDownloadToFile`, `InternetOpenUrl`, `HttpSendRequest` | Downloads content from the internet |
| `CreateProcess`, `ShellExecute`, `WinExec` | Starts another program |
| `RegSetValueEx` on a `Run` key, `CreateService` | Persistence |
| `VirtualAllocEx` + `WriteProcessMemory` + `CreateRemoteThread` | Process injection: code written into and run inside another process (ATT&CK's DLL injection technique names these calls, with `LoadLibrary`) |
| `OpenProcess` + `ReadProcessMemory` on `lsass.exe` | Credential theft from memory |
| `SetWindowsHookEx` with a keyboard hook | Keylogging |
| `IsDebuggerPresent`, long `Sleep` calls | Anti-analysis: checks for a debugger or waits out the sandbox |
| `CryptEncrypt` over many files, then deletion of shadow copies | Ransomware |

In the alert, `URLDownloadToFileW` (download), `CreateProcessW` (run it) and `RegSetValueExW` (persist) tell the whole story in three calls. The `W` suffix is the Unicode version of the function, `A` the ANSI one: same behaviour.

> **Exam trap.** One API call is rarely malicious on its own: every installer calls `CreateProcess` and `RegSetValueEx`. The **combination** and the **target** (another process's memory, `lsass.exe`, a `Run` key) make the verdict.

<!-- section: hashes | objectives: 4.9.5 -->
## Hashes

A cryptographic hash is a fixed-length fingerprint of a file's content. The length of the hexadecimal string tells the algorithm:

| Algorithm | Bits | Hex characters | Status |
| --- | --- | --- | --- |
| MD5 | 128 | 32 | Collisions practical: identification only |
| SHA-1 | 160 | 40 | Collisions demonstrated: identification only |
| SHA-256 | 256 | 64 | Current standard for file identification |

```bash
# Linux: SHA-256 of the extracted file
sha256sum svchost.exe
```

```powershell
# Windows: Get-FileHash uses SHA256 by default
Get-FileHash -Path C:\Users\jlopez\AppData\Roaming\svchost.exe
```

How an analyst uses the hash:

- **Look it up** in threat intelligence (for example Cisco Talos) and in the organisation's own detections: a known-bad hash confirms the alert, a known-good hash of a signed vendor file points to a false positive.
- **Search the environment** for the same hash to find other infected hosts, whatever the file name: renaming a file does not change its hash.
- **Prove integrity** of evidence: the hash of a disk image or PCAP recorded at collection must match at analysis.

Limits: changing a single byte gives a completely different hash, so a recompiled or repacked variant escapes a hash-based rule, and an unknown hash proves nothing. Hashes are the easiest indicator for an attacker to change; behaviour (process tree, API calls) is harder.

> **Exam trap.** A hash identifies content, not the name or the location. Two files named `invoice.pdf` with different hashes are different files; `svchost.exe` in `AppData` with the hash of the genuine Microsoft file would be a copy of the Microsoft file, not malware: the question becomes why it was copied there.

<!-- section: uri-url | objectives: 4.9.6 -->
## URI and URL

A URI identifies a resource; a URL is a URI that also says how to locate it. RFC 3986 gives the generic syntax:

```text
  https://jdoe@portal.example.com:8443/files/report.php?id=42&fmt=pdf#page2
  \___/   \__/ \________________/ \__/\______________/ \___________/ \___/
 scheme userinfo      host        port      path           query    fragment
         \_______________________________/
                     authority
```

The fragment is not sent to the server; everything else can appear in proxy, firewall and web server logs. Reading the alert's URL `http://203.0.113.80:8080/update/svc.exe`: cleartext HTTP, an IP address instead of a name, an alternate port and an executable named like an update. Each element is suspicious; together they are an indicator to block and to hunt for.

| URL trick | Example | What is really there |
| --- | --- | --- |
| Userinfo before `@` | `http://www.example.com@203.0.113.9/login` | The host is 203.0.113.9; `www.example.com` is only a user name |
| Brand in a subdomain | `https://example.com.secure-login.example.net/` | The registered domain is `example.net` (read the host from the right) |
| Look-alike or internationalised domain | `https://examp1e.com/`, `https://xn--exmple-cua.com/` | A different domain; `xn--` is the Punycode form of a name with non-ASCII characters |
| Percent-encoding | `/download?file=..%2F..%2Fetc%2Fpasswd` | `%2F` is `/`: a path traversal attempt |
| Data in the query | `/img.gif?d=dXNlcj1qbG9wZXo` | Base64 data leaving in a query string |
| Defanged in reports | `hxxp://203.0.113[.]80:8080/update/svc.exe` | The same URL, made unclickable on purpose by an analyst |

<!-- section: regex-syntax | objectives: 4.10.1 -->
## Regular expression syntax

A regular expression is a pattern that matches text. SIEM searches, `grep`, Wireshark's `matches` operator, IDS rules (Snort's `pcre` option) and Python's `re` module all use them. The core syntax, as Python's documentation defines it:

| Element | Meaning | Example and what it matches |
| --- | --- | --- |
| `.` | Any character except a newline | `a.c` matches `abc`, `a-c`, `a.c` |
| `^` and `$` | Start and end of the string (or line) | `^GET` matches lines that begin with GET |
| `*` | 0 or more of the preceding element | `ab*` matches `a`, `ab`, `abbb` |
| `+` | 1 or more | `ab+` matches `ab`, `abbb`, not `a` |
| `?` | 0 or 1 (optional) | `https?` matches `http` and `https` |
| `{m}`, `{m,n}` | Exactly m, from m to n repetitions | `[0-9]{1,3}` matches 1 to 3 digits |
| `[...]` | One character from a set; `-` gives a range | `[a-f0-9]` matches one hexadecimal digit |
| `[^...]` | One character **not** in the set | `[^"]*` matches everything up to a quote |
| `\` | Escapes a special character | `\.` matches a literal dot |
| `\d`, `\w`, `\s` | Digit, word character (letter, digit, underscore), whitespace | `\d+` matches `8080` |
| `\b` | Word boundary | `\bcmd\b` matches `cmd` but not `cmdline` |
| `a\|b` | Alternation: a or b | `GET\|POST` matches either method |
| `(...)` | Group (and capture) | `(ab)+` matches `ab`, `abab` |

Quantifiers are **greedy**: they match as much as possible. Python's documentation shows that `<.*>` applied to `<a> b <c>` matches the whole string; the lazy form `<.*?>` matches only `<a>`.

> **Exam trap.** An unescaped dot matches any character: `example.com` also matches `exampleXcom`. Write `example\.com`. And `^` has two meanings: an anchor outside brackets, a negation as the first character inside them (`[^0-9]` is "not a digit").

<!-- section: regex-practice | objectives: 4.10.1 -->
## Reading regular expressions in security work

| Pattern | Matches | Typical use |
| --- | --- | --- |
| `^([0-9]{1,3}\.){3}[0-9]{1,3}$` | A whole line shaped like an IPv4 address (also accepts invalid values such as 999.1.1.1) | Extract addresses from logs |
| `^10\.` | Lines starting with `10.` | Internal sources (10.0.0.0/8) |
| `\b[a-fA-F0-9]{64}\b` | A 64-character hexadecimal string | SHA-256 hashes |
| `\b[a-fA-F0-9]{32}\b` | A 32-character hexadecimal string | MD5 hashes |
| `" 40[13] ` | A space-delimited status 401 or 403 after the request | Refused logins and access |
| `(?i)powershell.+-enc` | "powershell" in any case, then `-enc` later on the line | Encoded PowerShell commands |
| `\.(exe\|dll\|scr)$` | Names ending in .exe, .dll or .scr | Executable downloads |
| `^[A-Za-z0-9._%+-]+@example\.com$` | An address of the example.com domain only | Sender filtering |

On Linux, `grep -E` uses POSIX extended regular expressions. The grep manual lists the few backslash escapes GNU grep adds (`\b`, `\w`, `\<`, `\>`); `\d` is not one of them, so write `[0-9]`. Perl-compatible engines (`grep -P`, Python, Wireshark's `matches`) accept `\d`.

```bash
# Count requests refused with 4xx status codes in a web access log
grep -cE '" 4[0-9]{2} ' access.log
# List the client addresses at the start of each line, with their number of requests
grep -oE '^([0-9]{1,3}\.){3}[0-9]{1,3}' access.log | sort | uniq -c
# Find GET or POST requests with a path traversal sequence
grep -E '"(GET|POST) [^"]*\.\./' access.log
```

Exam items often show a pattern and several log lines and ask which lines match. Work element by element, and check the anchors first:

```text
Pattern: ^Failed password for (invalid user )?[a-z]+ from 203\.0\.113\.[0-9]+

1  Failed password for root from 203.0.113.45 port 52122 ssh2
2  Failed password for invalid user admin from 203.0.113.45 port 52124 ssh2
3  Accepted password for jlopez from 203.0.113.45 port 52130 ssh2
4  sshd[812]: Failed password for root from 203.0.113.45 port 52140 ssh2
5  Failed password for root from 198.51.100.7 port 41220 ssh2
```

Lines 1 and 2 match (the group `(invalid user )?` is optional). Line 3 starts with "Accepted". Line 4 does not start with "Failed": the `^` anchor rejects it, although the rest would match. Line 5 has another source network.

> **Exam tip.** In "which lines match" items, the answer usually hinges on one detail: an anchor (`^`, `$`), an optional element (`?`), a quantifier that requires at least one (`+`) or an escaped dot. Check those before anything else.

<!-- section: key-points -->
## Key points

- IP artifacts: internal versus external, who initiated, bare IPs instead of names; NAT, proxies, DHCP and VPN change the address-to-host mapping.
- Ports: the server port identifies the service, the client port is ephemeral (49152–65535 by default on Windows); high listening ports and regular reconnections are suspicious.
- Process artifacts: unusual parent-child chains (Office to PowerShell), encoded command lines, system names in user folders, new `Run`/`RunOnce` values or services.
- API calls reveal behaviour by combination: download, execute, persist, inject (`VirtualAllocEx`, `WriteProcessMemory`, `CreateRemoteThread`), credential access, anti-analysis.
- Hashes: MD5 32, SHA-1 40, SHA-256 64 hex characters; identify content regardless of name; one changed byte breaks the match.
- URLs: scheme, userinfo, host, port, path, query, fragment; read the registered domain from the right, watch `@`, Punycode, percent-encoding and bare IPs.
- Regex: `.` any character, `^ $` anchors, `* + ?` and `{m,n}` quantifiers (greedy unless followed by `?`), `[ ]` sets and `[^ ]` negation, `\` escapes, `|` alternation, `( )` groups; `grep -E` needs `[0-9]` instead of `\d`.