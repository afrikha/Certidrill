# FIX-wlsd-bank-survey-ab — correction pass, domain `survey`, batches 1a and 1b (2026-12-23)

80 questions reread (41 `wlsd-1a-`, 39 `wlsd-1b-`), calculations done again. 55 files changed: 9 in their content or an address (3 of them also in a title), 46 in a reference title only. Ids, objectives, types, difficulty and `status: draft` unchanged; no file created or deleted.

Checks: `factory/validate.ts --prefix wlsd-1a-` 41 files, 0 problem; `--prefix wlsd-1b-` 39 files, 0 problem; `content:validate -- --cert wlsd`: 0 problem, no warning on these 80 files (the 35 warnings of the certification are in batches 1c and 3b). Right answer longest: 4 of 30 `single` (1a), 5 of 28 (1b).

## Files changed in their content

- `wlsd-1b-terrace-copied-to-europe`: orchestrator note settled. The answer rested on a sentence that the page calls temporary ("today 6 GHz can only be used indoors, except in the US/Canada") and that ignores the very low power class. The rules of the new site and the power classes of the access points are now in the exhibit and the stem. Same key. https://www.cisco.com/c/en/us/products/collateral/networking/wireless/access-points/automated-frequency-coordination-faq.html ; https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlsd-1a-spain-external-antennas`: orchestrator note settled. The guide confirms the answer: 6 GHz "permitted only in Standard Power Mode in US (FCC) and Canada (ISED)", elsewhere "restricted only to dual band". The stem now names the guide. https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/cw9174-dg.html
- `wlsd-1b-wifi7-wlan-missing-settings`: two official pages differ for WPA3-Enterprise (GCMP-256 required in the Catalyst 9800 best practices; CCMP-128 with 802.1X-SHA256 used by Wi-Fi 7 clients in the Meraki guide). The WLAN is now WPA3-Personal with SAE-EXT-KEY on IOS XE 17.18, where both pages require GCMP-256 and beacon protection. Same key, second reference added. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html ; https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/WPA3_Encryption_and_Configuration_Guide
- `wlsd-1b-access-point-against-duct`: rewritten. It repeated the metal against the antenna of `1a-exhibition-hall-review` and of `2a-mnt-indoor-inspection`. It now deals with a metal obstacle in the path that is missing from the model. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html ; https://docs.hamina.com/hamina/simulation/attenuating-objects
- `wlsd-1b-both-directions-two-repairs`: the antenna gain repeated `1a-aisle-both-directions`. Option b is now half the distance (6 dB, given in the stem). Same key; uplink -63 or -66 dBm. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html
- `wlsd-1b-overflow-room-live-picture`: rate of the multicast stream (24 Mbps) and accepted loss added to the stem, so that it doesn't contradict `2d-vv-picture-for-four-viewers`, where the answer is unicast. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- `wlsd-1a-conference-address-pool`: explanation of option d (the lease) made exact. https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Meraki_Wireless_for_Enterprise_Best_Practices/Meraki_Wireless_for_Enterprise_Best_Practices_-_RF_Design
- `wlsd-1a-polar-station-application`: the explanation quoted a 4 Mbps film that the stem doesn't mention. https://www.cisco.com/c/en/us/support/docs/quality-of-service-qos/qos-video/212134-Video-Quality-of-Service-QOS-Tutorial.html
- `wlsd-1b-voice-arrives-next-year`: old address, which redirects, replaced by the current one. https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/Wireless_VoIP_QoS_Best_Practices

## Files changed: full page title only

