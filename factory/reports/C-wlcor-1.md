# C-wlcor-1 — COURSE, WLCOR (350-101 v1.0), English only (2026-12-23)

Files written in `content/wlcor/course/chapters/`: `00-getting-started.en.md`, `11-radio-wave-propagation.en.md` (1.1.1), `12-rf-mathematics.en.md` (1.3.1), `13-signal-strength-client-devices.en.md` (1.2.1, 1.2.3). `wc -w`: about 2,040, 2,165, 2,165 and 2,175 (the last three are slightly above the 2,150 target, under the 2,200 limit). `npx tsx factory/check-cert.ts wlcor 00-getting-started 11-radio-wave-propagation 12-rf-mathematics 13-signal-strength-client-devices`: 0 problem. Main figures (link budgets, path loss tables, power density, survey case) recomputed with a script.

## Rule slips

**Twice**, a www.cisco.com fetch was not alone in its message: the RF power values note (23231) went with a WebSearch, and the Device Analytics chapter went with a local `date` command. All the others were alone. No `curl` on that site, no git, no sub-agent.

## Sources (read 2026-12-23)

WebFetch returns extracts, not full pages: check a quote before copying it.

- RF reference guide (wall losses, dBm and mW tables, 2.14 dBi, MRC, US 6 GHz classes, client 6 dB below the access point): https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html
- RF power values (dB, dBd, EIRP, sensitivity, 6 dB rule): https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/23231-powervalues-23231.html
- Multipath and diversity: https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/27147-multipath.html
- 9800 best practices (2 dB more at 6 GHz in the first meter, then 6 dB per doubling): https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/guide-c07-743627.html
- Voice design, old (matched power, one-way audio, reciprocal gain, 4, 5 and 9 dB for hand, head and both): https://www.cisco.com/en/US/docs/solutions/Enterprise/Mobility/emob30dg/Voice.html
- RF design, old: https://www.cisco.com/en/US/docs/solutions/Enterprise/Mobility/emob30dg/RFDesign.html
- Mesh site planning, 8.0 (Fresnel formula, 60 to 70 %, fade margin): https://www.cisco.com/c/en/us/td/docs/wireless/technology/mesh/8-0/design/guide/mesh80/m_site-preparation-and-planning.html
- Sensitivity table of chapter 13 (CW9166I, 5 GHz radio, HE20 and HE80, one stream): https://www.cisco.com/c/en/us/td/docs/wireless/access_point/cw916x/cw9166/install-guide/b-hig-cw9166i/tx-power-rx-sensitivity.html
- Client detail output (RSSI, SNR, `m11 ss2`): https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9166-series-access-points/220526-configure-and-verify-wi-fi-6e-band-opera.html
- 17.18 guide: RRM (3 dB steps) `m_rrm_c9800.html`; Device Analytics `m_device_ecosystem.html`, both under https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/
- Site survey guidelines (AP power not above client power, voice cell edge): https://www.cisco.com/c/en/us/support/docs/wireless/5500-series-wireless-controllers/116057-site-survey-guidelines-wlan-00.html
- Meraki, under https://documentation.meraki.com/Wireless/ : `Design_and_Configure/Architecture_and_Best_Practices/Signal-to-Noise_Ratio_(SNR)_and_Wireless_Signal_Strength` ; `…/Conducting_Site_Surveys_with_MR_Access_Points` ; `…/Understanding_Wireless_Performance_and_Coverage` ; `Design_and_Configure/Deployment_Guides/Location_Deployment_Guidelines` (device offset) ; `…/Mesh_Deployment_Guide` ; `Operate_and_Maintain/User_Guides/Radio_Settings/RF_Profiles` (EIRP formula, RX-SOP) ; `…/Transmit_Power_and_Antenna_Configuration`. Also https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments (streams, rates, 600 devices) and the Assurance overview (asymmetric link).
- ITU-R P.525 (free space formula, wavelength form) and P.1238-10 (indoor loss by environment): https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.525-3-201611-S!!PDF-E.pdf ; https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.1238-10-201908-S!!PDF-E.pdf . Newer editions exist (P.525-4 and P.1238-11 answered); only the two cited were read.
- `netsh wlan show drivers`: https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-wlan
- Chapter 00: facts of R-cisco-28 and A-wlcor, not opened again.

