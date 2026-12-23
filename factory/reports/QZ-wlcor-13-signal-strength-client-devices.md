# QZ-wlcor-13-signal-strength-client-devices — quiz report (2026-12-23)

`content/wlcor/quizzes/13-signal-strength-client-devices.yaml`: 10 questions: 1.2.1 = 5 (01, 03, 08, 09, 10), 1.2.3 = 5 (02, 04, 05, 06, 07). Types: 6 single, 1 multi, 2 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The correct answer is never strictly the longest option of a `single`; positions a, d, c, b, c, b. The usable schemes of 09 and 10 were recomputed with a script.

## Sources

- www.cisco.com with WebFetch (extracts): RF Power Values (23231), RF reference guide (characters 0 to 100,000), CW9166I power and sensitivity tables, Device Analytics (17.18 guide), site survey guidelines (116057), Wi-Fi 6E client note (220526).
- With curl: Meraki pages on SNR and high density; Microsoft Learn, netsh wlan.

## Doubts

1. 09 uses the sensitivities of one access point guide, attributed to a tablet. 10 uses values close to them for the access point and invented ones for the phone. Everything is in the exhibit; no model is named.
2. 05: the reading of the rate (`m11 ss2`) isn't tested (doubt 11 of C-wlcor-1). No device model decides. The unused source, `show ap dot11 5ghz summary`, shows the channel and power of the radios, as in the mock-exam question `wlcor-1a-power-level-number`; its page wasn't opened again.
3. 08: the unused cause (RX-SOP) is excluded because the access point still measures the client. This is general reasoning, not a sentence of a page.
4. 02: no page describes this exact diagnosis. The survey note says that adapters differ in sensitivity and antenna.
5. 04: the 6 dB for four antennas is the figure of the RF reference guide.

## Access

No refusal, no instruction addressed to an AI, no git, no sub-agent. The www.cisco.com fetches made for this chapter were each alone in their message.

## Chapter to complete / correct

- No wrong sentence found in chapter 13.
- For information, section "client-devices": "Model and operating system that some Apple, Samsung and Intel devices send themselves". The 17.18 page also describes MacBook analytics from IOS XE 17.12.1 (model sent in 11k action frames), and says that iPhones and iPads that don't send these frames are classified with HTTP and DHCP. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_device_ecosystem.html