- `wlsd-1a-aisle-both-directions`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html ; https://documentation.meraki.com/Wireless/Operate_and_Maintain/FAQs/Frequently_Asked_Questions_regarding_Cisco_Meraki_Antennas
- `wlsd-1a-amusement-park-class`: https://www.cisco.com/c/en/us/products/collateral/networking/wireless/access-points/automated-frequency-coordination-faq.html
- `wlsd-1a-antenna-kits-uplink`: https://documentation.meraki.com/Wireless/Operate_and_Maintain/FAQs/Frequently_Asked_Questions_regarding_Cisco_Meraki_Antennas ; https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html
- `wlsd-1a-area-ready-for-handsets`: https://www.cisco.com/c/en/us/support/docs/wireless/5500-series-wireless-controllers/116057-site-survey-guidelines-wlan-00.html
- `wlsd-1a-average-of-the-day`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments
- `wlsd-1a-ballroom-channel-plan`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments
- `wlsd-1a-boardroom-fixed-systems`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Meraki_Wireless_for_Enterprise_Best_Practices/Meraki_Wireless_for_Enterprise_Best_Practices_-_RF_Design
- `wlsd-1a-call-center-delay-budget`: https://www.cisco.com/c/en/us/support/docs/quality-of-service-qos/qos-video/212134-Video-Quality-of-Service-QOS-Tutorial.html
- `wlsd-1a-conference-floor-radios`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments ; https://www.cisco.com/c/en/us/support/docs/quality-of-service-qos/qos-video/212134-Video-Quality-of-Service-QOS-Tutorial.html
- `wlsd-1a-corridor-corner-handover`: https://www.cisco.com/c/en/us/support/docs/wireless/5500-series-wireless-controllers/116057-site-survey-guidelines-wlan-00.html
- `wlsd-1a-courtroom-listed-ceiling`: https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/cw9176-dg.html ; https://documentation.meraki.com/Wireless/Operate_and_Maintain/FAQs/Frequently_Asked_Questions_regarding_Cisco_Meraki_Antennas
- `wlsd-1a-dd-application-needs`: https://www.cisco.com/c/en/us/support/docs/quality-of-service-qos/qos-video/212134-Video-Quality-of-Service-QOS-Tutorial.html ; https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments
- `wlsd-1a-dd-figures-to-sizing`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Meraki_Wireless_for_Enterprise_Best_Practices/Meraki_Wireless_for_Enterprise_Best_Practices_-_RF_Design ; https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html
- `wlsd-1a-dd-place-to-antenna`: https://documentation.meraki.com/Wireless/Operate_and_Maintain/FAQs/Frequently_Asked_Questions_regarding_Cisco_Meraki_Antennas ; https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/cw9174-dg.html
- `wlsd-1a-exhibition-hall-review`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html ; https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html
- `wlsd-1a-four-streams-for-tablets`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments ; https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html
- `wlsd-1a-freezer-model-table`: https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Outdoor_Access_Points:_Deployment,_Environmental,_and_Grounding_Guidance ; https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/cw9174-dg.html
- `wlsd-1a-handhelds-single-band`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments
- `wlsd-1a-handset-not-heard`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/Wireless_VoIP_QoS_Best_Practices ; https://www.cisco.com/c/en/us/support/docs/wireless/5500-series-wireless-controllers/116057-site-survey-guidelines-wlan-00.html
- `wlsd-1a-insurance-office-floors`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments ; https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html
- `wlsd-1a-language-lab-six-radios`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments
- `wlsd-1a-library-missing-inputs`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments
- `wlsd-1a-lobby-annual-party`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Meraki_Wireless_for_Enterprise_Best_Practices/Meraki_Wireless_for_Enterprise_Best_Practices_-_RF_Design
- `wlsd-1a-logistics-missing-facts`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments ; https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Outdoor_Access_Points:_Deployment,_Environmental,_and_Grounding_Guidance
- `wlsd-1a-museum-audio-guides`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments
- `wlsd-1a-old-antennas-that-fit`: https://documentation.meraki.com/Wireless/Operate_and_Maintain/FAQs/Frequently_Asked_Questions_regarding_Cisco_Meraki_Antennas
- `wlsd-1a-order-capacity-steps`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments
- `wlsd-1a-reuse-ceiling-antennas`: https://documentation.meraki.com/Wireless/Operate_and_Maintain/FAQs/Frequently_Asked_Questions_regarding_Cisco_Meraki_Antennas
- `wlsd-1a-shipyard-acceptance-test`: https://www.cisco.com/c/en/us/support/docs/quality-of-service-qos/qos-video/212134-Video-Quality-of-Service-QOS-Tutorial.html ; https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/Wireless_VoIP_QoS_Best_Practices
- `wlsd-1a-six-outlets-eleven-radios`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html ; https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/cw9176-dg.html
- `wlsd-1a-sponsor-ssids`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments
- `wlsd-1a-sports-hall-patches`: https://documentation.meraki.com/Wireless/Operate_and_Maintain/FAQs/Frequently_Asked_Questions_regarding_Cisco_Meraki_Antennas ; https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html
- `wlsd-1a-stadium-share-of-seats`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html
- `wlsd-1a-training-inventory-changes`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments
- `wlsd-1a-two-year-replacement`: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html
- `wlsd-1a-video-in-meeting-rooms`: https://www.cisco.com/c/en/us/support/docs/quality-of-service-qos/qos-video/212134-Video-Quality-of-Service-QOS-Tutorial.html ; https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments
- `wlsd-1a-workshop-two-groups`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments
- `wlsd-1b-dd-building-fact-to-decision`: https://docs.hamina.com/hamina/simulation/walls ; https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Meraki_Wireless_for_Enterprise_Best_Practices/Meraki_Wireless_for_Enterprise_Best_Practices_-_RF_Design
- `wlsd-1b-garden-center-survey-month`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html ; https://docs.hamina.com/hamina/simulation/attenuating-objects
- `wlsd-1b-missing-input-wall-loss`: https://docs.hamina.com/hamina/simulation/walls ; https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html
- `wlsd-1b-new-glass-with-metal-film`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html ; https://docs.hamina.com/hamina/simulation/walls
- `wlsd-1b-old-survey-in-another-band`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html ; https://docs.hamina.com/hamina/simulation/walls
- `wlsd-1b-order-measure-a-wall`: https://docs.hamina.com/hamina/simulation/walls
- `wlsd-1b-rack-loss-per-meter`: https://docs.hamina.com/hamina/simulation/attenuating-objects
- `wlsd-1b-six-ghz-thin-margins`: https://docs.hamina.com/hamina/simulation/walls ; https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html
- `wlsd-1b-wall-types-too-optimistic`: https://docs.hamina.com/hamina/simulation/walls ; https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html

