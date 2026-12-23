# C-wlsi-8 — COURSE, WLSI (300-120 v1.2), English only (2026-12-23)

Files in `content/wlsi/course/chapters/` (`wc -w`): `73-rf-interferers.en.md` (7.3.1, 7.3.2; 2,158), `74-client-troubleshooting-wlc.en.md` (7.4.1; 2,054), `75-client-troubleshooting-ise-catalyst-center.en.md` (7.4.2, 7.4.3; 2,160), `81-device-access-radius-tacacs.en.md` (8.1.1; about 1,920). 73 and 75 are slightly above the 2,150 target: cut before adding.

Checks: `check-cert.ts wlsi` with the four ids: 0 problem in these chapters. `content:validate --cert wlsi --course --chapters …`: 0 problem.

## Rule slips

**Twice**, a www.cisco.com WebFetch was not alone in its message: the Assurance 3.3.x page on the network health score went out with a local shell command, and note 220852 with a web search. Every other one was alone. No `curl` on that site, no refusal by any site, no git, no sub-agent, no page saved in the repository. No page read addressed an instruction to an AI.

## Sources (read 2026-12-23)

WebFetch returns extracts and paraphrases: check the wording before quoting. `CG/`, `SD/`, `CA/` as in R-cisco-29; `9800/` = `SD/catalyst-9800-series-wireless-controllers/`; `AS/` = `CA/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/`; `ISE/` = `https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/`.

- **73**: `CG/m-clean-air.html`, `CG/m_si_vewlc.html`, `CG/m_persistent_device_avoidance.html`, `CG/m_spectrum_analysis.html`; `TD/wireless/controller/9800/technical-reference/c9800-best-practices.html` (characters 100,000 to 300,000); `AS/b_cisco_catalyst_assurance_3_2_x_ug_chapter_0110/c_understand_network_health_score_and_kpi_metrics.html` and `…/t_monitor_and_troubleshoot_the_health_of_a_device.html`; `AS/b_cisco_catalyst_assurance_3_2_x_ug_chapter_01110/g-how-to-configure-and-use-intelligent-capture.html` (both parts); interferers on the floor map: `CA/catalyst-center/3-1-x/user_guide/b_cisco_catalyst_center_user_guide_3_1_x/m_work-with-wireless-2d-and-3d-maps.html`, second part.
- **74**: `9800/218395-…`, `9800/213970-…`, `9800/213949-…`, `9800/221055-understand-cwa-flow-on-a-client.html`, `9800/213919-…`, `SD/catalyst-9800-80-wireless-controller/221973-…`; `CG/m_ap_packet_capture.html`, `CG/m_ip_theft.html`; roaming primer `PC/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html`.
- **75**: `ISE/b_ISE_admin_troubleshooting.html`, `ISE/b_ISE_admin_maintain_monitor.html`; `https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/214975-configure-eap-tls-authentication-with-is.html` (5400, 5411, 5440, 12514), `…/224925-configure-radius-based-administrator.html` (5405, 11007), `https://www.cisco.com/c/en/us/support/docs/security-vpn/remote-authentication-dial-user-service-radius/118673-technote-radius-00.html` (11036); `9800/220852-…`; `AS/b_cisco_catalyst_assurance_3_2_x_ug_chapter_0111/t_monitor_and_troubleshoot_the_health_of_a_client.html` and `…/t_monitor_and_troubleshoot_the_health_of_all_client_devices.html`; Intelligent Capture as in 73, and the 2.3.7 guide for the ports 443 and 32626.
- **81**: `9800/214490-…`, `9800/215552-9800-wlc-lobby-ambassador-with-radius-an.html`; `https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-authorizatn-0.html`; best practices guide; RADIUS/TACACS+ comparison and accounting syntax: SISE chapter 71 and its sources, not reread.

**Seen only in search extracts, page not opened:**
- columns of `show ap dot11 5ghz cleanair air-quality worst` (9800 command reference, an old example);
- ISE rejecting for a period the clients that fail repeatedly (ISE 3.1 guide). No default found: the chapter gives none;
- NETCONF always uses the default method lists (WLCOR chapter 33 says it too);
- roaming across policy profiles: default behavior, no support with FlexConnect (17.3 guide, best practices). The spelling of the command varies between pages, so the chapter doesn't give it.

**Exhibits.** Field names and messages come from these pages; addresses, names, counters and values are mine, and exhibits are shortened. The two-exchange block of chapter 81 is a summary, not the output of `debug tacacs`. In chapter 74, the lines of the VLAN failure are assembled from notes 221055 and 213970. The table form of the ISE live log in chapter 75 is a simplification.

## Doubts (no question may depend on these)

1. **Interferers on the Catalyst Center map** (narrows the doubt of A-wlsi): the switch, **Show Zone of Impact** (off by default) and the need for CMX or Cisco Spaces are in the **3.1.x** user guide. The 3.3.x map chapter wasn't found. The same page says that Catalyst Center can "disable the interference source": unclear, not taught.
2. **ED-RRM and persistent device avoidance on 5 GHz**: the CLI examples of the guide show `24ghz` only; the web interface has both bands. The chapter uses `5ghz` for ED-RRM. Ask with 2.4 GHz, or in prose.
3. **Default of persistent device avoidance** and of the CleanAir types and alarms: not stated on the pages read.
4. **ED-RRM thresholds** 35, 50, 60: stated for the web interface. A question gives the table.
5. **SI and Wi-Fi**: the SI chapter names Wi-Fi in its overview, but its restrictions list three types only. The chapter keeps the three.
6. **"Good" air quality**: above 85 on the controller; 60 % (2.4 GHz) or 75 % (5 and 6 GHz) in the Catalyst Center score. Always name the product.
7. **SNR threshold in Catalyst Center**: 10 dB in a chart, 9 dB in a filter of the same page. Not in the chapter.
8. **2.4 GHz in spectrum analysis**: the page offers the band in the selector and also says that its data isn't displayed. Not in the chapter. Supported access points: the table was unreadable; name no model.
9. **AP packet capture profile**: the 17.18 extract gives no FTP or classifier command. The chapter says only that the file goes to an FTP server.
10. **VLAN refused by the controller**: this reading of note 213970 gives `EPM Vlan PLUG-IN Status: Activate Failure`; WLCOR chapter 64 has `Conflict`. Don't test the word; `reason: VLAN failure` is the safe evidence.
11. **Exclusion Reason wording**: only "IP address theft" was seen in an output. The other reasons are described in words.
12. **ISE live log history**: "24 hours and 100 records" in note 214975; the admin guide doesn't say it this way. No question on 100.
13. **ISE codes** 22056, 24408, 12321, 15039: no usable page opened. Not taught.
14. **`user-type=lobby-admin` over RADIUS**: the attribute is seen in the debug output of note 215552, not its exact string in the ISE profile. The chapter gives the TACACS+ form only. The `aaa remote username` step depends on the release: not taught.
15. **Wrong TACACS+ secret**: no page read says whether the controller then uses the local fallback. No question on it.
16. **A rescue account without a fallback in the command list** and **local accounts first**: consequences of the documented rule on method lists, not sentences of a page.
17. **SAE failures in FlexConnect**, visible on the controller through a recent feature (17.18.2, IP theft chapter): out of scope, not taught.

## Chapter to complete / correct

- WLCOR `64-connection-failures`, sentence "`EPM Vlan PLUG-IN Status: Conflict` | The VLAN from RADIUS doesn't exist on the controller": note 213970 read today gives `Activate Failure` for this case. Reread https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213970-catalyst-9800-wireless-controllers-commo.html before changing anything.
- None known in 73, 74, 75 and 81.
