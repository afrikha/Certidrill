# QZ-scor-23-telemetry-secure-management: end-of-chapter quiz, SCOR chapter 23-telemetry-secure-management

File: `content/scor/quizzes/23-telemetry-secure-management.yaml`, 10 questions `scor-qz-23-01` to `-10`, English only. `npx tsx factory/check-quiz.ts scor 23-telemetry-secure-management` gives 0 problem(s) and 0 warning(s), before and after the candidate reread. (`npm run content:validate -- --cert scor` reports only quiz files of other chapters that are not written yet.)

- Objectives: 2.2.1 x4 (Q1, Q2, Q5, Q8), 2.7.1 x6 (Q3, Q4, Q6, Q7, Q9, Q10).
- Types: 6 single, 1 multi (choose three of 6), 1 dragdrop (4 targets, 8 items, no reuse), 1 ordering (4 of 7). Positions 6 to 10 are single, ordering, dragdrop, single and multi.
- Difficulty: 1, 1, 2, 2, 2, then 3 x 5. Single answers: b, d, c, a, b, d, c.
- Topics: SNMP polling on UDP 161 toward the agent (traps still arrive); MDT `update-policy on-change`; authNoPriv user seen in `show snmp user` (fix: `priv` group and AES user); RFC 5425 is hop by hop (relay forwarding on UDP); Secure Network Analytics behavioral baseline (data hoarding); NTP backup server with no `key` ignored once `ntp authenticate` is on; zero-interruption SNMPv3 migration before an upgrade to 17.11.1a or later (parallel SHA/AES users); firewall directions of traps, dial-in NETCONF subscription, dial-out gRPC and TLS syslog; gRPC-TLS receiver configured by IP while the certificate names a host (DN match); three-area audit (RESTCONF service ACL, trap level `priv`, syslog `transport tls profile`).

## Bank overlap avoided

The 55 bank questions on 2.2.1 and 2.7.1 were read. The quiz does not reuse their decisions with the same answer: the bank tests notifications on UDP 162 (Q1 tests polling on 161 the other way), the post-upgrade fix after FN72509 (Q7 tests the planning before the upgrade), the missing `ntp trusted-key` (Q6 tests a server without `key`), the switch to gRPC TLS (Q9 tests the DN mismatch of a TLS receiver), the missing `snmp-server host` (Q10 has a host at the wrong level, inside a three-area audit). Q10's options d (`priv` host) and a (RESTCONF named ACL) repeat fixes that bank questions also use, but in a different situation (wrong level instead of missing host; audit combining three areas).

## Pipeline notes applied

- IOS XE TLS syslog commands come only from tech note 222665 (logged in the pipeline). No TLS-profile submode line appears in an exhibit; Q10 states that the profile exists and uses only `logging host ... transport tls profile ...`, shown in the tech note.
- RADIUS ports, SNMPv3 users in `show running-config` (ENARSI note), NTP "encryption" wording, DHCP snooping, SGT ranges: not used.

## Sources fetched (2026-12-15)

IOS XE 17.x NTP guide (bsm-ntp); IOS XE 17 SNMP guide (nm-snmp-cfg-snmp-support, both parts); FN72509; Programmability guides 17.15 (RESTCONF, NETCONF), 17.17 (service-level ACLs), 17.18 (model-driven telemetry, including the named receiver, `host {ip | name}`, grpc-tls profile, DN match, mutual authentication that cannot be disabled, on-change); tech note 222665; Secure Network Analytics data sheet; Catalyst 9300 17.15 system message logs page (not cited); RFC 3417, RFC 5425.

## Doubts

1. Q6: Cisco says packets without a matching authenticator key are ignored once authentication is on. That a server configured without `key` therefore cannot be used rests on this sentence plus standard NTP behaviour (the server answers with the key of the request). The guide does not describe that exact case.
2. Q7: the release that introduced `auth sha-2` for SNMP on IOS XE was not found, so the step says "SHA or SHA-2" (both accepted by FN72509) for a router on 17.9. The SNMP guide also warns that AES 256 users "do not persist or function": the quiz uses AES 128 only.
3. Q8 and Q7 use traps, not informs: the SNMP guide requires the remote engine ID (and a remote user) before SNMPv3 informs, which the chapter does not teach.
4. Q9: the 17.18 page writes the protocol keyword both `grpc-tls` (named receiver) and `grpc_tls` (legacy receiver line). The exhibit uses only the named-receiver form, `protocol grpc-tls profile ...`, as in Cisco's mutual-authentication example.
5. Q10: the exhibit adds `notify NOC-VIEW` to the group to avoid relying on a default notify view (not documented on the fetched page). Whether `logging host` with the same address and a new transport replaces the old entry was not confirmed, so the option says "Replace".
6. `logging source-interface` (in chapter 23) is not documented on any current Cisco page fetched (the 9300 17.15 logging page only says the syslog source address can be set); no question uses it. FIX-course could source it.
7. Chapter 23 says NTP authentication "does not encrypt NTP packets", while Cisco's NTP guide calls the scheme "encrypted NTP authentication" (already noted by Q-scor-2d). No question depends on it.
8. Chapter 23 does not mention that RFC 5425 TLS is hop by hop; Q4 relies on the RFC and on the chapter's statement that UDP syslog has no confidentiality or integrity. FIX-course could add one sentence.
