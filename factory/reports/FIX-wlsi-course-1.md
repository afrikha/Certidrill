# FIX-wlsi-course-1 — correction pass, WLSI chapters 11 to 15 and their quizzes

Date: 2026-12-23. 10 files changed (5 chapters, 5 quizzes), none created or deleted. Ids, objectives, types, difficulty, answers, section markers and `status: draft` are unchanged. No bank question changed: none became wrong.

Checks: `check-cert.ts wlsi` → 0 problem. `check-quiz.ts wlsi` → 23 files, 0 problem, 0 warning. `content:validate -- --cert wlsi` → 0 warning and 10 problems, all "missing" quizzes of other chapters (not written yet). Chapters: 2,195, 2,200, 2,026, 2,188 and 2,163 words (`wc -w`).

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `BR` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/cat-9800-flexconnect-branch-deployment-guide-og.html`; `RW` = `https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-3/deployment-guide/remote-workforce-solution-wireless.pdf`.

## Changed files

- `chapters/11-switching-operating-modes.en.md`: steps of the standalone recovery with their numbers; NAT-PAT added; a few sentences shortened. `CG/m-sniffer-cg.html`
- `chapters/12-site-tags-roaming-image-upgrade.en.md`: **error corrected**, 802.11r with local switching and local authentication isn't supported on Wave 2 access points (table, list, symptom, key point); over the DS enabled by default, `no security ft over-the-ds`. `CG/m_fast_transition_ewlc.html`. State of all the access points before activation, `capwap window size`: `CG/m_predwnld_image_ap_ewlc.html`. Window advice, `archive download-sw`: `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/223125-understand-access-point-image-upgrades.html`. Port 8443 used by other transfers and still open when the function is disabled: `CG/m_eff_image_upgrade_ewlc.html`. Conditions of `ip overlap` confirmed: `BR`. Some text shortened.
- `chapters/13-fault-tolerance-split-tunneling.en.md`: client limit not enforced in standalone mode. `BR`
- `chapters/14-officeextend.en.md`: **error corrected**, ten URLs in total when a list contains wildcard URLs; wildcards `*` and `.` alone refused. `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-9/config-guide/b_wl_17_9_cg/m_cisco-oeap-split-tunnel.html`, `CG/m-sniffer-cg.html`. `public-ip` confirmed; one-to-one translation; both addresses announced by default, `no capwap-discovery private` or `public` in the join profile: `CG/m_config-wmi.html`. Plug and Play Connect, serial number or MAC address, tags before the first join, DNS entry in the split ACL: `RW`. Wired devices (RLAN), LAN3 of the 9105AXW: `CG/m_configuring_remote_lans.html`. Default personal SSID: both guides named, because they disagree.
- `chapters/15-vlan-central-switching-flex-acl.en.md`: no support in an auto-anchor deployment, `CG/m-sniffer-cg.html`; warning before the removal of an unused VLAN that carries an ACL, `BR`.
- `quizzes/11-switching-operating-modes.yaml`: question 4, the stem now says that the access points don't know the VLANs of centrally switched WLANs. The 100 ms beside 128 kbps (question 8) is confirmed. `CG/m-sniffer-cg.html`
- `quizzes/12-site-tags-roaming-image-upgrade.yaml`: question 3 asked for a repair that no page describes; it now asks for the cause (documented order). Same answer letter. `CG/m_eff_image_upgrade_ewlc.html`
- `quizzes/13-fault-tolerance-split-tunneling.yaml`: reference titles only.
- `quizzes/14-officeextend.yaml`: question 3, reference added (sample output of the default profile: `Data Encryption : DISABLED`, OEAP `Link Encryption : ENABLED`), `CG/m_data_dtls.html`; question 4, 17.18 reference added, `CG/m_config-wmi.html`; question 6, the stem says that the IP ACL decides when no URL matches; question 10, the stem says that one flex profile can contain several ACLs.
- `quizzes/15-vlan-central-switching-flex-acl.yaml`: question 7, the stem gives the precedence of the access point's VLANs. `BR`

In the five quizzes, the titles of the references were completed like those of the question bank.

## Not confirmed / left as is

- Return to connected mode: one passage of the 17.18 guide disconnects all clients and applies a new configuration; another, like the branch guide, keeps locally switched clients when the configuration is identical. The chapters follow the second and state the condition.
- 802.11r over the air with local authentication: the primer says yes without a limit, the 17.18 guide excludes Wave 2. Both are combined in the table. The primer wasn't reopened.
- Default state of data encryption on an ordinary access point: seen in a sample output, not in a sentence.
- Exact syntax of the RLAN line in the policy tag: the extract mixes the names, so chapter 14 describes the link without the command.
- 128 entries in an OfficeExtend split ACL (17.9 page) and 64 with local switching (ACL chapter): the first isn't in chapter 14.
- Multicast on a VLAN returned by AAA: the branch guide says not supported, a later guide supports it. Not in chapter 15.
- `BR` "Flex local DHCP/ local switching" is read as both conditions, as in the chapter.
- The 17.18 title of `m_config-wmi.html` follows the title seen for 17.6.
- Profile `factory/profiles/wlsi.md` not changed: its trap "9800 map vs RFC 8325" belongs to the QoS part (doubt 1 of C-wlsi-2).

## Priority for the human review

- Chapter 12: Wave 2 restriction, and the paragraph on the CAPWAP window.
- Chapter 14: "Reaching the controller from home" (Plug and Play and authorization rest on the 17.3 guide of 2020).
- Quiz 12, question 3: rewritten.

## Rules and access

- **Rule slip, once**: the second fetch of `m_data_dtls.html` (page title) went in the same message as a local shell command. Every other www.cisco.com WebFetch was alone. No `curl`.
- The Remote Workforce PDF wasn't downloaded again: its text, extracted the same day by another task, was read in the scratch folder.
- WebFetch returns extracts, not full pages. No refusal, no instruction addressed to an AI, no git, no sub-agent.
