# C-wlsd-4 — course chapters 24 to 27 (2026-12-23)

Files: `content/wlsd/course/chapters/24-rrm-ai-enhanced-rrm.en.md`, `25-rf-radio-profiles-rx-sop.en.md`, `26-data-voice-video-design.en.md`, `27-location-design-spaces.en.md` (2,120 to 2,160 words each). `check-cert.ts` on the four chapters: 0 problem. All the invented cases were recomputed.

## Sources read

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`. `www.cisco.com` pages were read with WebFetch, which returns extracts: check the wording before quoting.

- **24**: `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/ai-enhanced-rrm-dg.html`; `CG/m_chd_ewlc.html`; `CG/m_rrm_c9800.html`; `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`; `https://www.cisco.com/c/en/us/td/docs/wireless/controller/technotes/8-3/b_RRM_White_Paper/tpc.html` (AireOS period, principle only).
- **25**: `CG/m_config_model.html`; `CG/m_rx_sop_ewlc.html`; `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/newconfigmodel/b_catalyst-9800-configuration-model/m_configuring-profiles.html`; best practices guide; `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html` (first 100,000 characters).
- **26**: `https://www.cisco.com/c/dam/en/us/td/docs/voice_ip_comm/cuipph/9821/deployment_guide/wp9821-wlan-deployment-guide-abbr.pdf` (whole text); best practices guide; Meraki high density and VoIP guides; WLSI chapters 21 and 32 for QoS and Media Stream (not reread on Cisco pages).
- **27**: `https://documentation.meraki.com/Wireless/Design_and_Configure/Deployment_Guides/Location_Deployment_Guidelines` (whole text); `CG/m_ss-location-anylocate-capabilities.html`; `https://www.cisco.com/c/en/us/td/docs/wireless/spaces/config-guide/ciscospaces-configuration-guide/m-device-placement.html`; Catalyst Center 2.3.7 maps chapter (first 100,000 characters); `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html`; WLSI chapters 41 and 52 (10 meters, Direct Connect limits, tethering).

## Doubts (no question may depend on them)

**24**
- Loss of the cloud or of Catalyst Center with AI-Enhanced RRM: the deployment guide doesn't describe it. Not in the chapter.
- "Maximum power and weak clients = missing access point", "minimum power and strong signals = too many radios": reasoning from how TPC works, not a Cisco table. The stem must show power, signal and neighbors.
- The 10 to 20 % rule before 6 GHz is stated for replacement of existing access points only; it doesn't replace a survey.
- Coverage hole detection: the 17.18 chapter uses an RSSI threshold, the best practices guide speaks of client SNR. Don't ask which one.
- "About a week" before insights: the guide says that they fill in after "an initial week of learning". No exact number in a question.
- A building left out of AI-Enhanced RRM keeps "default values": the guide doesn't say which.

**25**
- Default RF profiles (High, Typical, Low): rates and thresholds differ between releases of Cisco's guides. Not in the chapter.
- RX-SOP: default, meaning of `auto` and range of `custom` aren't on the 17.18 page. No 6 GHz values: the large venue guide only says that the guidance is the same as in 5 GHz.
- RX-SOP doesn't change what clients hear or what the access point transmits: this follows from the definition (receive threshold of the access point radio).
- The order of work for a dense area (antennas first, RX-SOP last) is the course's method. No ordering question on it.
- Radio profile: the page names antenna count for certain outdoor models and beam steering for the C-ANT9104. Don't say that every access point has these settings.
- Atrium case: the ideal power ignores the margin that TPC uses before it changes a level (WLCOR chapter 23).

**26**
- Admission control: the best practices guide says that it needs 12 Mbps; the 9821 guide disables it. The stem must give the phone's requirement.
- Channel width for phones: the sample configuration of the 9821 guide uses 40 or 80 MHz in 5 and 6 GHz; the chapter says that reuse decides. Don't ask for a width "for voice".
- Channel utilization: 40 % (9821 guide) against 50 % (Meraki VoIP guide). Name the guide or give the target.
- Session timeout: 24 hours or more in the 9821 guide, 8 hours in the best practices guide. The chapter says "long".
- Video: no recent Cisco design guide. Conference = voice values is a reading. Give the rates and the usable throughput in the stem.
- Airtime of the common stream: simple division, without overhead. A question must say so and give the usable rate.

**27**
- −67 dBm, 25 dB and three access points come from Meraki only: name the guide or put the target in the stem.
- BLE figures (2.2 m and 4.1 m) are a controlled Meraki test. UWB and FTM: no figure on Cisco's page; search results from the Cisco Community give some, not used.
- RX-SOP against location: that the threshold removes measurements is a deduction. The chapter only asks for a test.
- Monitor mode as a listening radio for location: "support for location" is in WLCOR chapter 44; the "observe without SSID" advice is Meraki's.
- "Cisco Spaces Connect" isn't supported for IoT services (17.18 page); the product isn't explained there. Not in the chapter.
- Site tag for each floor and FlexConnect fast roaming: two documented rules put together. In local mode, roaming across site tags isn't a fault.
- Auto Location asks for "a few" manual anchors; Catalyst Center's own function asks for four. Don't ask the number.

## Chapter to complete / correct

None found in the other courses.

## Access and rules

- **Rule slip, once**: two parts of the best practices guide (www.cisco.com, offsets 100000 and 200000) were requested with two WebFetch calls in the same message. Every other www.cisco.com fetch was alone in its message. No `curl` on that site.
- Meraki pages were read with plain `curl`. Two old addresses answered 404; the current address of the VoIP guide was found with a search.
- WebFetch stored a copy of the phone guide outside the repository; its text was extracted into the private scratch folder.
- No refusal, and no instruction addressed to an AI in what was read. No git command, no sub-agent.
