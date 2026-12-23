# FIX-wlsi-course-4 — correction pass, WLSI chapters 41, 42, 43 and their quizzes

Date: 2026-12-23. 6 files changed (3 chapters, 3 quizzes), none created or deleted. Ids, objectives, types, difficulty, section markers and `status: draft` are unchanged. No bank question changed: none became wrong.

Checks: `check-cert.ts wlsi` → 0 problem. `check-quiz.ts wlsi` → 33 files, 0 problem, 0 warning. `content:validate -- --cert wlsi` → 0 problem, 0 warning. Words (`wc -w`): 41: 2,317; 42: 2,334; 43: 2,213. All three are above the 2,200 of the brief, because of the gaps that bank questions rely on.

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `CMX/` = `https://www.cisco.com/c/en/us/td/docs/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/`; `SPC/` = `https://www.cisco.com/c/en/us/td/docs/wireless/spaces/config-guide/ciscospaces-configuration-guide/`; `DL/` = `https://www.cisco.com/c/en/us/td/docs/wireless/spaces/detect-and-locate/b-cisco-cle/`; `CCA` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_010000/t_create_cisco_cmx_settings.html`; `RQ` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-rogue-management-application/3-3-x/quick-start-guide/rogue-management-qsg-3-3-x.pdf`.

## Changed files

- `chapters/41-cmx-spaces-deployment.en.md`
  - **corrected**, table of the connection methods: "No" for Hyperlocation and FastLocate with CMX tethering isn't supported by the page (see below); the cell now says that it depends on CMX. SPC/m_wlc-config.html
  - removed: "off by default" for CMX grouping (not found), and the clocks as a cause of an inactive NMSP session (the note only asks for a common NTP server). https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/214729-configuring-and-troubleshooting-cmx-conn.html
  - added: colors of the controllers, CMX/managing_cisco_cmx_system_settings.html; `>` and `#` in the MOTD banner, CMX/cmx_getting_started11-1-1.html; container subnet and SHA-256, https://www.cisco.com/c/en/us/td/docs/wireless/spaces/connector/config/b_connector_30/m_ewlc_9800.html; two matching accounts, automatic or manual synchronization, `CCA`; Unconfigured, secondary controller, one zone per access point, 48 hours, SPC/m-defining-the-location-hierarchy.html
  - added: a floor deleted in the source stays in CMX, CMX/appendix-2.html (read by FIX-wlsi-bank-location, not opened again)
- `chapters/42-tracking-clients-rfid-tags.en.md`
  - **corrected**, "Cisco advises against comparing them": the CMX guide has no such advice; the Cisco Spaces guide says that the counts can't be compared directly. DL/m-product-overview.html
  - **corrected**, `Closet AP`: the guide doesn't define the column. CG/m_ewlc_nmsp.html
  - added: `wireless probe locally-administered-mac`, `show wireless rfid client`, CG/m_ewlc_nmsp.html; five minutes on the controller, Client Playback independent of Data Retention, CMX/the_cisco_cmx_detect_and_locate_service.html; midnight cleanup of the SSID filter, CMX/managing_cisco_cmx_system_settings.html; notifications and their MAC hashing, CMX/managing_cisco_cmx_configuration.html; sticky clients, DL/dashboard-article.html
- `chapters/43-tracking-interferers-rogues.en.md`
  - **corrected**, "three separate choices": Cisco asks for both rogue parameters. CMX/the_cisco_cmx_detect_and_locate_service.html
  - added or made exact: above -75 dBm, otherwise Neighbor, `RQ`; no rule active by default, Malicious on the wired network, CG/m_classify_rogue_aps_ewlc.html; category Not Tracked, CMX/managing_cisco_cmx_system_settings.html; `show wireless wps rogue ap clients`, CG/m_manage_rogue.html
- `quizzes/41-cmx-spaces-deployment.yaml`: question 5, the stem says that CMX needs new measurements to calculate a new position; question 8, the stem gives the rule on the MAC address and the key hash. Same answers. CG/m_ewlc_nmsp.html, note 214729
- `quizzes/42-tracking-clients-rfid-tags.yaml`: question 6, the stem gives the path to follow; question 7, "hardly ever displayed", because the filter is best effort; question 8, explanation a no longer rests on `Closet AP`. Same answers. CMX/managing_cisco_cmx_system_settings.html, CG/m_ewlc_nmsp.html
- `quizzes/43-tracking-interferers-rogues.yaml`
  - question 4: the stem now asks for the rogue access points and their clients, as the page does. Same answer
  - question 5: the stem gives three cluster IDs on the controller. Same answer. CG/m-clean-air.html
  - question 7: **one step replaced**. No page says that the merge comes before the NMSP message, so the step on the merge became "The access point reports the interferer to the controller", and the stem has one access point
  - questions 8 and 10: explanations only (no claim on an unstated severity; nothing in the exhibit checks the wired network)
  - reference titles completed

## Settled, no change needed

- "Catalyst Center overwrites the maps in CMX": **confirmed** word for word, section on importing maps from Catalyst Center. CMX/managing_cisco_cmx_system_settings.html. "Appended", in CMX/cmx_getting_started11-1-1.html, is about imported files.
- Data Privacy off by default, without effect on interferers, rogue clients and RFID: confirmed. CMX/the_cisco_cmx_detect_and_locate_service.html. The other hashing option, in a notification, is on by default: the two don't contradict each other.
- Not Tracked: the note names both conditions (duty cycle and severity), so the category applies to both cutoffs. This settles the remark of FIX-wlsi-bank-location; its question stays right.
- Question 9 of quiz 41: Location Analytics with Direct Connect and FastLocate with the connector are "Supported" in the table; FastLocate with Direct Connect is "Not Supported".

## Not confirmed / left as is

- Table of the connection methods: the header is flattened in the extracts. The third value (probably CMX tethering) is "Supported" for FastLocate and Hyperlocation, while FIX-wlsi-bank-location read "not supported". `wlsi-4a-sp-dd-connection-method` stays right: its factory has no location server.
- NMSP default state: the 17.18 chapter still says both. No default in chapter 41.
- Severity cutoff: described as a percentage of time in one sentence and as a value of 1 in the note. No default in chapter 43.
- "Cisco recommends setting them" (cutoffs, chapter 43): kept from C-wlsi-4, not seen again in the extracts.
- Order of the five checks in question 6 of quiz 42: still a path taught by the chapter, not a Cisco procedure; the stem now gives it.
- Symptom of a wrong key hash (quiz 41, question 8): not described by the note; the stem gives the rule.
- `-75 dBm` and the legal warning on containment: read in the text of `RQ` extracted the same day by C-wlsi-7, not downloaded again.
- Profile `factory/profiles/wlsi.md`: nothing to change for these chapters.

## Priority for the human review

1. Chapter 41, table of the connection methods, line Hyperlocation and FastLocate (look at the real table).
2. Quiz 43, question 7 (step replaced).
3. Chapter 42, `Closet AP` and the notification table.

## Access and rules

- **Rule slip, once**: the fetch of `DL/dashboard-article.html` (www.cisco.com) went in the same message as a local shell command. Every other www.cisco.com fetch was alone. No `curl`.
- A local search over the whole scratch folder was too slow and was stopped by its task id.
- WebFetch returns extracts, not full pages. No refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved.
