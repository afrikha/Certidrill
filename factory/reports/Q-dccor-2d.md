# Q-dccor-2d — DCCOR questions, objective 2.4.1 (English only)

Date: 2026-12-15. 46 standalone questions in `content/dccor/questions/compute/`, prefix `dccor-2d-`, all `status: draft`, objective `2.4.1` only.

- Types: single 33, multi 8, dragdrop 3, ordering 2. All are scored all or nothing, with no NOTE sentence.
- Difficulty: 11 easy, 23 medium, 12 hard.
- Exhibits: 12 (UCS Manager CLI `show firmware`, `show storage`, `show cluster state`, `show image`, `show package`, `show fc sfp info`, the IOM and fw-infra-pack commands, an NI-HUU configuration file and two summary tables). Every output layout comes from the UCS Manager 6.0 CLI firmware guide. The values were adapted, and the Cluster Id is copied from the guide.
- Single answer positions: a 7, b 9, c 9, d 8.
- Check: `CERT=dccor npx tsx factory/validate.ts --prefix dccor-2d-` gives `46 files, 0 problem(s)`. `npm run content:validate -- --cert dccor --prefix dccor-2d-` gives 0 problems and 0 warnings.

## Sources fetched (2026-12-15, curl + pandoc, cisco.com only)

- UCS Manager Firmware Management Guide 6.0 (GUI): the Overview, Guidelines and Prerequisites, Managing Firmware, Managing the Capability and Troubleshoot Firmware chapters.
- UCS Manager Firmware Management Using the CLI 6.0: the Guidelines and Prerequisites, Manage Firmware and Overview chapters.
- Host Upgrade Utility User Guide 4.3: Updating the Firmware, Launching HUU, NI-HUU and Overview.
- CIMC GUI Configuration Guide 6.0 (M7 and later): Managing Firmware.
- Release Notes for Cisco Intersight Managed Mode Infrastructure Firmware 4.2, the Cisco Compute Intersight Hardening Guide white paper, and the Cohesity on X-Series CVD (`ucs_xseries_cohesity.html`).
- The IMM Configuration Guide "Managing Firmware" chapter, in HTML and PDF, only says that it moved to the Intersight Help Center, which renders with JavaScript only. It was not used.

## Doubts and points for review

1. **IMM facts come from a CVD and a white paper.** The Intersight Help Center cannot be read. The following facts come from these two sources:
   - `dccor-2d-imm-ifm-upgrade`: the IFMs are upgraded automatically during the fabric interconnect upgrade (Cohesity CVD).
   - `dccor-2d-multi-imm-firmware`: bulk upgrades work only on servers of the same type, firmware images are signed, the version numbering differs, and no local repository is needed in SaaS (hardening guide, Cohesity CVD).
   
   No answer depends on an Intersight menu path. The CVD also says that fabric interconnect traffic evacuation is on by default in the IMM upgrade. That claim is not used.
2. **Contradictions in the UCS Manager 6.0 guides.** None of the answers depends on them:
   - The Firmware Auto Sync Server policy default is given as both No Action and User Acknowledge.
   - The storage controller is listed both as an endpoint that can be upgraded directly and as one that cannot. Only local disk and HBA option ROM are used.
   - "Install Chassis Firmware uses the C-Series bundle".
   - A 6400 FI is said to have no separate kickstart image, yet a `show image` example shows a kickstart image. FI kernel rows are not used in exhibits.
   - UCS Manager activation is described both as immediate logout and as activation scheduled with the FI upgrade. Only "GUI users are logged out" is used.
   - The SFP fault is called both Major and critical. The severity is not used.
3. **Download protocols.** The GUI guide still lists FTP and TFTP (TFTP has a 32 MB limit). The CLI guide says not to use them, because they raise an insecure-configuration fault. `dccor-2d-bundle-download-protocol` answers SFTP, which is valid under both guides.
4. **`dccor-2d-internal-backup-key`.** The question assumes that a recently built 6.0 domain whose backup settings were never changed has no Password Encryption Key. No fetched page says whether initial setup asks for the key. The stem asks for the "most likely cause".
5. **`dccor-2d-release-numbering`.** The explanation says the letter after the parentheses (A, B or C) identifies the bundle type. This is inferred from the `show package` examples and the `set bundle-vers 4.0(1a)B` examples, not stated by Cisco.
6. **Prompts.** The prompts follow the guide's step column (`UCS-A /chassis/iom #`), not its example blocks, which print `UCS-A# /chassis/iom #`.
7. **Overlap risks with parallel batches.**
   - `dccor-2a-` (2.1.1, rack servers) may also test HUU or CIMC firmware: compare it with `dccor-2d-huu-*`, `dccor-2d-ni-huu-multi-server` and `dccor-2d-cimc-bios-activation-pending`.
   - `dccor-2e-` (2.5.1, backup) may test the Password Encryption Key or the pre-upgrade backups: compare it with `dccor-2d-internal-backup-key` and `dccor-2d-multi-pre-upgrade-tasks`.
8. **Exhibit values are illustrative.** BIOS image names (for example `B200M6.6.0.2b.0`) and adapter versions (`5.3(2.40)`) follow the patterns of the guide but are not real image names.
