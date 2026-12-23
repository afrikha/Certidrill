# QZ-cbrcor-35-attack-sequences-iocs-ioas

Quiz `content/cbrcor/quizzes/35-attack-sequences-iocs-ioas.yaml`: 10 questions, `check-quiz` 0 problem, 0 warning. Objectives: 3.4.1 (questions 1, 3, 5, 8, 9, 10), 3.6.1 (2, 4, 6, 7). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. The correct answer is never strictly the longest option of the 6 single questions (ties in questions 2 and 6).

## Doubts and unverified facts

- All exhibits are invented and use simplified layouts. The layout isn't that of a product.
- PDFs (SP 800-61 Rev. 3, SP 800-86, Secure Cloud Analytics data sheet, Secure Network Analytics 7.5.0): WebFetch downloads them but can't extract the text. The data sheet was read by converting the file downloaded today; the three others in the text copies made by C-cbrcor-6 and Q-cbrfir-3b.
- IOC / IOA: only the Cisco page separates the two. Question 2 uses its definition, and questions 4, 6 and 7 rest on the facts of the exhibit, not on the class of a doubtful item. No question classes failed logons.
- Question 3: the comparison with the role comes from the data sheet of Secure Cloud Analytics (December 2022), a product being absorbed by Cisco XDR. The product isn't named in the question, but the reference is its data sheet. The 30 days of history are invented and given in the stem.
- Question 6: the ATT&CK pages support scan detection within a time window and activity around remote logons. The combined rule and its limits are invented; the exhibit decides.
- Question 8: the link between the stage reached and the priority is the chapter's judgment. SP 800-61 Rev. 3 supports containment (RS.MI-01), scope (RS.AN-08) and notification (RS.CO) in general only.
- Question 10: the Cisco XDR page describes the AI narrative and the timeline. It doesn't say that the output must be verified; this advice is the chapter's.
- Related bank questions, with a different decision: `cbrcor-3c-sq-order-detections` (question 9 calculates start times from end times, durations and a wrong clock), `cbrcor-3c-sq-first-visible` and `cbrcor-3c-sq-facts-inferred` (question 10 reviews a whole generated story), `cbrcor-3c-sq-single-point` (question 5 compares four devices), `cbrcor-3d-ia-short-retention` (question 7 combines retention, scope and a shared address), `cbrcor-3c-sq-collection-block` and `cbrcor-3c-sq-lateral-priorities` (question 8 compares four cases that are already partly contained).

## Chapter to complete / correct

No error found in `35-attack-sequences-iocs-ioas`. Points tested that the chapter could state more clearly:

- Section `ioc-ioa`, "Cisco's definition: IOCs are clues that a network or endpoint **has been** breached". Add that the same page also lists "behavioral" IOCs (for example repeated failed logins), so the border isn't strict. Source: https://www.cisco.com/site/us/en/learn/topics/security/what-are-indicators-of-compromise-ioc.html
- Section `classify`, "Check the context, the date and the process." Add an example: a hash match in a mail quarantine or on an analysis machine isn't a compromise. Source: https://csrc.nist.gov/pubs/sp/800/150/final (context metadata of indicators, general support)
- Section `sequence-rules`, rule 1, "Convert to UTC and check the offset of each source before you compare." and rule 2. Add the calculation: start = recorded end minus duration, and recorded time minus the advance of the clock. Source: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf (clock accuracy and synchronization)
- Section `classify`, "The start of the incident moves to 9 December at the latest". Add that the start can be earlier still when a source has a shorter retention than the others (inference, no source needed).

## Mock-exam questions

No error found in the 52 questions of 3.4.1 and 3.6.1.
