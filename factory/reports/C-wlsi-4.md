# C-wlsi-4 — course chapters 41, 42, 43 and 51 (300-120 WLSI v1.2), English only

Date: 2026-12-23. Files in `content/wlsi/course/chapters/`:

| Chapter | Objectives |
|---|---|
| `41-cmx-spaces-deployment.en.md` | 4.1.1, 4.1.2 |
| `42-tracking-clients-rfid-tags.en.md` | 4.2.1, 4.2.2, 4.2.5 |
| `43-tracking-interferers-rogues.en.md` | 4.2.3, 4.2.4 |
| `51-detect-locate-analytics.en.md` | 5.1.1, 5.1.2 |

Words (`wc -w`): 41: 2157, 42: 2100, 43: 2164, 51: 2006. Limit 2,200; 41 and 43 have little room for a correction pass.

Checks: `check-cert.ts wlsi` with the four ids → referential OK, 0 problem. `content:validate --course --chapters` → 0 problem.

## Sources read (2026-12-23)

www.cisco.com was read with WebFetch, which returns extracts and summaries, not the raw page: check the wording before quoting. `CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `CMX/` = `https://www.cisco.com/c/en/us/td/docs/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/`; `SPC/` = `https://www.cisco.com/c/en/us/td/docs/wireless/spaces/config-guide/ciscospaces-configuration-guide/`; `DL/` = `https://www.cisco.com/c/en/us/td/docs/wireless/spaces/detect-and-locate/b-cisco-cle/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`.

- Controller: `CG/m_ewlc_nmsp.html`, `CG/m_cmx_cloud.html`, `CG/m-clean-air.html`, `CG/m_manage_rogue.html`; notes `SD/214729-configuring-and-troubleshooting-cmx-conn.html` (written for 16.12 and CMX 10.6), `SD/221688-identify-and-locate-a-rogue-ap-client-on.html`.
- CMX 11.1.1: `cmx_getting_started11-1-1.html`, `the_cisco_cmx_detect_and_locate_service.html`, `the_cisco_cmx_analytics_service.html`, `managing_cisco_cmx_system_settings.html`, `appendix-1.html` (maps), `appendix-2.html` (map import again), `appendix-4.html` (ports).
- Cisco Spaces: `SPC/m_wlc-config.html` and `SPC/wireless-controller.html` (first 100,000 characters of each), `SPC/m_wireless.html`, `SPC/m-locations-and-maps.html`, `SPC/m-defining-the-location-hierarchy.html`, `SPC/m-location-analytics-app.html`, `SPC/m-cisco-spaces_apps.html`; `DL/` product overview, setup, data source, map, device tracking (two pages), filters, global search, client history, deployment information, FAQ; connector: `https://www.cisco.com/c/en/us/td/docs/wireless/spaces/connector/config/b_connector_30/m_ewlc_9800.html`.

Seen only in a search result, not opened: `wireless rfid timeout <value>` without a second keyword (9800 command reference, range 60 to 7,200 s). Chapter 42 uses this form, but not the range.

## Doubts (question writers: no question may rest on these)

1. **NMSP by default.** The same 17.18 chapter says "disabled by default" and "enabled by default". Chapter 41 shows `nmsp enable` and names no default.
2. **Detect and Locate with Direct Connect.** The table says "Limited Support (Associated Clients only)", the text of the same page says that the app is supported only by the connector. Safe: "for Detect and Locate, use the connector".
3. **Feature table of the connection methods.** Its columns were badly aligned in the extract. Chapter 41 uses only the connector, Direct Connect and tethering columns for Hyperlocation, FastLocate and Detect and Locate. Reread it before a question on another row.
4. **Port between the controller and the connector.** The pages opened name SSH (22) for the connectivity test. A search result gives 830 for NETCONF. No opened page gives 16113 for the connector: 16113 is documented for **CMX** only.
5. **Syntax of `nmsp notification interval` and `location notify-threshold`.** The guide's syntax and examples don't agree. Chapter 41 describes both in prose and shows only the `show` output.
6. **Attribute list name pushed by CMX.** The note writes `cmx<mac>` in one line and `cmx_<mac>` in another. Chapter 41 uses `cmx_<mac>`. No question on the name.
7. **Clock and CMX.** The note asks for the same NTP server and a CMX restart after synchronization, without describing the symptom of a wrong clock. The chapter lists it among likely causes: no question on it as the only cause.
8. **CMX severity cutoff.** The page explains it with a percentage of time ("must be seen 10% of the time"), which describes a duty cycle. No question on its default value. No default is given for the duty cycle cutoff.
9. **CMX tracking boxes.** The page doesn't say which types are tracked by default, nor that a box changes the NMSP subscription. Chapter 43 gives them as two separate checks.
10. **Spectrum line without a subservice** in the sample of `show nmsp subscription summary`: meaning not documented, so not shown and not to be used.
11. **CMX RFID timeout** (default 300 s, "below 600" recommended): what CMX does with the tag at the end isn't described. The case of chapter 42 uses the 10-minute eviction of Cisco Spaces, which is documented.
12. **Probing clients on CMX.** 10 minutes by default. The setting that shortens it is in a file: no question on it.
13. **CleanAir by default**: the extract doesn't give the default state per band. **Rogue detection by default** in the AP join profile: same.
14. **Locally administered MAC filter** (Cisco Spaces): the page names the toggle, not its direction (keep or remove).
15. **Retention in Cisco Spaces**: the calendar covers 30 days, while the FAQ says that information is kept until the account is deleted. Say "30 days in the calendar".
16. **Subscriptions**: floor, zone, SSID filters and the Path report depend on it. Chapter 51 says so without naming a tier.
17. **Accuracy figures** of the CMX guide (5 to 7 m, 3 m with Hyperlocation, about 1 m elsewhere on the same site) don't agree with each other: left out, for chapter 52 to settle.
18. The passive tag in one line (no battery, special reader) is general knowledge: Cisco's page only says that active tags alone are supported.

## Exhibits

- `show nmsp status`, `show nmsp notification interval`, `show nmsp capability`, `show nmsp cloud-services summary`, `show wireless rfid summary` and `show wireless wps rogue ap summary` follow the layout of Cisco's pages, with some invented values. `Closet AP` is Cisco's own spelling.
- Chapter 42: the ages of the tags were changed to stay under the 90-second timeout configured just above.
- Chapter 51: recomputed. (12+25+40+90)/4 = 41.75; (167+610)/5 = 155.4; (200+220+180)/3 = 200; ranges 1, 1, 2, 1, 1 = 6 devices.
- The numbers 20 and 13 in the case of chapter 41 are those of the sample in Cisco's Deployment Information page.

## Access and rules

- **Rule slip, once**: two www.cisco.com WebFetches (`DL/m-product-overview.html` and `DL/a-details-history.html`) went in the same message. Every other one was alone. No `curl` on that site.
- No page refused access. No page instruction addressed to an AI was seen in the extracts.
- No git, no sub-agent, no page saved in the repository. `course.yaml` not edited.
