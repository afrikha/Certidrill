# QZ-wlsi-73-rf-interferers — report (2026-12-23)

10 questions: 7.3.1 six (1, 3, 5, 6, 7, 9), 7.3.2 four (2, 4, 8, 10). Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty 1, 1, 1, 2, 2, then 3. Check: `1 quiz file(s), 0 problem(s), 0 warning(s)`. The right answer is the longest option in 1 of the 6 `single` questions. Question 2 has numeric options in ascending order (`shuffle: false`).

## Sources read

With WebFetch, which returns extracts and paraphrases:

- 9800 guide 17.18: *Cisco CleanAir*, *Persistent Device Avoidance*, *Spectrum Intelligence*
- Assurance guide 3.3.x: *How to configure and use Intelligent Capture* (both parts), *Monitor and troubleshoot the health of a device*, *Understand network health score and KPI metrics*
- Assurance guide 2.3.7: *Manage Intelligent Capture* (characters 50,000 to 84,643)

## Doubts and choices

- Question 4: the 2.3.7 guide links the message "GRPC link is not ready (CONNECTING)" to the port value 32626 on the controller. The stem says that this value is right. That a firewall must permit TCP 32626 is in the chapter and in the first part of the same guide, seen in a search extract only.
- Question 3: the output of `cleanair air-quality worst` isn't on the page. The question uses the name and the purpose of the command.
- Question 5: the overview of the SI chapter also names Wi-Fi; its restrictions list three types. The options don't contain Wi-Fi. Video cameras aren't an option, because video bridges are an example of continuous wave.
- Question 6: 2.4 GHz only, as in the examples of the guide.
- Question 7: the thresholds 35, 50 and 60 are stated for the web interface; they are in the exhibit. The calculation (100 minus the severities) is the one of the guide.
- Question 10: the frequencies are in the exhibit. The answer is arithmetic. No question on interferers on a Catalyst Center map.

## Chapter to complete / correct

Chapter `73-rf-interferers`:

- section `is-it-interferer`, table line "Recognizes | ... Three families: microwave, continuous wave, frequency hopping", and the exam trap "The access point may have only SI, which can't name a video camera or a jammer": the SI page gives video bridges and baby monitors as examples of continuous wave. SI can therefore report such a source, as a continuous wave. Rephrase: "SI reports a video camera as a continuous wave at best". Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_si_vewlc.html
- section `catalyst-center`, "a firewall between them must allow TCP **32626**": add the second documented cause, the Intelligent Capture port on the controller, which must be 32626. Source: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/2-3-7/b_cisco_catalyst_assurance_2_3_7_ug/b_cisco_catalyst_assurance_2_3_6_ug_chapter_01110.html
- section `catalyst-center`, health score: add that each sub-score is 10 or 1, and that radio measurements are averaged between the radios. Source: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_0110/c_understand_network_health_score_and_kpi_metrics.html

No mock-exam question of 7.3.1 or 7.3.2 was found wrong. The two questions on the CleanAir feature template (Q-wlsi-7b) weren't checked.

## Access and rules

Every www.cisco.com fetch of this chapter was alone in its message. No `curl` on that site, no refusal, no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved in the repository.
