# Task FIX-QZ-ccna — correct the quiz and bank items flagged by the course corrections

Read `factory/BRIEF.md`, `factory/BRIEF-CISCO.md`, `factory/BRIEF-QUIZ.md`, `tools/questions/WRITING_GUIDE.md` and `factory/profiles/ccna.md`. English only (`{ en: … }`, no French).

Input: the sections "Quiz and bank dependencies" / items listed in `factory/reports/FIX-ccna-course-1.md` and `factory/reports/FIX-ccna-course-2.md`, the `QZ-ccna-*.md` reports, and the lines starting "FIX course-1 → FIX-QZ-ccna" and "FIX course-2 → FIX-QZ-ccna" in `factory/cisco-pipeline.md`. The chapters were corrected already: the chapter is the reference, do not edit chapters.

Items to handle:
- `content/ccna/quizzes/11-interfaces-virtualization.yaml` Q3: explanation assigns CRC errors to a duplex side; the chapter no longer does. Rewrite so nothing depends on which side counts FCS/CRC errors (late collisions on the half-duplex side is the safe, documented sign).
- `content/ccna/quizzes/12-ipv4-addressing.yaml` Q7: "subnet overlaps … IOS refuses the command" with different masks is unconfirmed. Make the deciding fact one Cisco confirms (same network on two interfaces) or rewrite so the answer does not depend on overlap refusal.
- `content/ccna/quizzes/13-ipv6-addressing.yaml` Q8: duplicate link-local → IPv6 disabled on the interface; verify on an IOS XE page, otherwise rewrite so the answer does not depend on it.
- `content/ccna/quizzes/24-rapid-pvst.yaml` Q7: receiving-port cost rule (IEEE 802.1D behaviour, no Cisco page). Keep only if a Cisco or IEEE source states it; else state the rule in the stem so the question tests its application.
- `content/ccna/quizzes/53-snmp-syslog.yaml` `ccna-qz-53-09`: exhibit `snmp-server view NOC-VIEW iso included` → OID form `1.3.6.1.2.1` as in the chapter.
- Bank `content/ccna/questions/infrastructure/ccna-1b-accepted-interface-addresses.yaml` (options on IOS rejecting a broadcast/subnet address, refusing an overlapping network) and `ccna-1b-overlap-rejected.yaml`: same doubt as quiz 12 Q7 → confirm or rewrite so no answer depends on it.
- Bank `content/ccna/questions/switching/ccna-2b-poe-budget-deny.yaml` and `ccna-2b-ap-low-power-no-cdp.yaml`: `power-deny` oper state is not on the Catalyst 9300 PoE page (only a "Power Denied Counter"); confirm on a `show power inline` reference or rewrite exhibits/explanations so nothing depends on the exact state string.

For each item: verify on cisco.com (or the RFC/IEEE source allowed by BRIEF-CISCO) with WebFetch, sparingly (shared hourly budget). Fix only what the docs confirm; if a deciding fact cannot be confirmed, rewrite so that no answer depends on it. Keep ids, objectives, types, difficulty, positions and `status: draft`. Do not create or delete files. A rewritten quiz stem must stay far from the bank (check-quiz similarity), a rewritten bank stem far from the quizzes.

Checks: `npm run -s content:validate -- --cert ccna` → 0 problem(s), 0 warning(s); `npx tsx factory/check-cert.ts ccna` → 0 problems; `npx tsx factory/check-quiz.ts ccna` → 0 problems.
Report: `factory/reports/FIX-QZ-ccna.md` — one line per changed file with the source URL, then "Not confirmed / left as is". No git, no sub-agents, no model identifier in any file. Final answer: ONE line.
