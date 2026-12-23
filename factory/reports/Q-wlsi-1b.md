# Q-wlsi-1b — QUESTIONS, WLSI (300-120 v1.2), domain `flexconnect`, English only (2026-12-23)

46 files in `content/wlsi/questions/flexconnect/`, prefix `wlsi-1b-`.

| Objective | Questions |
|---|---|
| 1.2.3 | 17 |
| 1.2.4 | 10 |
| 1.3.1 | 19 |

Types: single 33, multi 8, dragdrop 3, ordering 2. Difficulty: 10 easy, 24 medium, 12 hard. Positions of the right answer (single): a 7, b 8, c 9, d 9. The right answer is the longest option in 6 of the 33 singles. Check: `CERT=wlsi npx tsx factory/validate.ts --prefix wlsi-1b-` → 46 files, 0 problem.

## Rule slips and access

- **git, once**: a read-only `git status --short` was run in the first messages, together with the reading of the instructions that forbid it. No other git command.
- **www.cisco.com, once**: the first read of `m-sniffer-cg.html` went in the same message as a local shell command. Every other www.cisco.com fetch was alone. No `curl` on that site.
- No page refused access, no instruction addressed to an AI was seen. No sub-agent.
- The Remote Workforce guide is a PDF: WebFetch saved it outside the repository, and its text was extracted with `pdftotext` in the scratch folder.

## Sources (read 2026-12-23)

WebFetch returns extracts and paraphrases, not full pages. `CG/` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/ ; `SD/` = https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/

- `CG/`: `m-sniffer-cg.html`, `m_eff_image_upgrade_ewlc.html`, `m_predwnld_image_ap_ewlc.html`, `m_conf_ipv4_acl_ewlc.html`, `m_dACL.html`, `m_configuring_remote_lans.html`
- FlexConnect branch deployment guide; best practices guide (from character 225,000)
- `SD/`: 213945 (FlexConnect), 215967 (OfficeExtend with split tunneling), 215681 (OfficeExtend and RLAN), 223125 (image upgrades for remote deployments, updated November 27, 2026)
- 17.9 chapter on OfficeExtend split tunneling
- Remote Workforce Solution - Wireless, 17.3 deployment guide: https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-3/deployment-guide/remote-workforce-solution-wireless.pdf

## Points to check in the correction pass

1. **Facts from the 17.3 guide only** (2020): serial number and MAC authorization both enabled = both expected (`join-refused-both-policies`); Plug and Play only on a new or reset access point, IP address and not a host name in the controller profile (`reused-ap-ignores-pnp`); DNS sent through the tunnel (`dns-through-the-company`); no port address translation for the controller (one wrong option of `bench-works-home-fails`).
2. **`one-tag-two-buildings`**: the pages say that the access points of a site tag must be at the same location, and that the primary is chosen per model and site tag. That the copies then cross the WAN between the two buildings follows from these two facts; no page describes the symptom. Close to `wlsi-1a-one-tag-for-three-branches` (same answer, another decision).
3. **`url-list-name`**: the page requires the same name for the URL list and the ACL. The effect of two different names isn't described; the stem gives the symptom.
4. **`counters-show-all-local`**: the page doesn't define the *Tunnel* and *NAT* counters, so the stem does.
5. **`unused-vlan-carries-acl`**: the branch guide describes the "dummy VLAN" mapping that sends an ACL to the access points, and the exclusion when the ACL is missing. The removal is a scenario built on these two facts.
6. **Exhibits**: layouts of the documentation with invented values. The output of `show ap file-transfer https summary` and `show ap upgrade method` was given line by line in the extract. The list of images in `activate-now-or-wait` is shortened. The port state line of `finish-wired-phone` is a summary, not a command output.
7. **CAPWAP window**: note 223125 says 3 to 20 and advises to stay under 10; the 17.18 guide uses 1 to 20. No question asks for the best value.

Not used, because pages disagree or are silent: choice of the primary by the lowest MAC address, client symptom of a returned VLAN missing without VLAN-based central switching, 64 or 128 entries in an OfficeExtend split ACL, default personal SSID (broadcast in the 17.3 guide, not broadcast in 17.18), order between WLAN, client and VLAN ACLs, disabling link encryption.

## Chapter to complete / correct

No sentence of the chapters 12, 14 and 15 was found wrong. These additions are tested by the batch:

- **Chapter 12**, after "**HTTPS instead of CAPWAP.**": the third method, `capwap window size` in the AP join profile. Default 1, supported for OfficeExtend profiles only, read by the access point at the join. Sources: `CG/m_predwnld_image_ap_ewlc.html`, `SD/223125-understand-access-point-image-upgrades.html`. Add `archive download-sw` for one access point without a controller (same note).
- **Chapter 12**, "You wait and check.": add the counters of `show ap image` (Predownloading, Completed, Failed) and "wait until all the access points have finished before activation". Source: `CG/m_predwnld_image_ap_ewlc.html`.
- **Chapter 14**, "Reaching the controller from home": one-to-one static translation, no port address translation; Plug and Play Connect as another way to give the public address, only for a new or reset access point; tags assigned before the first join; authorization by serial number **or** MAC address. Source: Remote Workforce PDF.
- **Chapter 14**, "Local access and the personal SSID": the wired side for the company, RLAN: `ap remote-lan profile-name`, `ap remote-lan-policy`, `remote-lan … policy … port-id` in the policy tag, `ap name … lan port-id … enable`; LAN3 of the Catalyst 9105AXW is local only. Source: `CG/m_configuring_remote_lans.html`.
- **Chapter 14**, "Split tunneling at home": a `deny udp any any eq domain` entry before `permit ip any any` when DNS must be inspected by the company. Source: Remote Workforce PDF.
- **Chapter 15**, "Flex ACLs: created on the controller": the sentence "Attaching an ACL to an unused VLAN of the flex profile has the same effect" is right and is tested; a warning against removing such a VLAN would help.
