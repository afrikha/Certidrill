# Q-ccst-it-1b — questions, CCST IT Support (100-140), domain `helpdesk`, EN + FR

Date: 2026-12-08.

## Result

- 39 standalone questions in `content/ccst-it/questions/helpdesk/`, prefix `ccstit-1b-`.
- Per objective: 1.2.2 × 13, 1.3.1 × 4, 1.3.2 × 4, 1.3.3–1.3.8 × 3 each (as assigned).
- Types: single 28, multi 7 (all "Choose two.", 5 options), dragdrop 3 (one with `reuse: true`), ordering 1. No scoring NOTE.
- Difficulty: 14 easy / 19 medium / 6 hard (36 / 49 / 15 %).
- Exhibits (`exhibits` field, ticket text translated in FR, command output identical): 11 of 39 (work notes, ticket lists, a resolution note, an `ipconfig /all` APIPA excerpt).
- Correct-option positions varied (single: a ×4, b ×9, c ×9, d ×6; shuffle stays on). After a length check, the options were rebalanced so that the correct answer is not clearly the longest.
- Checks: `CERT=ccst-it npx tsx factory/validate.ts --prefix ccstit-1b-` → `39 files, 0 problem(s)`; `npm run -s content:validate -- --cert ccst-it --prefix ccstit-1b-` → `0 problem(s), 0 warning(s)`.
- No ccst-it questions existed when I started (I checked `content/ccst-it/questions/`), so there were no existing stems to overlap with. I did not cover 1.1.1 and 1.2.1 (batch 1a). The 1.2.2 questions test reuse later on (search, knowledge base, categories, links between tickets, hand-off, workaround status, privacy), not the clear/concise/factual qualities of 1.2.1.

## Sources fetched (2026-12-08)

- Cisco, "Troubleshooting Overview" (Internetwork Troubleshooting Handbook), https://www.cisco.com/en/US/docs/internetworking/troubleshooting/guide/tr1901.html: the general problem-solving model (clear problem statement in terms of symptoms; gather facts, including by asking affected users; consider possibilities; an action plan that changes only one variable at a time; gather results after each change; repeat from the plan step; document changes so they are easier to back out; document every problem solved to build a "problem/answer database" others can refer to). This is the reference for 36 questions.
- Microsoft Learn, "Common Windows Update errors": 0x80070422 = ERROR_SERVICE_DISABLED (the Windows Update service stops working or isn't running); 0x8024401B = proxy authentication required; 0x80072EFD/EFE/0x80D02002 = time-outs (firewall or proxy blocks); 0x8007000D = invalid data or corruption. Used in `doc-error-code-search` and `cause-error-code`.
- Microsoft Learn, "ipconfig": what `/all` shows; the Remarks say the command shows values set by DHCP, APIPA or an alternate configuration. Used in `cause-apipa-scope`.

## Doubts and deviations

- **No accepted source describes help desk practice.** Tickets, knowledge base articles, ticket categories, escalation, workarounds and "waiting on vendor" statuses are not described on any accepted host. These questions rest on chapter 11 (`11-help-desk-process`) and the Cisco page's general model, which is written for network troubleshooting. Cisco's model has 8 numbered steps that differ from the exam's 8 named steps: it has no separate "document" step, and its "observe" step is split into gather results / analyze. The ordering question uses the exam's step names (`objectives.yaml`), not Cisco's.
- **`ipconfig /all` APIPA excerpt**: the field labels follow the format already used in CCNA/ccst-net exhibits. The output format itself is not on a fetched page.
- **Event Viewer "Application log" records application errors** (`gather-sources`): general Windows knowledge, not on a fetched page. The chapter course states it too.
- **Objective 1.3.3 `cause-error-code`**: the answer depends on Microsoft's meaning of 0x80070422. The stem also states the scope (other laptops update normally), so the network-wide distractors are ruled out without relying on the code alone.
- **Privacy items**: `doc-no-password`, `doc-screenshot-pii` and `impl-outside-role` (borrowed admin credentials) contain security or PII-handling decisions. I kept them at entry level, with the conservative answer as the correct one.
- **Cisco typo** "Observe the results the changes" (1.3.6): the ordering and dragdrop items use "Observe the results of the changes", as chapter 11 does.
