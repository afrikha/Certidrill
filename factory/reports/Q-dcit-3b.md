# Q-dcit-3b — QUESTIONS, DCIT (300-615 v1.2), domain storage, English only (2026-12-23)

51 questions in `content/dcit/questions/storage/`, prefix `dcit-3b-`. `CERT=dcit npx tsx factory/validate.ts --prefix dcit-3b-`: 0 problem.

| | Count |
|---|---|
| Objectives | 3.2.1: 10; 3.2.2: 18; 3.2.3: 12; 3.2.4: 11 |
| Types | single 36, multi 9 (one "Choose three"), dragdrop 4, ordering 2 |
| Difficulty | easy 11, medium 28, hard 12 |
| Questions with an exhibit | 32 |
| Correct answer = longest option (single) | 9 of 36 |
| Position of the correct answer (single) | a 8, b 9, c 10, d 9 |

## Pages read (WebFetch, extracts)

- MDS 9.x: zones (several partial reads; the last 15,000 to 30,000 characters were not read), device alias, CFS, domain parameters, FLOGI and name server, NTP (Fundamentals guide).
- MDS troubleshooting guide for SAN-OS 3.x, CFS chapter (`ts_cfs.html`): old, used for the comparison of `show cfs peers` with `show cfs merge status` and for a merge that stays in progress. The commands also appear in the 8.x command reference (seen in a search extract only).

**Rule not respected once:** the second read of the zones page and the first read of the device alias page were sent in the same message (two www.cisco.com fetches). No effect on the facts. All the others were alone. No page refused access, none addressed an instruction to an AI. No git command, no sub-agent. Nothing was run on a switch.

## Doubts

1. **Exhibits**: field names and layouts are those of the guides or of exhibits already in the DCCOR bank. They are extracts with invented values, and spacing is not checked. `show vsan` (`fcid-static-entry-suspended-vsan`) and the line `Distribution over IP : Enabled - mode IPv4` (`cfs-ip-multicast-address`) come from knowledge of the guides: the second was seen today only in its `Disabled` form.
2. **`cfs-ip-multicast-address`**: the guide says that switches with similar multicast addresses form one CFS over IP fabric. It does not describe the opposite case in a sentence.
3. **`cfs-scope-over-ip-only`**: the page does not define the suffixes `fc` and `fc-ip`; the stem gives their meaning. That a logical scope is not supported over IP is in the guide.
4. **`zone-analysis-unzoned-devices`**: the guide prints "Unzoned" and "Unresolved" without defining them. The two right answers rest on the default zone and its deny policy; the explanation of the "Unresolved" distractor is a reading of the label.
5. **`zone-smart-wrong-device-type`**: the guide does not describe a wrongly typed device. The stem says that only initiator and target pairs are programmed.
6. **`da-name-case-sensitive`**: the guide says that names are case-sensitive. What the switch does with a member whose alias does not exist was not found; the stem only says that the host never gets access.
7. **`cfs-partial-commit-result`**: the guide says that one success is enough to apply locally and release the lock. It does not say what happens later on the switch that failed; no option depends on it.
8. **`da-basic-mode-hba-replaced`**, option on the change to enhanced mode: the guide says that basic mode stores the pWWN. That existing members stay as they are after the change of mode is a consequence, not a quote.
9. **`zone-import-correct-side`**: the exact effect of an import on the full zone set was not read. The question speaks of the active zone sets only.

Points avoided: asterisk of `show zoneset active`, size of the zone database, what differs when the merge control settings are not the same on both sides, deletion of an alias used by a zone, loss of the region of a conditional service after a restart (3.x guide only), static FCID limits of old fabric switches.

## Overlaps to know

DCCOR (`dccor-3a-*`) tests the same functions as plain rules. Closest pairs, with another decision here: `cfs-abort-wrong-switch` (owner unreachable, clear) and `dccor-3a-cfs-lock-commit` (commit on the owner); `da-merge-same-name-two-pwwns` (one name, two pWWNs) and `dccor-3a-da-merge-duplicate-pwwn`; `zone-uncommitted-two-commands` and `dccor-3a-zone-enhanced-commit`. `dcit-3a-` had 13 questions (fabric initialization) at the end of this task: compare its NPV questions with `fcid-locate-server-behind-npv` in the correction pass.

## Chapter to complete / correct

- **Chapter 34, CFS**: the sentence "If the owner is gone, an administrator clears the session of the application (for device aliases, `clear device-alias session`)" can name NTP, the application of the worked case: `clear ntp session`, from any switch. Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fundamentals/cisco-mds-9000-nx-os-fundamentals-configuration-guide-9x/configuring_ntp.html
- **Chapter 34, CFS**, to add: CFS distributes only the server and peer commands of NTP, not the keys (same page); fewer switches in `show cfs merge status name` than in `show cfs peers name` means a partitioned CFS fabric, and a merge that stays in progress points to a lock. Source: https://www.cisco.com/en/US/docs/storage/san_switches/mds9000/sw/rel_3_x/troubleshooting/guide/ts_cfs.html
- **Chapter 34, CFS table**: "No other switch answered with success | Nothing was applied anywhere" is right; add that one success is enough to apply the change and release the lock, and that CFS over IP switches need the same multicast address. Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/system-management/cisco-mds-9000-nx-os-system-management-configuration-guide-9x/using_the_cfs_infrastructure.html
- **Chapter 34, zoning**, to add: `show zone analysis` (unassigned zones, unzoned devices), `zoneset overwrite-control vsan` (enhanced mode only), one-time `zoneset distribute vsan`, one device type per device in all zones with smart zoning. Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/configuring_and_managing_zones.html
- **Chapter 34, device alias**, to add: a name reused in one session is rejected (`show device-alias session rejected`), and a commit can be refused by another application such as IVR (`show device-alias internal validation-info`). Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/distributing_device_alias_services.html
- **Chapter 33, several logins**: "Duplicate pWWN" speaks only of another switch; add that a duplicate on the same switch is accepted, and that port security is the way to block it. Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/managing_flogi.html
- **Chapter 33, FCID table**: "a reboot empties it" is right; add that with persistence disabled an NL port keeps its FCID only on the same port, and that persistent FCIDs can be configured only in an active VSAN. Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/system-management/cisco-mds-9000-nx-os-system-management-configuration-guide-9x/configuring_domain_parameters.html
