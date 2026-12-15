# Q-dccor-3c — questions DCCOR, objective 3.3.1 (English only)

56 standalone questions in `content/dccor/questions/storage/`, prefix `dccor-3c-`, all `status: draft`, objective "3.3.1" (MDS software updates: disruptive/nondisruptive, EPLD, plus transceiver firmware, which the MDS 9.x upgrade guide now covers).

- Types: single 41, multi 9, dragdrop 4, ordering 2. Difficulty: 14 easy / 28 medium / 14 hard. 17 questions with exhibits.
- Check: `CERT=dccor npx tsx factory/validate.ts --prefix dccor-3c-` gives `56 files, 0 problem(s)`, and `npm run -s content:validate -- --cert dccor --prefix dccor-3c-` gives 0 problems, 0 warnings.
- Scope: everything is MDS (storage domain). The Nexus 9000 upgrade, EPLD and SMU questions already exist under 1.7.x (dccor-1c, dccor-1d). They were not repeated here.

## Sources fetched (2026-12-15, www.cisco.com only)

- MDS 9000 NX-OS Software and Firmware Upgrade and Downgrade Guide, Release 9.x (updated 2026-04-30). Chapters used: Overview, Installing, Upgrading Cisco MDS NX-OS Release 9.x, Supported Nondisruptive Upgrade Paths, Supported Nondisruptive Downgrade Paths, Downgrading, and Upgrading Transceiver Firmware.
- Release Notes for Cisco MDS 9000 Series EPLD Firmware, 9.4(5a) and 9.4(5).
- Release Notes for Cisco MDS 9000 Series, 9.4(5) and 9.4(5a).
- MDS 9000 High Availability Configuration Guide 9.x: chapters Configuring High Availability and High Availability Overview.
- MDS 9000 Fundamentals Configuration Guide 9.x: chapter Managing Modules.
- Tech note 118952, "Perform an MDS 9000 Series Switch Non-Disruptive NX-OS Upgrade" (revision 7.0, 2026-07-01).
- Nexus Dashboard 4.3.1 "Managing Your Fabric Software" was read but not used: it describes LAN fabrics, and MDS appears only as an image platform.

## Doubts and Cisco contradictions (no correct answer depends on them)

1. **EPLD install command.** The EPLD release notes use `install all epld <uri> parallel module <slot>`, and the upgrade guide says "install all EPLD". Tech note 118952 uses `install module 1 epld` for 64G switches. The Fundamentals "Managing Modules" EPLD section is legacy: `install module <n> epld` with m9000-epld-*.img files and MDS 9500 examples. Only dd-install-commands and order-epld-supervisors show a command, and both use the release-notes form. No option sets the two forms against each other. dccor-3c-64g-epld-io-fpga describes the action in prose.
2. **Fabric module keyword.** The EPLD release notes give both `xbar all` and `parallel xbar-module <slot>`. Neither is used.
3. **EPLD bundle file names.** The same notes use two spellings, `m9000-pkg3-9.4.5a.epld` and `m9000-pkg3.9.4.5a.epld`. No question uses a bundle file name.
4. **BIOS on 32G fabric switches (9.4(5)+).**
   - The guide says to reload with `reload module 1` without the nondisruptive option. The tech note says `reload` and "do not use `reload system non-disruptive`".
   - The exact position of the `install all` `disruptive` option is not shown on any page.
   - dccor-3c-32g-bios-disruptive-option therefore describes the option in prose and uses `reload system non-disruptive` only as a distractor, which the tech note forbids.
5. **`show incompatibility system` vs `show incompatibility-all system`.** The guide uses both. The questions use `show incompatibility system`, the form used in its procedure steps and in the tech note, and never offer the `-all` form as a distractor.
6. **Upgrade path tables.** Some rows contain typos: "9.4.5(a)", and "8.4(c)" in the 7.3(1)DY row. The questions use only clear rows: 9.3(x), 9.4(2), 8.x before 8.4(2c), and the downgrade to 8.x before 8.4(2c).
7. **SAN analytics.** The guide's note "Beginning with Release 9.4(3a), if an ISSU is performed with analytics enabled, the ISSU will fail" does not say whether 9.4(3a) is the source or the target release. The analytics questions rest on the tech note's conditions (32G hardware with analytics enabled) and the guide's 8.x-to-9.x conditions, not on this note.
8. **dccor-3c-wait-ha-standby.** That "powered-up" is a normal transient state after a switchover is inferred from the tech note's example sequence (powered-up, then ha-standby). The answer rests on the documented rules: wait for ha-standby, and no switchover without an ha-standby supervisor.
9. **dccor-3c-standby-boot-variables.** It rests on the 9.x Fundamentals "Managing Modules" rule that the standby supervisor is forced to run the active supervisor's version. That chapter still contains MDS 9500-era text; the rule itself is not contradicted elsewhere.
10. **dccor-3c-auto-copy-switchover.**
    - Assumption: setting boot variables to new images triggers the auto-copy. This is how the HA guide describes the feature.
    - The HA guide also prints the same command (`boot auto-copy`) for both enable and disable, so no question uses that command.
    - The stem states that both mgmt0 links are up, because a down standby mgmt0 link triggers a check before a switchover.
11. **MDS 9148S.** The 9.4(5a) EPLD support matrix no longer lists the MDS 9148S, while the 9.4(5) matrix does. The 9148S appears only in the documented downgrade guideline (parallel ISSD on peers).
12. **Exhibits.**
    - Every exhibit follows a layout seen on a fetched page: `dir bootflash:`, `show system internal flash`, the `install all` compatibility table with its Module info line, `show install all failure-reason`, the installer progress lines, `show module`, `show version` excerpts, `show boot`, `show system uptime`, `show version module 1 epld`, the `install transceiver` table and lock message, and `show interface ... transceiver details`.
    - Values (versions, sizes, slots, counts) are adapted, and rows or lines are trimmed. File sizes and dates in `dir` output are illustrative.
    - The 32G BIOS case is in prose, because no fetched example shows a 9.4(5)+ impact table with a BIOS upgrade.
13. **Old names.** The MDS upgrade guide still names DCNM. No question uses that name.
