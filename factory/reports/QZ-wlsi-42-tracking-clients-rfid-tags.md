# QZ-wlsi-42-tracking-clients-rfid-tags — report (2026-12-23)

10 questions: single 6, multi 2, ordering 1, dragdrop 1. Objectives: 4.2.1 (3: questions 1, 4, 9), 4.2.2 (3: 2, 6, 8), 4.2.5 (4: 3, 5, 7, 10). Difficulty 1, 1, 2, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 1 of the 6 `single` questions (a tie).

## Sources read

www.cisco.com with WebFetch, which returns extracts and paraphrases, not the raw page:

- 17.18 configuration guide, `m_ewlc_nmsp.html`
- CMX 11.1.1: `the_cisco_cmx_detect_and_locate_service.html`, `managing_cisco_cmx_system_settings.html`
- Cisco Spaces, Detect and Locate: `m-product-overview.html`, `m_devicetracking.html`, `a-details-history.html`, `a-configure-filters.html`

## Doubts and choices

- Question 6: the order is the path of the measurement taught in the chapter. No Cisco page lists these five checks in one procedure.
- Question 7: the limit of 2,000 connected clients alone (empty map) isn't used by the mock exam. "Exclude probing only clients" is a best-effort filter: a probing client may appear for a short time.
- Question 8: the ages of the tags are invented, in the layout of Cisco's sample output. That the column `Closet AP` is the closest access point is the reading of the chapter; the page doesn't explain it. The answer rests on the last column.
- Question 9: the page gives 30 days and four types of devices. That a sleeping device leaves no usable path is taken from the product overview (it doesn't probe and can't be located).
- Question 10: the Device Tracking page describes the tracking filters by name. That the RSSI cutoff concerns probing clients only is written on this page and in the CMX guide.
- Not tested: effect of MAC hashing on tags, direction of the locally administered MAC filter, what CMX does at the end of its RFID timeout.

## Chapter to complete / correct

Chapter `42-tracking-clients-rfid-tags`:

- section `diagnose`, "CMX can hash the MAC addresses of clients (**Data Privacy**, off by default). This has no effect on RFID tags, interferers and rogue clients.": the extract read today gives neither the default state nor the exceptions. To confirm on the page. Source: https://www.cisco.com/c/en/us/td/docs/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/managing_cisco_cmx_system_settings.html
- section `time`, "In CMX, the client history itself is kept for 30 days by default (**Data Retention**).": right. To complete: the 30 days of Client Playback don't depend on this setting. Source: https://www.cisco.com/c/en/us/td/docs/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/the_cisco_cmx_detect_and_locate_service.html

No mock-exam question of 4.2.1, 4.2.2 or 4.2.5 was found wrong.

## Access and rules

- Every www.cisco.com fetch was alone in its message. No `curl` on that site, no refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved.
