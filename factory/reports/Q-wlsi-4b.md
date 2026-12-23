# Q-wlsi-4b — 31 questions, domain `location` (300-120 WLSI v1.2), English only

Date: 2026-12-23. Files: `content/wlsi/questions/location/wlsi-4b-*.yaml`.

| Objective | Questions |
|---|---|
| 4.2.2 RFID tags | 7 |
| 4.2.3 Interferers | 8 |
| 4.2.4 Rogue APs | 8 |
| 4.2.5 Clients | 8 |

- Types: single 23, multi 5, dragdrop 2, ordering 1. Difficulty: 8 easy, 15 medium, 8 hard.
- Right answers of the 23 `single`: a 6, b 5, c 6, d 6. The right answer is the longest option in 4 of 23.
- Exhibits in 13 questions (lists of devices, settings, short `show` extracts).
- Check: `CERT=wlsi npx tsx factory/validate.ts --prefix wlsi-4b-` → 31 files, 0 problem.

## Sources read (2026-12-23)

www.cisco.com was read with WebFetch, which returns extracts and summaries, not the raw page.

- Controller guide 17.18: `m_ewlc_nmsp.html`, `m-clean-air.html`, `m_manage_rogue.html`; notes 221688 (rogue) and 222000 (large public networks).
- CMX 11.1.1: `the_cisco_cmx_detect_and_locate_service.html`, `managing_cisco_cmx_system_settings.html`, `managing_cisco_cmx_configuration.html` (notifications).
- Cisco Spaces, Detect and Locate guide: `m-product-overview.html`, `m_devicetracking.html`, `device-tracking.html`, `dashboard-article.html`, `a-details-history.html`, `a-configure-filters.html`, `m-faq.html`.

## Doubts, to reread in the correction pass

1. `addresses-unknown-to-the-app`: the page gives the MAC hashing option of a notification and its default (enabled); it doesn't show a message with a hashed address. The exhibit shows the option enabled.
2. `known-to-wlc-not-tracked`: only the duty cycle cutoff decides, and its value is in the exhibit. The CMX page describes the severity cutoff as a percentage of time: the stem says that all three devices are above it.
3. `dot-older-than-the-list`: the five minutes of the controller come from the CMX guide, not from the controller guide.
4. `red-dots-gone-at-opening`: uses the limit of 2,000 clients only. The case where connected clients alone exceed 2,000 isn't tested.
5. `in-rule-without-out`: based on the message shown by the CMX window ("Please make sure to add 'Out' condition with same Hierarchy").
6. `clients-shown-tags-absent`: the line `no wireless rfid` in the running configuration is built from the documented `no` form and default (enabled). No sample of this output was seen.
7. `no-rogues-in-one-branch`: the default state of rogue detection isn't given by the page, so the exhibit states it for each profile.
8. `monitor-ap-misses-camera`: close in subject to `wlcor-1b-camera-not-reported` (local mode); here the decision is the monitor channel list.
9. `listed-but-already-gone`: the output is shortened (settings and columns removed) from the sample of note 221688.
10. Not used: default of `wireless probe locally-administered-mac` (no page gives it), what CMX does when its RFID timeout ends, direction of the locally administered MAC filter.

Compared with the batch `wlsi-4a-` (37 files present): three drafts on the same decisions (NMSP interval, notify threshold, blue and red lines) were replaced. One partial overlap stays: `dot-older-than-the-list` and `wlsi-4a-tr-counts-never-match` both use the five and ten minutes of a probing client.

## Chapter to complete / correct

- Chapter `42-tracking-clients-rfid-tags`, section `rfid`: add the CMX notifications for tags (**Battery Life**: Low, Medium, Normal; **Emergency**: Panic Button, Detached, Tampering; **Area Change**; **In/Out**, with an In and an Out condition on the same hierarchy). Two questions use them (`dd-notification-for-need`, `in-rule-without-out`); `addresses-unknown-to-the-app` uses the **MAC Hashing** option of the same window, enabled by default. Source: https://www.cisco.com/c/en/us/td/docs/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/managing_cisco_cmx_configuration.html
- Chapter 42, section `track-settings`, line "**SSID filtering** | Ignores the clients of a given SSID": add that on CMX a cleanup job removes the blocked SSIDs at midnight, unless the feature flag `location.filteredssidscleanupatmidnight` is false. Source: https://www.cisco.com/c/en/us/td/docs/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/managing_cisco_cmx_system_settings.html
- Chapter 42, section `time`, sentence "**CMX** keeps a probing client for **10 minutes** by default.": add that the controller stops after five minutes without probes. Source: https://www.cisco.com/c/en/us/td/docs/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/the_cisco_cmx_detect_and_locate_service.html
- Chapter 42, section `rfid`: add `show wireless rfid client`, the summary of the tags that are also clients (NMSP chapter of the 17.18 guide). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_ewlc_nmsp.html
- Chapter 42: sticky clients in Detect and Locate (off by default, **Preferences**) are missing. Source: https://www.cisco.com/c/en/us/td/docs/wireless/spaces/detect-and-locate/b-cisco-cle/dashboard-article.html
- Chapter `43-tracking-interferers-rogues`, section `read-interferers`, sentence "An interferer whose duty cycle is below the cutoff isn't tracked.": add the name of the category, **Not Tracked**. Source: the CMX system settings page above.
- Chapter 43, section `without-map`: add `show wireless wps rogue ap clients <mac>`, the list of the clients of one rogue. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_manage_rogue.html

## Access and rules

- **Rule slip, once**: the fetch of `m-product-overview.html` (www.cisco.com) went in the same message as a WebSearch. Every other www.cisco.com fetch was alone. No `curl`.
- One guessed CMX address answered 404; the right page was found by search. The 17.8 page on persistent device avoidance opened a list of guides without the content: not used. No page refused access.
- No page instruction addressed to an AI was seen in the extracts. No git, no sub-agent, no page saved.
