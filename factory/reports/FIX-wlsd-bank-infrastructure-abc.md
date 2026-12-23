# FIX-wlsd-bank-infrastructure-abc — correction pass, batches 2a, 2b and 2c (2026-12-23)

119 questions read whole (2a 44, 2b 35, 2c 40), calculations redone. 8 files changed, 111 left as they are. Batches 2d and 2e belong to another agent and were only read for comparison. The reference warnings of `content:validate` (batches 1c and 3b) don't concern these files, so no reference had to be replaced for that reason.

## Changed files

Abbreviations: `BP` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html ; `MATRIX` = https://www.cisco.com/c/m/en_us/products/software/wireless-licensing-feature-matrix.html

| File | Change | Source |
|---|---|---|
| `wlsd-2a-pwr-upoe-ports-check` | Doubt settled. The stem names the Catalyst 9300-48U with IOS XE 17.18 and says that the access points accept only IEEE power. The answer is now "still work in 802.3at mode", the documented default of these switches. The explanation says that the change of mode power cycles the switch | https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/int_hw/b_1718_int_and_hw_9300_cg/configuring_poe.html |
| `wlsd-2a-cab-fifteen-year-hospital` | "The labor costs the same for every category" removed (not sourced) | https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/hardware/install/b_c9300_hig/b_c9300_hig_chapter_01001.html |
| `wlsd-2a-mnt-pattern-not-as-designed` | Explanation now rests on the RF guide: internal antennas are designed for a ceiling and radiate downward and all around | https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html |
| `wlsd-2b-lic-two-lines-for-advantage` | Error corrected: the matrix doesn't list "patches of the controller without a restart". Its Advantage row names ISSU, AP device packs, AP service packs and rolling access point upgrades. The answer is now ISSU. Two wrong options changed (Plug and Play, 2D map), because they repeated `lic-advantage-for-availability` | `MATRIX` |
| `wlsd-2b-lic-advantage-for-availability` | Explanation: "patching" replaced by ISSU, stateful switchover and N+1 named, date of the matrix added. Answer unchanged and confirmed | `MATRIX` |
| `wlsd-2b-rrm-width-for-one-hall` | Rewritten: it had the 14 radios and the 16/8/4 channel table of `wlsd-1a-ballroom-channel-plan`, and the count of `wlsd-2d-hd-two-halls-one-channel-list`. New decision: keep the width "Best" and limit it to 40 MHz. `shuffle: false` removed, because the options are no longer a numeric series | `BP` |
| `wlsd-2c-gym-leader-reads-its-own` | Release 17.18 named in the stem and in the explanation, which names the TPC threshold and the channels only | https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_rrm_c9800.html |
| `wlsd-2c-unused-six-ghz-radios` | Rewritten: same decision as `wlsd-2d-hd-every-channel-is-used` (open the unused 6 GHz). New decision: the building where 6 GHz frees the most airtime (22, 8, 42 and 20 %) | https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html |

## Orchestrator notes, one by one

- **2a `pwr-upoe-ports-check`**: settled. The 17.18 PoE chapter gives the list that was missing: C9300-24U, 48U, 24UX, 48UXM, 48UN, and the C9300L and C9300LM models with U or UX ports. They run in 802.3at mode by default, and `hw-module switch <number> upoe-plus` turns on 802.3bt Type 3.
- **2b, Essentials / Advantage**: the matrix was read again today, on-premises and cloud. Essentials: high availability ("AP and client SSO, N+1 HA"), overall, network, client and application health dashboards, base rogue security, Plug and Play, SWIM, 2D map. Advantage: advanced high availability (ISSU, rolling upgrades), aWIPS, AI-RRM, SD-Access. The seven questions that use a level agree with it (`lic-advantage-for-availability`, `lic-two-lines-for-advantage`, `lic-fabric-shopping-list`, `lic-release-holds-back`, `lic-three-buildings-two-controllers`, `lic-cloud-one-campus-ai`, `lic-tier-after-the-claim`).
- **2c `gym-leader-reads-its-own`**: settled. The 17.18 guide says that the RRM algorithms "refer to the RF profile configurations of the leader controller" and recommends the same RF profiles on leader and members. The older white paper limits only the minimum and maximum power to the local controller, and asks for the same TPC threshold on every controller. The question uses the threshold and the channels, so both pages agree with the answer.
- **Pairs**
  - `rrm-width-for-one-hall` / 1a ballroom / 2d two halls: rewritten (above).
  - `unused-six-ghz-radios` / 2d every channel is used: rewritten (above).
  - `chicago-plan-in-munich`: kept, the change of region decides (12, 6 and 3 channels in 480 MHz).
  - `rrm-hole-without-correction` and `rrm-ceiling-report` / 2c: no common decision, kept.
  - `mnt-indoor-inspection` / 1b access point against a duct: one line of six here, a diagnosis there; kept.
  - `mnt-invisible-in-the-museum` / 1a courtroom: different constraints and answers, kept.
  - `gym-leader-reads-its-own` / `rrm-tower-two-controllers`: one RF group with two profiles, against two RF groups; kept.
  - `far-laptops-eat-the-airtime` / 1a workshop with two groups: same method, but the overload and its correction are asked here; kept.
  - `lic-advantage-for-availability` / `lic-two-lines-for-advantage`: options changed (above).

