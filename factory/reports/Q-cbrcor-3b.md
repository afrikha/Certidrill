# Q-cbrcor-3b — questions for 3.3.1 to 3.3.4 (2026-12-22)

52 questions in `content/cbrcor/questions/processes/`: `cbrcor-3b-ext-*` (3.3.1), `cbrcor-3b-re-*` (3.3.2), `cbrcor-3b-dyn-*` (3.3.3), `cbrcor-3b-need-*` (3.3.4), 13 each.

- Types: single 37, multi 9, dragdrop 4, ordering 2. Difficulty: easy 13, medium 26, hard 13. Exhibits: 28.
- Correct positions of the single questions: a 8, b 9, c 10, d 10. The correct answer is the longest option in 6 of 37, ties included.
- `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-3b-`: 0 problem(s). `content:validate`: 0 problem, 0 warning.

## Sources

- WebFetch: Wireshark "Exporting Data", `tshark`, `capinfos`, `tcpdump` and `file` manual pages, RFC 9110 (part of the page: 206, combining parts), radare2 book (code analysis, variables, debugger), Microsoft (PE format, IsDebuggerPresent, CreateMutexA, load-time linking), ATT&CK techniques cited in the questions, CISA #StopRansomware Guide, Secure Malware Analytics Appliance Administrator Guide 2.20.2 (Introduction, Planning). WebFetch gives summaries by a small model.
- NIST SP 800-83 Rev. 1, SP 800-86 and SP 800-150: WebFetch returned unreadable PDF data for the first two; the passages used were read in text extracted from the PDFs by earlier tasks.
- No site refused access. Two guessed radare2 book addresses answered 404, so no page dedicated to decompilers is cited.

## Exhibits

- Real output, shortened: every `tshark`, `file`, `capinfos` and radare2 exhibit comes from generated captures and a harmless program built for this task (tshark 4.2.2, radare2 5.5.0). The three byte ranges, joined in the order of the answer, give the hash of the original file. The display filters of `ext-content-filter` were run.
- Invented arrangements: sandbox reports, run comparisons, decoded configurations, command tables, notes, decision table.

## Doubts

- `re-decompiler-limits`: the cited pages describe automatic names, renaming and type inference in radare2. That this makes a decompiler's types fallible is a deduction from them.
- `re-recoverable-key`: the CISA guide only says that researchers may have found flaws in some variants. The comparison of the four key designs is general cryptography.
- `re-single-instance`: that a process holding the mutex stops this version is a deduction from the code shown and the Microsoft page.
- `ext-identify-order`, `re-reading-order`: no standard fixes the order; the rules in the stem decide.
- `need-which-sample-first`: the two priority conditions are a rule stated in the stem, not a standard.

## Chapter to complete / correct

- `33-malware-samples-dynamic-analysis`, section `where-samples`: "missing packets give a damaged file". In the test with `tshark` 4.2.2, a capture with two missing segments gave **no** HTTP object at all, without an error. Suggested: "missing packets give a damaged file, or no object at all". Basis: this test; the page https://www.wireshark.org/docs/wsug_html_chunked/ChIOExportSection.html only says that reassembled objects are exported.
- Same chapter, section `extract-from-capture`, to add (tested by the batch): partial responses must be joined in the order of `Content-Range` (https://www.rfc-editor.org/rfc/rfc9110.html); an exported email is the whole message, so the attachment must be decoded before its hash is searched; an error page is exported under the name of the requested file.
- Same chapter, section `environment`, to add: the answers of simulated services (address, status, content) aren't findings about the attacker's server.
- `34-malware-static-reverse-engineering`, section `reverse-tools`, to add: a check for a mutex as an execution condition (https://attack.mitre.org/techniques/T1480/002/).
