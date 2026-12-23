# QZ-wlcor-23-channel-width-rrm: end-of-chapter quiz

Quiz `content/wlcor/quizzes/23-channel-width-rrm.yaml`: 10 questions (2.2.3 = 6; 2.3.2 = 4); 6 single, 2 multi, 1 dragdrop, 1 ordering. `npx tsx factory/check-quiz.ts wlcor 23-channel-width-rrm`: 0 problems, 0 warnings. The right answer is the longest option in none of the 6 single questions. Positions of the right answer: a 1, b 1, c 2, d 2. Channel groups and percentages were counted by hand.

## Sources (read 2026-12-23)

- With curl: documentation.meraki.com: RRM, channel bonding, RF profiles.
- With WebFetch, one page per message (extracts, not whole pages): 9800 guide 17.18, "Radio Resource Management" (characters 0 to 100,000) and "Coverage Hole Detection"; 9800 RRM deployment guide; 9800 best practices (characters 170,000 to 270,000).
- No refusal, no instruction addressed to an AI seen.

## Doubts

- Question 5: the maximum is written with `WIDTH_40MHz`, as in the 17.18 guide. The RRM deployment guide, older, writes `width-max 40`.
- Question 6: the channel groups are printed in the exhibit, because the Meraki page lists only the 40 MHz pairs.
- Question 7: that the TPC maximum also limits coverage hole detection is in the extract of the 17.18 RRM page.
- Question 8: the exhibit gives invented times. The best practices page says that event-driven RRM acts without waiting for DCA. The extracts read today don't confirm the figures of the chapter (30 seconds, channel blocked for three hours), so no question uses them.
- Question 10: the wanted width is a requirement of the stem, not a recommendation (doubt 1 of C-wlcor-3). The channels are printed.
- No question on the TPC formula, on the number of 5 GHz channels in the US or on the redundant radio of FRA.

## Not repeated from the mock exam

The bank questions on these objectives were read first. Close subjects with another decision: question 6 and `width-primary-channel-legacy`; question 7 and `rrm-coverage-hole-both`; question 8 and `rrm-event-driven`, `rrm-width-changed-alone`; question 9 and `rrm-dashboard-power-steps`; question 10 and `width-reuse-two-per-channel` (here: three requirements, and a channel list to extend).

## Chapter to complete / correct

- Chapter 23, section `dca-dbs`, "**Width:** 20 MHz by default in 5 GHz.": the two Cisco pages don't agree. The 17.18 guide gives 20 MHz as the default. The best practices page says of dynamic bandwidth selection that it is the default setting. To check on both pages; no question depends on it. Sources: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_rrm_c9800.html and https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- Chapter 23, section `dca-dbs`, "When CleanAir reports a strong interferer, the access point can move within 30 seconds, and the bad channel is blocked for three hours.": give the source of the two figures. They aren't in the parts read today of the best practices page (characters 170,000 to 270,000) and of the 17.18 RRM page (characters 0 to 100,000).
- Chapter 23, section `rrm-dashboard`, row "Default rhythm": can add the four steps of a TPC run (question 9). Source: https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Monitoring_and_Reporting/Auto_RF%3A__Wi-Fi_Channel_and_Power_Management
