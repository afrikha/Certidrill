# QZ-clcor-36-dial-plan-monitoring-tools — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/36-dial-plan-monitoring-tools.yaml`: 10 questions, all on 3.4.1. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is never the longest option in the 7 `single` questions.

## Sources read (www.cisco.com with WebFetch, which returns extracts)

- Note 222342 (Dialed Number Analyzer). RTMT guide 15: system performance monitoring; traces and logs (first 100,000 characters, not cited).
- Troubleshooting Guide 12.5(1), dial plans; note 22325 (trace fields).
- Call Reporting and Billing Administration Guide 15 (number fields, cause codes). System Guide 4.2(1), route plans.

## Doubts and choices

- **Original called number in Session Trace** (09): the RTMT guide only names the columns. The definition (first number, after translations, before forwarding) is that of the CDR field with the same name; the stem gives it.
- **Device names in Session Trace** (10): the guide says that they are empty for failed calls. The exhibit therefore identifies the trunk by the host in the INVITE.
- **SIP 484 with cause code 28** (10): both mean an incomplete or invalid number. The exhibit shows them together, so no mapping rule is asked.
- **RouteListExhausted** (06): used only as a sign to look at the trunks of the route list (settled in `factory/reports/Q-clcor-3d.md`).
- The traces, INVITE lines and results of the analyzer are rebuilt as short extracts; they aren't copies of a screen. In 07, the field `fqcn` is left out to keep the lines short.
- **Export of the Route Plan Report to a CSV file** (01): taken from the chapter; the pages read today speak of the report, not of its export.
- Not asked, as listed in C-clcor-6: how the analyzer treats codes, hunt pilots and unregistered devices.
- Closest mock-exam questions: `clcor-3d-mon-trace-other-list` (07 has a pattern that stays possible, then an unreachable one), `clcor-3d-mon-invite-access-code` (10 compares two trunks), `clcor-3d-mon-order-investigation` (08 uses the tools).

## Access

- Every www.cisco.com WebFetch was alone in its message. No curl on that site, no git, no sub-agent, no refusal, no instruction addressed to an AI in what was read.

## Chapter to complete / correct

No error found. Optional, besides the additions of `factory/reports/Q-clcor-3d.md`: section `session-trace`, after "the **calling**, **original called** and **final called** numbers;", say that the original called number already includes the translations and that the final one differs after a forwarding. Source (CDR fields with the same names): https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/callReportingBillingAdmin/15/cucm_b_reporting-billing-administration-guide-15/cucm_b_reporting-and-billing-administration-guide_chapter_01010.html
