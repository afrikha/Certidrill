# C-cisa-5 — course report (2026-12-28)

Chapters `54-cryptography-data` and `55-testing-monitoring-response`, English only, status draft. `check-cert.ts` and `content:validate`: 0 problem on both. `dups.py`: 0 question in the bank, so there was no stem to read or compare.

## References proposed for course.yaml (not edited: not named in the task)
- 54: SP 800-175B Rev. 1 https://csrc.nist.gov/pubs/sp/800/175/b/r1/final ; SP 800-57 Part 1 Rev. 5 https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final ; SP 1800-16 https://csrc.nist.gov/pubs/sp/1800/16/final ; SP 800-88 Rev. 2 https://csrc.nist.gov/pubs/sp/800/88/r2/final
- 55: SP 800-115 https://csrc.nist.gov/pubs/sp/800/115/final ; SP 800-53 Rev. 5 https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final ; SP 800-61 Rev. 3 https://csrc.nist.gov/pubs/sp/800/61/r3/final ; SP 800-86 https://csrc.nist.gov/pubs/sp/800/86/final

## Sources
- Read in extracts, not whole: the documents above, SP 800-92, SP 800-40 Rev. 4, RFC 3227, the NCSC pages on phishing and penetration tests, OWASP Top 10:2025 (list, A01, A05, A09), three OWASP cheat sheets, the CVSS 4.0 user guide, the EPSS page, ATT&CK techniques T1110, T1195, T1486, T1498, T1557, T1566 and mitigation M1057. FIPS 140-3 and FIPS 203: csrc page only.
- All requests used curl's own identity. No refusal met. isaca.org, gao.gov, ffiec.gov, cisa.gov and eur-lex were not opened.

## Points for question writers
- Media: SP 800-88 Rev. 2 no longer requires a sample reading of cleaned media, advises against shredding and pulverizing except for the least sensitive data, and does not count degaussing as destruction.
- SP 800-86 (2006) and SP 800-92 (2006) are old but not marked withdrawn on their pages. SP 800-86 recommends SHA-1 for hashes: do not repeat it.
- SP 800-86 lists network connections and sessions before memory; RFC 3227 puts them on the same level. Do not write a question that depends on the order between those two.
- SP 1800-16 gives its renewal and replacement delays as examples to adapt: do not present them as rules.

## Based on professional judgement, no page found: to be reviewed by a human
- 54: threats left by each layer of encryption; separation between the data administrator and the key holder as a general rule (SP 800-57 describes split knowledge and dual control, not this rule); order of the leakage questions and "classify before buying a tool"; reconciliation of asset register and certificates as the test of completeness (SP 800-88 only says that tracking gaps limit the value of the certificates).
- 55: payment fraud with two approvers; content of the provider contract; an alterable log is worse than a short one; first action when the auditor finds an intrusion; when to call a specialist; interpretation of incident figures.
- No legal deadline or article number is given.
- The tables "Choosing between two good answers" are our reasoning, not a statement by the exam vendor.

## Deviations
- Both chapters are at the top of the length range (about 2,200 words, tables included).
