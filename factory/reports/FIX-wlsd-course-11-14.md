# FIX-wlsd-course-11-14 — correction pass, chapters 00, 11, 12, 13, 14 and their quizzes (2026-12-23)

Checks at the end: `factory/check-cert.ts wlsd` 0 problem; `factory/check-quiz.ts wlsd` 0 problem, 0 warning; `content:validate -- --cert wlsd` 0 problem, 0 warning. Every chapter is under 2,200 words. Ids, objectives, types, difficulty, section markers and `status: draft` unchanged. No bank question changed: no correction makes one wrong.

Short names: **LPN** https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html ; **BP** https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html ; **WPA3** https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/WPA3_Encryption_and_Configuration_Guide ; **AFC** https://documentation.meraki.com/Wireless/Design_and_Configure/Deployment_Guides/Automatic_Frequency_Coordination ; **CW9174** https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/cw9174-dg.html ; **HD** https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments

## Changed files

- `course/chapters/11-requirements-density-security.en.md`
  - Corrected: Wi-Fi 7 requirements (SAE-EXT-KEY and GCMP-256 tied to WPA3-Personal; "without multi-link operation" replaced by "not with all the functions of Wi-Fi 7", because the Meraki page says that many clients use MLO with CCMP-128). BP; WPA3
  - Corrected: "OWE if every visitor device must support it" → "supports it".
  - Added: identity PSK (key and VLAN per device or group, MAC address, random addresses). https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/216130-configure-catalyst-9800-wlc-ipsk-with-ci.html
  - Added: 192-bit mode needs EAP-TLS (WPA3); peer-to-peer blocking off where phones talk directly (BP); DHCP pool of at least three times the expected clients (LPN); RADIUS server behind a WAN link.
  - Cut to make room: sentence on the site visit, repeated comments of the two calculations, end of an exam trap.
- `course/chapters/12-applications-deployment-types.en.md`
  - Added: two access points at -67 dBm for voice. https://www.cisco.com/c/en/us/support/docs/wireless/5500-series-wireless-controllers/116057-site-survey-guidelines-wlan-00.html
  - Added: AFC grant refreshed every 24 hours. AFC
  - Corrected: data column, -67 dBm is an example of a coverage test in the 9800 guide, not a target (BP); outdoor standard power applies to access points (https://www.cisco.com/c/en/us/products/collateral/networking/wireless/access-points/automated-frequency-coordination-faq.html); streaming loss "5 % at most", and no "from one end to the other", which the page doesn't say (https://www.cisco.com/c/en/us/support/docs/quality-of-service-qos/qos-video/212134-Video-Quality-of-Service-QOS-Tutorial.html).
- `course/chapters/13-access-points-antennas-for-a-place.en.md`
  - Corrected: `by-height`, Meraki's table kept with its source (HD), then Cisco's stricter limit: no omnidirectional antenna above 6 m, except high-gain outdoor units (LPN). Key point adapted.
  - Corrected: 10 to 15 feet is the distance to the users, in the CW9174 guide; patch gain "about 6 dBi". CW9174
  - Corrected: older dual-band antennas, one rule per model (CW9163E no; CW9174E some, 6 GHz radio off). https://documentation.meraki.com/Wireless/Operate_and_Maintain/FAQs/Frequently_Asked_Questions_regarding_Cisco_Meraki_Antennas
  - Corrected: 12 to 15 m between access points is Meraki's own figure, not a result of the surface. https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Meraki_Wireless_for_Enterprise_Best_Practices/Meraki_Wireless_for_Enterprise_Best_Practices_-_RF_Design
- `course/chapters/14-materials-attenuation.en.md`: distance for measuring a wall, "several meters", with both sources (Hamina 3 to 5 m, Ekahau at least 5 m); key point adapted. https://docs.hamina.com/hamina/simulation/walls
- `quizzes/12-applications-deployment-types.yaml`, question 06: the rule "outside the United States and Canada, 6 GHz is used indoors only" is now in the stem, because the page calls it temporary. Same key. BP
- `quizzes/13-access-points-antennas-for-a-place.yaml`, question 10: explanation of option b rests on AFC only, a fact of the stem; the unread statement on Germany is removed. Same key. CW9174

Not changed: chapter 00 (nothing flagged; compared with R-cisco-35), quizzes 11 and 14 (read in full, no question to correct). Cross-references from and to these chapters checked against the section titles of the target chapters (sections of 26 and 27 read): no wrong number found.

## Confirmed, kept

- Take rates, 200 and 400 clients per radio, "well below 50 %", 20 MHz, crowd and empty venue: LPN. One to three SSIDs per band, one in high density: BP.
- 3, 10 and 12 dB, 5 and 6 GHz similar, permanently attached antenna: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html
- 5 dB for head and body, 9 dB with the hand: old Cisco guide, seen in search results today. https://www.cisco.com/en/US/docs/solutions/Enterprise/Mobility/emob30dg/Voice.html
- Voice values: text of the Wireless Phone 9821 guide already extracted by an earlier task.

## Not confirmed / left as is

- Ekahau's examples (12 dB, 16 dB, 3 to 7 access points) and its 5 m: not reread, taken from C-wlsd-2.
- Ceiling model turned by 90 degrees on a wall, flat beam of a high-gain omnidirectional antenna (chapter 13, quiz 13-06): geometry. Meraki only says that omnidirectional models on a wall need care (HD).
- RADIUS behind a WAN link (chapter 11, quiz 11-08): follows from where each method finds its key or account; no page describes this outage.
- Power limits of the European Union (23 and 14 dBm): from WLCOR chapter 21, not reread. Very low power outdoors isn't discussed.
- Above 6 m, "plan a directional antenna": Meraki's table still gives an omnidirectional antenna up to 8 m. No question between 6 and 8 m.

## For the other correction agents

- Chapter 26, `data-design`, SNR of 25 dB: the site survey section of BP says "High-quality RF links have good signal-to-noise ratios (SNRs) of 25 or better", about a client test. It can replace the mesh source.

## Priority for the human review

- Quiz 12-06 and chapter 12 `six-ghz-constraint`: the rule on 6 GHz outdoors can change.
- Chapter 11, Wi-Fi 7 security: the pages differ for WPA3-Enterprise and are changing.

## Access and rules

Every www.cisco.com WebFetch was alone in its message; no curl on that site. Pages read as extracts: check the wording before quoting. Meraki and Hamina read with curl in the private scratch folder; no refusal. No git command, no sub-agent.
