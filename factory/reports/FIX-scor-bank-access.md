# FIX-scor-bank-access — correction pass, SCOR question bank, domain `access` (2026-12-15)

Scope: `content/scor/questions/access/` (165 files: scor-6a, scor-6b, scor-6c). Ids, objectives, types, difficulty and `status: draft` are unchanged. No files were created or deleted. Checks: `npm run -s content:validate -- --cert scor` gives 1102 files, 0 problem(s), 0 warning(s), and the `--prefix scor-6` run gives 165 files, 0/0. `CERT=scor npx tsx factory/validate.ts --prefix scor-6` gives 0 problem(s).

Fetching: www.cisco.com answers 403 to curl, so every Cisco page was read with WebFetch. duo.com, help.splunk.com, docs.xdr.security.cisco.com, attack.mitre.org and rfc-editor.org were read with curl. blog.talosintelligence.com answers 403 (Cloudflare).

## Changed files

- `scor-6a-authz-order-posture.yaml`: the exhibit and correct option now use `Session:PostureStatus EQUALS Compliant / NonCompliant / Unknown` instead of the Compliant_Devices, Non_Compliant_Devices and Compliance_Unknown_Devices smart conditions. The ISE 3.4 definition of Non_Compliant_Devices is logged as contradictory. https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_compliance.html
- `scor-6a-default-posture-status.yaml`: same change in the stem and explanation (Session:PostureStatus instead of the smart conditions). Same source.
- `scor-6a-comp-posture-not-profiling.yaml`: same change in the explanation. Same source.
- `scor-6a-mdm-server-name.yaml`: same change in option d and its explanation. Same source.
- `scor-6a-mdm-polling-interval.yaml`: the correct option no longer contains the default value ("240 minutes by default"), because MDM polling units are logged as contradictory. The explanation keeps the documented 240 minutes. https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_secure_wired_access.html
- `scor-6b-coa-mdm-polling.yaml`: rewritten. It was a near-duplicate of scor-6a-mdm-polling-interval (same decision: shorten the MDM polling interval, same answer) and its correct option relied on the "every four hours" default. It now tests a polling interval of 0, which disables MDM polling, so no CoA is sent. The documented five-minute availability check is a distractor. Source: Secure Access page above ("If you set the polling interval to 0, Cisco ISE disables polling with the MDM server"; "checks the MDM server every five minutes to make sure that it is available").
- `scor-6a-port-control-default.yaml`: the stem now says that SW1 is a Catalyst 9300 with SISF-based device tracking enabled. The explanation adds that the 17.15 guide requires SISF for 802.1X and that it is disabled by default. This rules out a second cause for "no request reaches ISE". https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html
- Reference titles completed to the full page title (WebFetch shows the trailing " - Cisco"; MITRE pages end with " | MITRE ATT&CK®"). Changes: 17.16 "Configuring RADIUS" and "Change of Authorization Support", and ISE 3.4 "Asset Visibility", "Maintain and Monitor", "Secure Access" and "Threat Containment" now end with " - Cisco"; every attack.mitre.org title gains " | MITRE ATT&CK®". Files (41): all 21 `scor-6b-coa-*` and all 20 `scor-6b-exf-*`.

## Review / FIX notes checked with no change needed

