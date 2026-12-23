# QZ-sdsi-28-quantum-computing — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/28-quantum-computing.yaml`: 10 questions (5 single, 3 multi, 1 dragdrop, 1 ordering), all on 2.3.2. Check: 0 problem, 0 warning. Single answers: c a d b b; the right option is the longest in 1 of 5.

## Sources

Read with curl and searched by keyword: NIST IR 8547 (October 2026), CSWP 39-upd1, FIPS 203 (CSRC page), RFC 8784, the CSRC questions and answers on post-quantum cryptography. No `www.cisco.com` page was needed: no question depends on the support of a product. No refusal, no instruction addressed to an AI.

## Doubts

- 06: Z is given as an assumption, and the rule (not greater than Z) is written in the stem because one sum equals 10. Sums recomputed: 22, 13, 10, 8.
- 07: SLH-DSA would also sign firmware. It isn't an item, so ML-DSA is the only signature offered.
- 08: RFC 8784, section 4, describes the optional setting first and the mandatory one as a second step after all nodes. "Headquarters first" follows from the requirement that each site is protected from its own change.
- 09: the priority rests on the facts of the exhibit (life of the data, check that can't be updated). No option or explanation says that signatures can wait in general.
- 04: sending less data is advice of the chapter, without a quote.

## Chapter to complete / correct

- Chapter 28, source: cite https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.39-upd1.pdf (the first version was withdrawn), as noted in `Q-sdsi-2d.md`. The two other points of that report stay open (gaps in the management tools, 256 bits of entropy for RFC 8784).
- Chapter 28, sentence "**Order of the upgrade.** In a star network, upgrade the hub first, with optional protection, then the sites, then make it mandatory.": correct. A source can be added for the two phases: https://www.rfc-editor.org/rfc/rfc8784.txt (section 4).
