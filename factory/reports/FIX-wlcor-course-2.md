# FIX-wlcor-course-2 — course correction pass, WLCOR chapters 21 to 24 and their quizzes

Date: 2026-12-23. Four chapters and one quiz changed. Section markers, ids, objectives, types, difficulty and `status: draft` are unchanged. No bank question becomes wrong.

Checks: `npx tsx factory/check-quiz.ts wlcor` → 0 problem, 0 warning; `npx tsx factory/check-cert.ts wlcor` → 0; `npm run -s content:validate -- --cert wlcor` → 0 problem, 0 warning. Lengths (`wc -w`): 2,302, 2,310, 2,310 and 2,219 words (2,120 to 2,179 before).

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `MW/` = `https://documentation.meraki.com/Wireless/`; `WP/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/technotes/8-3/b_RRM_White_Paper/`. "via" = not opened in this pass; the fact comes from the report named.

## Changed files

**`21-regulators-bands-eirp.en.md`**
- Corrected: `wireless country FR` in place of `ap country FR`, which is deprecated since IOS XE 17.3.1 but still works (not flagged by earlier reports; chapter 41 already had the current form). `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/command-reference/b_wireless_cr/configuration-commands-a-to-f.html`
- Added: channels and power common to several countries; same countries in the same order in an RF group. `CG/m_countries_and_regulations.html`
- Added: a valid country in the AP join profile wins over the one of a single access point. `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/217734-connect-and-join-a-row-domain-access-po.html`
- Added: 30 minutes of non-occupancy after radar; end of the next day after a missed AFC contact; geofencing system of the variable power class. `https://www.law.cornell.edu/cfr/text/47/15.407`
- Added: reduced neighbor report; late discovery outside the preferred scanning channels. `MW/Operate_and_Maintain/FAQs/Wi-Fi_6E_Frequently_Asked_Questions`
- Reworded: the European low-power indoor limits are attributed to the CEPT decision (via C-wlcor-2).

**`22-standards-modulation-mimo-mlo.en.md`**
- Added: one line each for 802.11k, r and v. `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/221671-understand-802-11r-11k-11v-fast-roams-on.html` (via QZ-wlcor-22)
- Added: Passpoint. `https://www.wi-fi.org/explore-all-technologies`
- Added: downlink OFDMA exchange, OFDM for management and control frames, whole channel for older clients. `MW/Design_and_Configure/Architecture_and_Best_Practices/Wi-Fi_6_(802.11ax)_Technical_Guide`
- Added: mode without STR. `MW/Design_and_Configure/Architecture_and_Best_Practices/Wi-Fi_7_(802.11be)_Technical_Guide`
- Added: isolation between 5 and 6 GHz. `https://www.cisco.com/c/en/us/products/collateral/networking/wireless/wifi7-future-of-wireless-dg.html` (via Q-wlcor-2b)

**`23-channel-width-rrm.en.md`**
- Corrected: DCA thresholds (5, 15, 30 dB) no longer labeled "5 GHz"; the page gives no band. `CG/m_rrm_c9800.html`
- Corrected: default width. The 17.18 guide says 20 MHz, the best practices say `best`; the chapter says that the pages disagree. `CG/m_rrm_c9800.html`; `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`
- Added: case-sensitive RF group name, freeze mode. `CG/m_rrm_c9800.html`
- Added: 160 MHz maximum by default in 6 GHz, 320 MHz enabled in the RF profile. `CG/m_wi-fi-7_operations.html`
- Added: the RF profile overrides the global RRM settings. `https://www.cisco.com/c/en/us/td/docs/wireless/controller/technotes/8-8/b_C9800_rrm_dg.html`
- Added: margin of TPC (more than 6 dB to lower, more than 3 dB to raise), attributed to the white paper. `WP/b_RRM_White_Paper_chapter_0101.html`
- Added: four steps of a TPC run on the dashboard (quiz question 9), RRM settings kept for seven days. `MW/Operate_and_Maintain/User_Guides/Monitoring_and_Reporting/Auto_RF%3A__Wi-Fi_Channel_and_Power_Management`

