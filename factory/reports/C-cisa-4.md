# C-cisa-4 — course report (2026-12-28)

Chapters 44, 51, 52, 53 written in English only, status draft. `check-cert.ts` and `content:validate`: 0 problem on these chapters; all 18 objectives (4.4.1 to 5.3.4) appear in a section marker. Bank empty when this was written: no stem to read, and `dups.py` had nothing to compare. isaca.org and the hosts listed as refused were not opened. All requests used curl's own identity.

## References proposed for course.yaml (not edited: not named in the task)
- 44: SP 800-34 Rev. 1 https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final ; SP 800-84 https://csrc.nist.gov/pubs/sp/800/84/final ; SP 800-209 https://csrc.nist.gov/pubs/sp/800/209/final ; NCSC https://www.ncsc.gov.uk/collection/ransomware-resistant-backups
- 51: SP 800-53 Rev. 5 https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final ; FIPS 199 https://csrc.nist.gov/pubs/fips/199/final ; SP 800-60 Vol. 1 Rev. 1 https://csrc.nist.gov/pubs/sp/800/60/v1/r1/final ; SP 800-50 Rev. 1 https://csrc.nist.gov/pubs/sp/800/50/r1/final
- 52: SP 800-63B-4 https://csrc.nist.gov/pubs/sp/800/63/b/4/final ; SP 800-162 https://csrc.nist.gov/pubs/sp/800/162/upd2/final ; SP 800-53A Rev. 5 https://csrc.nist.gov/pubs/sp/800/53/a/r5/final
- 53: SP 800-41 Rev. 1, SP 800-94, SP 800-46 Rev. 2, SP 800-153, SP 800-207, SP 800-124 Rev. 2, SP 800-190, SP 800-144, SP 800-213 (csrc.nist.gov pages, all answered 200, none marked withdrawn)

The documents were read in extracts, not whole.

## Not verified on a source, or professional judgement: for a human reviewer
- 44: "parallel" and "full interruption" are named in SP 800-53 (CP-4) but not defined there; their description and the ranking by disruption are common usage. "Observe, do not direct the exercise" and "the break nearest the start is the most serious" are our reasoning. SP 800-34 dates from 2010: the cloud row is ours.
- 51: reporting line of the security manager, examples of indicators, cause before sanctions, generator tests under load, occupant safety during fire suppression. No source was found for types of suppression (wet pipe, dry pipe, clean agent): not described.
- 52: vault, temporary elevation, "copying an existing user", direction of testing (system to approval, leavers list to system). SP 800-53A lists the documents to compare, not the direction. NIST says false match and false non-match; the "acceptance / rejection" names were added because they are common. The **equal (crossover) error rate** was not found in the sources opened and is left out: questions should not depend on it.
- 53: hidden network name and hardware address filtering as weak measures, rule order in a firewall, the shared responsibility table (usual pattern; SP 800-144 describes the split in words), the "each side believes the other does it" gap, order of steps for personal devices.
- The tables "Choosing between two defensible answers" are our reasoning, not a statement by the exam vendor.

## Doubts
- Password rules: SP 800-63B-4 contradicts older audit programs (90-day change). The chapter tells the auditor to test against the criteria that apply to the organization. Questions must state the criterion, otherwise two answers can be defended.
- https://www.ncsc.gov.uk/guidance/secure-system-administration answered 404: not used.
- Cryptography, media sanitization, logging and incident response are left to chapters 54 and 55.
