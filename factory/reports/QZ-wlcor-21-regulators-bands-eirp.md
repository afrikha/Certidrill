# QZ-wlcor-21-regulators-bands-eirp: end-of-chapter quiz

Quiz `content/wlcor/quizzes/21-regulators-bands-eirp.yaml`: 10 questions (2.1.1 = 3; 2.2.1 = 4; 2.2.2 = 3); 7 single, 1 multi, 1 dragdrop, 1 ordering. `npx tsx factory/check-quiz.ts wlcor 21-regulators-bands-eirp`: 0 problems, 0 warnings. The right answer is the longest option in 1 of the 7 single questions (question 4). Positions of the right answer: a 1, b 2, c 2, d 2. EIRP, density and channel limits were recomputed with a script.

## Sources (read 2026-12-23)

- With curl: 47 CFR 15.247 and 15.407 (law.cornell.edu); documentation.meraki.com: AFC, channel planning, regulatory domains, EU compliance, Wi-Fi 6E FAQ; wi-fi.org: 6 GHz regulations by country; etsi.org and itu.int (read, not cited).
- With WebFetch, one page per message: 9800 guide 17.18, "Countries and Regulations" and "Automated Frequency Coordination" (extracts, not whole pages).
- No refusal, no instruction addressed to an AI seen.

## Doubts

- Question 4: the extract of the 17.18 page puts the shutdown of the bands before `ap country`. It is also the order of the chapter. The page's order for several countries is unclear, so no question uses it.
- Question 6: the return of an indoor access point to low power is a rule in the Meraki AFC guide. The 9800 guide only says that an access point "might" fall back, so the question names the dashboard. The stem says that the access point keeps its channel and its clients.
- Question 5: France comes from the Wi-Fi Alliance map ("5925/5945-6425 MHz"). The range is printed in the stem. No question uses a European 6 GHz power limit.
- Question 8: "from an external system" covers the controller, which acts as a proxy between the access point and the AFC system.
- Question 10: the AFC densities are invented values.

## Not repeated from the mock exam

The 32 bank questions on these objectives were read first. Close subjects with another decision: question 6 and `eirp-sp-density-80mhz`, `eirp-lpi-wider-channel`; question 7 and `eirp-us-24-multipoint`, `eirp-us-58-point-to-point` (here: find the radios above the limit among five); question 8 and `reg-order-dfs-events`; question 10 and `band-germany-channel-plan`.

## Chapter to complete / correct

- Chapter 21, section `eirp-limits`: nothing false. It can add that, in the US, an outdoor access point in 5.150–5.250 GHz and an outdoor standard power access point in 6 GHz are also limited to 21 dBm EIRP above 30 degrees of elevation. Source: https://www.law.cornell.edu/cfr/text/47/15.407 (a)(1)(i) and (a)(4).
- Chapter 21, section `country-setting`, "The country code sets the legal bands, channels and power.": add that in an RF group, all the controllers need the same countries in the same order, and that the country list of the RF group leader decides the channels of the members. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_countries_and_regulations.html
- Chapter 21, section `six-ghz-classes`, "The US rules also have a geofenced variable power class (24 dBm).": add the density of 11 dBm/MHz and the need for a geofencing system (questions 3 and 9 give what decides). Source: https://www.law.cornell.edu/cfr/text/47/15.407 (a)(7) and (m).
