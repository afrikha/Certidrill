# C-wlcor-2 — course report (2026-12-23)

## Files

| Chapter | Words (`wc -w`) | Objectives |
|---|---|---|
| `14-interference-noise-snr.en.md` | 2,156 | 1.2.2, 1.2.4 |
| `15-antennas.en.md` | about 2,100 | 1.4.1 |
| `21-regulators-bands-eirp.en.md` | about 2,180 | 2.1.1, 2.2.1, 2.2.2 |
| `22-standards-modulation-mimo-mlo.en.md` | 2,162 | 2.1.2, 2.1.3, 2.3.1, 2.3.3 |

Check: `npx tsx factory/check-cert.ts wlcor 14-interference-noise-snr 15-antennas 21-regulators-bands-eirp 22-standards-modulation-mimo-mlo` → 0 problem for the four chapters. RF figures (PSD to EIRP, noise per width, footprint, front to back, data rates) recomputed by script or by hand.

## Pages read today

www.cisco.com pages were read with WebFetch, which returns extracts chosen by a tool; several were read in part. Other sites were read with curl.

- **9800 guide 17.18** (`https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`): `m-clean-air.html`, `m_manage_rogue.html`, `m_classify_rogue_aps_ewlc.html`, `m_countries_and_regulations.html`, `m_afc.html`, `m_6-ghz_band_operations.html`, `m_wi-fi-7_operations.html` (first 100,000 characters).
- **Cisco notes and papers**: `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html`; `https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/ghz-unlicensed-spectrum-reg-wp.html`; `https://www.cisco.com/c/en/us/solutions/collateral/enterprise-networks/802-11ax-solution/nb-06-wi-fi-6e-wp-cte-en.html` (3 dB of SNR per doubling); `https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/212892-802-11ac-wireless-throughput-testing-and.html` (MCS table); `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/221688-identify-and-locate-a-rogue-ap-client-on.html`; `.../217734-connect-and-join-a-row-domain-access-po.html`; `.../223061-migrate-to-wi-fi-7-and-6ghz.html` (same folder).
- **Antennas**: `https://www.cisco.com/c/en/us/products/collateral/wireless/aironet-antennas-accessories/product_data_sheet09186a008008883b.html` (first 100,000 characters); `https://www.cisco.com/c/en/us/td/docs/wireless/technology/mesh/8-0/design/guide/mesh80/m_mesh-network-components.html` (beamwidth, polarization; old, principles only); `https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/guide-c07-742311.html` (nulls, warehouses); `https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/cw9174-deployment-guide.html` (10 to 15 feet, 18 feet).
- **documentation.meraki.com**: SNR and signal strength, interference sources, channel planning, RF spectrum, Air Marshal, regulatory domains, EU compliance, AFC, antenna FAQ, modulation, Wi-Fi 6 and Wi-Fi 7 technical guides, SU-MIMO/MU-MIMO/beamforming, throughput.
- **Standards and law**: `https://www.law.cornell.edu/cfr/text/47/15.247` and `/15.407` (copy of the US rules); ECC Decision (20)01 amended 8 November 2024, `https://docdb.cept.org/download/4576`; IEEE 802.11 and 802.11be pages, IEEE timelines; wi-fi.org (MAC/PHY, security, certification, 6 GHz regulations by country); itu.int, etsi.org, soumu.go.jp (role of each body).

## Doubts (question writers: read this)

1. **European 6 GHz limits** (23 dBm, 10 dBm/MHz, 14 dBm for very low power) come from the CEPT decision, not from the text of the European Union. The Union's decision could not be opened (see Access). `docdb.cept.org` is not in `lib/vendors.ts`, so a question on these European values has no accepted reference today: avoid it, or give the limit in the stem. The US values have accepted references: `www.law.cornell.edu` (`/cfr/text/47/`) is now in `lib/vendors.ts`, and the Cisco RF guide and 6 GHz white paper cover the US classes.
2. **European 5.150–5.350 GHz "indoor"** is the value of the Meraki EU table. Newer European rules may allow some outdoor use of 5.150–5.250 GHz: not checked. No question should decide on that.
3. **Number of 5 GHz channels in the US**: 23 in the Cisco RF guide and the Meraki page (which stop at 140 and 161), 25 in CCNA and in chapter 23. Chapter 21 says "more than 20". Don't ask for the number.
4. **802.11n and 80 MHz**: the Meraki Wi-Fi 6 guide shows 80 MHz for 802.11n. The standard stops at 40 MHz, which the chapter uses. No question on this row with that page as a reference.
5. **Year of 802.11ac**: the IEEE document is 802.11ac-2013, Meraki says 2014. The chapter gives no year.
6. **Wi-Fi 7 WLAN with the wrong security**: the 17.18 guide says that it is downgraded to 802.11ax; the migration note says in one place that the client is rejected. The chapter follows the guide. No question on the client's fate.
7. **Mandatory and optional functions of Wi-Fi 7** (multi-link and puncturing mandatory, 320 MHz and 4096-QAM optional) come from the Meraki guide only. The Wi-Fi Alliance page lists the functions without that split.
8. **SNR of 25, 31 and 42 dB** for 256-, 1024- and 4096-QAM: approximate values of one Meraki guide. A question must give the threshold in the stem or exhibit.
9. **PMF and rogue containment**: Meraki says that containment doesn't work in 6 GHz. The 9800 guide describes "Contained Pending" with PMF, and a limited PMF containment from 17.12.1 in local mode. No question on "is it possible on the 9800".
10. **How the 9800 knows that a rogue is on the wired network**: neither rogue page explains it. The chapter only gives the result (Threat, Malicious).
11. **Wall mounting of APs with internal antennas**: Meraki accepts it, Cisco's 9120 guide advises against it without a right-angle bracket. A question must state the pattern of the antenna.
12. **Air quality "above 85 is good"** and the thresholds are from the 9800 guide. "Zero is poor" is in the same sentence.
13. **AFC fallback**: the switch-off of the 6 GHz radio of an outdoor AP is in the Meraki guide; the 9800 guide only says that an AP "might" fall back to low power.
14. General RF knowledge, without a page that states it word for word: sum of two equal noise sources (+3 dB), meaning of the front-to-back ratio and of side lobes, uses of the Yagi antenna, footprint triangle, loss of signal when polarizations are crossed (no figure is given on purpose).

The model names, MAC addresses and measurements in the exhibits are examples. The rogue and multi-link outputs use fields shown in the Cisco pages, shortened.

## Access

- **One slip**: the WebFetch of `m_classify_rogue_aps_ewlc.html` (www.cisco.com) went out in the same message as a local shell command. All the others were alone.
- **Refusals, not retried**: `eur-lex.europa.eu` (202 with an empty page, a robot check) for decisions 2021/1067 and 2022/179; `www.tele.soumu.go.jp` (403); `www.ofcom.org.uk` (403).
- `wlanrf.html` of the Enterprise Mobility 8.5 guide is too large for WebFetch: not read.
- No page addressed an instruction to an AI. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- None known. The correction pass can check the European values of chapter 21 if an accepted source is found.
