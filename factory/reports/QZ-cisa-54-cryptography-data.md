# QZ-cisa-54-cryptography-data — end-of-chapter quiz (2026-12-28)

## Result
- 10 `single` questions, English only, `status: draft`. Objectives: 5.4.1 (01, 06, 09), 5.4.2 (02, 04, 07, 10), 5.4.3 (03, 05, 08). Difficulty: 1, 1, 2, 2, 2, then 3 five times. Right answers: a 2, b 3, c 3, d 2.
- `check-quiz.ts`: 0 problem, 0 warning. Stems: 70 words at most, question included.
- Compared by meaning with the 24 mock-exam questions of these objectives, and by word pairs with the whole bank and the other quizzes present (highest 0.08). Three ideas were dropped because the bank already has the decision: a hash stored beside its file, a legal hold before destruction, the certificate of a departed administrator.
- Closest that remain: 01 / encrypted-on-the-day-before (there, was the encryption finished; here, which threat it answers), 09 / who-can-still-read-the-salaries (there, the application encrypts; here, the database, and the question is about the audit conclusion), 02 / three-programs-refuse (there, a late list; here, which certificate to revoke).

## Rule 19
- Usual auditor's answers are wrong options in 05 (more tests, confirm with the owners, assess the risk), 08 (more laboratory tests), 09 (repeat with other people, look at the key) and 10 (assess the losses with the owner).
- 01, 02, 04 and 07 offer incidents, sites, roles or equipment that mean little without the stem. In 04, the usual keeper (security manager) is a wrong option.
- I read the options without the stems myself; this isn't an independent measure, and the two blind tests are still to be run. Most likely to be guessed: 05, 06, 09, then 08.

## Second answer still close (what decides)
- 03: refusing the archives would also stop the message; the contracts require them.
- 05: the four options are sound steps; three are already done in the stem.
- 08: a cautious clinic would destroy the drives; the lease requires them in working order, and the laboratory has tested the erase command on one drive of the same model only.
- 10: a safer way to carry or send the key would also help; it isn't offered. The owner's study, which covers the losses, allows two years.
- 06: with hybrid encryption, a customer's program could keep the session key and read the order again. The stem says that the order is encrypted directly with the public key.
- 07: the certificates of the machines would work again if Robots received a new certificate from a trusted authority. The question is about what programs refuse now.

## Professional judgement, no page states the answer (human review)
- 04: the choice of a keeper outside the technical teams. OWASP supports keeping keys apart from data, not this case (point already flagged in `C-cisa-5.md`: separation between the data administrator and the key holder).
- 05: a shared mailbox gives the task to nobody. SP 800-53 (SI-4(5)) supports the definition of who receives alerts, not the rest.
- 03: SP 800-53 (SC-7(10)) supports controls at the endpoints; the order "inspect, then encrypt" is our reasoning.
- 09: OWASP says that the layer of encryption depends on the threat, with the example of hardware encryption; the case of database files comes from the chapter.
- The other points flagged in `C-cisa-5.md` (classify before buying, reconciliation of register and certificates) and the doubts of `Q-cisa-5b.md` and `Q-cisa-5c.md` aren't used.

## Sources
- Read by extracts, with curl's own identity instead of WebFetch: NIST SP 800-53 Rev. 5, 800-57 Part 1 Rev. 5, 800-88 Rev. 2, 800-111, 800-175B Rev. 1; RFC 5280; OWASP Cryptographic Storage; PCAOB AS 1305 (written for audits of financial statements: principle only). The NIST pages show no withdrawal. SP 800-111 dates from 2007: principle only.
- No site refused access. isaca.org and the refused hosts were not opened.
- Organizations and dates are invented.

## Chapter and bank
- No error found in chapter 54 or in the 24 mock-exam questions of 5.4.1 to 5.4.3.
