# Q-wlsd-1d — questions for 1.6.1, 1.7.1 and 1.7.2 (2026-12-23)

## Result
- 39 files in `content/wlsd/questions/survey/`, prefix `wlsd-1d-`: 1.6.1 = 16 (`pred-`), 1.7.1 = 7 (`tool-`), 1.7.2 = 16 (`met-`).
- Types: single 28, multi 7, dragdrop 3, ordering 1. Difficulty: easy 11, medium 18, hard 10. Exhibits: 15 (38 %).
- Correct positions of the `single`: a 7, b 7, c 8, d 6. The correct option is strictly the longest in 2 of 28.
- `shuffle: false` on 4 questions (numbers in ascending order).
- `CERT=wlsd npx tsx factory/validate.ts --prefix wlsd-1d-`: 0 problem. `content:validate`: 0 problem, 0 warning.

## Rule slip
- **One www.cisco.com WebFetch was not alone in its message**: the Catalyst Center maps page went out together with a local Bash command (a listing of the scratch folder). The three other www.cisco.com fetches were alone in their messages. No `curl` on that site, no git command, no sub-agent.

## Sources read
| Page | Read as | Used for |
|---|---|---|
| https://www.cisco.com/c/en/us/support/docs/wireless/5500-series-wireless-controllers/116057-site-survey-guidelines-wlan-00.html | WebFetch extract | when a predictive survey fits, load value out of 255, 25 dB, bleed-through between floors, client power |
| https://www.cisco.com/c/en/us/td/docs/wireless/technology/vowlan/troubleshooting/vowlan_troubleshoot/8_Site_Survey_RF_Design_Valid.html | WebFetch extract | loss, jitter and retries as criteria (the limits are in the stems) |
| https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html | WebFetch extract, first 100,000 characters | more than 10 % of utilization in an empty venue, bodies |
| https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/m_work-with-wireless-2d-and-3d-maps.html | WebFetch extract, first 100,000 characters | heat maps are predictions, planned access points |
| https://docs.hamina.com/hamina/ : `basics/heatmaps`, `simulation/walls`, `simulation/attenuating-objects`, `simulation/capacity-planning`, `simulation/align-floors`, `simulation/access-points`, `guides/scaling-maps`, `guides/surveys-to-design`, `guides/channel-planning`, `onsite/site-surveys`, `live/cisco-catalyst-center` | curl, main passages | scale, walls, loss per meter, clients per radio, height, power without gain, maps, estimate radius, learned losses, export without walls |
| https://www.ekahau.com/products/ ; https://www.oscium.com/products/chanalyzer/ | curl | purpose of the tools, hardware needed |
| https://www.ekahau.com/blog/ : `validating-your-wireless-design-with-a-wi-fi-site-survey`, `how-to-measure-wall-attenuation-for-spotless-wi-fi-network-designs` | curl | background only: `lib/vendors.ts` accepts `/products/` alone on this host |
| documentation.meraki.com: SNR, channel planning, poor performance, RF spectrum, high density, throughput, location pages | curl, main passages | SNR, overlapping channels, share of the airtime, 20 MHz in high density, data rate against throughput, three access points |

- The Hamina pages carry a line that points AI readers to an `llms.txt` index: ignored. Two guessed addresses answered 404. No refusal (401, 403, 429).

## Figures (invented, recomputed)
- `pred-hall-longer-than-plan`: 90 x 40 / 240 = 15; 108 x 48 = 5,184; / 240 = 21.6, so 22.
- `pred-partitions-worse-than-planned`: +5 dB per partition: -65, -68, -63, -65, -68.
- `pred-antenna-gain-entered-twice`: 24 + 7 = 31 against 24; -64 - 7 = -71. `pred-tablet-power-in-the-model`: 17 - 11 = 6 dB, so -70.
- `pred-clients-per-radio-map`: 74 + 22 + 24 = 120, limit 50 per radio.
- `met-load-value-of-four-aps`: 96, 84, 118, 101 / 255 = 37.6, 32.9, 46.3, 39.6 %. `met-room-for-the-spectrum-analyzer`: noise -92, -78, -92, -92 dBm.
- `met-airtime-given-back`: 0.7 x 50 = 35 %. `met-raw-readings-and-contract`: SNR 24 dB; 97 / 255 = 38 %; 204 / 1,200 = 17 %; 9 / 600 = 1.5 %.
- `met-who-fills-the-channel`: 8 + 52 + 4 = 64 %. `met-office-with-wider-channels`: width x 4 = 6 dB more noise.

## Doubts
1. **`tool-design-sent-to-catalyst-center`**: "the export doesn't contain the walls" is what Hamina's page says today ("currently"); the stem lists the content of the export, which decides. Check it again before publishing.
2. **Behavior of one tool, given in the stem**: mode without walls, circle around a measurement, power without antenna gain, automatic scale. These come from Hamina's pages; the stems say "a planning tool" and state the behavior, except the height of the access point (`pred-one-weak-access-point`), which is Hamina's behavior and is shown by the values.
3. **`met-arena-without-visitors`**: the 10 % belongs to Cisco's guide for large public networks only. The explanation names it; the stem excludes neighbors and noise.
4. **`met-office-with-wider-channels`**: the 6 dB of noise is a calculation (WLCOR subject), not on the page referenced. The answer rests on the number of cells and the utilization of the exhibit.
5. **`pred-dd-difference-to-wrong-input`**: the causes are design reasoning, as in chapters 16 and 17 (doubt of C-wlsd-2). Each target gives the pattern that decides, and the stem says that a single input was wrong.
6. **`pred-order-of-the-work`**: the stem states when the walls are drawn and when the access points are placed, because no official page fixes the order.

## Overlap to watch
- `wlsd-1c-`: only its 16 questions on 1.3.1 existed when this batch was compared. One question here (a channel that a Wi-Fi scanner shows as empty) was replaced, because `wlsd-1c-scan-lists-no-network` tests the same decision. Still to compare: the results tables of 1.4.1 and 1.5.1 with `met-dd-readings-to-cause`, `met-before-and-after-the-change`, `met-average-of-a-floor` and `tool-circle-around-each-measure`.
- `pred-three-inputs-still-missing` is near `wlsd-1b-missing-input-wall-loss`: here the wall losses are known, other inputs are missing.
- `pred-five-floors-five-models` is near `wlsd-1b-floors-stacked-aps`: here the flaw is the model, there the positions.
- `pred-rack-rows-drawn-as-walls` is near `wlsd-1b-rack-loss-per-meter`: here how to draw the racks, there a calculation.
- `pred-tablet-power-in-the-model` is near `wlsd-1a-handset-not-heard`: here the reading of the maps after a correction, there the design change.
- `met-load-value-of-four-aps` uses the same conversion as `wlcor-1b-qbss-channel-use`.

## Chapter to complete / correct
None.
