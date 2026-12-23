# Q-sdsi-3b — questions 3.2.1 (2026-12-23)

- 34 questions, prefix `sdsi-3b-`. Types: single 25, multi 6, dragdrop 2, ordering 1. Difficulty: 9 / 17 / 8. Exhibits: 14.
- Check: `CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-3b-` → 0 problem(s). The correct answer is the longest option in 5 of 25 `single` questions. Positions: a 6, b 6, c 8, d 5.
- `shuffle: false` on `team-of-three`, `residual-within-tolerance` and `proposal-two-gaps` (options P1–P4 or R1–R5).
- Compared by stem with the batches 1a to 1d, 2b, 3a, 3d and 3e present in the folder. 3c (3.3.1, after an incident) wasn't there yet: here, every risk is still an estimate.

## Sources

Downloaded with `curl` on 2026-12-22 and searched for the points used, not read in full: NIST SP 800-30, 800-34, 800-39, 800-40, 800-41, 800-53, 800-82, 800-161, 800-209 (PDF); ATT&CK M1026, M1030, M1042; OWASP Authentication and Cryptographic Storage cheat sheets; Microsoft Learn on privileged access devices. No `www.cisco.com` page was needed or read. No access was refused.

## Doubts

1. **Design judgments, not quotes**: `flood-hits-staff-too`, `two-old-scanners`, `same-flaw-both-layers`, `what-both-sites-share` and `three-sites-capacity` rest on the facts and numbers of the stem. The NIST controls cited (SC-5, CM-7, SC-29, CP-2, CP-7) support the principle, not the exact design.
2. **`residual-within-tolerance`**: the scale is an extract of table I-2 of SP 800-30 (three levels of five). The estimates and costs are invented. That insurance doesn't lower the impact comes from SP 800-39.
3. **`lockout-as-weapon`**: SP 800-53 (AC-7) and OWASP describe the denial of service through a lockout. Removing the lock once only passkeys are accepted is our conclusion.
4. **`stored-cards-token`**: OWASP advises not to store the numbers. That the tokens can be used only by this shop is given in the option.
5. **`safety-system`**: SP 800-82 warns about combined control and safety, and also describes integrated systems as existing. The requirements in the exhibit decide.
6. **`shared-instrument-account`**: SP 800-53, IA-2(5), asks for individual authentication before a shared account. The recording of sessions is an addition of ours.
7. All companies, registers, costs and loads are invented; the sums were recomputed (28 and 47 alerts, load of 210).

Not used: sharing against transfer for a cloud provider (insurance only), RMF steps (3.4.2), configuration of a product.

## Chapter to complete / correct

- **Chapter 32**, "**Replication isn't a backup.** If ransomware encrypts the first copy, a synchronous replica receives the encrypted files too.": add that an error of an administrator is copied too, and that point-in-time copies set the largest loss by their interval. Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-209.pdf (4.2.3).
- **Chapter 32**, row "Second site or path | Failure, disaster | An attack or an error that is copied to both | Cost, and a test that never happens": add the hidden shared elements (same duct, identity service or keys at the first site) and the capacity that remains after a loss. Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf (CP-8(2), CP-8(3), CP-2(2)).
- **Chapter 32**, row "Encrypt stored data | Stolen disk or copy | An attacker who uses the application's own account | Lost keys": say that a key kept only inside the encrypted backup makes the backup useless. Source: same document (SC-12(1)).
- **Chapter 32**, table "Common changes, with their limits": nothing on two different products in series (diversity against complexity), on updates installed first on a small group, on rights given on request, or on an account lockout that an outsider can provoke. Sources: same document (SC-29, AC-7), https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf (3.5.1), https://attack.mitre.org/mitigations/M1026/.
- **Chapter 32**: nothing on a supplier that stops its activity. Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-161r1-upd1.pdf.
