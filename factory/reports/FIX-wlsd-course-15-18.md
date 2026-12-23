# FIX-wlsd-course, chapters 15 to 18 and their quizzes (2026-12-23)

Checks: `check-cert.ts wlsd` 0 problem; `check-quiz.ts wlsd` 0 problem, 0 warning; `content:validate -- --cert wlsd` 0 problem, 0 warning. Words (`wc -w`): 15 = 2,137; 16 = 2,172; 17 = 2,045; 18 = 2,183. No chapter or quiz of this scope cited `www.ekahau.com/blog/`; the statements that rested on that blog alone were reworded or removed. `lib/vendors.ts` not changed.

Short names:
- **Guidelines**: https://www.cisco.com/c/en/us/support/docs/wireless/5500-series-wireless-controllers/116057-site-survey-guidelines-wlan-00.html
- **CleanAir guide**: https://www.cisco.com/c/en/us/support/docs/wireless/5500-series-wireless-controllers/112139-cleanair-uwn-guide-00.html
- **CleanAir 17.18**: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m-clean-air.html

## Changed files

`content/wlsd/course/chapters/15-layer1-survey.en.md`
- **Error corrected**: a low duty cycle was presented as always harmless, and a jammer as "wide and always present". Cisco: "A fast repeating short pulse can be more devastating", and an RF jammer "registers very little duty cycle". Exam trap, table of shapes and key points changed. CleanAir guide
- Table of shapes: baby monitor removed from the frequency hoppers (it contradicted WLSI chapter 73, where it is a continuous wave); radar has its own row, short pulses on a DFS channel.
- "Bursts of 20 to 100 ms", "half a second": figures from the Ekahau blog only, removed; analyzers differ in sweep rate. https://docs.hamina.com/hamina/onsite/hardware
- 6 GHz: "audio and video equipment already uses it" had no source; now "not reserved for Wi-Fi: AFC exists to protect the other users". https://www.cisco.com/c/en/us/products/collateral/networking/wireless/access-points/automated-frequency-coordination-faq.html
- Added for the bank (`1c-proof-for-an-unused-channel`): local mode reports on the serving channel, monitor mode on all the monitored channels. CleanAir 17.18
- Spectrum analysis from Catalyst Center: "a session lasts minutes". https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_spectrum_analysis.html

`content/wlsd/course/chapters/16-predictive-survey-planning-tools.en.md`
- "Ekahau calls this visit a pre-design survey..." removed (blog only). Added for the bank: losses learned from a survey need right access point positions and every room. https://docs.hamina.com/hamina/guides/surveys-to-design
- Added for the bank: EIRP against radio power, access point entered above the slab, https://docs.hamina.com/hamina/simulation/access-points ; data rate map, https://docs.hamina.com/hamina/basics/heatmaps
- Catalyst Center: imports "obstacles, APs, and more" from an Ekahau project, and its heat maps are predictions (doubt of C-wlsd-2 settled); Hamina's export has no walls (dated December 2026). https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/m_work-with-wireless-2d-and-3d-maps.html ; https://docs.hamina.com/hamina/live/cisco-catalyst-center
- Remark of QZ-wlsd-16 on the packages: Ekahau Plan named as a design licence that doesn't measure. https://www.ekahau.com/products/

`content/wlsd/course/chapters/17-pre-deployment-survey.en.md`
- "Ekahau gives a rule of thumb" removed (blog only).
- Site survey mode: "from the 9136 series on" was too general; now the 9136, then later models such as the CW9176. The condition "joined a 9800 once" and the country code are attributed to the CW9176 guide; controller set for the country of the site (bank). https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-9/config-guide/b_wl_17_9_cg/m_access_points_survey_mode.html ; https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/cw9176-dg.html
- 6 GHz trap: "low power doesn't have this limit" was a deduction, removed; the mode can check the satellite reception (bank). https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/GNSS_Validation_in_Site_Survey_Mode
- AP on a stick, alternative or addition: Hamina's view is attributed. https://docs.hamina.com/hamina/onsite/apos
- Survey device against client, closed doors: now attributed to Cisco. Guidelines

`content/wlsd/course/chapters/18-post-deployment-survey-metrics.en.md`
- Utilization for voice: 40 % confirmed, attributed to the Wireless Phone 9821 guide. https://www.cisco.com/c/dam/en/us/td/docs/voice_ip_comm/cuipph/9821/deployment_guide/wp9821-wlan-deployment-guide-abbr.pdf . Older pages differ (105/255, about 41 %, Guidelines; 50 %, https://www.cisco.com/c/en/us/td/docs/wireless/technology/vowlan/troubleshooting/vowlan_troubleshoot/8_Site_Survey_RF_Design_Valid.html ), said briefly.
- Added for the bank: what to do with an unknown access point (Guidelines), speed of the switch port, an average hides a weak corner.

`content/wlsd/quizzes/15-layer1-survey.yaml`
- 15-05: the ranking by duty cycle was a deduction, and false for fast short pulses. The rule is in the stem, option a explained, second reference replaced. Same answer. CleanAir guide

`content/wlsd/quizzes/18-post-deployment-survey-metrics.yaml`
- 18-03: the stem now says that the management system stores what the access points report. Same answer.

Quizzes 16 and 17: no change; the deciding facts are in the stems. No bank question changed: none becomes wrong.

## Notes of the orchestrator
- Chapters 14 to 17 and 18 (wall loss, order of spectrum and design, AP on a stick, CleanAir radio, 20 % of retries): no question of these four quizzes depends on them. Ekahau's packages: settled in chapter 16.
- Cross-references of the four chapters, and those that point to them (00, 14, 24, 25), checked: right. WLSI chapter 73 is the right one.

## Not confirmed / left as is
- Causes read from a pattern of differences (16, 17), order of corrections and one change at a time (18): sound method, no official page.
- Shape of a microwave oven and of a signal generator on a screen: general knowledge, no accepted page read describes them.
- The survey mode guide read is for 17.9; no 17.18 page was found by C-wlsd-2.
- WebFetch gives extracts: check the wording before quoting. The CleanAir guide and the VoWLAN guide are old pages, used for general principles.

## Priority for the human review
- Chapter 15, exam trap on the duty cycle, and quiz 15-05.
- Bank, `wlsd-1d-tool-design-sent-to-catalyst-center` (not changed): the extract of the Catalyst Center page says that the 2D heat map is "only an approximation" that doesn't account for building materials, while the same page ranks walls by length and attenuation. The question says that the walls count. Read the page again.
- Chapter 16: content of Hamina's export, dated December 2026.

## Access and rules
- **Rule slips**: 2 of the 13 www.cisco.com WebFetch calls were not alone in their message. The second part of the Catalyst Center maps page and the AFC FAQ each went out with a local command (reading of files). The 11 others were alone. No `curl` on that site.
- Hamina, Meraki, Ekahau `/products/` and Oscium read with `curl`, no refusal. The Hamina pages point AI readers to an `llms.txt` index: ignored.
- No git command, no sub-agent; pages kept in the private scratch folder.
