# QZ-scor-24-hardening-aaa — report

File: `content/scor/quizzes/24-hardening-aaa.yaml`, 10 questions (2.5.1 x5, 2.6.1 x5; 5 single, 3 multi, 1 dragdrop, 1 ordering). `npx tsx factory/check-quiz.ts scor 24-hardening-aaa`: 0 problems, 0 warnings, before and after the candidate reread.

## Coverage and overlap with the mock exam

All 56 mock-exam questions of 2.5.1 and 2.6.1 (`scor-2c-*`) were read first. The quiz tests decisions they do not test: CIS Level 1 as the answer (the mock tests Level 2), the default force-authorized port state, choosing CoPP, a console-only local list, MPP and IPv6, picking verification commands, FTD secure syslog, iACL section order, reading a TACACS+ key-mismatch debug, and the source interface priority of a server group combined with FAIL/ERROR outcomes. Q10 reuses the FAIL-stops-local and local authorization fallback ideas of `scor-2c-fail-stops-local` and `scor-2c-exec-authz-fallback`, but as one combined analysis with a correct authorization list and the source-interface trap.

## Sources fetched (2026-12-15)

CIS Benchmarks FAQ; Harden IOS Devices (13608-21); Protecting Your Core: iACLs (43920); FMC 7.6 device configuration guide, Platform Settings; Catalyst 9300 17.15 guides (802.1X, TACACS+, AAA dead-server detection); IOS XE 17.x Configuring Authorization; tech notes 200467 (Troubleshoot TACACS on Catalyst 9000), 220919 (Troubleshoot Dot1x on Catalyst 9000), 200606, 225882. The Q9 debug exhibit copies the layout of the 200467 wrong-key sample (the address and timestamps are changed). The Q2, Q5 and Q10 exhibits are configuration extracts, not outputs.

## Doubts and unverified points (no answer depends on them)

- No fetched Cisco page says in which order the servers of a server group are tried, or whether a reject from the first server stops the group. Q10 uses a single server.
- No fetched Cisco page says outright that critical authentication (`server dead action`) needs the server to be marked dead, which needs `radius-server deadtime`. A planned question on this was dropped.
- CIS benchmark PDFs were not read. Q1 assumes that the IOS XE 17.x benchmark has a Level 1 profile. The FAQ says most benchmarks have several profiles, and the mock exam already assumes Level 2.
- FMC 7.6 Platform Settings page contradicts itself. It says FTD syslog supports one-way TLS only, with no client certificate authentication or mutual TLS, but also says to "upload the certificate from the Firewall Threat Defense device to the syslog server". It also says "You must manually configure port 1470 for TCP" while it gives 1025–65535 as valid non-default ports. Q7 uses port 6514 (valid either way) and the explicit "does not support ... mutual TLS" sentence.
- Q4 distractor a: the explanation relies only on the VTY lines also using the default list. 200606 says a list with `local` first checks the local database "and then if required" TACACS+. The exact fallback when a user is not found locally is not used.

## Chapter 24 statements wrong, out of date or missing (for FIX-scor-course part 2)

- Already logged: the claim that `test aaa group` does not work for TACACS+ is wrong (tech note 222880; 200467 also shows `test aaa group tacacs+ ... legacy`). In addition, tech note 220919 says the `test aaa` utility is deprecated ("not available indefinitely"), and Catalyst 9300 17.x prints a PARSER-5-HIDDEN warning for it. The chapter should say this.
- Missing: the Catalyst 9300 17.15 802.1X guide says SISF-based device tracking must be enabled before 802.1X authentication works. It is disabled by default. The chapter's "Point / Behavior" table omits this prerequisite.
- The "default retransmission time 30 seconds" for MAB fallback contradicts the 17.15 guide, which gives a default of 5 seconds under an `authentication timer reauthenticate` example. This is already logged as contradictory by Q-scor-6a. No quiz answer uses a timer value.
- The chapter's CoPP wording ("rate-limit traffic punted to the CPU") is fine. Cisco's hardening guide also says MPP and CPPr do not filter IPv6 and recommends CoPP in mixed IPv4/IPv6 environments. Worth one sentence in the MPP paragraph, which mentions only "does not support IPv6".
