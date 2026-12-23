# Q-wlcor-2b — questions WLCOR, domain `standards`, objectives 2.3.1 to 2.3.5 (2026-12-23)

50 files `content/wlcor/questions/standards/wlcor-2b-*.yaml`, all `draft`, English only. `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-2b-` → `50 files, 0 problem(s). Types: single=37 dragdrop=3 ordering=2 multi=8`.

| Objective | single | multi | dragdrop | ordering | Total |
|---|---|---|---|---|---|
| 2.3.1 | 6 | 1 | 0 | 1 | 8 |
| 2.3.2 | 9 | 2 | 0 | 0 | 11 |
| 2.3.3 | 9 | 2 | 1 | 0 | 12 |
| 2.3.4 | 4 | 1 | 1 | 0 | 6 |
| 2.3.5 | 9 | 2 | 1 | 1 | 13 |

- Single: 37 and not 36, because the type mix of the task adds up to 49.
- Difficulty: 11 easy (22 %), 27 medium (54 %), 12 hard (24 %). Exhibits in 16 questions.
- Position of the right answer (single): a 8, b 11, c 11, d 7. It is strictly the longest option in 6 of 37.
- SNR, EIRP, MCS 11 and 13 rates and the BSSID count were recomputed with a script; the channel counts and the other rates by hand.

## Sources read today

- **www.cisco.com**, with WebFetch, one page per message, no other call in the message. The tool returns extracts and paraphrases, not full pages, and long pages were read in part. 9800 guide 17.18: Wi-Fi 7 Operations, WLANs, 802.11 parameters and Band Selection, WPA3. Also: 9800 best practices (characters 0 to 100,000 and 185,000 to 285,000), Wi-Fi 7 design guide, Wi-Fi 6E and 802.11ax white papers, throughput note 212892, sniffing note 200527, roaming note 116493, OWE note 222885, Wi-Fi 6E notes 220712 and 220526, cheat sheet 200072, mesh guide 8.0 (hidden nodes), e-learning page 2.1.5.
- **curl**: 17 pages of documentation.meraki.com, RFC 4118, 5416, 7664 and 8110, the pcap-filter man page (tcpdump.org), the Wireshark display filter reference, an IETF draft and an IETF slide deck on the address fields.
- One guessed address of learn.microsoft.com returned 404. No refusal. Microsoft Learn pages point to `llms.txt`: ignored, and no Microsoft page is cited.
- The titles of the www.cisco.com references come from search results or from the title given by WebFetch, not from the HTML of the pages.

## Doubts (review)

- **frames-m1-m2-repeat**: the Cisco page that links an invalid MIC in M2 to a wrong passphrase is a cheat sheet written for an older controller. The behavior is the one of the 4-way handshake. The exhibit combines a capture with the log of the controller, because a capture alone can't tell that a MIC is invalid.
- **frames-where-sae-proves, frames-order-sae-connection**: note 220712 shows the commit and the confirm in authentication frames, but no page read says in one sentence that a wrong SAE password stops the client before the association. The questions only ask where the check takes place and the order.
- **frames-filter-hides-handshake**: that EAPOL travels in data frames is in chapter 24 and in the standard. The two references cover the filter and the frame types, not this sentence.
- **mlo-address-on-air-6ghz**: the 17.18 guide shows a station link address and a BSSID for each band. That the link address is the transmitter address on the air follows from the split of the MAC layer (Meraki guide). No page read says it in these words. The exhibit is a summary, not a `show` output.
- **topo-to-ds-frame**: the address table comes from an expired IETF draft (datatracker.ietf.org). The slide deck gives another order for addresses 3 and 4 of a relayed frame, so no question asks for that order.
- **mlo-str-5-and-6-isolation**: the design guide says that internal interference may prevent STR between 5 and 6 GHz. The question says "a likely reason".
- **width-puncturing-two-aps, width-puncturing-needs-80**: Cisco pages disagree on the steps of puncturing at 320 MHz (20 or 40 MHz) and on 5 GHz (mandatory or optional). The questions use 80 MHz and 40 MHz only.
- **width-160-assistant-advice**: the count of 160 MHz channels is made from the list in the exhibit (channels 36 to 165), not from a page. Channels above 165 aren't mentioned.
- **mod-client-limited-to-1024qam**: the SNR thresholds are in the stem. The Meraki guide says about 42 dB for 4096-QAM and the design guide says more than 43 dB.
- **mlo-two-causes-no-multilink**: it asks why the clients are shown as 802.11ax, as the 17.18 guide describes for a WLAN that doesn't meet the rules. It names no AKM or PMF setting.

No question depends on the unsettled points of `cisco14-pipeline.md`.

## Neighbors in other batches

- width-fastest-at-far-table (best rate) and wlcor-1c-snr-widest-channel (widest channel for an SNR).
- width-lpi-snr-unchanged (SNR) and wlcor-2a-eirp-lpi-wider-channel (EIRP).
- width-ap-160-laptop-80 (data rate) and wlcor-2a-ieee-common-functions-320 (common width and modulation).

## Chapter to complete / correct

No sentence was found wrong. Points tested here that the chapters don't give, or give only in part:

- **Chapter 22**, sentence "In 802.11ax, a client gets one RU for a transmission." Add that a client older than 802.11ax still needs the whole channel, that management and control frames keep OFDM, and the downlink exchange: MU-RTS, CTS, data, block acknowledgment request, block acknowledgments. Source: https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Wi-Fi_6_(802.11ax)_Technical_Guide
- **Chapter 22**, row "**MLMR with STR** | Several | Sends and receives on several links at the same time". Add the mode without STR (both links must be free, not in Wi-Fi 7 certification) and the need for isolation between the radios of the client. Source: https://www.cisco.com/c/en/us/products/collateral/networking/wireless/wifi7-future-of-wireless-dg.html
- **Chapter 23**, sentence "The value `best` turns on DBS, which chooses a width for each access point; a maximum keeps it reasonable." Add that in 6 GHz the default maximum is 160 MHz, and that 320 MHz must be enabled in the RF profile. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_wi-fi-7_operations.html
- **Chapter 24**, sentence "Each SSID on each radio sends its own beacons, at a low mandatory rate so that all clients can read them." Make it exact: the lowest mandatory rate. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- **Chapter 24**, same sentence: add the exception of 6 GHz, where one beacon carries several BSSIDs. Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9166-series-access-points/220526-configure-and-verify-wi-fi-6e-band-opera.html
- **Chapter 24**, row "**Beacon** | … waiting traffic for sleeping clients". Add the DTIM period: buffered broadcast and multicast frames follow every beacon (1) or every second beacon (2). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_wlan_9800.html
