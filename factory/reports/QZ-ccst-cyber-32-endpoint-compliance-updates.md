# QZ-ccst-cyber-32-endpoint-compliance-updates — report

File: `content/ccst-cyber/quizzes/32-endpoint-compliance-updates.yaml`, 10 questions, English and French.
Check: `npx tsx factory/check-quiz.ts ccst-cyber 32-endpoint-compliance-updates` → 0 problem(s), 0 warning(s), run before and after the candidate reread.

## Layout

| # | Objective | Type | Diff. | Decision tested (not in the mock bank) |
|---|---|---|---|---|
| 1 | 3.4.1 | single | 1 | Purpose of the optional non-security preview (fourth week) |
| 2 | 3.3.6 | single | 1 | Android work profile on a personal phone (not fully managed, guest user, screen lock) |
| 3 | 3.4.2 | single + exhibit | 2 | `apt update` only refreshes lists → `apt upgrade` |
| 4 | 3.3.4 | multi (2 of 5) | 2 | Differential weeknights (≤ 2 sets to restore, 3-hour window) + encrypted backups |
| 5 | 3.4.4 | single | 2 | UEFI setup password to stop students disabling Secure Boot |
| 6 | 3.3.5 | dragdrop (3 items, 5 targets, reuse) | 3 | Properties of PCI DSS / HIPAA / GDPR: business associate, brand-enforced standard, 72 h notification, transmit-only provider, Security Rule safeguards |
| 7 | 3.3.3 | single + exhibit | 3 | Choosing the deployable installer from Authenticode results (HashMismatch, Valid but wrong signer, NotSigned) |
| 8 | 3.3.2 | multi (2 of 5) + 2 exhibits | 3 | Software inventory: vulnerable version (7.1.9 < 7.2, trap 7.10 > 7.2) + unauthorized program |
| 9 | 3.3.1 | multi (2 of 5) + exhibit | 3 | Hardware inventory drives firmware action: update only the affected APs, isolate end-of-support cameras |
| 10 | 3.4.5 | single + exhibit | 3 | Pilot ring shows a faulty driver: roll it back, release the actively exploited security fix alone |

Eleven objectives for ten questions (check-quiz requires ten different objective codes): **3.4.3 (device drivers)** has no question of its own; it is tested inside Q10 (attributing the fault to the driver, Roll Back Driver in Device Manager). 3.4.4 is also exercised in Q9 (firmware per model, hash check).

## Sources fetched (2026-12-08)

- learn.microsoft.com: Update release cycle for Windows clients; Set up a WSL development environment (`sudo apt update && sudo apt upgrade`); Get-AuthenticodeSignature; SignatureStatus enum (dotnet/api path, not an accepted reference path: used only to verify Valid / NotSigned / HashMismatch meanings); BitLocker countermeasures ("A BIOS password is recommended…", "mandatorily use a password to change BIOS settings"); Intune Android Enterprise personally owned work profile.
- support.microsoft.com: Update drivers through Device Manager in Windows (Roll Back Driver steps).
- nvlpubs.nist.gov: SP 800-34 Rev. 1 (full / incremental / differential definitions and restore media, backup encryption); SP 800-40 Rev. 4 (inventory incl. IoT, patch validation, canary/phased deployment, unpatchable end-of-life assets → isolation); SP 800-66 Rev. 2 PDF (business associates must comply with the Security Rule; the reference cites its csrc page, fetched too).
- pcisecuritystandards.org PCI DSS page (store, process or transmit; compliance programs run by payment brands / acquirers).
- `apt` messages checked against the local apt 2.8.4 binary (Ubuntu 24.04): "%i packages can be upgraded. Run 'apt list --upgradable' to see them."

## Doubts and unverified points

- GDPR Art. 33 (72 hours, "where feasible", exception "unlikely to result in a risk") checked on gdpr-info.eu, which is not an accepted host; eur-lex not fetched (blocked in earlier runs). Q6 cites the PCI DSS page and SP 800-66 Rev. 2 only.
- The HHS business-associate page returned 403; the business-associate fact is from SP 800-66 Rev. 2 (PDF).
- CISA "Data Backup Options" PDF (used by the mock bank) does not describe full/incremental/differential backups; Q4 uses SP 800-34 Rev. 1 instead.
- Q2: "fully managed device" as the company-owned Android Enterprise mode is from general knowledge; the fetched Intune page only covers the personally owned work profile (the answer does not depend on the distractor's exact scope).
- Q7 exhibit is a technician's summary table, not raw `Get-AuthenticodeSignature` output (the signer subject is not in the cmdlet's default view); status values are the real enum names.
- Q3 exhibit shows only the last line of `apt update` (the progress lines are elided with "...").

## Chapter / mock-exam remarks

- None found wrong. The chapter's 3.3.4 table and the SP 800-34 Rev. 1 definitions agree.
- Mock bank: `ccstcyber-3b-backup-dd-types` and `ccstcyber-3b-backup-incremental-restore` cite the CISA backup PDF for backup types, which that PDF does not cover (only 3-2-1, media, cloud, encryption) → FIX-ccst-cyber-bank could switch those references to SP 800-34 Rev. 1.
