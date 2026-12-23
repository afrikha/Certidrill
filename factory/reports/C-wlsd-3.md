# C-wlsd-3 — course report (2026-12-23)

Chapters written, English only, in `content/wlsd/course/chapters/`:

- `18-post-deployment-survey-metrics.en.md` (1.5.1, 1.7.2)
- `21-ap-power-poe-budget.en.md` (2.1.1)
- `22-cabling-ports-mounting-grounding.en.md` (2.1.2, 2.1.3)
- `23-licensing-architectures.en.md` (2.2.1)

Check: `npx tsx factory/check-cert.ts wlsd 18-post-deployment-survey-metrics 21-ap-power-poe-budget 22-cabling-ports-mounting-grounding 23-licensing-architectures` → `course problems (your chapters): 0`. Each chapter is under 2,200 words (`wc -w`).

## Sources read

`www.cisco.com` pages were read with WebFetch, which returns extracts and paraphrases: check the wording before quoting.

| Chapter | Point | Source |
|---|---|---|
| 18 | Purpose of the validation, passive and active, BSSID and SSID methods, -67 dBm, 25 dB, noise -92 dBm, load value out of 255, staggered floors | https://www.cisco.com/c/en/us/support/docs/wireless/5500-series-wireless-controllers/116057-site-survey-guidelines-wlan-00.html |
| 18 | Retransmissions under 20 % (old guide) | https://www.cisco.com/c/en/us/td/docs/wireless/technology/vowlan/troubleshooting/vowlan_troubleshoot/8_Site_Survey_RF_Design_Valid.html |
| 18 | More than 10 % utilization as a reason for RX-SOP tuning; full and empty venue | https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html (first 100,000 characters) |
| 18 | When and where to survey, estimates away from the path | https://docs.hamina.com/hamina/onsite/site-surveys and https://docs.hamina.com/hamina/basics/heatmaps |
| 18 | Utilization below 40 % for voice | R-cisco-35 (phone 9821 guide), not reopened |
| 21 | Consumption per model, behavior on 30 W and 15 W, UPOE and 802.3bt, CDP or LLDP, injectors | https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9100-access-points/215467-cisco-access-point-power-requirements-qu.html |
| 21 | Power at the port and at the device, Cat5e for 60 W | https://www.cisco.com/c/en/us/solutions/collateral/enterprise-networks/nb-06-upoe-plus-it-ot-wp-cte-en.html and https://documentation.meraki.com/Switching/Cloud_Management_with_IOS_XE/Product_Information/Overviews_and_Datasheets/MS390_802.3bt_Support |
| 21 | Auto and static ports, budget, refusal | https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/int_hw/b_1718_int_and_hw_9300_cg/configuring_poe.html |
| 21 | StackPower modes and priorities | https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/white-paper-c11-741945.html |
| 21 | CDP and LLDP above 30 W, no negotiation with an injector | https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Monitoring_and_Reporting/Low_Power_Mode |
| 21, 22 | No power sharing on the CW9178, brackets, 0 to 50 °C | https://documentation.meraki.com/MR/Install_and_Get_Started/Installation_Guides/CW9178I_Installation_Guide and https://documentation.meraki.com/Wireless/Install_and_Get_Started/Installation_Guides/CW9176I_Installation_Guide |
| 21, 22 | 740 W and 1,440 W, cable and speed, 90 m + 10 m | https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9200/hardware/install/b-c9200-hig/product_overview.html |
| 22 | Brackets, above the tiles, four fasteners, grounding of indoor units | https://www.cisco.com/c/en/us/td/docs/wireless/access_point/mounting/guide/apmount.html |
| 22 | Ground before power, shielded cable, 100 m with the injector, temperatures, LED down | https://www.cisco.com/c/en/us/td/docs/wireless/access_point/9124ax/install-guide/b-hig-9124ax/installation-overview.html |
| 22 | Arrestor before the building, drip loop, stainless steel, metal, 2 m, plenum cable | https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html |
| 22 | Indoor injector, wind | https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Outdoor_Access_Points:_Deployment,_Environmental,_and_Grounding_Guidance |
| 23 | One licence per access point, none for the controller, unified licences, Wi-Fi 7, 17.15.2 | https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/nb-06-wrles-dna-sub-lic-og-cte-en.html |
| 23 | Same level on one controller, restart, two parts, out of compliance | https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/impl-catalyst-9800-wrls-lan-ctrlr-licens-faq.html |
| 23 | Functions per level | https://www.cisco.com/c/m/en_us/products/software/wireless-licensing-feature-matrix.html |
| 23 | Subscription managed in the dashboard or in CSSM, two levels in one subscription, end of the subscription | https://www.cisco.com/c/en/us/products/collateral/networking/software/networking-subscription-ds.html |
| 23 | Reporting paths, unenforced licences, active controller reports for the pair | https://www.cisco.com/c/en/us/td/docs/wireless/controller/licensing/b-sl-using-policy-wireless-controllers/m-how-smart-licensing-using-policy-works.html |
| 23 | Campus Gateway | https://documentation.meraki.com/Wireless/Design_and_Configure/Deployment_Guides/Campus_Gateway_Deployment_Guide |
| 23 | Grace periods | https://documentation.meraki.com/Platform_Management/Product_Information/Meraki_Licensing/Subscription_Licensing/Subscription_-_License_Compliance_Cloud_Experience and https://documentation.meraki.com/Platform_Management/Product_Information/Meraki_Licensing/Co-Termination_Licensing/Co-Term_License_Problem_-_Out_of_Compliance |
| 23 | Performance licence of the 9800-L (250 to 500 access points) | **Search extract only**, of https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/datasheet-c78-742434.html |

