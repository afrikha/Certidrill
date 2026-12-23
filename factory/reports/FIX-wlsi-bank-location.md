# FIX-wlsi-bank-location — correction pass, WLSI question bank, domain `location`

Date: 2026-12-23. 68 questions reread (37 `wlsi-4a-`, 31 `wlsi-4b-`). 27 files changed: 10 in their content (2 of them also in a title), 17 in a reference title only. No answer changed. Ids, objectives, types, difficulty and `status: draft` unchanged; no file created or deleted.

Checks: `factory/validate.ts` → 37 and 31 files, 0 problem(s). `content:validate -- --cert wlsi` → 681 question files, 0 problem(s), 0 warning(s); the 4 quiz problems listed are quizzes not written yet (64, 74, 75, 83).

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `CMX/` = `https://www.cisco.com/c/en/us/td/docs/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/`; `SPC/` = `https://www.cisco.com/c/en/us/td/docs/wireless/spaces/config-guide/ciscospaces-configuration-guide/`; `DL/` = `https://www.cisco.com/c/en/us/td/docs/wireless/spaces/detect-and-locate/b-cisco-cle/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `CCA` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_010000/t_create_cisco_cmx_settings.html`.

## Changed files: content

- `wlsi-4a-cmx-login-banner`: the explanation no longer states an undocumented cause for the successful login from the computer. CMX/cmx_getting_started11-1-1.html
- `wlsi-4a-sp-cmx-and-spaces-together`: the explanation adds that Cisco supports the double connection but doesn't recommend it. SPC/m_wlc-config.html
- `wlsi-4a-sp-removed-ap-still-counted`: the explanation says "only after 48 hours", to keep the count. SPC/m_wlc-config.html
- `wlsi-4a-tr-only-clients-absent`: the stem now says that clients are named *Mobile Station* in this output (was a deduction). CG/m_ewlc_nmsp.html
- `wlsi-4a-tr-random-probes-not-reported`: RSSI timeout shown as "15 (default)", because the page gives no unit; RFC 9724 added for the link between random and locally administered addresses. CG/m_ewlc_nmsp.html, https://www.rfc-editor.org/rfc/rfc9724.html
- `wlsi-4b-addresses-unknown-to-the-app`: the stem now says that the address field holds a calculated value, so the answer no longer rests on an effect of hashing deduced for tags. CMX/managing_cisco_cmx_configuration.html
- `wlsi-4b-clients-shown-tags-absent`: the exhibit shows the documented command `no wireless rfid` as entered, instead of a running configuration line never seen in a sample; full title. CG/m_ewlc_nmsp.html
- `wlsi-4b-known-to-wlc-not-tracked`: the explanation no longer names the category Not Tracked, which the page gives for the severity cutoff. CMX/managing_cisco_cmx_system_settings.html
- `wlsi-4b-listed-but-already-gone`: the exhibit title says that lines and columns were removed; full titles. SD/221688-identify-and-locate-a-rogue-ap-client-on.html
- `wlsi-4b-red-dots-gone-at-opening`: the 800 detected clients are "in the hall", not "on the map", where they are no longer shown. CMX/the_cisco_cmx_detect_and_locate_service.html

## Changed files: full page title only

- `wlsi-4a-cmx-admin-password-changed`, `wlsi-4a-cmx-order-catalyst-center`, `wlsi-4a-cmx-was-down-during-change`: CCA
- `wlsi-4b-tag-timeout-for-beacon`, `wlsi-4b-tags-that-are-clients`, `wlsi-4b-tags-to-buy`: CG/m_ewlc_nmsp.html
- `wlsi-4b-dd-evidence-to-device`, `wlsi-4b-least-airtime-left`, `wlsi-4b-list-the-ovens`, `wlsi-4b-merge-reports-of-two-aps`, `wlsi-4b-monitor-ap-misses-camera`, `wlsi-4b-one-radio-without-reports`, `wlsi-4b-sixty-new-interferers`: CG/m-clean-air.html
- `wlsi-4b-cost-of-a-higher-threshold`, `wlsi-4b-no-rogues-in-one-branch`: CG/m_manage_rogue.html
- `wlsi-4b-who-uses-this-rogue`: CG/m_manage_rogue.html, SD/221688-identify-and-locate-a-rogue-ap-client-on.html
- `wlsi-4b-order-access-points-to-visit`: SD/221688-identify-and-locate-a-rogue-ap-client-on.html

