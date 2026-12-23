# QZ-wlcor-14-interference-noise-snr — quiz report (2026-12-23)

`content/wlcor/quizzes/14-interference-noise-snr.yaml`: 10 questions: 1.2.2 = 7 (02, 03, 04, 05, 06, 08, 10), 1.2.4 = 3 (01, 07, 09). Types: 6 single, 1 multi, 2 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The correct answer is never strictly the longest option of a `single`; positions c, a, d, c, a, b. The order of 09 was recomputed with a script.

## Sources

- www.cisco.com with WebFetch (extracts): 17.18 guide chapters CleanAir, Managing Rogue Devices, Classifying Rogue Access Points; Wi-Fi 6E white paper (3 dB of SNR for each doubling of the width); RF Power Values.
- Meraki with curl: SNR, channel planning, common sources of interference, Air Marshal.

## Doubts

1. 10: the diagnosis (retries for overlapping channels, busy channel for the same channel) combines the channel planning page and the interference page; the measurements are invented. The stem says that the air quality counts only non-Wi-Fi sources, as CleanAir does when the rogue contribution is off (default).
2. 06: the exhibit isn't a device output. That less power and narrower channels reduce contention is the teaching of the chapter; the extracts read give the principle (neighbors on different channels), not both remedies in one sentence.
3. 03: the guide defines a rogue as "any unauthorized network device". The question uses the chapter's wording, "detects and doesn't manage", and says "probably" about the neighbors.
4. 08: the case of the router on an office socket (shut the port) is general practice, not a sentence of the guide.
5. PMF and containment, BSS coloring in detail and SNR thresholds of the fast modulations aren't tested.

## Access

No refusal, no instruction addressed to an AI, no git, no sub-agent. The www.cisco.com fetches made for this chapter were each alone in their message.

## Chapter to complete / correct

- Section "rogue-access-points", "a rogue is any device that the wireless network detects and doesn't manage": the 17.18 guide writes "A rogue device is any unauthorized network device". The two agree in practice (the guide has the classes Friendly, Internal and External), so this is optional. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_manage_rogue.html
