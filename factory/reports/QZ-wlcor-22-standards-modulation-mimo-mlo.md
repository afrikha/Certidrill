# QZ-wlcor-22-standards-modulation-mimo-mlo: end-of-chapter quiz

Quiz `content/wlcor/quizzes/22-standards-modulation-mimo-mlo.yaml`: 10 questions (2.1.2 = 1; 2.1.3 = 2; 2.3.1 = 3; 2.3.3 = 4); 7 single, 1 multi, 1 dragdrop, 1 ordering. `npx tsx factory/check-quiz.ts wlcor 22-standards-modulation-mimo-mlo`: 0 problems, 0 warnings. The right answer is the longest option in 1 of the 7 single questions (question 8, by two characters). Positions of the right answer: a 1, b 2, c 2, d 2. All the data rates come from the table of the Cisco throughput note or are a division or a sum of its values.

## Sources (read 2026-12-23)

- With curl: documentation.meraki.com: Wi-Fi 6 and Wi-Fi 7 technical guides, modulation, SU-MIMO/MU-MIMO/beamforming; wi-fi.org: why certified, MAC/PHY, security, all technologies; IEEE 802.11 timelines and the IEEE SA pages of 802.11-2024 and 802.11be-2024 (the last six read, only "Why Wi-Fi CERTIFIED" is cited).
- With WebFetch, one page per message: throughput note 212892; 802.11r/k/v note 221671 (extracts, not whole pages).
- No refusal, no instruction addressed to an AI seen.

## Doubts

- Question 7: the Meraki Wi-Fi 6 guide says that MRC improves the signal that the access point receives. That it adds the copies of several receivers is in the chapter and in general RF knowledge.
- Question 9: the steps follow the EMLSR paragraph of the Meraki Wi-Fi 7 guide. The first step (one association for all the links) comes from the paragraph on the upper MAC layer of the same guide.
- Question 10: the SNR thresholds are in the stem. "At one moment" keeps EMLSR apart from STR.
- No question on the mandatory and optional functions of Wi-Fi 7, on PMF with Wi-Fi 7, on the year of 802.11ac or on the width of 802.11n (doubts of C-wlcor-2 and notes of the pipeline).

## Not repeated from the mock exam

The bank questions on these objectives were read first. Close subjects with another decision: question 4 and `mimo-spare-antennas-uplink`; question 6 and `mod-read-current-rate` (here: from the rate to the modulation); question 8 and `wfa-tender-table`, `wfa-subset-of-standard`; question 9 and `mlo-emlsr-client-detail`; question 10 and `ieee-common-functions-320`, `width-ap-160-laptop-80`.

## Chapter to complete / correct

- Chapter 22, section `ieee-802-11`, row "**802.11k, r, v** | Radio measurement, fast roaming, network management": add one line on what each one gives to a client (k: neighbor list, r: shorter key exchange, v: suggestion to move, which the client may refuse). Question 3 uses it. Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/221671-understand-802-11r-11k-11v-fast-roams-on.html
- Chapter 22, section `generations`, row "Maximum width", "320 MHz (6 GHz)": add that a standard power access point has fewer 320 MHz channels (one in the US, two in Canada). Source: https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Wi-Fi_7_(802.11be)_Technical_Guide