The other titles agree with the pages.

## Doubts of the reports, settled without a change

- `cmx-order-catalyst-center`: `cmxos apiserver start`, then `cmxos apiserver user add`, in this order in the 2.3.7 chapter; the 3.3.x page confirms the rest (add, trust, assign).
- `cmx-access-points-two-floors`, `cmx-model-info-missing`: both cases and their corrections are in CMX/appendix-2.html of the 11.1.1 guide. Prime Infrastructure is only the documented source of the file, never an answer.
- `cmx-controller-yellow`: green active, red inactive, yellow credentials missing (SNMP or SSH): CMX/managing_cisco_cmx_system_settings.html.
- `sp-dd-connection-method`: the table was reread: FastLocate is supported with the connector, not with Direct Connect or tethering.
- `dot-older-than-the-list`: five minutes on the controller, ten on CMX, in one passage of the CMX guide.
- `red-dots-gone-at-opening`: above 2,000 in total, only connected clients are shown.
- `in-rule-without-out`, `filter-lost-every-morning`, `same-circle-for-all-rogues`, `where-was-it-yesterday`, `sp-zone-ap-unavailable`, `sp-map-over-prefix`: confirmed on the pages.
- `merge-reports-of-two-aps`, `one-radio-without-reports`, `list-the-ovens`, `monitor-ap-misses-camera`: same type and RF neighbors, no CleanAir at 160 MHz, `cleanair summary` and `device type mw-oven`, monitor channel list: confirmed.
- Recomputed: access point counters (30 + 22 = 52), eviction times, tag timeout (3 × 45 = 135), rogue timeout (10:12:09 + 20 min), filters, RSSI thresholds. No error.
- Close pairs compared, different decisions, kept: `sp-direct-connect-prerequisites` and `sp-direct-no-name-server`; `sp-aps-not-connected-on-map` and `sp-inactive-ap-healthy`; `tr-counts-never-match`, `tr-tablet-screen-off` and `dot-older-than-the-list`; `tr-which-client-displayed` and `tags-to-buy`; `cmx-dd-ports` and `cmx-firewall-rule-nmsp`.

## Not confirmed / left as is

- `wlsi-4a-cmx-read-nmsp-status`: the page shows the echo columns without explaining them; the answer reads their names, and agrees with the documented roles (controller = server, CMX = client).
- `wlsi-4b-three-filters-count`: the filter page names Connection Status without listing its values. *Connected* and *Detected* are the words of the exhibit.
- `rogue detection min-rssi`: the page doesn't say what happens at the exact threshold. No value of the exhibits is equal to it.
- Default of `wireless probe locally-administered-mac` and of rogue detection: not on the pages. The exhibits state them.

## Priority for the human review

- `wlsi-4a-cmx-login-banner`: Cisco says that CMX doesn't support a 9800 with `>` or `#` in the MOTD banner, but doesn't describe the symptom, which the stem gives.
- `wlsi-4a-cmx-read-nmsp-status`: meaning of the echo columns read from their names.
- `wlsi-4b-addresses-unknown-to-the-app`: no page shows a message with a hashed address for a tag; the stem now gives the symptom.

## Chapter to complete / correct

- Chapter `42-tracking-clients-rfid-tags`, section `how-located`, "and Cisco advises against comparing them": the CMX page explains why the counts differ (five and ten minutes, sleeping clients); the extract read today contains no such advice. Confirm or remove. Source: CMX/the_cisco_cmx_detect_and_locate_service.html
- Chapter `43-tracking-interferers-rogues`: don't add the category **Not Tracked** for the duty cycle cutoff, as Q-wlsi-4b proposes, without rereading the page: the extract gives it for the severity cutoff. Source: CMX/managing_cisco_cmx_system_settings.html
- Quizzes 43, 72 and 73 (not edited): some reference titles are still without their ending, "[Cisco Catalyst 9800 Series Wireless Controllers] - Cisco" for the 17.18 chapters, "- Cisco" for note 221688.

## Access and rules

- Every www.cisco.com fetch was alone in its message. No `curl` on that site, no refusal, no instruction addressed to an AI in the extracts. WebFetch returns extracts, not full pages.
- No git, no sub-agent, no page saved.
