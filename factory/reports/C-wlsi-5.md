# C-wlsi-5 — course WLSI, chapters 52 to 55 (English only, 2026-12-23)

## Result

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| `52-location-accuracy` | 5.3.1 | 2,168 |
| `53-presence-portals-guest-services` | 5.1.3, 5.1.4, 5.2.1 | 2,089 |
| `54-connectors-high-availability` | 5.1.5, 5.4.1 | 2,025 |
| `55-awips` | 5.5.1 | about 2,085 |

`npx tsx factory/check-cert.ts wlsi` with the four ids: 0 problem. `course.yaml` not edited.

## Pages read

All read with WebFetch, which returns extracts: check the wording before quoting. `TD/` = `https://www.cisco.com/c/en/us/td/docs/`; `CG/` = `TD/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/`; `DL/` = `TD/wireless/spaces/detect-and-locate/b-cisco-cle/`; `SPC/` = `TD/wireless/spaces/config-guide/ciscospaces-configuration-guide/`; `CN/` = `TD/wireless/spaces/connector/config/b_connector_30/`; `RQ/` = `TD/cloud-systems-management/network-automation-and-management/catalyst-center-rogue-management-application/3-3-x/quick-start-guide/rogue-management-qsg-3-3-x/`.

- **52**: `DL/m_fastlocate.html`, `DL/locationaccuracy.html`, `DL/device-tracking.html`; CMX 11.1.1 `TD/wireless/mse/11-1-1/cmx-config/b_cg_cmx11-1-1/the_cisco_cmx_detect_and_locate_service.html`; `CG/m_ewlc_nmsp.html`, `CG/m_fastlocate.html`, `CG/m_vewlc_hyperlocation_cg.html`; Catalyst Center 2.3.7 floor maps (`TD/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/m_work-with-wireless-2d-and-3d-maps.html`, first 100,000 of 173,087 characters); `SD/wireless/spaces/225868-understand-best-practices-ap-auto.html`; `SD/wireless/mobility-services-engine/107571-mse-cams-guide.html` (2014, principles only, first half).
- **53**: `SPC/m_captive-portals.html` (first 200,000 of 223,633 characters), `SPC/m_wlc-config.html` (from character 60,000), `SPC/m_proximity-engine.html`, `SPC/m_rightnow.html`, `SPC/m-cisco-spaces_apps.html`; `SD/wireless/dna-spaces/215423-dna-spaces-captive-portal-with-9800-cont.html`; `CG/m_dns_based_acls.html`; CMX 10.6 Presence Analytics (history only).
- **54**: `CN/m-vip-paired.html`, `CN/m_ewlc_9800.html`, `CN/m_dnaspacesconnector_30.html`, `CN/m-troubleshooting.html`, `CN/m_location-services.html`, `CN/m_open-ports.html`; `TD/wireless/cisco-dna-spaces/connector/connector3/b_connector_cli30/high-availability-commands.html`; CMX 11.1.1 `managing_cisco_cmx_system_settings.html`; CMX 11.1.0 command reference, `cmxcli1051_chapter_011.html`; `SD/availability/high-availability/213664-configure-cmx-high-availability.html`; RFC 9568 (VRRP).
- **55**: `CG/m_awips.html`; `RQ/cisco_security_management_app_dnac/c_overview_awips.html` and `t_basic_setup_workflow_security.html`; `RQ/build_and_deploy_workflows/c_about_awiips_profiles.html`, `t_create_an_awips_profile.html`, `t_enable_or_disable_awips.html`; `RQ/monitor_the_security_app_dashboard/t_monitor_security_dashboard.html`, `t_download_forensic_capture_threat_360_view-.html`.

## Doubts (no question may depend on them)