## Other doubts of the Q- reports

- Confirmed today: UPOE not supported by Wi-Fi 7 access points, losses of the 9176 on 802.3at and 802.3af (power note); cable limits (9300 hardware guide); mounting and grounding rules; 65 and 55 °C, 40 feet, ground before power (9124AX guide); RX-SOP values, modes and the unsupported OfficeExtend submode; C-ANT9104 without RRM and without a default beam, "always require static configuration"; DCA, FRA, data rates, load-balancing window of five, 6 GHz replacement rule (`BP`); one RRM algorithm per controller, UTC, maintenance window (AI-Enhanced RRM guide); minimum power of a full lecture hall (TPC white paper); unified licences and 17.15.2 (ordering guide, updated on 26 October 2026); compliance, tiers, on-premises mode and older MR models (Meraki pages).
- `lic-three-buildings-two-controllers`: the FAQ gives the rule "one level per controller" but says that it doesn't cover Smart Licensing Using Policy. The stem gives the rule as a term of the agreement, so the answer doesn't depend on the FAQ.
- `lic-forgotten-renewal`: both effects confirmed on the two compliance pages.

## Not confirmed / left as is

- **UPOE and Wi-Fi 7**: the power note says that Wi-Fi 7 access points don't support the proprietary UPOE, whereas the CW9176I and CW9178I install guides write "802.3bt/UPoE compliant". `pwr-upoe-ports-check` and `pwr-injector-for-annex` give the rule in the stem.
- **Reload after `upoe-plus`**: the UPOE+ white paper says that no reload of the switch is needed (line card of a Catalyst 9400), the 9300 guide says that the command power cycles the switch. The question names the 9300, and its answer doesn't depend on this.
- **Injectors**: one sentence of the power note says that no injector goes above 1 Gbps, another gives 10 Gbps for the CW-INJ-8. The questions give the speed of the injector or say "many models".
- `pwr-battery-for-the-floor`, `cab-closets-in-long-hall`, `cab-count-fast-ports`: calculations on data of the stem.
- Not read again in this pass (read by the Q- or QZ- agents today): campus design guide, StackPower white paper, Networking Subscription data sheet, Coverage Hole Detection chapter. No question changed because of them.
- Titles: two forms exist for the same page, with or without "[product] - Cisco" at the end. Both name the book and the chapter; not changed.

## Priority for the human review

- `wlsd-2b-lic-two-lines-for-advantage`, `wlsd-2b-lic-advantage-for-availability`: they follow the feature matrix of December 2026, which has no date and can change.
- `wlsd-2b-lic-three-buildings-two-controllers`: the rule of the stem comes from an FAQ for releases before 17.3.2; no current page read confirms or denies it.
- `wlsd-2a-mnt-pattern-not-as-designed`: the measures are invented, and the conclusion follows from the shape of the antenna pattern, not from a Cisco table.

## Chapter to complete / correct

- **23-licensing-architectures**: the row "Corrections of the controller software without a restart (hot patching) | **Advantage**", the exam trap "What is in Advantage is the patching of the software without interruption." and the key point "AI-Enhanced RRM, SD-Access and hot patching need Advantage" go beyond the matrix. Its row "Advanced high-availability and resiliency (patching) features" names ISSU, AP device packs, AP service packs and rolling access point upgrades. Proposed: "In-service software upgrade (ISSU), rolling upgrades and patches of the access points". Source: `MATRIX`.
- **Quiz 23** (`content/wlsd/quizzes/23-licensing-architectures.yaml`), exhibits with "Software patches without a restart" and "Software patches without restart", with their options and explanations: same correction, for example "In-service software upgrade (ISSU)". Source: `MATRIX`.
- **21-ap-power-poe-budget**, section `standards`, sentence "Some switches offer both, others only one.": can become precise. "The UPOE models of the Catalyst 9300 run in 802.3at mode by default. The command `hw-module switch 1 upoe-plus` turns on 802.3bt Type 3 and power cycles the switch." Source: the 17.18 PoE chapter (first line of the table above).

## Access and rules

- Every www.cisco.com WebFetch was alone in its message. No `curl` on that site, no refusal. Meraki pages: plain `curl`, 14 pages, HTTP 200, saved in the private scratch folder only.
- No instruction addressed to an AI seen in what was read. No git command, no sub-agent, `lib/vendors.ts` not touched.
