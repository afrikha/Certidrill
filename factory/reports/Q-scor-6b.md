# Q-scor-6b — questions, SCOR access domain, objectives 6.4.1, 6.5.1, 6.6.1 (2026-12-15)

## Result

- 62 questions in `content/scor/questions/access/`, prefix `scor-6b-`, English only, `status: draft`.
- Per objective: 6.4.1 = 21 (`scor-6b-coa-*`), 6.5.1 = 21 (`scor-6b-exf-*`), 6.6.1 = 20 (`scor-6b-vis-*`).
- Types: single 46, multi 10, dragdrop 4, ordering 2. Difficulty: 15 easy, 32 medium, 15 hard (24 / 52 / 24 %).
- Correct option positions in single questions: a 11, b 13, c 12, d 10. I rebalanced option lengths in 19 single questions where the correct option was clearly the longest.
- Checks: `CERT=scor npx tsx factory/validate.ts --prefix scor-6b-` → 62 files, 0 problem(s). `npm run -s content:validate -- --cert scor --prefix scor-6b-` → 0 problems, 0 warnings. Every reference URL answered 200 with curl on 2026-12-15.

## Exhibits

13 of 62 questions have a ```` ```text ```` exhibit (about 21 %, below the "about a third" target):
- switch configuration in the CLI-entry layout of the Catalyst 17.16 guide and chapter 62;
- IOS extended ACLs;
- CoA attributes in Cisco's `Cisco:Avpair="subscriber:..."` notation;
- a DNS query-name sample, laid out like the Talos DNS exfiltration article;
- one short SPL search that uses only `stats count dc()` and `where`.

There are no `show` or `debug` outputs. I fetched no Cisco page with a `debug aaa coa` layout, and I did not fetch the `show authentication sessions` page, so these situations are described in prose. The same goes for XDR screens, ISE Live Logs, endpoint events and flow records.

## Sources fetched (2026-12-15)

- **Catalyst 9300 IOS XE 17.16 Security Configuration Guide:** "Change of Authorization Support" and "Configuring RADIUS".
- **ISE 3.4 Administrator Guide:** Threat Containment (NAD profile CoA ports 1700/3799), Maintain and Monitor (ANC), Asset Visibility (profiler CoA), Secure Access (NAD profiles, SNMP CoA, MDM polling), Compliance, Guest and Secure WiFi.
- **RFCs:** 5176, 8484, 7194, 5905, 1035.
- **MITRE ATT&CK:** TA0010, T1041, T1048 (.001/.002/.003), T1567 (.002/.004), T1537, T1030, T1029, T1011, T1020, T1052.001, T1071 (.003/.004), T1095, T1572.
- **Cisco Talos:** "Everyday tools, extraordinary crimes: the ransomware exfiltration playbook" and "Detecting DNS Data Exfiltration".
- **Cisco XDR help:** Getting Started, Incidents, Incident Detail with AI Analysis, Pivot Menu, Native Detections, About Automation, Rules, Investigate.
- **Cisco Learn pages:** What Is XDR?, What Is SIEM?
- **Cisco Secure Network Analytics:** data sheet.
- **Splunk help:** About Splunk SOAR (Cloud), About Splunk Enterprise Security, behavioral analytics service, `stats`, `where`.
- **Secure Access:** threat categories (docs.sse.cisco.com; JSON-served, so I did not cite it).

## Decisions and doubts

- **Overlap with Q-scor-6a.** 6a, written at the same time, already has a CWA ordering question (`scor-6a-cwa-flow-order`). My 6.4.1 ordering question is the profiler port-bounce sequence instead. I did not write a CWA or posture-flow CoA question.
- **Overlap with Q-scor-6c.** 6.6.1 stays on telemetry, XDR, SIEM vs SOAR vs XDR and native AI/ML, to leave Splunk ES and SOAR to 6c (6.8.1). Two items touch Splunk: one SPL exhibit and one SOAR-capabilities multi. Some overlap with 6c's SOAR questions is possible.
- **Default CoA listening port on the switch.** The IOS XE 17.16 guide does not state it. Only the ISE side is used in the questions: 1700 for Cisco devices and 3799 for others in the network device profile, from the Threat Containment chapter. No answer depends on a switch-side default.
- **SNMP CoA vs RFC 5176 for third-party NADs.** The ISE 3.4 Secure Access chapter contradicts itself. It says "for complex flows such as Guest and Posture, the network device must support the CoA types defined in RFC 5176", but also that RADIUS or SNMP CoA support is required for complex flows, and its tested-device table lists an SNMP-CoA switch (Alcatel 6850) with posture supported. `scor-6b-coa-third-party-snmp` therefore asks only about profiler CoA, which that table shows as supported with SNMP CoA. It does not ask about posture or guest flows.
- **802.1X reauthentication by CoA.** The RADIUS chapter says that for an 802.1X session the switch sends "an EAPoL-RequestId message to the server" (odd wording). No question relies on it. Reauthentication is tested only through `reauthenticate-type` (last/rerun) and the documented MAB behaviour.
- **XDR AI analysis is labelled Beta** on its help page. The questions use its documented conditions:
  - the Containment panel appears only for true-positive classifications;
  - AI analysis is unavailable for incidents created through the API, and Custom Security Events are recommended instead.

  These may change.
- **XDR verdict priority.** The Pivot Menu page ranks Clean above Malicious. `scor-6b-vis-xdr-verdict-priority` relies on this, and on expired judgments being removed first. It is counter-intuitive but stated verbatim on the page.
- **Secure Network Analytics data sheet.** Its title keeps "(formerly Stealthwatch)" and the text still mentions SecureX. The questions only use the current name and the behavioural, flow and encrypted-traffic facts.
- **NTP and messenger exfiltration.** No Cisco or ATT&CK page covers NTP exfiltration, as C-scor-7 already noted. `scor-6b-exf-ntp-egress` rests on RFC 5905 (UDP 123, extension fields) and on MITRE's generic egress-filtering mitigation. The messenger question uses T1567.004 (webhooks).
- **IRC port question.** The distractors (syslog over TLS, SMTP submission) are only said to use "another port", because I did not fetch the RFCs for their port numbers.
