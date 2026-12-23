# QZ-spcor-55-netflow-ipfix-snmp — end-of-chapter quiz (2026-12-23)

`content/spcor/quizzes/55-netflow-ipfix-snmp.yaml`: 10 questions, all `draft`. Objectives: 5.8.1 (1, 3, 4, 6, 7, 10), 5.10.1 (2, 5, 8, 9). Types: single 5, multi 3, dragdrop 1, ordering 1. Right answers of the `single` questions: a 1, b 2, c 1, d 1; the right answer is the longest option in 1 of 5 (a command). `shuffle: false` on two questions with ascending values (3 and 8). `check-quiz.ts`: 0 problem, 0 warning.

## Sources (read 2026-12-23)

- www.cisco.com with WebFetch (extracts), each fetch alone in its message: Flexible NetFlow overview (IOS XE 17.x, first 100,000 of 118,990 characters); Flexible NetFlow guide of the Catalyst 9000; NetFlow chapter of the ASR 9000 26.x guide (first 100,000 of 109,793); SNMP guide of IOS XE 17 (first 100,000 of 142,396); SNMP command reference (whole page, in two reads).
- One WebSearch limited to www.cisco.com, to find a page that shows `match transport destination-port`.
- RFC 2863, 3415, 3954, 7011 (texts from www.rfc-editor.org).

## Figures recomputed

- Question 3: 09:58 + 600 s = 10:08.
- Question 7: 3 + 15 = 18; 12 + 15 = 27; 30 + 15 = 45; 0 + 60 = 60; 5 + 60 = 65.
- Question 8: 4,294,967,296 bytes last 3,436 s at 10 Mb/s, 687 s at 50, 344 s at 100, 172 s at 200, 34 s at 1 Gb/s. Limit for 300 s: 114.5 Mb/s.
- Question 10: 350 × 2000 / 1000 = 700; 900 - 700 = 200 (IPv6). With 1 out of 500 on the router, the collector would show 1,400 Mb/s of IPv4.

## Doubts and choices

1. Question 4: the IOS XE router overview lists `match transport` as a key field without the full line, so the syntax comes from the Catalyst 9000 guide. The chapter names it only as "A `match` on the ports".
2. Question 6: the Catalyst 9000 guide describes another effect of the active timeout on those switches (only the statistics are updated). The question names a router and cites the router page. The two timeouts are written in the exhibit, so no default value decides, except version 9, which both pages give as the default.
3. Question 7: the timers are said to be checked continuously, so the scan interval of a real cache doesn't matter. The rule for long and silent flows is in RFC 3954, section 3.2.
4. Question 9: the exhibit shows the commands entered, not the running configuration, because IOS XE doesn't display such users there. The three refusals rest on the minimum level, the access list and the view of the group; no error text is quoted.
5. Question 2 (trap or inform) names IOS XE, as asked in the pipeline notes. No question on informs, on the default notification port or on the write view of IOS XR, and none on egress export.

## Chapter to complete / correct

Nothing new was found wrong. The sentence of `55-netflow-ipfix-snmp`, section `snmp-config`, "The group has no write view, so the manager can only read.", is already reported by Q-spcor-5c: no question of this quiz depends on it. Optional addition, tested by question 4: the line `match transport destination-port` in section `netflow-xe`, https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/fnf-avc/flexible-netflow-configuration-guide.html

## Access

No refusal, no instruction addressed to an AI noticed.