**52**
- A-wlsi said that no accuracy figure was found. Two Cisco pages now give one: "a good location accuracy test result for an RSSI deployment is 10 meters" (Spaces FastLocate page, CMX 11.1.1). The pipeline note still lists accuracy figures as unsettled: until the orchestrator changes it, ask about the method, not the number.
- FastLocate figure: the Spaces page says both that it doesn't improve the 10-meter result and that frequent updates bring it below 10 meters. The search extract of the CMX 10.4 guide says 4 to 5 meters. Not in the chapter; no question on a FastLocate figure.
- `nmsp notification interval rssi clients`: the extract of the 17.18 chapter shows the syntax with a second keyword `interval`, and its examples without it. The chapter follows the examples.
- Defaults of the Hyperlocation thresholds aren't given. Distances of 12 to 20 m between access points, mounting heights and -75 dBm come from the 2014 guide: not in the chapter.
- "At least three access points, four or more is better" comes from the 2014 guide. Perimeter, staggering and density are confirmed by the Catalyst Center 2.3.7 guide (the 3.3.x page wasn't read).
- Symptom to cause: exchanged access points, wrong scale and the straight-line mirror error are reasoning from "the engine uses the map", not a Cisco troubleshooting table. A stem must state the deciding fact.
- The three test points of the warehouse are invented; errors recomputed (5.7, 19.2 and 10.0 m).

**53**
- "Presence services" isn't defined by a current Cisco page. The contrast with X and Y is built from the old CMX Presence page (one or two access points are enough), Live Occupancy and Engagements.
- Live Occupancy: the page also gives RSSI thresholds for probing devices, and speaks of "connected" visitors. Whether a probing device counts isn't clear: no question on it.
- FlexConnect filter: the DNS ACL chapter and the support note use an enhanced list; the Cisco Spaces guide shows a normal `urlfilter list` attached to the flex profile. The chapter follows the 17.18 guide. The support note mentions a bug (CSCwi16553) that stops the enhanced list from reaching access points.
- HTTPS interception: the Cisco Spaces guide enables it, the support note advises against it. The chapter follows the note.
- "Twitter" is the word of the documentation. Social domains change: show them in an exhibit.
- That a request without the `redirect append` values can't be placed is a reading of their purpose, not a documented symptom.

**54**
- Both connectors `ACTIVE` when protocol 112 is blocked: this follows VRRP (RFC 9568) and the port requirement of the VIP page. No Cisco page describes the symptom.
- `instance_channel_status` is given by the command reference without a definition: don't tie it to TCP 443.
- Active-active in two subnets: the page gives no VLAN condition, and doesn't say that it is supported. The chapter says only that.
- FastLocate recovery time after an active-active failover: left out, as asked by A-wlsi.
- Firewall to the secondary CMX: the note says that NMSP goes to the physical address of the active server; the blocked rule is an example.
- The port table of the connector is an image and couldn't be read. 16113 comes from the 9800 guide.
- CMX durations (7 minutes, 1 hour for 5 GB) are averages from the guide: no question on the number.
- `ha show` is an example with changed addresses, two outputs side by side, `peer_instance_id` removed.

**55**
- Forensic capture and custom AP join profiles: one 3.3.x page says "not supported", another says that Catalyst Center handles only the default profile and that you enable custom profiles yourself, a third describes inheritance for some custom profiles. No question on a custom profile and forensic capture.
- Access point modes that detect: the 17.18 page doesn't say. No question on the mode.
- Default thresholds, ranges and time intervals aren't on the pages: only in the product.
- The university case (300 alarms at the start of lectures) is invented.
- Compatibility between Catalyst Center and IOS XE: the 3.3.x page still lists 2.3.7.x releases. No question on a pair.

## Access and rules

- **Rule slips, twice**: `CG/m_fastlocate.html` and the note 225868 were fetched in one message (two www.cisco.com fetches together), and the CMX 10.6 Presence page went in the same message as a local shell command. All other www.cisco.com fetches were alone. No `curl` on that site.
- One fetch (note 213664) was interrupted with no result and was repeated.
- No page refused access. No extract contained an instruction to an AI. community.cisco.com pages appeared in search results; not opened, not used.
- RFC 9568 was saved in the private scratch folder only. No git, no sub-agent.

## Chapter to complete / correct

- None known in chapters 41, 42, 43 and 51, which were read in part to avoid repetition.