## Pairs compared, both kept

- `1b-ready-for-voice-not-location` / `1a-area-ready-for-handsets`: the first separates voice from location, the second needs the SNR calculation.
- `1b-floors-stacked-aps` / `1d-pred-five-floors-five-models`: change of positions, against the limit of separate models.
- `1b-wall-types-too-optimistic`, `1b-new-glass-with-metal-film` / `1c-loss-of-wall-type-b`, `1d-pred-partitions-worse-than-planned`; `1b-rack-loss-per-meter` / `1d-pred-rack-rows-drawn-as-walls`; `1b-missing-input-wall-loss` / `1d-pred-three-inputs-still-missing`: other facts or other decision.
- `1b-badges-peer-blocking` / `2d-vv-visitor-template-for-phones`; `1a-headsets-near-a-radar` / `2d-vv-calls-cut-at-10-02`: one element in common, other situation and format.
- `1a-ballroom-channel-plan` / `2b-rrm-width-for-one-hall` / `2c-chicago-plan-in-munich` / `2d-hd-two-halls-one-channel-list`: the results differ because each stem gives its own rule for sharing a channel.
- `1a-stadium-share-of-seats` / `2d-hd-basketball-or-congress`; `1a-courtroom-listed-ceiling` / `wlcor-1d-ceiling-ap-on-the-wall`: other decision.

## Doubts of the Q- reports settled

- `reuse-ceiling-antennas` and `old-antennas-that-fit`: the antenna FAQ confirms both rules, one per model.
- `six-outlets-eleven-radios`: the low power of the second 5 GHz radio is confirmed in the large public networks guide; the question counts radios only, so nothing changes.
- `two-year-replacement`, `sponsor-ssids`, `voice-design-one-ap`, iPSK, 192-bit mode with EAP-TLS, location target: sentences found again on the pages.

## Not confirmed / left as is

- `1b-hand-loss-survey-threshold`: the survey guidelines give the -67 dBm target, not the loss of the hand, which is in the stem.
- `1b-full-and-empty-hall`: the guide confirms the attenuation by bodies; the extract read doesn't say word for word that access points hear each other better in an empty hall.
- The title of the Wireless Phone 9821 guide comes from the first page of the PDF.
- Pages read through extracts; the end of the RF guide, of the best practices guide and of the large public networks guide was not read again.

## Priority for the human review

- `wlsd-1a-spain-external-antennas`: right in the guide read on 2026-12-23, but the list of countries can grow.
- `wlsd-1b-wifi7-wlan-missing-settings`: the requirements for ciphers changed between 17.15, 17.18 and 17.18.3; the stem names 17.18.

## Chapter to complete / correct

Besides what Q-wlsd-1a and Q-wlsd-1b say: chapter `11-requirements-density-security`, sentence "**Wi-Fi 7 asks for more**: WPA3 in all bands, PMF, beacon protection and the GCMP-256 cipher." The two pages above differ for WPA3-Enterprise. Proposal: "... beacon protection and, with WPA3-Personal, SAE-EXT-KEY and the GCMP-256 cipher." Sources: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html ; https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/WPA3_Encryption_and_Configuration_Guide

## Access and rules

- **Rule slips**: 2 of the 14 www.cisco.com WebFetch calls were not alone in their message: one part of the best practices guide went out with a WebFetch of documentation.meraki.com, and the survey guidelines went out with a local command (`sleep`). The 12 others were alone. No curl on that site.
- Meraki and Hamina pages also read with curl, in the private scratch folder. No refusal (401, 403, 429). No git command, no sub-agent, no instruction addressed to an AI seen.
