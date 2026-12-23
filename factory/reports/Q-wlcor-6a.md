# Q-wlcor-6a — 42 questions, objective 6.1.1 (350-101 WLCOR v1.0), English only

Date: 2026-12-23. Files: `content/wlcor/questions/monitoring/wlcor-6a-*.yaml`.

- Types: single 31, multi 7, dragdrop 3, ordering 1. Difficulty: 10 easy, 21 medium, 11 hard. 16 questions have an exhibit (15 lines at most).
- Platforms: 32 on the Catalyst 9800, 10 on the Meraki dashboard (`db-*`, `dd-db-*`).
- Right answers of the `single` questions: a 8, b 8, c 9, d 6. The right answer is the longest option in 4 of 31.
- Check: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-6a-` → 42 files, 0 problems.

## Sources read (2026-12-23)

- `www.cisco.com` (WebFetch, which returns extracts and paraphrases): 17.18 guide (`m_issu`, `m_smu_ewlc`, `m_predwnld_image_ap_ewlc`, `m_hitless_upgrade` first 100,000 of 113,450 characters, `m_vewlc_high_availability` first 200,000 of 224,803), notes 215550 (N+1), 222405 (ISSU), 222431 (upgrade quick start), best practices guide (first 100,000 of 324,861, then the end of the backup section).
- Deployment guide 17.3 "High Availability using Patching and Rolling AP Upgrade" (PDF): whole text read.
- `documentation.meraki.com` (`curl`, whole text read): firmware upgrade strategy, best practices for firmware, managing firmware upgrades, firmware FAQ, pre-download with Local Firmware Fetch.

## Doubts

1. **Facts that rest on the 17.3 guide** (2020; the 17.18 extracts don't contradict them): cold patch on an SSO pair (`cold-patch-two-sites`), new access point in a filtered site (`pack-by-site-and-model`), rollback after the commit with all access points at once (`return-after-issu-commit`, also in note 222405), N+1 for a downgrade (`older-release-without-outage`).
2. **Syntax of the site filter** (`extend-pack-to-all-sites`): the 17.3 guide has `ap image site-filter file <file> clear`, the 17.18 extract writes `file flash <filename> clear`. The question uses `file bootflash:apsp1.bin`; the keyword `clear` decides.
3. **Password encryption before an import** (`restore-encrypted-configuration`): confirmed on the page ("all keys and passwords will remain intact"). The page adds that SNMPv3 users aren't in the file and must be created again.
4. **Backup image not written** (`backup-image-not-written`): the 17.18 page says "on affected releases", without a list in the extract. The exhibit shows the fault.
5. **Older release on a replaced standby** (`replacement-standby-older-release`): "only when the active image is committed" was read in the extract of the high availability page.
6. **Pages in disagreement, not used**: whether a rolling upgrade restarts by itself after a switchover (`m_issu` yes, `m_smu_ewlc` no); survival of an uncommitted package after one or two reloads; number and length of the iterations; rollback on the dashboard after 14 days (best practices: last production version; FAQ: not possible); effect of a cancellation (FAQ: ignored until a new or mandatory upgrade; the question only says that later upgrades can be scheduled).
7. The outputs follow the layout of the documentation, with invented values. The SMU file name is invented.

## Overlaps to check in the correction pass

- `spare-controller-not-ready`, `bring-access-points-back`, `automatic-return-manual-activation` and `order-n-plus-1-upgrade` treat four decisions of the same procedure.
- Not tested here, because batches 4a and 4b have it: saved tags on a second controller, different releases in a failover, AP fallback. Efficient image upgrade belongs to WLSI (1.2.4).
- No file of the batches 6b, 6c and 6d was in the folder when this batch was finished.

## Access

- **Slip 1**: the PDF of the 17.3 guide and note 222405 (both `www.cisco.com`) went out as two WebFetch calls in the same message. Every other one was alone. No `curl` on that site.
- **Slip 2**: one `git status --short` (read-only) at the very start, before the rules were read. No other git command.
- No page refused access. One Meraki address that I guessed doesn't exist (404). No instruction addressed to an AI was seen.
- No sub-agent, no page saved in the repository.

## Chapter to complete / correct

No error found in `61-maintenance-upgrades.en.md`. Optional additions, which the questions use (`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`, `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`):

- After "Install mode is the recommended one, and pre-download and ISSU **require** it.": patches (SMU) aren't available in bundle mode either, and `verify /sha512` checks the copied file. Source: `SD/222431-upgrade-the-catalyst-9800-wlc-quick-st.html`
- After "An APSP can be limited to some sites with a **site filter**": `clear` extends the pack to all sites, and `install deactivate file` ignores the filter. Source: `CG/m_smu_ewlc.html`
- ISSU section: on an SSO pair, `install activate` without `issu` reloads both controllers together. Source: `SD/222431-upgrade-the-catalyst-9800-wlc-quick-st.html`
- After "Wait, look at the failures, and check in the detailed list that the backup image is the target version.": if it isn't, reload the access point and repeat the pre-download. Source: `CG/m_predwnld_image_ap_ewlc.html`
- After "With the `fallback` keyword in step 2, the return is automatic after WLC-1 has restarted.": `reset` lets the controller activate the image by itself; neither keyword works with a site filter. Source: `CG/m_hitless_upgrade.html`
- After "By default, those that stay are deauthenticated before the restart.": `no ap upgrade staggered client-deauth` stops it; accounting percentage (90 % by default) with **Terminate** or **Ignore**. Same source. Mesh access points restart together after the iterations. Source: `SD/215550-hitless-software-upgrade-on-catalyst-980.html`
- "Before and after the change" table, line "Copy of the configuration outside the controller": configure password encryption on the new controller before the import, if the original uses it. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- High availability: automatic upgrade of a standby with another release, only if the active image is committed. Source: `CG/m_vewlc_high_availability.html`
- Dashboard section: release stages (Beta, Generally Available, Recommended Release), status Good, Warning, Critical, template upgrades in the local time of each network, return to the old firmware without cloud access, Local Firmware Fetch. Sources: https://documentation.meraki.com/Platform_Management/Product_Information/Compatibility_and_Firmware/Firmware_Upgrades/Managing_Firmware_Upgrades, https://documentation.meraki.com/General_Administration/Compatibility_and_Firmware/Firmware_Upgrades/Cisco_Meraki_Firmware_FAQ, https://documentation.meraki.com/Wireless/Design_and_Configure/Deployment_Guides/Pre-download_with_Local_Firmware_Fetch
