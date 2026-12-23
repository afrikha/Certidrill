# C-wlcor-8 — COURSE, WLCOR (350-101 v1.0), English only (2026-12-23)

Files written in `content/wlcor/course/chapters/`: `62-client-monitoring.en.md` (6.2.1), `63-troubleshooting-method.en.md` (6.3.1), `64-connection-failures.en.md` (6.3.1), `65-platform-integrations.en.md` (6.4.1). `wc -w`: 2,070, 2,014, 2,154, 1,953. `npx tsx factory/check-cert.ts wlcor 62-client-monitoring 63-troubleshooting-method 64-connection-failures 65-platform-integrations`: 0 problem; `content:validate --course --chapters …`: 0 problem.

## Rule slip

**Once**, a www.cisco.com WebFetch (17.18 guide, AP packet capture) went out in the same message as a local shell command. Every other www.cisco.com WebFetch was alone. No `curl` on that site, no refusal by any site, no git, no sub-agent, no page saved in the repository. No page read addressed an instruction to an AI.

## Sources (read 2026-12-23)

WebFetch returns extracts, not full pages: check a quote before copying it. Meraki pages were read with `curl`, some in part. Prefixes: `CG/`, `SD/`, `CA/`, `TR/`, `MW/` as in R-cisco-28.

- 17.18 guide: `CG/m_debug_ra_ewlc.html`, `CG/m_embedded_packet_capture.html`, `CG/m_ap_packet_capture.html`, `CG/m_ewlc_networking_monitoring.html`, `CG/m_cmx_cloud.html`.
- Tech notes, `SD/catalyst-9800-series-wireless-controllers/`: 213949 (traces, captures), 218395 (client flow, commands), 213970 (log lines, delete reasons), 213920 and 220852 (CWA), 221055 (state transitions), 215661 (profiling), 213919 (802.1X). DHCP: `SD/catalyst-9800-80-wireless-controller/221973-troubleshoot-dhcp-client-connectivity-is.html`.
- `TR/c9800-best-practices.html` (three parts out of four): exclusion, IP-Learn timeout, DHCP required, dead criteria, syslog of access points.
- Fields of `show wireless client … detail`: configuration model, "Validating the configuration" (an old release).
- Catalyst Center: Assurance 3.3.x (health score, telemetry settings, ISE), Assurance 2.3.7 (client health, Intelligent Capture), ISE integration in the 3.1.x installation guide, inventory chapter of the 2.3.7 user guide (Meraki dashboard), note 217044 (no Assurance data from a 9800), note 225713 (`show telemetry connection all`).
- Spaces: configuration guide `m_wlc-config.html` (first 100,000 characters) and `m-locations-and-maps.html`; Connector 3 release notes.
- documentation.meraki.com: Troubleshoot Wireless Client Connections, Meraki Health (overview, client details), Network Service Health, Client360, event log and common messages, alerts, syslog/SNMP/API reporting, packet capture (two pages), DHCP and DNS issues, Cloud Monitoring (home, requirements, connection, provisioned configuration, operation), Global Overview, Catalyst Center controllers, CWA with ISE, CoA, Adaptive Policy and ISE, Seamless integration with Spaces.

From search extracts only, page not opened: the header line and columns of `show wireless client summary` (17.14 and 17.15 guides), the state **Active** of a healthy telemetry connection, `exclusionlist timeout` (command reference), and the file of a radioactive trace being written at the end. `logging host` and `ntp server` are common IOS XE knowledge, no page opened.

Exhibits: field names and log messages come from these pages; MAC addresses, IP addresses, VLANs, levels and counters are mine. Exhibits are shortened, and the text says so for the client list and the trace.

## Doubts (no question may depend on these)

1. **SNR threshold.** Catalyst Center: 9 dB in the score, 10 dB in a dashlet of the 2.3.7 guide. Dashboard: "good" from 16 dB on the client page, below 27 dB "impacted" on the wireless overview, below 20 dB flagged in Client360. The chapter gives only the RSSI threshold (−72 dBm). A question gives the score table and values far from the limits.
2. **Limits of dashboard captures**: 60 seconds or 5,000 frames on one page, 100,000 packets on another. Not in the chapter.
3. **Cloud CLI**: "fully interactive" on one page, "read-only … show commands" on another. Not in the chapter.
4. **IP Learn, 120 seconds**: the value is stated as fixed; no page read says word for word what happens at the end. Don't ask for the delete reason.
5. **Client state names**: Authenticating, Mobility, IP Learn, Webauth Pending, Run and Delete-in-Progress come from the counters of `show wireless stats client detail` (note 218395). I use the same words in the State column of the client list; the pages read show only `Run` there. Give the state in the stem, don't test the spelling.
6. **Redirect ACL and DNS**: the extract of note 220852 says that the redirect ACL "must permit DNS"; note 213920 shows DNS in `deny` lines. The meaning is the same (DNS must pass), the keyword isn't. Follow 213920 and chapter 56.
7. **EPC buffer**: 100 MB in the web interface note, up to 500 MB from 17.12.1 in the guide. No question on a size. The guide also prints the start and stop commands with `no` in front, which looks like an error; the tech notes don't.
8. **Trace on failure** is still used in note 218395, but note 213949 removed it "due to deprecation". Not taught.
9. **VLAN 1 in a policy profile** (management VLAN in local mode, native VLAN in FlexConnect): from note 221973, extract only.
10. **Sessions during an ISE outage** ("already open sessions continue until they must authenticate again"): reasoning, not a sentence of a page. Same for the table of what stops in chapter 65, apart from the lines on Assurance and Cloud Monitoring.
11. **Bridge-mode capture table** in chapter 63: only the line "Discover on both sides, no Offer" is a Meraki sentence. The other lines are logic.
12. **ISE toward Catalyst Center**: the page speaks of the user name and operating system of **wired** clients. No page read says it for wireless clients.
13. **Default exclusion time**: 60 seconds on the controller, 180 seconds in Catalyst Center (chapter 48). Name the platform.
14. **Releases** (Cloud Monitoring, ISE 3.2 patch 1, connector) must never decide a question.

## Chapter to complete / correct

None known in chapters 62 to 65.
