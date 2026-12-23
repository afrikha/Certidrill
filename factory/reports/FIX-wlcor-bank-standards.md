# FIX-wlcor-bank-standards — correction pass, WLCOR question bank, domain `standards`

Date: 2026-12-23. Scope: `content/wlcor/questions/standards/` (110 files, reports Q-wlcor-2a and Q-wlcor-2b). 24 files changed, none created or deleted. Ids, objectives, types and difficulty are unchanged, and every question stays `draft`.

Checks: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-2` → 110 files, 0 problem(s). `npm run -s content:validate -- --cert wlcor` → 0 problem, 0 warning for this domain (3 warnings remain, all in `clients`: `docs.redhat.com` paths). The right answer is the only longest option in 9 of 81 `single` questions. EIRP, density, channel, SNR, TPC, data rate and BSSID figures were recomputed while reading: no error found.

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/`; `MW/` = `https://documentation.meraki.com/Wireless/`.

## Changed files

Rewritten, because another domain has the same decision with the same facts:

- `wlcor-2a-band-clients-6ghz-ssid`: same inventory question as `wlcor-1b-six-ghz-only-inventory`. Now: why some clients find a 6 GHz SSID at once and others late (reduced neighbor report, preferred scanning channels). `MW/Operate_and_Maintain/FAQs/Wi-Fi_6E_Frequently_Asked_Questions`
- `wlcor-2a-reg-row-join-profile`: same case as `wlcor-4b-row-country-ignored` (Argentina missing in the global list). Now: the country of the AP join profile wins over the one of the Advanced tab. `SD/wireless/catalyst-9800-series-wireless-controllers/217734-connect-and-join-a-row-domain-access-po.html`
- `wlcor-2b-frames-order-sae-connection`: same order as `wlcor-5b-order-sae-connection`. Now: only the frames that the laptop itself transmits (message 2, not message 1). `SD/wireless/catalyst-9800-series-wireless-controllers/220712-configure-and-verify-wi-fi-6e-wlan-layer.html`, `SD/wireless-mobility/wireless-lan-wlan/116493-technote-technology-00.html`

Content corrected:

- `wlcor-2a-rrm-dca-sensitivity-low`: release named in the stem; improvements changed to 8, 12, 17 and 34 dB, so that no value lies between 17 and 30 dB. The 17.18 page confirms 5, 15 and 30 dB, without a band. `CG/m_rrm_c9800.html`
- `wlcor-2a-band-canada-standard-power`: IOS XE 17.18 named, because U-NII-6 in Canada is supported from 17.17.1. `CG/m_afc.html`
- `wlcor-2a-band-ai-plan-24ghz`: the right option now names channels 1 and 4 (15 MHz apart); channels 4 and 8 are exactly 20 MHz apart. `MW/Design_and_Configure/Architecture_and_Best_Practices/Channel_Planning_Best_Practices`
- `wlcor-2b-mlo-address-on-air-6ghz`: the rule (a frame carries the addresses of the link) is now in the stem, because no page read states it. `CG/m_wi-fi-7_operations.html`
- `wlcor-2b-mod-read-current-rate`: the `Current Rate` line has the layout of the page. `SD/wireless-mobility/wireless-lan-wlan/212892-802-11ac-wireless-throughput-testing-and.html`

References replaced or added:

- `wlcor-2a-reg-dd-bodies`: 47 CFR 2.100 (ITU, Radio Regulations, conferences) in place of an itu.int path that the validator refuses. `https://www.law.cornell.edu/cfr/text/47/2.100`
- `wlcor-2a-rrm-leader-computes`: 17.18 guide in place of the AireOS white paper. `CG/m_rrm_c9800.html`
- `wlcor-2a-rrm-raise-power-threshold`: TPC formula page added; it gives the direction of the effect. `https://www.cisco.com/c/en/us/td/docs/wireless/controller/technotes/8-3/b_RRM_White_Paper/b_RRM_White_Paper_chapter_0101.html`
- `wlcor-2b-frames-filter-hides-handshake`: page that says that EAPOL frames are transmitted as wireless data frames. `https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/cat9800-ser-primer-enterprise-wlan-guide.html`
- `wlcor-2b-frames-hidden-clients`: current page in place of the mesh guide 8.0. `MW/Troubleshooting_and_Support/Troubleshooting/Analyzing_Wireless_Packet_Captures`

Full page title only:

