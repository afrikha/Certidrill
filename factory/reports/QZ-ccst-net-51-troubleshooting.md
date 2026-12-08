# QZ-ccst-net-51-troubleshooting — end-of-chapter quiz, CCST Networking, chapter 51 (English and French), 2026-12-08

- File: `content/ccst-net/quizzes/51-troubleshooting.yaml`, 10 questions `ccstnet-qz-51-01` to `-10`, all objective 5.1.1.
- Types: 5 single (01–04, 10), 3 multi (05, 06, 08), 1 dragdrop (07), 1 ordering (09). Positions 6–10: multi, dragdrop, multi, ordering, single. Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3.
- Check: `npx tsx factory/check-quiz.ts ccst-net 51-troubleshooting` → 0 problem(s), 0 warning(s) (after one rewording of 04's stem, first flagged at 0.40 similarity with `ccstnet-5a-priority-queue`). `content:validate --cert ccst-net` reports only the quizzes not yet written by other agents (52, 53, 61, 62).

## Sources fetched (2026-12-08)

- Cisco "Troubleshooting Overview [Support] - Cisco Systems" (`www.cisco.com/en/US/docs/internetworking/troubleshooting/guide/tr1901.html`): 8-step model, problem statement = symptoms and potential causes, gather facts from users, administrators, managers, network management systems, protocol analyzer traces; eliminate causes with facts; one variable at a time; gather results with the same method as in step 2; next most likely problem; contact Cisco support once common causes and actions are exhausted; maintenance window because the network is expected to behave abnormally during troubleshooting; document changes to back them out; physical and logical maps, baseline, problem/answer database.
- Cisco "Support - Technical Services Resource Guide - Cisco" (`www.cisco.com/c/en/us/support/web/tac/technical-services-resource-guide.html`): S1–S4 definitions; information to have ready (contract number, serial number, model and hardware configuration, location, severity); details that expedite a case (clear title, problem history, network topology, `show tech` and other output, software versions, syslog/TACACS logs from before the issue).

## Mock-exam overlap avoided

The 21 mock questions of 5.1.1 were read. The quiz tests other decisions: writing the problem statement (01), why a maintenance window (02), gathering results with the same method (03), priority with the VIP / quick-fix / device-type traps (04), documentation to update after re-patching (05), eliminating causes from facts (06), mapping log entries to model steps (07), what expedites a TAC case (08), ticket lifecycle with TAC escalation timing and no closure on escalation (09), next action combining facts, one variable and change approval (10).

## Doubts and unverified points

- 04 cites the TAC resource guide, whose severities are defined by business impact; the page does not define help desk ticket priority (impact × urgency). The chapter teaches it; no accepted-host page found for it.
- 05 uses "port map" (chapter term); the Cisco page only names physical and logical maps.
- 08 uses `show tech-support` (the IOS XE command); the TAC page says "show tech" output. The command reference was not fetched in this task.
- 10 relies on APIPA (169.254.x.x) meaning no DHCP answer, from standard knowledge (no page fetched here); the change policy and approval time are stated in the stem.
- No command-output exhibit: exhibits are tickets; `ping`, `ipconfig` and switch checks are described in words in ticket entries.

## Chapter 51 points (→ FIX-ccst-net-course)

- Troubleshooting approaches (bottom-up, top-down, divide and conquer, follow the path): only Cisco Press / InformIT and third-party sources found, none on an accepted host → no quiz question uses them; the chapter has no accepted source for this table.
- Step 8 "undo the change if it did not help": the Cisco page does not say this; it says to plan for the next most likely problem and to document changes so that they can be backed out if the problem is not found within the maintenance window.
- The impact × urgency matrix ranks "high impact, low urgency" (High) above "low impact, high urgency" (Medium); common matrices rank both equally, and no fetched page supports the order → no question depends on it.
- Open/closed questions, repeating the problem back, keeping the user informed, consent before remote control: not sourced on a fetched page; not tested.
- The Q-ccst-net-5a report says the TAC page lists only five items for a case; the page fetched today also lists problem history, topology and `show tech` output as details that expedite a case, so the chapter's list is supported (that report note is out of date).
