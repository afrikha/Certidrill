# QZ-enarsi-41-device-management — report

File: `content/enarsi/quizzes/41-device-management.yaml`, 10 questions (`enarsi-qz-41-01` to `-10`), English only. `npx tsx factory/check-quiz.ts enarsi 41-device-management`: 0 problem(s), 0 warning(s), before and after the candidate reread.

## Layout

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 4.1.1 | 1 | single | `logging synchronous` (keep console messages, stop them breaking typed commands) vs `no logging console` |
| 2 | 4.1.2 | 1 | single | `show ssh` (open SSH connections, version, cipher) vs `show ip ssh` (server status and settings) |
| 3 | 4.1.3 | 2 | single | TFTP server that writes only over an existing file: create a dummy file with read/write/execute permissions |
| 4 | 4.1.2 | 2 | single | The VTY access class does not protect the web server: `ip http access-class ipv4 10`, port kept at 443, routed traffic untouched |
| 5 | 4.1.3 | 2 | single | `@` in an FTP password breaks the parsing of the server address (no connection ever leaves R1) |
| 6 | 4.1.2 | 3 | single + exhibit | Jump host: FTP/TFTP/Telnet source commands do not cover SSH; `ip ssh source-interface Loopback0` |
| 7 | 4.1.2 | 3 | multi (2 of 5) | SSH refused while Telnet from the same station works: no RSA key, or `transport input telnet`; not access class, not compatibility mode, not `login local` |
| 8 | 4.1.2 | 3 | ordering (5 of 7) | SSH stages: TCP 22, version strings, algorithm negotiation and key exchange, user authentication, session channel (shell/exec) |
| 9 | 4.1.3 | 3 | dragdrop (reuse) | Source address of four copies: TFTP source interface down falls back to the exit interface per destination; FTP source loopback applies to every FTP copy |
| 10 | 4.1.1 | 3 | multi (3 of 6) + exhibit | Lines split by protocol: SSH only on 0-4 (access class, local users), Telnet only on 5-15 (`login`, no password), console `login local` |

Objectives: 4.1.1 x2, 4.1.2 x5, 4.1.3 x3. Positions 6-10: single, multi x2, ordering, dragdrop.

## How it differs from the mock exam (24 questions on 4.1.1-4.1.3 read)

- No mock question tests `logging synchronous`, `show ssh`, the TFTP dummy file, `ip http access-class`, the `@` password, `ip ssh source-interface`, the SSH protocol stages, the TFTP source-interface fallback per destination, or a protocol split across VTY ranges.
- Q10 shares an idea with `enarsi-4a-vty-access-class-ranges` (lines 5-15 without access class) and `enarsi-4a-vty-password-none-set` (the message), but the decision is different: which protocol reaches which range, and that a sixth SSH session finds no line.
- Q7 shares the RSA key fact with `enarsi-4a-ssh-zeroize`, but the scenario (Telnet works, SSH refused) and the answer set (two independent causes) differ.
- Q5 mentions the username precedence of `enarsi-4a-ftp-username-precedence` only in a distractor explanation.

## Facts and sources (all fetched on 2026-12-15)

- `logging synchronous`: disabled by default, synchronizes unsolicited messages with prompts: Configuration Fundamentals Command Reference, L through mode.
- `show ssh` output columns (Connection, Version, Mode, Encryption, Hmac, State, Username), "Straight (non-ssh) Telnets are refused" with `transport input ssh`, `login local` + `transport input ssh` examples: "Configure SSH on Routers" (4145).
- `show ip ssh` / `show ssh` purposes, RSA key generation enables SSH and zeroize disables it, 17.10 algorithm removals: 9300 17.15 Configuring Secure Shell.
- `ip ssh source-interface` (default: closest interface; forces the SSH client source), `ip ssh version` compatibility mode (versions 1 and 2): Security Command Reference D to L, ip source-track through ivrf.
- `ip ftp source-interface` / `ip tftp source-interface` / `ip telnet source-interface` (default closest interface, fallback when the configured interface is not up, "all FTP/TFTP/Telnet connections"): Configuration Fundamentals Command Reference F through K.
- TFTP dummy file; "The password must not contain the special character '@'" (copy fails to parse the server address); username/password order: 9300 17.17 Managing Configuration Files.
- `ip http access-class { ipv4 {number | name} | ipv6 name }`, older numbered form being deprecated: 9300 17.15 Configuring Secure Socket Layer HTTP.
- Identical restrictions on all VTY lines, numbered ACLs on lines: 9300 17.15 IPv4 ACLs. "Password required, but none set": tech note 46960.
- SSH stages: RFC 4253 (port 22, identification strings, key exchange immediately after, KEXINIT lists and disconnect when nothing matches, service request after key exchange), RFC 4254 (runs on top of transport and user authentication; session channel; shell/exec/subsystem).

## Doubts and notes for FIX

- Q10 (d) and Q7 rely on IOS giving an incoming session a free line whose `transport input` accepts the protocol (the chapter's own exhibit says Telnet reaches lines 5-15). No fetched Cisco page describes how VTY lines are allocated; Harden IOS only says that when all VTY lines are in use, new sessions cannot be established.
- `login local` (local username database) is shown in Cisco examples (4145) but its command reference entry was not found on the fetched Security Command Reference pages (K through L lists only `login authentication`, `login block-for`...).
- Q5: the Cisco note on `@` sits in the FTP username/password section without saying whether it applies to the URL only or also to `ip ftp password`; the question therefore asks for the cause, not for a fix with `ip ftp password`.
- Chapter 41 says `ip ssh source-interface` also sets the source of SCP/SFTP client copies: the command reference describes the SSH client only. No question uses SCP with it. FIX-course: verify or soften.
- Chapter 41 says `@`, `:` and `/` break the FTP URL parsing: the Cisco page names only `@`. FIX-course: verify `:` and `/` or keep only `@`.
- Chapter 41 says a Catalyst 9300 has 99 VTY lines (`line vty 0 98`): the 9300 17.15 passwords page confirms it, but the 9300 17.15 IPv4 ACL page gives the vty range "0 to 16". Not used in the quiz.
- The 9300 SSH page shows `show ip ssh` with "SSH Enabled - version 1.5" next to "supports SSHv2"; the 4145 layout (version 2.0) is the one the chapter and questions follow. No quiz exhibit shows `show ip ssh`.
- `ip ssh timeout` vs `time-out` spelling (already in the FIX notes): no quiz question shows either command.
- SCP and AAA (already in the FIX notes): no quiz question tests SCP.
