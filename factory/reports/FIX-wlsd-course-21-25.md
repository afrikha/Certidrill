# FIX-wlsd-course, chapters 21 to 25 and their quizzes (2026-12-23)

Five chapters and quiz 23 changed. Quizzes 21, 22, 24 and 25 read whole, calculations checked, nothing to change. No bank question changed.

## Priority point: licence level of software patches

**The premise of the correction request is wrong: the feature matrix does list hot patching in Advantage.** The matrix was read four times today. The on-premises row "Advanced high-availability and resiliency (patching) features", Advantage only, names ISSU, AP device packs, AP service packs and rolling access point upgrades, and ends with "hot patching, Software Maintenance Upgrade (SMU)." FIX-wlsd-bank-infrastructure-abc read an extract that stopped before these words.

- The level taught by chapter 23 was right. The right answers of `wlsd-qz-23-06` (a, c, e) and `wlsd-qz-23-07` (b) were right too, and are **not** changed. Only the wording is closer to the matrix.
- The notes to correct in the pipeline: "la matrice classe en Advantage ISSU et les mises à jour progressives, pas les correctifs à chaud du contrôleur" and "Une erreur corrigée : 2b-lic-two-lines-for-advantage".
- `wlsd-2b-lic-two-lines-for-advantage` and `wlsd-2b-lic-advantage-for-availability`, as they are now, agree with the matrix (ISSU is in the same row). Left as they are.

## Changed files

| File | Change | Source |
|---|---|---|
| `21-ap-power-poe-budget.en.md` | UPOE models of the Catalyst 9300: 802.3at by default, `hw-module switch 1 upoe-plus`, power cycle; the exam trap asks whether the mode is on | https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/int_hw/b_1718_int_and_hw_9300_cg/configuring_poe.html |
| same | StackPower: all ports are low priority by default (used by `wlsd-qz-21-08`) | https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/white-paper-c11-741945.html |
| `22-cabling-ports-mounting-grounding.en.md` | Outdoor support: 12 m (40 feet) at most for clients on the ground, for one model | https://www.cisco.com/c/en/us/td/docs/wireless/access_point/9124ax/install-guide/b-hig-9124ax/installation-overview.html |
| `23-licensing-architectures.en.md` | Row, logic, exam trap and key point: ISSU, rolling upgrades, hot patching and SMU in Advantage; date of the matrix; AutoRF under its name | https://www.cisco.com/c/m/en_us/products/software/wireless-licensing-feature-matrix.html |
| same | One level per controller: the FAQ covers releases before 17.3.2 only, now said | https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/impl-catalyst-9800-wrls-lan-ctrlr-licens-faq.html |
| same | End of the subscription on site: no more software releases and updates | https://www.cisco.com/c/en/us/products/collateral/networking/software/networking-subscription-ds.html |
| same | Co-termination licences for Wi-Fi 7: cloud only; on-premises mode before the access points are added | https://documentation.meraki.com/Platform_Management/Product_Information/Meraki_Licensing/Subscription_Licensing/Selecting_Management_Mode_for_Next_Gen_Hardware_with_Unified_Licenses |
| same | Level set per network in the dashboard | https://documentation.meraki.com/Platform_Management/Product_Information/Meraki_Licensing/Subscription_Licensing/Subscription_Feature_Tier_Update |
| same | Unified licence on an older Meraki access point | https://documentation.meraki.com/Platform_Management/Product_Information/Meraki_Licensing/Subscription_Licensing/Device_Backward_Compatibility |
| `24-rrm-ai-enhanced-rrm.en.md` | TPC sentence: the paper calls moving the access points of a hallway into the rooms a "better solution" | https://www.cisco.com/c/en/us/td/docs/wireless/controller/technotes/8-3/b_RRM_White_Paper/tpc.html |
| same | Unselected buildings: no RRM service, default values (the guide says both) | https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/ai-enhanced-rrm-dg.html |
| `25-rf-radio-profiles-rx-sop.en.md` | RX-SOP: `auto` turns the function off in practice, custom value advised, no radio reset; powers without the antenna gain | https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html |
| same | Minimum power of a full lecture hall. Unsourced sentence removed from the introduction ("the most harm") | TPC chapter of the RRM white paper, above |
| `quizzes/23-licensing-architectures.yaml` | 23-06 and 23-07: explanations name hot patching and the dated matrix. Stems, options and answers unchanged | feature matrix, above |

Levels of 23-05, 23-08 and 23-10 checked on the same matrix: right.

Cross-references of the five chapters checked against the titles or section headings of the target chapters (not a full reading): right. Chapter 42 (ISSU needs a stateful switchover pair) and chapter 43 (N+1 in Essentials) agree with chapter 23.

## Not confirmed / left as is

- **One level per controller**: no page read confirms it with Smart Licensing Using Policy. `wlsd-qz-23-07`, `wlsd-qz-23-10` and the bank give the rule in the stem.
- **Arrestor of an antenna cable** (22): the 9124AX guide accepts it indoors or outdoors, the RF guide puts it at the entry of the building. The chapter keeps the RF guide, and `wlsd-qz-22-09` accepts both.
- Cat6 at 5 Gbps, PoE classes, grace periods: still not tested.
- www.cisco.com pages were read with WebFetch, which returns extracts. The large venue guide was read up to character 100,000 of 128,474.

## Priority for the human review

1. Open the feature matrix in a browser and read the whole "Advanced high-availability" row: two agents reported it differently today.
2. Chapter 23, section `levels`: the matrix has no date and can change.

## Access and rules

- **Rule slip, once**: the WebFetch of the 9124AX install guide (www.cisco.com) went out in the same message as a local command. The other WebFetch calls were alone in their messages.
- Three Meraki pages read with `curl` (HTTP 200), kept in the private scratch folder. No refusal, no instruction addressed to an AI seen. No git command, no sub-agent.
