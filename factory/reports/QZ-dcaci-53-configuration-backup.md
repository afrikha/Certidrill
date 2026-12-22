# QZ-dcaci-53-configuration-backup — end-of-chapter quiz, DCACI chapter 53

File: `content/dcaci/quizzes/53-configuration-backup.yaml`, 10 questions `dcaci-qz-53-01` to `-10`, objective 5.3.1, English only, all `draft`.
Check (2026-12-22): `npx tsx factory/check-quiz.ts dcaci 53-configuration-backup` → 0 problem(s), 0 warning(s), run again after the final reread.

## Layout

| # | Diff. | Type | Decision tested |
|---|---|---|---|
| 1 | 1 | single | Import type, not import mode, decides on absent objects |
| 2 | 1 | single | AES protects the secure properties, not the whole file |
| 3 | 2 | single | Password of a remote location to enter again after a change |
| 4 | 2 | single | Compare two snapshots without changing the fabric |
| 5 | 2 | single | Result of a merge on modified, deleted and created objects |
| 6 | 3 | multi (2 of 5) | Backup plan: directory instead of file, five jobs kept |
| 7 | 3 | ordering (4 of 7) | Recovery on a new cluster, time zone last |
| 8 | 3 | dragdrop (4 targets, 6 items) | Observation after an import and its cause |
| 9 | 3 | multi (3 of 6) | Rollback with objects modified between and after the snapshots |
| 10 | 3 | single | Most recent archive that a standby fabric can use |

## Mock-exam overlap

The 25 bank questions of 5.3.1 were read. The closest pairs:

- 9 and `rollback-effect-timeline`: same rule on later changes, but here on modified properties, not on created or deleted objects. This is the closest pair.
- 5 and `import-replace-new-tenant`: merge instead of replace, and an existing value that is overwritten.
- 4 and `rollback-preview-only`: comparison in the GUI, not the preview attribute of a policy.
- 10 and `aes-import-compatibility`, `backup-cluster-loss`: the same rules combined on a list of backups.

## Sources

The four pages in the references were read with WebFetch on 2026-12-22, which returns extracts, not the raw pages.

## Doubtful points avoided

No answer depends on: the menu path of the AES setting; what happens to the other shards after an error in an atomic import; the "undo" option of the GUI; secure properties in partial exports; a created object whose descendant was modified after the second snapshot (chapter correction of `FIX-dcaci-bank-management.md`); a replace import with a target DN.

## Not confirmed

- Question 8: the pages say that an export extracts user-configurable objects. The absence of endpoints follows from this and is not stated as such in the extracts read. Blank passwords after clearing the option come from the KB article and Fundamentals.
- Question 3: the rule on the password is documented; the login failure is the deduced symptom.
- Question 7: the order "initial setup, then passphrase" is deduced from the dependencies; the pages do not give one complete procedure.
- The exhibits are tables written for the quiz, not device output.

## Chapter 53 and bank, points to check (not edited)

- The correction of the row "Created" (the object or one of its descendants) is still not applied in the chapter.
- "Export limited to a subtree through the REST API": Fundamentals 6.2(x) says more generally that a subset such as a tenant cannot be exported with AES encryption. The chapter could say so for the row "Copy a tenant to a lab fabric".
- No error found in the bank questions of 5.3.1.
