# C-wlsd-1 — COURSE, WLSD (300-110 v1.2), English only (2026-12-23)

Files written in `content/wlsd/course/chapters/`: `00-getting-started.en.md`, `11-requirements-density-security.en.md` (1.1.1, 1.1.5), `12-applications-deployment-types.en.md` (1.1.2, 1.1.4), `13-access-points-antennas-for-a-place.en.md` (1.1.3). Each is under 2,200 words (`wc -w`), but above the 2,000–2,150 target (2,170 to 2,195): a correction pass must cut before it adds. `npx tsx factory/check-cert.ts wlsd` with the four ids: 0 problem.

## Rule slip and access

- **Once**, a www.cisco.com WebFetch (`QoS-SRND-Book/QoSIntro.html`, answered 404) went out in the same message as a WebSearch, against the task's rule. Every other www.cisco.com fetch was alone in its message. No `curl` on that site, no git command, no sub-agent.
- The phone guide is a PDF that WebFetch can't read; WebFetch stored it outside the repository and its text was extracted with `pdftotext` in the scratch folder.
- Two guessed Meraki addresses answered 404; the right page was found by search. No refusal (401, 403, 429). No instruction addressed to an AI was seen.

## Sources (read 2026-12-23)

WebFetch returns extracts: check a quote before copying it. `MP/` = https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/ ; `MW/` = https://documentation.meraki.com/Wireless/

| Subject | Page |
|---|---|
| Site visit, take rate (20 %, 50 %, 100 %), 80,000 seats, 75 clients per radio, limits 200 and 400, 20 MHz | https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html (characters 0–100,000) |
| Throughput estimate (half, then −30 %), radios by throughput and by clients, antenna by height | `MP/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments` |
| Several devices per person, addresses against airtime, application throughputs, 110–185 m2 per access point, wired fixed devices, atrium, not valid for warehouses | `MP/Meraki_Wireless_for_Enterprise_Best_Practices/Meraki_Wireless_for_Enterprise_Best_Practices_-_RF_Design` |
| SSIDs per band, −67 dBm at 5 GHz, Wi-Fi 7 security, OWE with two SSIDs, 6 GHz indoors except US and Canada | https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html (characters 0–300,000) |
| Voice values, DFS, 802.11r, Bluetooth | https://www.cisco.com/c/dam/en/us/td/docs/voice_ip_comm/cuipph/9821/deployment_guide/wp9821-wlan-deployment-guide-abbr.pdf |
| Uplink at −67 dBm for voice | `MP/Cisco_Meraki_Best_Practice_Design/Best_Practice_Design_-_MR_Wireless/Wireless_VoIP_QoS_Best_Practices` |
| Latency, jitter, loss for voice, conference and streaming | https://www.cisco.com/c/en/us/support/docs/quality-of-service-qos/qos-video/212134-Video-Quality-of-Service-QOS-Tutorial.html (2017) |
| Location: three access points, −67 dBm, SNR 25, four times more access points | `MW/Design_and_Configure/Deployment_Guides/Location_Deployment_Guidelines` |
| 6 GHz classes, EIRP by width, end of the AFC grant | `MW/Design_and_Configure/Deployment_Guides/Automatic_Frequency_Coordination` |
| Outdoors = standard power, GNSS modules | https://www.cisco.com/c/en/us/products/collateral/networking/wireless/access-points/automated-frequency-coordination-faq.html |
| External antennas in 6 GHz, CW9174E antennas, operating ranges (0 to 50 °C, −20 to 50 °C), 10–15 ft, 18 ft | https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/cw9174-dg.html |
| CW9176D1 patch, old antennas not supported on CW9163E | `MW/Operate_and_Maintain/FAQs/Frequently_Asked_Questions_regarding_Cisco_Meraki_Antennas` |
| Permanently attached antenna for low power, metal, spacing | https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html (characters 0–100,000) |
| Outdoor operating range | `MW/Design_and_Configure/Architecture_and_Best_Practices/Outdoor_Access_Points:_Deployment,_Environmental,_and_Grounding_Guidance` |

- Chapter 00 rests on R-cisco-35 and A-wlsd (not reread).
- Taken from WLCOR or WLSI chapters, not reread on a page: nine non-DFS channels of 20 MHz in the US, SAE, PMF and transition mode in 6 GHz, 10 m as a good RSSI location result, EU power values (23 and 14 dBm), pattern of a ceiling model fixed on a wall.
- Sites, inventories, survey tables, the 30 dBm limit and the 13 dBi patch are invented and coherent; every calculation was recomputed.

## Doubts (no question may depend on them)

1. **Clients per radio**: 75 (example, large public networks) and about 25 (Meraki, high density). The chapter uses 75 as a given planning value. A question must give the value.
2. **Throughput estimate**: "half, then −30 %" is Meraki's rule. A question must give the throughput per radio, or the rule. Meraki rounds to the nearest whole number; the course rounds up. Avoid a result where the two differ.
3. **Radios as a sum over groups of clients** (chapter 11) is the same arithmetic applied to each group; Meraki's page shows one group only. Give the method in the stem.
4. **Jitter and latency**: the 2017 tutorial gives ranges (150–300 ms; jitter 20–50 ms for voice, 10–50 ms for conferences). Older Cisco papers give 150 ms and 30 ms. Don't ask the figure; ask which application tolerates what.
5. **RF values for video**: no current Cisco page found. "Conference: as voice" is the course's reading. A question must give the target.
6. **Channel width for voice**: the 9821 guide accepts 40 or 80 MHz in 5 and 6 GHz; the high-density guide asks for 20 MHz. State the density. The same phone guide disables call admission control, while WLSI teaches Auto QoS voice with ACM: chapter 26 must choose, no question here.
7. **Location accuracy**: about 10 m (Cisco, RSSI) against up to 3.5 m (Meraki, scanning API v3). Put the expected accuracy in the stem.
8. **Antenna by height**: the 3 m and 8 m limits are Meraki's (the page converts feet loosely); Cisco's guide says 10–15 ft and a test above 18 ft. Use clear cases (2.8 m, 12 m), never 5 m.
9. **6 GHz outdoors in the EU**: the course says no, following Cisco's guide. Very low power exists outdoors in the regulation, with no Cisco access point service described. Don't ask about VLP outdoors.
10. **Integrated directional model in 6 GHz in the EU** (CW9176D1): approval by country not checked. The chapter says "approved in that country"; a question must state it.
11. **Warehouse**: no current Cisco page gives a full method. The CW9174 guide names warehouses, high ceilings and long hallways for the external model. "Patch above the aisle" or "at its end" are both valid: never oppose them.
12. **3 dB beam width on the floor** is geometry, not a coverage limit. Give the formula or the result.

## Chapter to complete / correct

None found in other chapters.