Figures recomputed: SNR and gaps of the clinic; 102/255 and 153/255; 936 + 112 + 78 = 1,126 W; 1,440 - 1,126 = 314; 740 - 1,126 = -386; 740/39 = 18; 468 + 56 + 39 = 563 W; branch 356 W and 446 W; routes 74, 89 and 109 m, straight lines 45, 62 and 78 m; 24 x 250 Mbps = 6 Gbps; 430 + 48 = 478 licences, 208 + 270 = 478.

## Doubts (no question may depend on them)

- **"The controller needs no licence" has an exception** (23): the 9800-L has an optional performance licence that raises its capacity. Write "no licence to operate" or "to connect access points", and don't use a 9800-L in such a stem. The point comes from a search extract; not checked for the CW9800L.
- **Licences for Wi-Fi 6 and 6E** (23): the ordering guide says in one place that DNA licences are required for them with a 9800, and in another that unified licensing supports them. Safe: Wi-Fi 7 requires unified; DNA licences don't cover Wi-Fi 7.
- **One level per controller** (23): written in the FAQ for the DNA licences. No page read says it for the unified ones. The stem must state the rule.
- **Mixing DNA and unified licences on one controller** (23): not addressed by the pages read. The chapter's case only says that both families are possible for the older models. Don't ask.
- **Consequences drawn from "each access point that connects"** (23): access points in monitor mode, mesh access points and an anchor without access points aren't named by the page. State the rule in the stem.
- **Licences at the end of a term** (23): a grace period of 30 days in the current pages, 90 in older ones, and the behavior depends on the model of subscription. Don't ask for a duration.
- **Levels** (23): the matrix changes. The logic (availability in Essentials; AI-Enhanced RRM, SD-Access and hot patching in Advantage) is safe today.
- **Consumption** (21): Cisco's note gives 39 W for the CW9176 and 47 W for the CW9178; Meraki's guides give "30W to 52W". The note doesn't say whether the value is at the switch or at the device. Give the watts to count in the stem.
- **CW9178 on 30 W** (21): the note and Meraki's table don't describe the same reduced mode. Not used in the chapter.
- **PoE class** and "UPOE" as a synonym of 802.3bt (Meraki pages write it): don't ask.
- **Order in which ports lose power** (21): the 9300 guide describes it for a smaller power supply, StackPower uses priorities, Meraki switches follow the port number. Don't ask the order; the refusal of the next device in `auto` mode is safe.
- **Retries, 20 %** (18): one old guide; another Cisco paper gives 15 %. The stem must give the threshold.
- **Utilization** (18): below 40 % for voice only. **10 % without clients**: guide for large venues only.
- **Second access point at -70 dBm** (18): a requirement of the invented contract, not a Cisco value.
- **Cat6 at 5 Gbps** (22): no distance found. Don't ask. Limits of 10 Gbps (55 m, 100 m) are safe.
- **Grounding near interference** (22): the guide says that it isn't mandatory indoors and is required in specific scenarios. Ask only the two clear cases: antennas outside, outdoor unit.
- **Bandwidth per access point** (22): 250 Mbps and the 1,400 Mbps estimate are data of the case, not rules.
- Order of corrections, "change one thing at a time", content of the report, neighbors on different switches (18, 21): sound design, no official page quoted.

## Chapter to complete / correct

None known. For the orchestrator: a search result shows Cisco release notes for IOS XE **26.2.x** on the Catalyst 9800 (https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/26-2/release-notes/rn-26-2-x-9800.html, not opened). The course is written for 17.18.

## Access and rules

- **Rule slip, once**: the WebFetch of the page "How Smart Licensing Using Policy Works" (www.cisco.com) went out in the same message as a local command that read the neighboring chapters. Every other www.cisco.com WebFetch was alone in its message. No `curl` on that site.
- One StackPower configuration guide address answered 404 (address guessed); the white paper was used.
- Other sites: `curl` with its own User-Agent, and one WebFetch for oscium.com. Two guessed addresses answered 404 (Hamina capacity planning, Meraki voice).
- The Hamina pages carry a line that points readers to an `llms.txt` index: ignored.
- No git command, no sub-agent, `course.yaml` not edited; pages kept in the private scratch folder only.