- **Duo Trust Monitor.** It appears only in scor-6c-duo-cii-trust-monitor, as removed (July 2026; API end of support 2027-01-31, confirmed on duo.com/docs/trust-monitor). Cisco Identity Intelligence is the answer. The CII trust levels and the Grant write resource setting were checked on duo.com/docs/identity-security.
- **ISE default Dot1X rule.** The 3.4 Segmentation table gives MAB and Default as the questions state: MAB → push to authorization; Default → All_User_ID_Stores; no conditions can be added to Default. For the Dot1X rule it gives "reject" if the user is not found. scor-6a-default-authc-rules uses only that column, never the unclear Dot1X identity source.
- **Multi-auth.** The 17.15 guide says "multiple authenticated clients on the data VLAN and voice VLAN". scor-6a-host-mode-mda and scor-6a-host-modes-multi-data use only "several data clients authenticated separately", which both descriptions share.
- **802.1X and MAB retransmission timers.** No question uses a timer value. The 60 s quiet period cited in scor-6a-eapol-no-mab is in the defaults table.
- **EAPOL history (no MAB after an EAPOL-capable client fails).** Confirmed in the 17.15 guide: "uses 802.1x authentication (not MAB)" when EAPOL is seen during the link's lifetime.
- **SNMP CoA vs RFC 5176.** scor-6b-coa-third-party-snmp asks only about profiler CoA. The ISE 3.4 Secure Access table lists the Alcatel 6850 (SNMP CoA) with Profiler with CoA = Yes.
- **RADIUS 1645 vs 1812.** The 17.16 RADIUS page gives both (1645/1646 in one step, 1812/1813 in another). Every exhibit sets the ports explicitly, and no answer depends on a switch default. ISE CoA ports 1700 (Cisco) and 3799 (others) were confirmed on the Threat Containment page.
- **SGT ranges.** Not used by any question.
- **Splunk ES 8 detections.** No answer depends on whether one detection can output both findings and intermediate findings.
- **Other facts rechecked.** The CoA page (ten-second bounce; rerun of the last method when reauthenticate-type is absent; all identifiers must match → Invalid Attribute Value), the RADIUS page (current authorization kept during reauthentication; Disconnect-NAK Session Context Not Found; CLI or SNMP to reenable a port; bounce-port ignore), IBNS 2.0 (`access-session closed`, open by default; control-direction default both; the agent-not-found example), open authentication precedence and violation modes, the ANC rules (Maintain and Monitor), web authentication types and sponsor groups (Guest), BYOD Lost/Stolen, iOS single SSID, NSA admin rights, posture (agentless limits and prerequisites, Default Posture Status, timers, reverse logic of the application condition, PRA, USB_Check Windows-only), and the MDM defaults and actions.

## Not confirmed / left as is

- **ISE 3.4 Asset Visibility, profiler sections.** WebFetch returns only the identity part of the page (217 kB), and curl gets 403. The profiler facts were left as the Q-scor-6a and 6b authors wrote them from the full page: global CoA types and the No CoA default, Reauth with multiple sessions, PoD for wireless, static-IP probes, certainty sum, device sensor accounting, DNS and HTTP probes, and the RADIUS probe with MnT REST.
- **Process Host Lookup caution** (scor-6a-phl-disabled, "Cisco warns that disabling it can make MAB fail"). This is not found in the parts of the Segmentation and Secure Access pages that could be read. The answer (enable Process Host Lookup for MAB) is consistent with the pages: the default allowed protocols enable it, and the NAD profile ties it to MAB.
- **MAC_in_SAN definition** (scor-6a-byod-mac-in-san). The BYOD page names the condition only in the Android 10 random-MAC note. It was left as is.
- **Context Visibility > Endpoints > Compliance** (scor-6a-app-inventory-view). The Compliance page sentence is cut by the quote limit after "in the Context Visibility". It was left as is.
- **Talos blog pages** (403) and the **Secure Network Analytics data sheet**, **What Is SIEM/XDR** and **tech note 113362** (not refetched). The titles and facts were left as the 6b authors read them.
- **help.splunk.com titles** keep the page heading without the " | Splunk Cloud Platform… (last updated …)" suffix, which changes with every page update. This is the same choice as the rest of the SCOR bank. RFC pages have no HTML title; "RFC NNNN: Title" is kept.
- **Possible overlaps kept.** These pairs test related but different decisions:
  - scor-6b-coa-dynamic-author-purpose (what the command does) and scor-6b-coa-switch-two-commands (minimal command set);
  - scor-6b-coa-anc-shutdown-restore and scor-6b-coa-anc-statements (one shared distractor);
  - scor-6b-coa-printer-vlan-bounce and the bounce item of scor-6b-coa-commands-match.
