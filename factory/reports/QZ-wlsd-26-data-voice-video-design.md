# QZ-wlsd-26-data-voice-video-design — quiz of chapter 26 (2026-12-23)

File: `content/wlsd/quizzes/26-data-voice-video-design.yaml`. `check-quiz.ts`: 0 problem, 0 warning.

- 10 questions: single 7, multi 1, dragdrop 1, ordering 1. Objectives: 2.4.1 three, 2.4.2 seven. Difficulty 1, 1, 2, 2, 2, 3 × 5.
- Right answers of `single`: a 1, b 2, c 2, d 2. The right answer is the longest option in 1 of 7.
- Arithmetic redone: levels after a power change, radios per band, airtime of multicast and unicast, airtime of beacons, links and channels of the four plans.

## Sources read

- WebFetch (extracts): best practices guide of the 9800 (characters 100,000 to 324,861); Media Stream and QoS chapters of the 17.18 guide (the QoS chapter isn't cited in the end).
- Phone 9821 guide: WebFetch couldn't read the PDF but stored it outside the repository; its text was extracted into the private scratch folder and read whole.
- Meraki VoIP and high density guides: plain `curl`, HTTP 200.

## Doubts

- `wlsd-qz-26-08`: airtime by simple division, said in the stem ("Ignore the overhead"). The rule "multicast leaves at the lowest mandatory rate" is in the best practices guide and in the stem.
- `wlsd-qz-26-09`: the proportional rule for beacons is a simplification of the designer, given in the stem.
- `wlsd-qz-26-10`: the DFS limits (channels 52 to 144) and the number of channels are in the case, not to be known. Channel 165 isn't in the plans.

## Neighbors to compare

- `wlsd-qz-26-02` with `wlsd-2d-vv-before-the-first-phone` (20 MHz is one of two answers there). The stem gives the density, because the sample configuration of the 9821 guide uses 40 or 80 MHz. A first draft on the targets of the phone repeated `wlsd-qz-12-03` and was replaced.
- `wlsd-qz-26-07` with `wlsd-2c-coverage-count-or-airtime-count`: here the two bands are counted apart.
- `wlsd-qz-26-08` with `wlsd-2d-vv-picture-for-four-viewers`: here a comparison of five costs.
- `wlsd-qz-26-09` with `wlsd-2d-vv-before-the-first-phone`: here one change is enough, found by calculation.

## Chapter to complete / correct

- **26-data-voice-video-design**, section `data-design`, sentence "It also calls an SNR of 25 dB or more a good link.": in the extract read today, the sentence of the best practices guide on 25 dB ("Cisco recommends that the link SNR be 25 dBm or greater.") concerns the backhaul links of a **mesh** network, not the clients. To check on the page, then remove the sentence or name another source (Meraki's VoIP guide and the 9821 guide give 25 dB for voice). No question uses 25 dB as a Cisco value for data. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- **26**, section `compare`, line "QoS profile", value "Platinum" for voice: the best practices guide says "For voice SSIDs it is recommended to use the "Fastlane" auto-qos profile (and not the voice profile).", while the 9821 guide says "Set Quality of Service (QoS) to Platinum". The two pages speak of different objects (Auto QoS and metal profile). Optional: name the source of "Platinum". No question opposes them. Same source, and https://www.cisco.com/c/dam/en/us/td/docs/voice_ip_comm/cuipph/9821/deployment_guide/wp9821-wlan-deployment-guide-abbr.pdf

## Access and rules

- **Rule slip, once**: two www.cisco.com WebFetch calls (last part of the best practices guide, and the Media Stream chapter) went out in the same message. Every other www.cisco.com WebFetch was alone. No `curl` on that site.
- No refusal, no instruction addressed to an AI in what was read. No git command, no sub-agent, no page saved in the repository.
