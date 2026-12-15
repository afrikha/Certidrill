# QZ-dccor-18-software-updates-config-management — report

File: `content/dccor/quizzes/18-software-updates-config-management.yaml`, 10 questions, English only, all `status: draft`.
Check: `npx tsx factory/check-quiz.ts dccor 18-software-updates-config-management` gives 0 problem(s), 0 warning(s), before and after the candidate reread.

## Plan

| # | Objective | Type | Diff. | Decision tested |
|---|---|---|---|---|
| 1 | 1.7.1 | single | 1 | Image prefix for a Nexus 9500 with -R line cards (`nxos64-msll`) |
| 2 | 1.7.2 | single | 1 | PLDs exclude ASICs |
| 3 | 1.7.3 | single | 1 | `show install pkg-info` shows the patch type (process restart or reload) |
| 4 | 1.8.1 | single | 2 | Nexus Dashboard change control for approval before deployment |
| 5 | 1.8.1 | single | 2 | `show running-config sanitized` |
| 6 | 1.7.1 | ordering | 3 | Order of the ISSU events on the vPC primary switch |
| 7 | 1.7.1 | multi | 3 | Reading a nondisruptive `install all` compatibility table (exhibit) |
| 8 | 1.8.1 | dragdrop | 3 | Archive, configure replace show-patch, clear checkpoint database, configuration log |
| 9 | 1.7.2 | single | 3 | Making a flashed EPLD run on a vPC pair: reload one peer at a time |
| 10 | 1.7.3 | single | 3 | Reload SMU applied without outage: ISSU to the same image with `package` and `non-disruptive` |

The 50 mock-exam questions of 1.7.1, 1.7.2, 1.7.3 and 1.8.1 were read first. None of their decisions is reused with the same answer. Some facts come back only as distractors (no ISSD, golden region, `keep-committed-smu`, `no-immediate-reload`).

## Sources fetched (2026-12-15, raw HTML read with curl)

- NX-OS 10.6(x) Software Upgrade and Downgrade Guide: Software image, NX-OS software upgrade guidelines, Upgrade the NX-OS software, In-Service Software Upgrade, Examples of upgrade types, vPC primary and secondary upgrade process pages.
- FPGA/EPLD Upgrade Release Notes, Release 10.6(4)M.
- System Management Configuration Guide 10.6(x): Software Maintenance Upgrades, Rollback, Configuration Replace and Commit-timeout, Graceful Insertion and Removal.
- Fundamentals Configuration Guide 10.6(x): Working with Configuration Files (archive, configuration log, `sanitized`).
- Nexus Dashboard 4.3.1: Configuration Compliance; Using Change Control and Rollback.

## Exhibit

Q7 uses one contiguous excerpt of the nondisruptive ISSU example on the "Examples of upgrade types" page: the compatibility table and the images table, with the same values. The page's trailing spaces after "rolling" and "reset" are removed. Nothing was assembled from other layouts.

## Doubts and points for review

- **Q10 goes slightly beyond the chapter.** The chapter teaches `install all nxos <image> package <smu>` and `non-disruptive` separately. The SMU guide states the combination (from 9.3(9), a reload SMU can be applied with an ISSU to the same image) and says that SMUs installed through `install all` are committed automatically. The chapter does not state either point. Consider adding one sentence to chapter 18.
- **Q9 is reasoning, not a quote.** That the new EPLD runs only after a reload or power cycle is documented. That reloading one vPC peer at a time keeps dual-homed servers connected comes from vPC behavior (chapter 13), not from an EPLD page. The stem rules out orphan ports.
- **vPC configuration lock: Cisco pages disagree.** The upgrade guidelines say the first peer unlocks its peer when it finishes, and the second peer then locks the first one. The vPC secondary workflow page puts "configuration is unlocked on the primary and secondary switches" at the end of the secondary's upgrade, and the primary page shows no unlock step. Q6 ends at the stateful restart and uses no unlock event, so no answer depends on this.
- **Q4: automatic approval.** The change control page says that a ticket submitted by a user with the Nexus Dashboard Network Admin role is approved automatically. The Required number of approvers and Allow self approval options apply only to ACI orchestration. The stem does not name the operators' role, and the answer rests only on "change control adds a ticket workflow before deployment".
- **Q8: archive limitation.** The Fundamentals guide says the `archive` command "does not apply to Cisco Nexus 9300-FX, and -R Series switches". The stem therefore names Nexus 9300-GX2 switches. Chapter 18 presents the archive without this limitation; consider adding it. The guide also gives `maximum` 1–14 (default 10), which the chapter does not give.
- **Chapter points that could be clearer (no change made):**
  - Rollback guide: "A rollback to files on bootflash is supported only on files that are created using the checkpoint checkpoint_name command". That wording conflicts with `checkpoint file <name>`, which chapter 18 presents as the way to save a checkpoint to a file. No quiz answer depends on it.
  - The configure replace guide shows `configure replace` at the `switch(config)#` prompt in its examples. The chapter shows it at the exec prompt. No quiz answer depends on the prompt.
  - EPLD bundling has two exceptions that the chapter does not mention. First, switches affected by the secure boot vulnerability, with an IO FPGA below the fixed version, do not get their EPLD upgraded by `install all` (use `install epld`). Second, upgrades from releases before 10.5(3)F to 10.5(4)M or later need a separate `install epld` after `install all`. The quiz does not test either point.
- Known contradictions from the pipeline log (EPLD impact command form, enhanced ISSU default, `install all epld` vs `install module epld`) are not used by any answer.
