# Q-wlsd-1a — question report (2026-12-23)

41 standalone questions in `content/wlsd/questions/survey/`, prefix `wlsd-1a-`, English only, all `draft`.

| | |
|---|---|
| Objectives | 1.1.1: 14, 1.1.2: 11, 1.1.3: 16 |
| Types | single 30, multi 7, dragdrop 3, ordering 1 |
| Difficulty | easy 10, medium 21, hard 10 |
| Exhibits | 18 (44 %, above the third that was asked: the measures or the data sheets decide the answer) |
| Right answer in `single` | a 6, b 7, c 9, d 8; longest option in 4 of 30 |

Check: `CERT=wlsd npx tsx factory/validate.ts --prefix wlsd-1a-` → `41 files, 0 problem(s)`. Every calculation is redone in its explanation.

## Sources read

WebFetch returns extracts: check a quote before copying it.

- www.cisco.com: large public networks guide (222000, characters 0–100,000), CW9174 and CW9176 deployment guides, RF reference guide (characters 0–100,000), AFC FAQ, video QoS tutorial (212134), site survey guidelines (116057), Wireless Phone 9821 guide (PDF: WebFetch stored it outside the repository, text extracted in the scratch folder).
- documentation.meraki.com: high density, RF design for enterprise, wireless VoIP, antenna FAQ, outdoor access points. The first four were also read as full text with curl.
- The Meraki VoIP page has a shorter address than the one in C-wlsd-1 (the old one redirects): `.../Cisco_Meraki_Best_Practice_Design/Wireless_VoIP_QoS_Best_Practices`. The questions use the new one.

## Choices

- Clients per radio, throughput per radio, limits of utilization, handset thresholds, delay limits, operating ranges and consumption are always in the stem or the exhibit. They are invented, except the values quoted from a guide.
- Several groups of clients in one room: the stem says that their airtime is added. No total falls where Meraki's rounding (nearest) and the course's (up) differ, unless the stem says "rounded up" (`workshop-two-groups`).
- Heights are clear cases: 2.7 m, 9 m, 11 m, 13 m. Beam widths on the floor come with the formula (`sports-hall-patches`).
- Not used: end of an aisle against above the aisle, VLP, latency and jitter figures as the subject, channel width for voice.
- When this batch was finished, no file of `wlsd-1b-`, `1c-` or `1d-` existed, so the comparison is still to be done.

## Neighbors to compare at the correction pass

- `corridor-corner-handover`, `area-ready-for-handsets` and `handset-not-heard` with 1.5.1 and 1.7.2; `sponsor-ssids` with 1.1.5; `video-in-meeting-rooms` with 1.1.4; `amusement-park-class` with 1.1.4 (region and 6 GHz class).
- `courtroom-listed-ceiling` is close to `wlcor-1d-ceiling-ap-on-the-wall`: here, the ban on visible antennas decides between integrated and external.

## Doubts

- `spain-external-antennas`: rests on the CW9174 guide (6 GHz in standard power only, United States and Canada; dual-band elsewhere). Read it again before publishing.
- `reuse-ceiling-antennas` (CW9174E, some dual-band antennas supported, 6 GHz off) and `old-antennas-that-fit` (CW9163E, older antennas not supported) come from the same FAQ and don't contradict each other: the rule depends on the model.
- `six-outlets-eleven-radios`: the large public networks guide says that with internal antennas the second 5 GHz radio is limited to a low power. The question counts radios only.
- `two-year-replacement`: Cisco's guide speaks of mixing antennas in one area. The requirement that decides is in the stem.
- `sponsor-ssids`: "20 % or more" beyond five SSIDs is Meraki's figure, quoted as such in the stem.

## Chapter to complete / correct

- Chapter 13, section `by-height`, table row "3 to 8 m | External omnidirectional antenna with downtilt". This is Meraki's rule. Cisco's guide for large public networks says "Omnidirectional antennas must not be used at a height above 6m", except high-gain outdoor antennas: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html . Name both sources, and ask no question between 6 and 8 m.
- Chapter 13, section `internal-external`, sentence "An older antenna for 2.4 and 5 GHz isn't made for 6 GHz, and Cisco doesn't support it on an outdoor model with three bands." Correct, but it could add that the indoor CW9174E supports some of them, with its 6 GHz radio off: https://documentation.meraki.com/Wireless/Operate_and_Maintain/FAQs/Frequently_Asked_Questions_regarding_Cisco_Meraki_Antennas . The chapter is near its word limit.

## Access and rules

Each www.cisco.com WebFetch was alone in its message, and no `curl` was used on that site. No git command, no sub-agent, no page saved in the repository. No refusal (401, 403, 429). No instruction addressed to an AI was seen.
