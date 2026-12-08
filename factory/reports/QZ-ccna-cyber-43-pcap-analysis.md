# QZ-ccna-cyber-43-pcap-analysis — report

File: `content/ccna-cyber/quizzes/43-pcap-analysis.yaml` (10 questions, English only).
Check: `npx tsx factory/check-quiz.ts ccna-cyber 43-pcap-analysis` → 0 problem(s), 0 warning(s) (run after writing and again after the candidate reread).

## Coverage

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 4.7.2 | 1 | single | Statistics > Conversations (pairs, bytes, start, duration) vs Endpoints / Protocol Hierarchy |
| 2 | 4.7.6 | 1 | single | ELF magic bytes 7F 45 4C 46 in a payload |
| 3 | 4.7.3 | 2 | single | Incrementing ephemeral source ports = new connection per attempt, not SYN retransmission |
| 4 | 4.7.5 | 2 | single | DNS tunnel (Base32 labels, counter, TXT, one domain) vs amplification, DGA, AXFR |
| 5 | 4.7.1 | 2 | single | Outside capture behind PAT: translation log entry (address, port, time) names the inside host |
| 6 | 4.6.1 | 3 | single | Export Objects: Save All saves objects hidden by the Text Filter; save one by one |
| 7 | 4.7.4 | 3 | multi (2 of 5) | Horizontal SMB scan from an internal workstation; RST = closed, silence = filtered; source vs destination port |
| 8 | 4.6.1 | 3 | ordering (5 of 7) | Exfiltration on an unsupported protocol: Conversations → Follow → client-to-server Raw → Save → hash |
| 9 | 4.7.2 | 3 | dragdrop (4 targets, 8 items) | Roles in a download + callback: delivery server, C2 address, C2 listening port, victim's ephemeral port |
| 10 | 4.7.6 | 3 | single | JNDI string in User-Agent; success shown by the server's outbound callback, not by the 404 |

Mock-exam questions of 4.6.1 and 4.7.1–4.7.6 (46 files in `questions/intrusion/`) were read first; none of the decisions above repeats one with the same answer.

## Sources fetched (all used as references)

- Wireshark User's Guide: 5.7 Exporting Data (Export Objects columns, Text Filter, Save, Save All "including those not displayed"), 7.2 Following Protocol Streams, 8.5 Conversations, 6.4 Building Display Filter Expressions (checked, not cited).
- man7.org elf(5) (ELF magic), RFC 9293, RFC 6335, RFC 1035, RFC 3022, CISA "Apache Log4j Vulnerability Guidance".
- NVD page for CVE-2021-44228 loads only with JavaScript: not usable, replaced by the CISA page.

## Doubts and points for review

- **Q6, Save All vs "Save Displayed".** The User's Guide (5.7.7) lists Text Filter, Save and Save All, and says Save All saves all objects "including those not displayed". The current Wireshark source (`ui/qt/export_object_dialog.cpp`, master branch, read on gitlab.com for verification only, not cited) confirms that Save All ignores the filters, but also contains a **Save Displayed** action and a **Content Type** filter that the User's Guide does not document. The question offers neither, so its answer stays unique; if a later User's Guide documents Save Displayed, consider adding it as a second valid way or rewording. Which stable release introduced Save Displayed was not verified.
- **Chapter, Export Objects.** The chapter says "Save All writes them all" without noting that it ignores the Text Filter; worth one sentence (the trap of Q6). It also does not mention the Content Type filter or Save Displayed of recent versions.
- **Chapter, packet list exhibits.** The chapter's exhibits show `Length 66` for SYN packets whose Info lists only `MSS=1460`; with only the MSS option a SYN frame is 58 bytes on Ethernet (66 needs more options, e.g. WS and SACK_PERM with padding). Not wrong enough to mislead on the exam, but inconsistent. My exhibits omit the Length column.
- **Q10** names CVE-2021-44228 (Log4j) only in the explanation; the question is answerable without knowing the CVE (the callback to the address and port named in the header decides). The CISA page confirms the JNDI/LDAP mechanism; the detail that the 404 status is irrelevant is reasoning, not a quoted fact.
- **Q4**: the Wireshark Info format for TXT queries (`Standard query 0x1f3a TXT <name>`) follows the same pattern as A queries; I did not fetch a page showing a TXT example. The Base32 labels were generated from real data (all ≤ 63 characters, alphabet a-z and 2-7).
- **Q3/Q9**: `WS=256 SACK_PERM` in SYN Info lines follows current Wireshark display (older versions show `SACK_PERM=1`); not verified on a documentation page.
