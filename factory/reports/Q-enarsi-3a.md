# Q-enarsi-3a — questions ENARSI, domain `security`, objectives 3.1.1 and 3.2.1

46 files `content/enarsi/questions/security/enarsi-3a-*.yaml`, all `draft`, English only. Validators: `CERT=enarsi npx tsx factory/validate.ts --prefix enarsi-3a-` → `46 files, 0 problem(s). Types: single=33 dragdrop=3 multi=8 ordering=2`; `npm run content:validate -- --cert enarsi --prefix enarsi-3a-` → 0 problems, 0 warnings.

- Per objective: 3.1.1 = 34 (25 single, 6 multi, 2 dragdrop, 1 ordering); 3.2.1 = 12 (8 single, 2 multi, 1 dragdrop, 1 ordering).
- Difficulty: 12 easy, 23 medium, 11 hard (3.1.1: 9/17/8; 3.2.1: 3/6/3).
- Correct answers of the single questions: a 8, b 8, c 9, d 8. Two numeric questions use `shuffle: false`.
- Multi questions: "(Choose two.)", 5 options, no scoring note.
- Exhibits: 20 files have a `text` block (18 as exhibits, 2 in the stem). Most are configuration. The command-output exhibits copy layouts seen on fetched Cisco pages:
  - `debug aaa authorization` (Debug Command Reference)
  - `show ip access-lists` / `show access-lists` with `(n matches)` (Harden IOS Devices; sequence-numbering page)
  - `show time-range` and `(inactive)` entries (Catalyst 9300 17.15 IPv4 ACL guide)
  - `%SEC-6-IPACCESSLOGP` (same guide)
  - `%AAA-5-USER_LOCKED` (Login Password Retry Lockout page)
  - the `%Authorization without the global command aaa authorization console is useless.` message (command reference)

## Sources fetched (2026-12-15)

- **IOS XE 17 Security and VPN Configuration Guide:**
  - AAA: Configuring Authentication, Configuring Authorization, Configuring Accounting, AAA Dead-Server Detection, AAA Server Groups, Login Password Retry Lockout.
  - Servers: Configuring TACACS, Configuring RADIUS.
  - ACLs: IP Access List Overview, Creating an IP Access List and Applying It to an Interface, Refining an IP Access List, IP Access List Entry Sequence Numbering, Filter IP Options/TCP Flags, Standard IP Access List Logging.
- **Command references:**
  - Security A to C, chapter `aaa accounting` through `max-fail`.
  - Security S to Z, chapter `tacacs-server administration` through `title-color` (`tacacs server`, `timeout (TACACS+)`, `tacacs-server timeout`).
  - Debug A through D (`debug aaa authentication`, `authorization`, `accounting`).
- **Catalyst 9300 IOS XE 17.15 Security guide:** Configuring TACACS+, Configuring RADIUS, IPv4 ACLs, Passwords and Privilege Levels.
- **Tech notes:** Harden IOS Devices (13608-21), Configure IP Access Lists (23602), Configure Commonly Used IP ACLs (26448).
- **RFCs:** RFC 2865 and RFC 8907.

## Decisions

- **Cisco contradictions in the FIX notes.** No correct answer depends on the RADIUS default ports (every exhibit sets the ports explicitly) or on the IPv6 implicit ND entries. No question touches 3.2.2 or 3.2.3.
- **Overlap with batches written at the same time.** I replaced two of my drafts:
  - **VTY `access-class` on lines 0–4 only.** It was the same decision as `enarsi-4a-vty-access-class-ranges`. I replaced it with `enarsi-3a-acl-second-access-group` (only one ACL per interface and direction).
  - **IPv4 `ip access-list match-local-traffic`.** It was the same decision as `enarsi-3b-v6-match-local-traffic`. I replaced it with `enarsi-3a-acl-wildcard-even-subnets`.
- **Remaining overlaps, accepted as different decisions:**
  - `enarsi-3a-aaa-multi-outage-fallback` (AAA list `group … local` plus a local user) is close in theme to `enarsi-4a-vty-login-local-no-user`, which has no `aaa new-model`.
  - `enarsi-3a-aaa-named-list-vty-range` uses the "lines 5–15" pattern for an AAA login list, not for an access class.
- **TACACS+ protection wording.** RFC 8907 calls the protection of the TACACS+ body "obfuscation", while Cisco pages say "encrypted". The dragdrop says "protected with the shared secret".

## Facts kept out because Cisco pages contradict each other

- **`aaa authorization config-commands`.** The command reference says it is disabled by default and must be configured to authorize configuration commands. The same entry also says that `aaa authorization commands` authorizes all commands, configuration commands included. It appears only as a distractor, and no question states its default.
- **Behaviour with no `aaa authentication login default` list.** The command reference says that only the local database is checked, and that the console logs in without any check. The same entry also says that a line with no authentication set denies access. No question relies on either statement.
- **Named ACLs with `access-class`.** The Catalyst 9300 17.15 guide says named ACLs cannot be applied to lines. That conflicts with common IOS XE practice, so the questions avoid the point.
- **RADIUS `auth-port` default.** The same 9300 RADIUS page gives both 1645 and 1812.
- **Wildcard example in the IP Access List Overview table.** The table says `10.1.2.0 0.0.252.255` matches "any even-numbered network in the range of 10.1.2.0 to 10.1.254.0". By the bit arithmetic it matches only third octets that are 2 modulo 4 (2, 6, 10…). My wildcard question uses `0.0.254.255` (computed, checked twice) and does not offer the table's mask as an option.
- **Login lockout and administrators.** The command reference says an administrator cannot be locked out, while the lockout page's example locks a privilege-15 user. The lockout question uses a privilege-1 user.
- **Catalyst 9300 TACACS+ page.** It says "Authorization is bypassed for authenticated users who log in through the CLI". I did not use this sentence.

## Not verified on a fetched page (review)

- **Second `ip access-group` replaces the first** (`enarsi-3a-acl-second-access-group`). The page says only "one access list per interface, per protocol, per direction is allowed". That the second command replaces the first, rather than being refused, is inferred.
- **`local` as a fallback for command authorization** (`enarsi-3a-aaa-cmd-author-local-fallback`). Pages say the local database controls "a limited set of functions". That a privilege-15 local user is authorized for level-15 commands is standard behaviour, but no fetched page says so explicitly.
- **Zero-match ACL entries.** In the `show ip access-lists` exhibits, entries with no match show no counter, as in Cisco's examples without traffic.
