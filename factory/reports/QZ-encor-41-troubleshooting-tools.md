# QZ-encor-41-troubleshooting-tools — report

Quiz `content/encor/quizzes/41-troubleshooting-tools.yaml`: 10 questions (encor-qz-41-01 to -10), objective 4.1.1, English only, status draft. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering; difficulties 1,1,2,2,2,3,3,3,3,3. `npx tsx factory/check-quiz.ts encor 41-troubleshooting-tools`: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-08)
- Understand Ping and Traceroute Commands (tech note 12778): ping and traceroute characters, traceroute UDP probes / time exceeded / port unreachable, `debug ip packet` lines (`unroutable`, `sending`, `rcvd`, `encapsulation failed`).
- Understand the Extended Ping and Extended Traceroute Commands (13730): extended ping/traceroute privileged EXEC only; prompts and defaults (source defaults to the outbound interface, minimum TTL 1, maximum TTL 30, port 33434, Record option).
- Understand Important Information on Debug Commands (10374): CPU check, circular buffer, `no logging console`, ACL-limited `debug ip packet`, process-switched traffic only, `undebug all` / `show debug`.
- Catalyst 9300 IOS XE 17.15 System Message Logs guide: message format, severity 0-7, defaults, `logging synchronous`.
- Catalyst 9300 IOS XE 17.15 SNMP guide: defaults (version 1, all notification types), UDP 161/162 closed until a community/user/host/manager command, `snmp-server community comaccess ro 4` example.
- IOS Debug Command Reference A-D (db-c1): `debug condition` types (username, interface...), OR behaviour, default.
- Catalyst 9300 17.15 Trace Management page (radioactive tracing) — read for context, not cited.

## Mock-exam overlap
The 19 bank questions on 4.1.1 (encor-4a-*) were read first. The quiz avoids their decisions: no question on U/./* characters, traps vs informs, informs configuration, SNMP ports closed, syslog default server level or `logging trap warnings`, path MTU settings, ping source / Record, debug ACL direction, debug of transit traffic on Catalyst, stopping debugs, conditional debug OR / last-condition removal, radioactive tracing order or purpose. Q10 shares a distractor theme (CEF hides traffic) with encor-4a-debug-acl-one-direction, but tests a different decision (reading `sending` lines with no received replies).

## Doubts and chapter issues
- Syslog timestamps (logged doubt): the 17.15 Catalyst 9300 System Message Logs guide lists "Time stamps: Disabled" in its default settings table, which confirms the FIX-course note: chapter 41 (table "Catalyst 9300 defaults", row Timestamps) says "Enabled". No quiz question depends on it.
- Chapter 41 says `show snmp stats hosts`; the 9300 SNMP guide uses both `show snmp stats hosts` and `show snmp server stats hosts` (feature history). Not used in the quiz.
- Severity keyword names (errors, warnings...) were not found on a fetched page (the 9300 logging guide has no severity table in its text); Q1 relies only on the format and the 0-7 range, which the page gives.
- Q9: an ACL that denies the UDP probes may make the router return ICMP administratively prohibited (`A`) rather than timeouts; the stem therefore only says the trace never shows the server, without showing output characters.
- Q5: the behaviour "agent does not answer requests from addresses the community ACL does not permit" is derived from the guide's statement that the community's managers are defined by an IP access list; the exact rejection mechanism (silent drop) is not stated on the page, so the explanation says only that requests are rejected and polls time out.
- The exhibit timestamps and addresses in Q4/Q10 follow the `debug ip packet` line layout of tech note 12778 (that note is written for classic IOS; the layout is assumed unchanged on IOS XE, as chapter 41 also assumes).
