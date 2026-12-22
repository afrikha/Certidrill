# QZ-ensdwi-62-rest-api-software-images — report (2026-12-22)

10 questions, all `status: draft`: single 7, multi 1, dragdrop 1, ordering 1. Objectives: 6.3.1 × 5 (01, 03, 07, 09, 10), 6.4.1 × 5 (02, 04, 05, 06, 08). Difficulty 1, 1, 2, 2, 2, then 3 × 5.

Pages read on 2026-12-22: DevNet Authentication, Rate Limits, Bulk API, Query Format, Alarm and Event (through WebFetch, which returned summaries, not the full text); Monitor and Maintain guide: Manage Software Upgrade and Repository, Control Components Upgrade Workflow, Software Upgrade Workflow, Software Maintenance Upgrade. For the qualified command reference (Troubleshooting Commands), I read the PDF text that Q-ensdwi-6b downloaded the same day; I did not fetch it again.

## Doubts and choices

- **Concurrent sessions (250 or 100)**: Cisco contradicts itself. Question 09 only says that the limit is reached. Forty agents opening a session every minute exceed both figures well within the 30-minute inactivity timeout. The Authentication page adds that the least recently used session is invalidated at the limit; no answer depends on it.
- **Question 03**: Cisco says that pagination uses a snapshot taken at each call, with no guarantee of consistency between calls. That the remaining templates move up in the list after a deletion is my deduction from this, not a sentence of the page.
- **Question 05**: the Manage Software Upgrade page does say which upgrade is blocked (the SD-WAN Manager upgrade started from the GUI) and gives the 17.9.x example. This settles doubt 10 of Q-ensdwi-6b. An upgrade from the CLI is not blocked; the stem therefore says "from the GUI".
- **Question 07**: `Critical` is the only alarm severity shown on the DevNet alarm page. `Major` follows the same capitalization, by analogy. The answer depends on `AND` and `in`, not on the spelling.
- **Question 10**: the `count` maximum of 10,000 comes from the Bulk API page and is absent from the chapter, so the stem gives it.
- **Question 08**: `upgrade-confirm 15` is valid in both ranges that Cisco documents (5–60 and 1–60).

## Chapter 62, for the FIX-ensdwi-course pass

- "An upgrade from the GUI is **blocked** if older devices exist" should name the upgrade: the one of SD-WAN Manager itself. From the CLI it goes ahead, with a compliance banner.
- Alarm query: the chapter could say that `in` accepts several values in its array and that `AND` requires a match on all the rules (question 07).
- Rate limits: the 250-session row and the FTP/HTTP list (SCP is missing) are already reported by FIX-ensdwi-bank-operations.
