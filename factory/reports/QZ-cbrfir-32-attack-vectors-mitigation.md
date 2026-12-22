# QZ-cbrfir-32-attack-vectors-mitigation — 10 questions, objective 3.3.1

Types: 5 single (1 to 4, 9), 3 multi (5, 7, 10), 1 dragdrop (6), 1 ordering (8). Difficulty: 1, 1, 2, 2, 2, then 3. `npx tsx factory/check-quiz.ts cbrfir 32-attack-vectors-mitigation`: 0 problem(s), 0 warning(s). The correct answer is the longest option in 0 of 5 single questions.

## Checks

- The 19 mock-exam questions of 3.3.1 were read first, with the stems of the neighbouring objectives (1.1.1, 3.4.1 to 3.8.1) that deal with lockout, DMARC, suppliers or patches. No decision is repeated.
- Pages read: NIST glossary (attack surface), RFC 9989 (DMARC), ATT&CK T1078, T1110, T1133, T1189, T1190, T1195.001, T1199, T1210, T1566, OWASP Attack Surface Analysis and Authentication cheat sheets. NIST SP 800-40 Rev. 4, SP 800-41 Rev. 1 and SP 800-61 Rev. 3 were fetched as PDF files and searched as extracted text. No page of www.cisco.com was needed.
- Dates checked: 16 November to 3 December = 17 days, 16 November to 14 December = 28 days, 14:02 to 22:05 = 8 h 03 min; mail logs kept for 30 days and exported on 20 December start on 20 November.

## Doubts

- Question 7: same family of reasoning as the mock-exam question `cbrfir-1a-rca-timeline-contradiction` (a date excludes a cause). The decision is different: exposure created later, logs that no longer cover the date, second access.
- Question 8: no source gives a universal order of correction. The stem states the order that management has set; the exhibit has to be read to apply it.
- Question 10 tests the verification of measures, as question `cbrfir-3b-pia-verifiable-actions` does for the wording of actions. Here the candidate reads test results.
- The exhibits "Consolidated timeline", "Firewall connection log" and "Checks" are invented condensed layouts, not the output of a named product.
- RFC 9989 does not speak of compromised mailboxes in the parts read (all but the last 10,000 characters). Question 3 rests on its statement that a pass validates only the use of the author's domain and says nothing about the value of the message.

## Chapter to complete / correct

Chapter `32-attack-vectors-mitigation`: nothing wrong found. Optional additions:

- Section `mitigate`, sentence "**SPF, DKIM and DMARC** act against the spoofing of a domain. They don't stop a message sent from a compromised real mailbox or a similar domain with correct records.": add a link to the current DMARC standard, RFC 9989 (May 2026), which obsoletes RFC 7489. Source: https://www.rfc-editor.org/rfc/rfc9989.html
- Section `mitigate`, sentence "**Filtering the outbound traffic** of a server is often forgotten. It can prevent a compromised server from contacting its command server.": say that the rule permits the needed destinations and denies the rest, because a list of known bad addresses misses the next one (used by question 9). Sources: https://attack.mitre.org/techniques/T1190/ and https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf
- Section `choose`, table row "No patch, or an unsupported system | Isolate it in a segment, allow only the necessary flows, monitor, plan its replacement": add "turn off the services that it does not need" (used by question 5). Sources: https://attack.mitre.org/techniques/T1210/ and https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf

Mock-exam questions of 3.3.1: nothing wrong found (read for overlap, not fact-checked again).
