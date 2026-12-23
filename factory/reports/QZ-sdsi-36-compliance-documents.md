# QZ-sdsi-36-compliance-documents — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/36-compliance-documents.yaml`: 10 questions (7 single, 2 multi, 1 dragdrop). Objectives: 3.5.1 = 6, 3.5.2 = 4. The right answer is the longest option (ties included) in 2 of 7 `single` questions. Check: 0 problem, 0 warning.

## Sources

Downloaded with `curl` and searched for the points used, not read in full: Microsoft Learn (GDPR, HIPAA, FedRAMP, SOC 2, ISO/IEC 27001), SP 800-66 Rev. 2, Commission page on NIS2, EIOPA (DORA), ISA 62443 page, PCI SSC scoping guidance. No `www.cisco.com` page was needed. `eur-lex.europa.eu` returned an empty page today, with `curl` and with WebFetch (GDPR and NIS2): not worked around, so the regulations themselves aren't cited. Two guessed addresses on `commission.europa.eu` answered 404. The page of the EDPB guidelines on the territorial scope was opened, but not its PDF: not used, and its host isn't in `lib/vendors.ts`.

Compared with the mock-exam stems of the same objectives and with the quizzes 11 to 24 present at the time (beginning of their stems). Microsoft Learn pages, where read, carry a pointer to an index for language models: not used. No other text addressed to an AI was noticed.

## Doubts

- 06: follows the pipeline note and not the chapter. The three criteria of GDPR are given in the stem, because the page cited covers only the offer of goods or services and the analysis of data about people in the EU, not the criterion of establishment. The Regulation (https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng) could be added as a reference by an agent that can read it.
- 10: rests on the council's guidance of May 2017, written for version 3.2 (doubt already noted by C-sdsi-7). The transfer from the outside provider is a design judgment: the stem says that the totals hold no card data and that no path exists to the payment zone.
- 05: sector, size and EU are in the stem. 09: ICT provider and financial entity are in the stem.
- CMMC appears only as a distractor, with its scope. No question on the regulatory or industry group of a document.

## Chapter to complete / correct

Chapter `36-compliance-documents`:

- **To correct**, three places, already reported by Q-sdsi-3e: table "Regulatory documents", GDPR row, "Personal data of people in the European Union, in any sector"; exam trap "The people matter, not the place of the server."; key point "GDPR: personal data of people in the EU." GDPR also covers all processing by an organization established in the EU, wherever the persons are. Question 06 contradicts the chapter as long as this isn't corrected. Source: https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng (not readable today, read by Q-sdsi-3e).
- Section "What the document changes in the design", after "this server stays in scope.": add that a path through another system, such as a jump host, also keeps a system in scope, and that a VLAN without a filter isn't segmentation. Source: https://listings.pcisecuritystandards.org/documents/Guidance-PCI-DSS-Scoping-and-Segmentation_v1_1.pdf

No error found in the mock-exam questions of these objectives (stems and answers read, not the whole files).