**`24-topologies-frame-types.en.md`**
- Corrected: beacons use the lowest mandatory rate, and each SSID has its own beacon in 2.4 and 5 GHz only. Best practices page (above).
- Added: 6 GHz, one beacon for up to four WLANs. `CG/m_wi-fi-7_operations.html`
- Added: DTIM period. `CG/m_wlan_9800.html` (via FIX-wlcor-bank-standards)
- Added: message 3 excludes a wrong shared key (quiz question 10). `https://www.cisco.com/en/US/docs/wireless/wlan_adapter/secure_client/5.1.0/administration/guide/C1_Network_Security.html` (via QZ-wlcor-24)
- Added: complete handshake without an address, so DHCP or the client VLAN (quiz question 6). It follows from the sequence of `MW/Design_and_Configure/Architecture_and_Best_Practices/802.11_Association_Process_Explained` (via QZ-wlcor-24).

**`quizzes/21-regulators-bands-eirp.yaml`**
- Question 4: `wireless country` in the stem in place of `ap country FR`. The answer is unchanged.

Quizzes 22, 23 and 24: reread, unchanged. The facts that they use are now in the chapters or in the stems.

## Settled without a change

- Chapter 23, event-driven RRM: the 30 seconds and the three hours are both in `CG/m_rrm_c9800.html` (end of the page).
- Chapter 23, coverage hole detection runs on the controller of each access point, not on the RF group leader: `WP/b_RRM_White_Paper_chapter_0110.html` (older controllers; no 9800 page read says it).
- Chapter 23, FRA interval equal to or longer than the DCA interval: RRM deployment guide (above).
- Chapter 22, a WLAN without Wi-Fi 7 security is offered as 802.11ax; no OWE transition with 802.11be: `CG/m_wi-fi-7_operations.html`.
- Chapter 21, `ap country` and `wireless country` both appear in the 17.18 procedure; the command reference recommends the second.

## Not confirmed / left as is

- Chapter 24, SAE: RFC 7664 says that authentication fails when the confirm message isn't valid, and `CG/m_wpa3.html` describes commit and confirm. No page read says in one sentence that they travel in 802.11 authentication frames; note 220712 shows it in figures only (FIX-wlcor-bank-standards).
- Chapter 21, European limits in 6 GHz: CEPT decision, on a host that isn't in `lib/vendors.ts`. European 5.150–5.350 GHz "indoor": value of the Meraki table; newer European rules not checked.
- Chapter 21, switch-off of the 6 GHz radio of an outdoor access point without AFC: Meraki guide and US rule; the 9800 guide isn't as clear.
- Chapter 23, 25 channels of 20 MHz in 5 GHz: counted from 36 to 165. The Meraki RRM page says 28, without a list.
- Chapter 23, TPC formula and margin: white paper for older controllers, now named in the text.
- Quiz 24, question 5: one reference is an expired IETF draft; no current accepted page with this table was found.
- Not added, because no question relies on them: 21 dBm limit above 30 degrees of elevation (US, outdoor); the country list of the RF group leader decides for the members; number of 320 MHz channels at standard power (one in the US, two in Canada); U-NII-2C channels absent from the default DCA list (best practices).

## Priority for the human review

- Chapter 21, `wireless country`: when a wrong country is replaced, the old one must be removed with the form of the command that created it (17.18 guide). The chapter doesn't show this step.
- Chapter 23, TPC margin and default width.
- Chapter 24, wrong SAE password discovered before the association.

## Access

- **Two slips on www.cisco.com**: the two white paper chapters were fetched in one message, and note 217734 went out with a local search in the same message. The other fetches were alone. No curl on that site.
- WebFetch returns extracts, not whole pages; long pages were read in part. Other sites were read with curl. No refusal, and no instruction addressed to an AI was seen in a page. No git, no sub-agent, no page saved in the repository.
