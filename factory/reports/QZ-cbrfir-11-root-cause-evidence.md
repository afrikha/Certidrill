# QZ-cbrfir-11-root-cause-evidence — quiz, CBRFIR chapter 11 (2026-12-22)

10 questions, all on 1.1.1: single 6 (01, 03, 04, 05, 06, 08), multi 2 (02, 10), dragdrop 1 (07), ordering 1 (09). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. The correct answer is the longest option in 1 of the 6 single questions (08, by one character).

## Sources read

- RFC 3227 (read through WebFetch, which quotes short extracts and paraphrases the rest).
- NIST SP 800-61 Rev. 3 (RS.AN-03, -06, -07, -08, RC.RP-03 to -06) and NIST SP 800-86 (3.1.2, 3.4, 4.2, 5.2): text extracted from the PDFs downloaded by WebFetch.
- Microsoft Learn, event 4624 (logon types 3 and 10, `TargetUserName`, `IpAddress`).

## Differences from the mock-exam questions of 1.1.1

- 06 combines time zone, clock offset and a table of reassigned addresses; `rca-normalize-timezones` orders events, `rca-clock-drift` asks how to record the offset.
- 08: one process explains three hosts, with "human error" as a distractor; `rca-underlying-cause` rests on the asset inventory.
- 09: a changed working copy and a changed master, with a second master; `rca-imaging-sequence` is the first acquisition, `rca-hash-source-changed` a changed source.
- 10: statements that go further than the coverage of their source; `rca-magnitude-check` asks for the next action.

## Choices and doubts

- 05: exporting the firewall logs before the disk is a judgement. RFC 3227 lists remote logs after the disk, but as an example order; SP 800-86 (3.1.2) names overwritten log files as dynamic data and ranks sources by value, volatility and effort. The stem states what decides: server powered off, nine hours of imaging, logs lost in three hours, no other source.
- 08: "root cause" is used with the usual meaning (correctable, systemic weakness), not with a NIST definition; the stem says what the correction must prevent.
- 09: the two rules that fix the order are in the stem, because no source gives this sequence.
- 04, 06 and 10: the exhibits are the analyst's condensed notes, not raw tool output. 07: "Statically linked tools" (SP 800-86, 5.2.1.1; RFC 3227, section 5) is a distractor and is not in the chapter.
- No question depends on a point listed as unsettled in `factory/cisco9-pipeline.md` (active wipe, staged containment, KEV deadlines).

## Mock-exam questions

No error found in the 17 questions of objective 1.1.1.

## Chapter to complete / correct

No error found in `11-root-cause-evidence`; the calculations of its timeline were redone and are right. Two additions proposed:

- `11-root-cause-evidence`, section `integrity-custody`, sentence "Hash the source before imaging, the image after, and the working copy before each analysis.": add "Then hash the source again, to show that imaging did not alter it." (https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf, section 4.2.2; also reported by Q-cbrfir-1a; helps question 07)
- `11-root-cause-evidence`, section `collection-order`, row "Logs that rotate or expire", sentence "Export them early, even if they are "less volatile": the retention period is the real deadline": add the source, "SP 800-86 gives log files that are overwritten by new events as an example of non-volatile data that is still dynamic." (same document, section 3.1.2; helps question 05)
