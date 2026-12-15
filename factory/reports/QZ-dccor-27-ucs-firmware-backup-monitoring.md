# QZ-dccor-27-ucs-firmware-backup-monitoring — end-of-chapter quiz, DCCOR chapter 27

Date: 2026-12-15. File: `content/dccor/quizzes/27-ucs-firmware-backup-monitoring.yaml`, 10 questions `dccor-qz-27-01` to `-10`, English only, all `status: draft`.

- Objectives: 2.4.1 ×4 (Q1, Q4, Q8, Q9), 2.5.1 ×3 (Q2, Q5, Q7), 2.6.1 ×3 (Q3, Q6, Q10).
- Types: single 6, multi 2 (Q7, Q9, "Choose two.", 5 options), dragdrop 1 (Q6, reuse). Positions 6–10: dragdrop, multi, single, multi, single. No scoring NOTE.
- Difficulty: 1, 1, 2, 2, 2, then 3 ×5.
- Check: `npx tsx factory/check-quiz.ts dccor 27-ucs-firmware-backup-monitoring` → 0 problem(s), 0 warning(s) (run after the candidate reread too).

## Sources fetched (2026-12-15, curl + local text conversion, cisco.com only)

UCS Manager 6.0 Firmware Management Guide (Overview; Managing Firmware through UCS Manager; Guidelines and Prerequisites); UCS Manager 6.0 CLI firmware guide (Manage Firmware); UCS Manager Administration Management Guide 6.0 (Backup and Restore; Cisco Intersight Management; Deferred Deployments of Service Profile Updates) and its CLI Backup and Restore chapter; UCS Manager 6.0 System Monitoring Guides, GUI and CLI (Traffic Monitoring); Cisco Intersight Alarms Reference Guide (Intersight Alarms Overview); Cisco Intersight Data Sheet; Intersight Virtual Appliance and Intersight Assist Getting Started Guide (Overview); HUU 4.3 (Updating the Firmware). The 6.0 Server Management Guide has no maintenance-policy page at the 4.3 path (404); the maintenance policy facts come from the 6.0 Deferred Deployments chapter.

## Overlap with the mock-exam bank

The bank (dccor-2d, dccor-2e: 138 questions on 2.4.1, 2.5.1, 2.6.1) already covers nearly every fact of the chapter. The quiz tests decisions not asked there, or combinations of facts with a different answer:

- Q1 (which field gives the next-boot image) and Q8 (fallback to the backup slot after an unactivated update has overwritten it): no bank question uses the boot-from-backup rule.
- Q3 (air-gapped site → Private Virtual Appliance, versus CVA, SaaS, Assist): not in the bank (bank PVA questions are about Proactive RMA and appliance backups).
- Q4 (Install Infrastructure Firmware before Install Server Firmware when the whole domain moves to one release): not in the bank as a decision.
- Q5 (after an upgrade, the pre-upgrade full state file no longer fits the DR runbook): related to `dccor-2e-br-restore-same-version` (which asks for the runbook condition), different decision.
- Q6 (five sources against two per-fabric sessions), Q7 (import by type and by release), Q9 (five servers, three reboot policies, On Next Boot, unchanged package), Q10 (alarm count with severity mapping, FSM and flapping faults, Read-only mode): each combines facts that single bank questions test separately (`dccor-2e-mon-multi-eth-sources`, `-span-vnic-failover`, `dccor-2e-br-multi-importable-files`, `-import-higher-release`, `dccor-2d-on-next-boot`, `-user-ack-manual-reboot`, `dccor-2e-mon-dd-alarm-severity`, `-alarm-firmware-requirement`); FIX-dccor-course may check that reviewers agree they are distinct enough.

## Doubts and points for review

1. **Contradictions logged in the pipeline were avoided.** No answer depends on the number of active traffic monitoring sessions, the Fibre Channel SPAN destination, the Proactive RMA license, the ERSPAN origin interface count or the Firmware Auto Sync default.
2. **Q8 is derived from two documented statements**, not from one Cisco example: "the update operation replaces the image in the backup slot" and "if the endpoint cannot boot from the startup version, it boots from the backup version" (Firmware Management Guide 6.0, Overview), plus "the activate operation demotes the current startup image to a backup image" (IOM guidelines). No page shows the fallback after an unactivated update.
3. **Q9, Timer Automatic with On Next Boot (APP-03)**: chapter 27 lists On Next Boot only with User Ack; chapter 25 and the 6.0 Deferred Deployments page give On Next Boot with User Ack or Timer Automatic. The same page adds that an OS reboot triggers pending changes only if it goes through BIOS POST (ESXi Quick Boot does not); the stem states that each reboot goes through POST and uses Linux hosts. Neither chapter mentions this POST condition: FIX-dccor-course could add it to chapter 25 or 27.
4. **Q9, maintenance-window row of the firmware guide**: the table row for "changes to take effect during a specific maintenance window" also says to click Pending Activities, which reads like the User Ack row; the explanation relies on the clearer sentences "If you configure and schedule a maintenance window, Cisco UCS Manager defers the upgrade and server reboot until then" and "A manual reboot ... does not cause Cisco UCS to apply the firmware package, nor does it cancel the scheduled maintenance activities".
5. **Q10, Read-only mode**: Cisco says only that Read-only prevents configuration through Intersight; that monitoring and alarms continue is inferred from the device connector description ("managed and monitored") and is not stated in so many words.
6. **Q7, file F3 from 4.2(2)**: the guide says a file from a release earlier than 4.2(3d) can be imported into 4.2(3d) and later "with or without a Password Encryption Key", without saying whose key; the question keeps the PEK of the target set, as the guide requires for any import.
7. **Q4**: Cisco states the required order (infrastructure, then server) "if you want to upgrade all components to the same package version". Chapter 27 says the stages "never run at the same time"; no fetched page says this explicitly (only that they are independent and can run at different times), so no answer or explanation relies on that wording.
8. **Chapter 27 points for FIX-dccor-course** (no change made here):
   - Preserve Identities: chapter 27 says it applies to all configuration and logical configuration backups; the 6.0 guide says the check box remains selected for All Configuration and System Configuration (system configuration then preserves chassis, FEX and rack server identities and user labels) and also describes it for Logical Configuration.
   - The data sheet now lists a third tier, Premier, under the Enterprise Agreement; the chapter's license table shows Essentials and Advantage only (correct for what it claims, but incomplete).
   - The CLI traffic monitoring guide lists an extra limit (no more than 32 VLANs in a SPAN session) and says ERSPAN applies to 4th and 5th generation fabric interconnects only; neither is in the chapter or used here.
9. **Illustrative values**: adapter versions 5.3(1), 5.3(2), 5.3(3), release 4.2(2) and the file and service profile names are fictitious; the releases 6.0(1b), 6.0(2b), 4.3(5a), 4.2(3d) appear in the fetched guides.
