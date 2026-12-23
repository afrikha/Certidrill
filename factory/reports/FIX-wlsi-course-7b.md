# FIX-wlsi-course-7b — correction pass, WLSI chapters 74 and 75 and their quizzes

Date: 2026-12-23. 4 files changed (2 chapters, 2 quizzes), none created or deleted. Ids, objectives, types, difficulty, section markers and `status: draft` are unchanged. No bank question changed: none became wrong.

Checks: `check-cert.ts wlsi` → 0 problem. `check-quiz.ts wlsi` → 33 files, 0 problem, 0 warning. `content:validate -- --cert wlsi` → 0 problem, 0 warning. Words (`wc -w`): 74: 2,313; 75: 2,432. Both are above the 2,200 of the brief, because of the gaps that bank questions rely on.

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `ISE/` = `https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/`; `AS/` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/`.

## Changed files

- `chapters/74-client-troubleshooting-wlc.en.md`
  - **corrected**, DHCP exhibit of the section `capture`: the line `TX: DHCPv4 relay src_ip: …, dst_ip: …` isn't on the pages read. Note 221055 shows `RX` and `TX` lines with the same form (`DHCPv4 from interface capwap_… on vlan …`), then the Offer from a wired interface (`Tw0/0/0`). Exhibit and text follow this form. SD/221055-understand-cwa-flow-on-a-client.html
  - **corrected**: "Two lines of the client detail", while the exhibit shows three
  - added: exclusion enabled by default, 60 seconds, `no` form; wired devices win even against a DHCP address; IPv6 link-local address and shorter idle timeout. CG/m_ip_theft.html
  - added: with local authentication, empty access VLAN, VLAN name and cipher, CG/m-sniffer-cg.html; access points declared in the RADIUS server, no CoA, SD/213921-flexconnect-configuration-with-central-a.html
  - added: case-sensitive VLAN names, `Auth event no-response`, table of the normal delete reasons with the idle threshold. SD/213970-catalyst-9800-wireless-controllers-commo.html
- `chapters/75-client-troubleshooting-ise-catalyst-center.en.md`
  - **corrected**, section `nothing-in-the-log` and key point: the server used is now the first test, because TCP Dump runs on that node. This is also the order of question 7 of the quiz, which the old list contradicted
  - **corrected**: a packet with a wrong UDP checksum "can be" discarded (the guide says "may"; seen by QZ-wlsi-75 and FIX-wlsi-bank-monitoring, page not opened again). ISE/b_ISE_admin_troubleshooting.html
  - added: automatic rejection without a line in the logs, 5 failures, 5 minutes (5 to 180), **Release Rejected**. ISE/b_ISE_admin_segmentation.html
  - added: report **RADIUS Errors** (five days), trap on collection filters and inactive accounts. ISE/b_ISE_admin_maintain_monitor.html
  - added: field **Policy Server**, latency after the timeout. https://www.cisco.com/c/en/us/support/docs/security/identity-services-engine/214975-configure-eap-tls-authentication-with-is.html
  - added: 11036, ISE drops the request silently. https://www.cisco.com/c/en/us/support/docs/security-vpn/remote-authentication-dial-user-service-radius/118673-technote-radius-00.html
  - added: scores 0 and `--`, AS/b_cisco_catalyst_assurance_3_2_x_ug_chapter_0111/t_monitor_and_troubleshoot_the_health_of_all_client_devices.html; missing button, AS/b_cisco_catalyst_assurance_3_2_x_ug_chapter_0111/t_monitor_and_troubleshoot_the_health_of_a_client.html; anomaly capture by controller or by access point, export of 2,000 packets, OTA sniffer, AS/b_cisco_catalyst_assurance_3_2_x_ug_chapter_01110/g-how-to-configure-and-use-intelligent-capture.html
- `quizzes/74-client-troubleshooting-wlc.yaml`
  - question 8: exhibit rewritten with the documented form of the DHCP lines; the stem places the DHCP server behind the uplink; options c and e and the explanations no longer mention a relay or its addresses. Same answers (d, e). SD/221055-understand-cwa-flow-on-a-client.html
  - question 4: second reference, "The FlexConnect AP independently authenticates clients without forwarding authentication requests to a central controller". CG/m-sniffer-cg.html
  - full titles of the references to the 9800 guide, as in the bank
- `quizzes/75-client-troubleshooting-ise-catalyst-center.yaml`: question 2, the explanation no longer says that the MAC and IP addresses are the **only** other ways to find a client; full titles of the Assurance references. AS/b_cisco_catalyst_assurance_3_2_x_ug_chapter_0111/t_monitor_and_troubleshoot_the_health_of_a_client.html

## Settled, no change needed

- `EPM Vlan PLUG-IN Status: Activate Failure` (chapter 74): kept, as settled by the orchestrator.
- Quiz 74, question 10: who sends the RADIUS requests with local authentication is now confirmed by CG/m-sniffer-cg.html.
- Quiz 74, question 6: the ranking is a rule on the way the address was learned. The exhibit gives it, and says that both devices are wireless.
- Quiz 74, question 7: profile, AP join profile, start, `stop … all` confirmed. CG/m_ap_packet_capture.html
- Quiz 75, questions 5, 6, 9 and 10: limits, slots shared by live and scheduled sessions, five seconds: confirmed on the pages above.
- Live logs on the primary administration node only, bypass filter of 50 minutes (5 to 480): confirmed. ISE/b_ISE_admin_maintain_monitor.html

## Not confirmed / left as is

- Order of the tests when the live log is empty: a path taught by the chapter, not a Cisco procedure. The stem of question 7 gives the rules that make it unique.
- Ports 443 and 32626 of Intelligent Capture: 2.3.7 guide only (C-wlsi-8). The 3.3.x page refers to another article.
- "About 24 hours" for the live log: note 214975 only. The administrator guide ties the 24 hours to **Repeat Count**.
- Whether a rejected client appears as an Access-Reject on the controller: not on the page, so not in the chapter.
- The 5411 and 5440 failures have the same documented cause (timeout). Trust in the ISE certificate comes from the paragraph of the note on the capture.
- Sentences not reread today: roaming (primer), FlexConnect lines of the client detail (note 213945), tools of ISE, OTA change of the whole access point with disconnected clients (FIX-wlsi-bank-monitoring).

## Priority for the human review

1. Chapter 74, DHCP exhibit, and quiz 74, question 8 (rewritten exhibit).
2. Chapter 75, section `nothing-in-the-log` (new order, automatic rejection).

## Access and rules

- **Rule slip, once**: the fetch of note 118673 (www.cisco.com) went in the same message as a local shell command. Every other www.cisco.com fetch was alone. No `curl`.
- WebFetch returns extracts, not full pages. No refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved.