## Doubts (no question may depend on these)

1. **EIRP and beamforming.** Meraki's formula adds 10 × log10(number of spatial streams); Cisco's formula has three terms only. Give every term in the stem, and say that beamforming isn't counted if several streams are mentioned.
2. **Indoor range rule.** Note 23231 says that 9 dB doubles the coverage "area", then uses it for the distance; the RF guide says that 6 dB "often" doubles the range. Safe: 6 dB per doubling of the distance **in free space**. No question on an exact indoor figure without the figure in the stem.
3. **Dipole gain**: 2.14 dBi in the RF guide, 2.2 dBi in two older pages. Accept no option that differs only by this rounding.
4. **Voice cell edge**: −67 dBm in the survey note and at Meraki; the RF guide now prefers −66 dBm. Put the target in the stem.
5. **SNR for data**: Meraki says 20 dB. The best practices speak of "25 or better" for a good link. Put the requirement in the stem.
6. **Diffraction.** One Meraki page describes it as a loss "caused by the signal passing through a material". The chapter uses the usual definition (bending around an edge, as in ITU-R P.1238). Don't cite that Meraki page for it.
7. **Definitions of refraction and scattering, and the words upfade and downfade**: standard knowledge; the pages read name the phenomena without a definition. The same is true for the reason of the lower power at high rates and for the noise of a wide channel.
8. **Wall losses** (3, 10, 12 dB) are "typical" values of one guide: give the loss in the stem.
9. **Sensitivity and power table**: values of one model. A question gives its own table. The model never decides.
10. **Whose RSSI the 9800 shows.** The chapter says that it is the level measured by the access point (uplink). The best practices speak of the RSSI measured "on the AP" for a client; no page read states it for this exact line of the output. State the direction in the stem.
11. **Client detail output**: lines taken from Cisco's note with another MAC address, and `...` for the lines left out. The note doesn't name its release; not checked in a 17.18 command reference. The reading of `m11 ss2` is the usual one, not a quote.
12. **Client transmit power**: no official page read gives typical values for a phone or a laptop. The case uses 14 dBm as a stated value. "Often lower than the AP" is general; give both powers in a stem.
13. **Phones with "one or two" antennas, three streams on a laptop, 600 devices**: from an 802.11ac era guide.
14. **Meraki device offset**: the page prints "-67dBm - 4dBm" but gives −63 dBm. The result is right, the sign is a typing error.
15. **Fresnel**: the guides say that a link can "still" work with 60 to 70 % free, and that no obstacle is best. Don't write that 60 % is a requirement.
16. **US 6 GHz limits** (30 dBm for the access point, 24 dBm for its client, 5 dBm/MHz): low-power indoor class only. Chapter 21 owns the limits.
17. **Chapter 00**: the question count is Certidrill's hypothesis. Rows about web authentication and radioactive traces rest on A-wlcor search extracts: chapters 53, 56 and 63 must confirm them.

## Access

`support.apple.com` (iPhone Wi-Fi specifications) answered 429: not retried, nothing from Apple in the chapters. The Enterprise Mobility 8.5 RF chapter was too large for WebFetch: not used. The best practices guide was read in part (characters 0 to 100,000 and 190,000 to 290,000). No instruction addressed to an AI was seen in the extracts.

## Chapter to complete / correct

None known in these four chapters. Chapter 14 should reuse the distinction of chapter 13 (dashboard: SNR in dB; controller: RSSI in dBm and SNR in dB), and chapter 21 the density example of chapter 12.
