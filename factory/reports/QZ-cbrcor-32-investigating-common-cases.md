# QZ-cbrcor-32-investigating-common-cases

Quiz `content/cbrcor/quizzes/32-investigating-common-cases.yaml`: 10 questions, `check-quiz` 0 problem, 0 warning. Objective: 3.2.1 (all). Types: 5 single, 3 multi, 1 dragdrop, 1 ordering. The correct answer is never the longest option in the 5 single questions (in question 5 it is one character shorter than the longest). Exhibits in 5 questions, 15 lines at most.

Cases covered: case closure (1), web attack (2, 9), denial of service (3), malware (4, 8), insider (5), phishing and compromised accounts (7, 10), search keys for four cases (6).

## Doubts and unverified facts

- All exhibits are invented. Fields and codes are condensed: question 7 leaves out the protocol and id of the `Received` lines, question 9 shows log fields in columns, not in the Apache format.
- Cisco lists neither the cases nor the order of the steps. In question 8, the rules in the stem fix the order.
- Question 3: the principle (most volatile first) comes from RFC 3227, the content of packet captures from SP 800-86. The application to a flood that a provider is about to filter is a deduction, supported by the chapter ("Preserve a traffic sample").
- Question 5: SP 800-86 asks for the examination of each plausible explanation. The check with human resources is the chapter's advice.
- Question 6: no source gives a definition of a good search key. The criterion (common to the traces, rare in normal activity) is in the stem.
- Question 10: the containment rule of the company is in the stem. No conclusion depends on the behavior of a product.
- The Microsoft pages of events 4624 and 4625 (`/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624` and `event-4625`) answered 404 to WebFetch on 2026-12-22. No question depends on them.
- The NIST PDF files (SP 800-61 Rev. 3, 800-83 Rev. 1, 800-86) were fetched with WebFetch and read as extracted text. The other pages were read as WebFetch returned them. No page of www.cisco.com was needed, and no site refused access.
- Closest bank and quiz questions, with a different decision: `cbrcor-3a-ic-common-close-ticket` (question 1: cause impossible to find), `cbrcor-3a-ic-web-response-size` (question 2), `cbrcor-1d-wf-scope-before-close` (question 4), `cbrcor-3a-ic-insider-context` (question 5: next step, not a comparison), `cbrcor-3a-ic-phish-campaign-key` (question 6: four cases, with keys too common to be useful), `cbrcor-3a-ic-phish-aligned-pass` (question 7: which lines can be trusted), `cbrcor-1a-tl-phishing-chain` (question 8), `cbrcor-3a-ic-phish-who-typed` and `cbrcor-3a-ic-mal-entry-point` (question 10: origin and other recipients).

## Chapter to complete / correct

Chapter: `32-investigating-common-cases`.

- Section `compromised-account`: "One attempt per account, every 32 seconds, from one source: this is password spraying." Correct to: "this is consistent with password spraying" (decision in `factory/cisco9-pipeline.md`: the log doesn't record the passwords). Source: https://attack.mitre.org/techniques/T1110/003/ (not reopened for this quiz)
- Section `phishing`: "Only the lines added by your own servers are reliable; the sender can write the others." Correct. To complete: "Each server adds its `Received` line at the top. In the line of your own entry server, the name is the one that the other host gave, and the address in brackets is the one observed on the connection." Source: https://www.rfc-editor.org/rfc/rfc5321.html (section 4.4; question 7)
- Section `phishing`, table, step 5 "Follow the consequences". Add: "Look for messages that the compromised account sent to colleagues: they start a second wave inside the company." Source: https://attack.mitre.org/techniques/T1534/ (question 10)
- Section `common-method`, table column "Scoping key". Add below the table: "A good key is common to the traces of the case and rare in normal activity." This is a deduction; the search for indicators on other assets is in SP 800-61 Rev. 3, RS.AN-08: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (question 6)
- Section `malware`: "If the alert is on Monday, but DNS logs show the first query to the control domain eleven days earlier, the backups of last week may contain the malware." Correct; it can cite SP 800-83 Rev. 1, section 4.4, footnote 20: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf

## Mock-exam questions

No factual error found in the 32 questions of 3.2.1. `cbrcor-3a-ic-web-lateral-logon` cites the page of event 4624, which answered 404 to WebFetch on 2026-12-22: check the address before publication. The same page is cited in `cbrcor-1b-pe-logon-source`, `cbrcor-3d-ep-cached-sign-in`, `cbrcor-3d-ep-session-origin` and quiz `11-playbooks`.
