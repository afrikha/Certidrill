# QZ-clcor-21-deploying-endpoints — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/21-deploying-endpoints.yaml`: 10 questions, 2.1.1 (2), 2.1.2 (3), 2.1.3 (5). Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in none of the 7 `single` questions.

## Sources read

- www.cisco.com, through WebFetch, which returns extracts: System Configuration Guide 15, chapters 0111, 0100000, 0100010, 011010 (not cited) and 011101; Bulk Administration Guide 15, chapter 01; 8800 administration guide, chapter 0100. One WebSearch limited to cisco.com, to find the last one.
- help.webex.com n9r1aac.

## Doubts and choices

- **Order of a BAT insertion** (06): the guide lists template, CSV format, data, upload, validation, job. The stem asks for the order of the guide. The activation of the service is given as done, because the guide doesn't place it in this list.
- **Whole record refused** (08): the guide says that BAT doesn't insert a phone record if any of its line information fails. The stem says that the partition doesn't exist and that using it is an error, because the extract doesn't describe the option that creates partitions.
- **Voice menu that doesn't answer** (09) and **autoregistration closed** (05): the guide gives the requirements, not the symptoms. The exhibit or the stem shows the fact that decides.
- **CSV file of Control Hub** (04): the row of the workspace carries both the number and the extension, so the doubt of C-clcor-3 on this row doesn't matter.
- No figure of the guides is asked (12,000 records, 10 phones per user, 1,000 devices per file).
- Closest mock-exam questions: `clcor-2a-bulk-template-count`, `clcor-2a-bulk-file-over-template` and `clcor-2a-selfp-ivr-service`.

## Access

- **Rule slip**: the WebFetch of System Configuration Guide chapter 0111 (device pools) was sent in the same message as a local shell command (a `grep` in the repository, no network). The rule asks for the fetch alone in its message. The other www.cisco.com fetches for this chapter were alone. No curl on that site, no git, no sub-agent, no refusal. No instruction addressed to an AI in what was read.

## Chapter to complete / correct

- **21-deploying-endpoints**, section `manual`: optional, after "The device exists, the **line** doesn't.": the phone then shows `Unprovisioned`. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cuipph/8800-series/english/adminguide/P881_BK_C136782F_00_cisco-ip-phone-8800_series/P881_BK_C136782F_00_cisco-ip-phone-8811-8841_chapter_0100.html
- **21-deploying-endpoints**, section `bulk-unified-cm`: complete. If one line of a record has an error, BAT doesn't insert the phone at all. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/bat/15/cucm_b_bulk-administration-guide-15/cucm_b_bulk-administration-guide-1251su2_chapter_01.html