- `wlcor-2b-frames-6ghz-one-beacon`, `wlcor-2b-mlo-emlsr-client-detail`, `wlcor-2b-mlo-two-causes-no-multilink`, `wlcor-2b-width-320-dca-default`: `CG/m_wi-fi-7_operations.html`
- `wlcor-2b-frames-beacon-rate`: `CG/m_config_band_select_ewlc.html`
- `wlcor-2b-frames-dtim-two`: `CG/m_wlan_9800.html`
- `wlcor-2a-rrm-event-driven`, `wlcor-2a-rrm-fewer-daytime-changes`, `wlcor-2a-rrm-width-changed-alone`: `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`
- `wlcor-2a-band-switch-to-standard-power`: `https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/ghz-unlicensed-spectrum-reg-wp.html`
- `wlcor-2a-reg-fixed-domain-join`: note 217734 (above)

## Doubts settled without a change

- `rrm-tpc-third-neighbor`: formula, third neighbor and direction (how the others hear the access point) are on the white paper page.
- `rrm-event-driven`: the 17.18 guide says that the channel is blocked for three hours; the best practices say that the function is off by default. This also gives the source that QZ-wlcor-23 missed for chapter 23 (three hours).
- `rrm-freeze-channels`: the 17.18 guide says "Locks the channel assignment".
- `rrm-coverage-hole-both`: "meet or exceed", 3 clients, 25 %, 90 seconds confirmed (`CG/m_chd_ewlc.html`).
- `frames-m1-m2-repeat`: note 200072 shows the invalid MIC in message 2, the repeated message 1 and the cause "wrong preshared key".
- `frames-6ghz-one-beacon`: sets of four WLANs, one of them sends the beacons for the set (`CG/m_wi-fi-7_operations.html`).
- `topo-to-ds-frame`: the address table was reread in the IETF draft and matches the exhibit.
- `width-lpi-snr-unchanged` and `width-doubling-two-costs` give opposite results: each stem gives the reason (fixed density, fixed power). Both are in the Wi-Fi 6E white paper.
- `ieee-read-project-list`: the lines for 802.11mf (D4.00) and 802.11bn (D2.20, based on 802.11mf) match the IEEE page read today.

## Not confirmed / left as is

- `frames-where-sae-proves`, `frames-order-sae-connection`: note 220712 shows two SAE authentication frames, then the association request, in its figures. No page read says in one sentence that SAE uses the authentication frames, nor describes a wrong SAE password. No question asks for the symptom.
- `topo-to-ds-frame`: the source is still an expired draft. No current accepted page with this table was found.
- `ieee-read-project-list`: status dated December 2026 in the stem.
- `ieee-common-functions-320`, `width-ap-160-laptop-80` and `wlcor-1b-common-capabilities` use the same principle with different facts and results: kept.
- `band-psc-channel` (which channel is a PSC) and the new `band-clients-6ghz-ssid` (why clients differ) are neighbors: kept.

## Priority for the human review

- `wlcor-2b-frames-where-sae-proves` and `wlcor-2b-frames-order-sae-connection`: the SAE frames are shown in figures only.
- `wlcor-2b-mlo-address-on-air-6ghz`: the rule in the stem comes from the split of the MAC layer, not from a sentence of a page.
- `wlcor-2a-band-clients-6ghz-ssid`, `wlcor-2a-reg-row-join-profile`: new content. If the agents of `rf`, `operation` or `clients` also rewrote their side of a pair, compare again.

## Chapter to complete / correct

- Chapter 21, section on the 6 GHz channels, "Clients also learn about 6 GHz cells from beacons in 2.4 and 5 GHz.": add the name of the element, *reduced neighbor report*. Source: `MW/Operate_and_Maintain/FAQs/Wi-Fi_6E_Frequently_Asked_Questions`
- Chapter 21, section `country-setting`: add that a valid country in the AP join profile wins over the one selected on the access point. Source: note 217734.
- Chapter 24, exam trap "The messages of EAP and of the 4-way handshake (EAPOL) are **data** frames": right; the 9800 roaming primer (see `frames-filter-hides-handshake`) can be added to its sources.

## Access

Each www.cisco.com WebFetch was alone in its message; it returns extracts, not whole pages. No curl on that site. Other sites were read with curl. Some titles come from search results. No refusal, and no instruction addressed to an AI was seen in a page. No git, no sub-agent, no page saved in the repository.
