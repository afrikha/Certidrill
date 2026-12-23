# Q-wlsd-1b — 39 questions, WLSD, domain `survey` (2026-12-23)

Files: `content/wlsd/questions/survey/wlsd-1b-*.yaml`. `CERT=wlsd npx tsx factory/validate.ts --prefix wlsd-1b-`: 39 files, 0 problem.

| | |
|---|---|
| Objectives | 1.1.4: 11, 1.1.5: 11, 1.2.1: 17 |
| Types | single 28, multi 7, dragdrop 3, ordering 1 |
| Difficulty | easy 10, medium 19, hard 10 |
| Exhibits | 15 (38 %) |
| Right answer of the `single` questions | a 5, b 7, c 9, d 7; the longest option in 5 of 28 |

## Rule slip and access

- **One www.cisco.com WebFetch was not alone in its message**: the third part of the 9800 best practices guide went out with a local shell command (`ls`, `sed`). The other 10 of the 11 were alone. No `curl` on that site.
- One guessed iPSK address answered 404 on www.cisco.com; a search gave the right page. `www.ekahau.com` can't be opened by WebFetch: not tried with another client, and not used as a reference.
- No git command, no sub-agent. No instruction addressed to an AI was seen in the extracts.

## Sources

Every page in `references` was read today with WebFetch, which returns extracts: check a quote before copying it. Long pages were read in part: best practices guide (characters 0 to 300,000), RF guide and large public networks guide (0 to 100,000).

Titles: the suffix " - Cisco Meraki Documentation" was added to the titles of the Wireless VoIP QoS and the Site Surveys pages, as on the other pages of that site; the extract showed the title without it.

## Facts that rest on the stem

These values are invented and given in the stem or the exhibit: losses of walls, goods and hand, additional loss in 6 GHz, usable throughput per radio, error of the position, ratio between a location plan and a voice plan, limit of SSIDs per band, one copy of a multicast stream per radio. Every calculation was done again.

## Doubts

- **Location target** (three access points at -67 dBm, perimeter): Meraki's guide. The stems give the target, or present it as the customer's.
- **Voice, two access points at -67 dBm**: Cisco's survey guidelines ("at least two (2) APs heard at -67 dBm or greater at all times"). `voice-design-one-ap` rests on it and names the guidelines.
- **iPSK**: the page says both that WPA3-SAE is supported and that FlexConnect isn't with WPA3. The questions use WPA2 only and name no mode.
- **192-bit mode only with EAP-TLS**: the sentence is on the Meraki page. The extract of Cisco's WPA3 guide doesn't mention EAP-TLS.
- **6 GHz outdoors in the EU**: `terrace-copied-to-europe` follows Cisco's sentence ("only be used indoors, except in the US/Canada"), which the page itself calls temporary. Read it again before publishing.

## Neighbors to compare in the correction pass

Two drafts that repeated a decision of batch 1a (fixed screens on the wire, two-way or one-way video) were replaced. Still close, with a different decision:

- `both-directions-two-repairs` and `wlsd-1a-aisle-both-directions` (antenna gain helps both directions);
- `ready-for-voice-not-location` and `wlsd-1a-area-ready-for-handsets` (table of areas; mine adds location);
- `access-point-against-duct` and `wlsd-1a-exhibition-hall-review` (metal near the antenna).

Batches 1c and 1d had no file yet when this one was finished.

## Chapter to complete / correct

No error found. Three subjects are tested here and missing from chapter `11-requirements-density-security` (section `security-constraint` or `ssid-plan`). It has almost no words left, so cut first:

1. After "Since 140 devices share one key, limit their VLAN to the servers that they need.": identity PSK gives a key and a VLAN to each device or group on one SSID, through RADIUS and the MAC address, so it doesn't suit phones with random addresses. https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/216130-configure-catalyst-9800-wlc-ipsk-with-ci.html
2. Peer-to-peer blocking protects the clients of a WLAN from each other, and must be off where voice or video goes directly between clients. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
3. In the row "WPA3-Enterprise": the 192-bit mode needs EAP-TLS, so a certificate on each client. https://documentation.meraki.com/Wireless/Design_and_Configure/Configuration_Guides/Encryption_and_Authentication/WPA3_Encryption_and_Configuration_Guide

Chapter `12-applications-deployment-types`, section `voice-cell`, row "Overlap with the neighboring cells": add Cisco's goal of two access points at -67 dBm or better at all times. https://www.cisco.com/c/en/us/support/docs/wireless/5500-series-wireless-controllers/116057-site-survey-guidelines-wlan-00.html
