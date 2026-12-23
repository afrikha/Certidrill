# FIX-wlcor-bank-rf: correction pass, WLCOR bank, domain `rf` (2026-12-23)

All 165 questions read (`wlcor-1a-` 48, `wlcor-1b-` 29, `wlcor-1c-` 54, `wlcor-1d-` 34). 123 files changed: 6 in their content, 117 only in their references. Ids, objectives, types, difficulty and `status: draft` unchanged; two answers moved with their rewritten question.

Checks: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-1`: 165 files, 0 problem(s). `content:validate -- --cert wlcor`: 0 problem(s) and 0 warning(s) for the files of this domain; the 4 warnings and the missing quiz it lists belong to other files. The correct option is strictly the longest in 18 of the 120 `single` questions. The figures that decide the answers were worked through again: no wrong answer; one value too close to its limit (below).

## Changed files: content

- `wlcor-1d-us-six-ghz-detachable-antenna`: point left open by Q-wlcor-1d, settled. 47 CFR 15.407 (a)(10) asks for a permanently attached antenna in the low-power indoor class and not in standard power; (k)(1) makes standard power depend on an AFC system; the CW9174 guide allows its external antennas in 6 GHz in standard power only (US, Canada). The sentence of the 17.18 guide ("always internal") is contradicted by that newer model: the stem now says that the model is certified for 6 GHz with detachable antennas. https://www.law.cornell.edu/cfr/text/47/15.407 and https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/cw9174-deployment-guide.html
- `wlcor-1a-late-copies-guard-interval`: copy 3 arrived after 396 ns with the rounded 3.3 ns/m, but after 400 ns with the exact speed, so at the limit. Path changed from 140 to 135 m (380 ns). Arithmetic; delay spread: https://www.itu.int/rec/R-REC-P.1238-13-202509-I/en
- `wlcor-1b-co-channel-target`: neighbor lines written as the 9800 prints them, `on ( 44, 20 MHz)`. Format seen in a search extract of the Cisco Community: https://community.cisco.com/t5/wireless/ios-xe-c9800-show-ap-rrm-rf-neighbors/td-p/4319355
- `wlcor-1b-phone-at-ear-margin`: same decision as `1a-survey-offset-weakest-device` (add an offset to -67 dBm). Now: which way of holding the phone misses the requirement. Losses of 4, 5 and 9 dB confirmed: https://www.cisco.com/en/US/docs/solutions/Enterprise/Mobility/emob30dg/Voice.html
- `wlcor-1c-math-bridge-max-distance`: same decision as `1a-max-distance-doublings`. Now the antennas change at both ends (6 dB more in total), answer 4 km (c). https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/23231-powervalues-23231.html
- `wlcor-1c-math-cable-loss-fraction`: same decision as `1c-math-assistant-one-third` (6 dB = one quarter). Now a loss of 10 dB, answer 10 % (b). Same source.

## Changed files: references

`1a-auditorium-crowd-mounting`: the VoWLAN reference is removed, because the extract read says nothing about people in the path; P.1238 supports the answer. The other lines are full page titles, and the editions in force for the three ITU recommendations (the old ones are marked as superseded; the facts used were found again in the new PDF files).

- https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments: `1d-lecture-hall-ceiling-antenna`, `1d-wall-patch-points-to-floor`
- https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Outdoor_Access_Points%3A_Deployment%2C_Environmental%2C_and_Grounding_Guidance: `1d-gateway-in-the-middle`
- https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Signal-to-Noise_Ratio_(SNR)_and_Wireless_Signal_Strength: `1a-dd-value-types`, `1a-read-client-detail`
- https://documentation.meraki.com/Wireless/Design_and_Configure/Deployment_Guides/Location_Deployment_Guidelines: `1a-survey-offset-weakest-device`
- https://documentation.meraki.com/Wireless/Design_and_Configure/Deployment_Guides/Mesh_Deployment_Guide: `1a-rain-no-margin`, `1a-visual-los-not-enough`, `1d-dish-link-drops-in-wind`
- https://documentation.meraki.com/Wireless/Operate_and_Maintain/FAQs/Frequently_Asked_Questions_regarding_Cisco_Meraki_Antennas: `1d-band-with-narrow-azimuth`, `1d-bridge-polarization-mismatch`, `1d-dd-antenna-terms`, `1d-four-chains-two-port-patch`, `1d-gateway-in-the-middle`, `1d-lecture-hall-ceiling-antenna`, `1d-patch-turned-on-its-axis`, `1d-polarization-true-statements`, `1d-smallest-beam-for-floor-area`, `1d-two-connectors-dual-polarized`
- https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Radio_Settings/RF_Profiles: `1a-beacon-level-vs-top-rate`, `1a-data-weaker-than-beacons`, `1a-rx-sop-ignored-client`
- https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Radio_Settings/Receive_Start_of_Packet_(RX-SOP): `1a-rx-sop-ignored-client`
- https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Radio_Settings/Transmit_Power_and_Antenna_Configuration: `1a-dashboard-power-meaning`, `1d-dashboard-antenna-model`
- https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-wlan: `1b-adapter-radio-types`
- https://support.microsoft.com/en-us/windows/faster-and-more-secure-wi-fi-in-windows-26177a28-38ed-1a8e-7eca-66f24dc63f09: `1b-adapter-radio-types`
- https://www.cisco.com/c/en/us/products/collateral/wireless/aironet-antennas-accessories/product_data_sheet09186a008008883b.html: `1c-math-assistant-eirp-error`, `1c-math-both-directions-gain`, `1c-math-highest-eirp-units`, `1c-math-smallest-antenna`, `1c-math-uplink-margin-fix`, `1d-cable-loss-second-band`, `1d-compare-two-omni-patterns`, `1d-dd-beamwidths-to-types`, `1d-dish-link-drops-in-wind`, `1d-elevation-farther-is-stronger`, `1d-mast-replacement-antenna`, `1d-mixed-units-gain-and-beam`, `1d-omni-is-not-isotropic`, `1d-two-connectors-dual-polarized`
- https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/guide-c07-742311.html: `1d-antenna-raised-two-results`, `1d-ceiling-ap-on-the-wall`, `1d-installation-review-two-faults`, `1d-warehouse-antenna-choices`
- https://www.cisco.com/c/en/us/solutions/collateral/enterprise-networks/802-11ax-solution/nb-06-wi-fi-6e-wp-cte-en.html: `1c-math-density-from-total`, `1c-snr-dd-effect-of-changes`, `1c-snr-downlink-two-changes`, `1c-snr-falls-rssi-constant`, `1c-snr-uplink-best-change`, `1c-snr-wider-channel-qam`, `1c-snr-widest-channel`
- https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/23231-powervalues-23231.html: `1a-below-sensitivity-at-rate`, `1a-dd-value-types`, `1a-fastest-scheme-with-margin`, `1a-identify-wall-material`, `1a-limiting-direction`, `1a-max-distance-doublings`, `1a-order-levels-five-points`, `1a-survey-walk-extra-loss`, `1a-who-decodes-frame`
- https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/27147-multipath.html: `1a-dd-multipath-effects`, `1a-diversity-two-rooms`, `1a-dock-evidence-multipath`, `1a-late-copies-guard-interval`, `1a-multipath-valid-actions`, `1a-null-at-cradle`, `1d-four-chains-two-port-patch`, `1d-two-ports-same-type-and-gain`
- https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/82068-omni-vs-direct.html: `1a-cold-room-metal-walls`, `1a-diffraction-metal-plate`, `1a-directional-against-late-copies`, `1a-dock-evidence-multipath`, `1a-hallway-row-of-aps`, `1d-antenna-raised-two-results`, `1d-beamwidth-from-gain-table`, `1d-charts-identify-dipole`, `1d-compare-two-omni-patterns`, `1d-dd-antenna-terms`, `1d-dd-beamwidths-to-types`, `1d-elevation-farther-is-stronger`, `1d-interference-from-behind`, `1d-least-radiation-behind`, `1d-mast-replacement-antenna`, `1d-omni-is-not-isotropic`, `1d-ordering-levels-around-patch`, `1d-patch-turned-on-its-axis`, `1d-polarization-true-statements`, `1d-smallest-beam-for-floor-area`, `1d-wall-patch-points-to-floor`
- https://www.cisco.com/c/en/us/support/docs/wireless/5500-series-wireless-controllers/116057-site-survey-guidelines-wlan-00.html: `1a-optimistic-survey`, `1a-survey-offset-weakest-device`, `1a-which-value-for-uplink`, `1b-mixed-fleet-ap-power`, `1b-qbss-channel-use`
- https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9166-series-access-points/220526-configure-and-verify-wi-fi-6e-band-opera.html: `1a-read-client-detail`, `1b-one-stream-verdict`, `1b-six-ghz-only-inventory`
- https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/221688-identify-and-locate-a-rogue-ap-client-on.html: `1b-evil-twin-fields`, `1b-forged-deauthentication`, `1b-order-locate-rogue`
- https://www.cisco.com/c/en/us/td/docs/wireless/access_point/cw916x/cw9166/install-guide/b-hig-cw9166i/tx-power-rx-sensitivity.html: `1a-beacon-level-vs-top-rate`, `1a-data-weaker-than-beacons`, `1a-fastest-scheme-with-margin`, `1a-order-required-level`, `1a-wider-channel-lower-scheme`
- https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/cw9174-deployment-guide.html: `1d-us-six-ghz-detachable-antenna`
- https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m-clean-air.html: `1b-air-quality-sum`, `1b-camera-not-reported`, `1b-co-channel-target`, `1b-edrrm-which-ap`, `1b-oven-every-noon`, `1b-rogue-contribution`
- https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_classify_rogue_aps_ewlc.html: `1b-dd-class-and-state`, `1b-friendly-rule-wired`, `1b-rule-order`
- https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_device_ecosystem.html: `1b-pc-analytics-missing`
- https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_dfs_ewlc.html: `1a-power-level-number`
- https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_enabling_ap_console.html: `1d-sia-nothing-to-configure`
- https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_manage_rogue.html: `1b-contain-which-channel`, `1b-weak-street-rogues`
- https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_rrm_c9800.html: `1a-ap-power-down-both-levels`, `1a-power-level-number`
- https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html: `1a-identify-wall-material`, `1a-order-levels-five-points`, `1a-wavelength-calc`, `1b-co-channel-target`, `1c-math-40mw-dbm`, `1c-math-assistant-one-third`, `1c-math-cable-loss-fraction`, `1c-math-dd-units`, `1c-math-density-from-total`, `1c-math-double-distance-power`, `1c-math-four-chains-total`, `1c-math-how-many-walls`, `1c-math-splitter-two-antennas`, `1c-math-wall-compensation`, `1c-math-wrong-unit-line`, `1c-snr-dd-effect-of-changes`, `1c-snr-downlink-two-changes`, `1c-snr-uplink-best-change`, `1d-assumed-gain-lost-eirp`, `1d-cable-loss-second-band`, `1d-charts-identify-dipole`, `1d-installation-review-two-faults`, `1d-interference-from-behind`, `1d-mixed-units-gain-and-beam`, `1d-ordering-levels-around-patch`, `1d-parallel-links-polarization`, `1d-sia-nothing-to-configure`
- https://www.cisco.com/c/en/us/td/docs/wireless/technology/mesh/8-0/design/guide/mesh80/m_mesh-network-components.html: `1d-bridge-polarization-mismatch`, `1d-parallel-links-polarization`
- https://www.cisco.com/c/en/us/td/docs/wireless/technology/mesh/8-0/design/guide/mesh80/m_site-preparation-and-planning.html: `1a-fresnel-raise-antennas`, `1a-fresnel-smaller-radius`, `1a-rain-no-margin`, `1a-visual-los-not-enough`
- https://www.cisco.com/en/US/docs/solutions/Enterprise/Mobility/emob30dg/Voice.html: `1a-ap-power-down-both-levels`, `1a-below-sensitivity-at-rate`, `1a-improve-uplink-level`, `1a-limiting-direction`, `1a-optimistic-survey`, `1a-which-value-for-uplink`, `1b-mixed-fleet-ap-power`, `1b-phone-at-ear-margin`, `1b-phone-versus-laptop`
- https://www.itu.int/rec/R-REC-P.1238-13-202509-I/en (new edition): `1a-auditorium-crowd-mounting`, `1a-body-shadowing-log`, `1a-directional-against-late-copies`, `1a-floors-other-path`, `1a-hallway-row-of-aps`, `1a-indoor-coefficients`, `1a-late-copies-guard-interval`, `1a-longer-delay-spread`, `1a-shadow-deeper-at-6ghz`
- https://www.itu.int/rec/R-REC-P.525-5-202411-I/en (new edition): `1a-max-distance-doublings`, `1a-six-ghz-gap-constant`, `1a-survey-walk-extra-loss`, `1a-wavelength-calc`
- https://www.itu.int/rec/R-REC-P.526-16-202511-I/en (new edition): `1a-fresnel-raise-antennas`, `1a-fresnel-smaller-radius`
- https://www.law.cornell.edu/cfr/text/47/15.407 (new edition): `1d-us-six-ghz-detachable-antenna`

(The prefix `wlcor-` is left out.)

## Points checked, no change needed

- CleanAir (thresholds 35/50/60, local mode only, rogue contribution off, duty cycle 80 %, serving channel only in local mode, video camera in 5 GHz): https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m-clean-air.html
- Rogues (no containment on DFS channels, minimum RSSI -128 to -70 dBm, timeout from 240 s; wired rogue Threat and Malicious whatever the rules; rule order and keywords): https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_manage_rogue.html and https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_classify_rogue_aps_ewlc.html
- `Security Policy : Open` under `Reported By` (doubt 7 of Q-wlcor-1b): confirmed. https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/221688-identify-and-locate-a-rogue-ap-client-on.html
- Intel adapters and PMF: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_device_ecosystem.html
- `ext-ant-gain` (multiples of 0.5 dBi, 0 to 40), gain learned from a self-identifying antenna: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_enabling_ap_console.html
- Columns of `show ap dot11 5ghz summary`: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_dfs_ewlc.html
- Order of `1a-order-required-level`: -95, -85, -78, -73 and -61 dBm in the table: https://www.cisco.com/c/en/us/td/docs/wireless/access_point/cw916x/cw9166/install-guide/b-hig-cw9166i/tx-power-rx-sensitivity.html
- Assumed gain of 6 dBi, 2 m between access points, wall losses: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html
- Close pairs kept, because the facts or the direction differ: `1c-snr-two-equal-noises` and `-unequal-noises`; `1c-snr-widest-channel` and `-wider-channel-qam`; `1a-improve-uplink-level` and `1c-math-both-directions-gain`; `1b-dd-class-and-state` and `1b-friendly-rule-wired`; the three questions on dBd (`1c-math-assistant-eirp-error`, `1c-math-highest-eirp-units`, `1d-mixed-units-gain-and-beam`).

## Not confirmed / left as is

- Full output of `auto-rf` on a Cisco documentation page: not found. The answer needs only the level and the channel.
- Titles of the E-Learning pages (3.7.2, 3.7.3, 3.7.4), of the mesh guide 8.6 and of the best practices guide: not completed or not read again. The RRM page wasn't opened again: its title follows the other chapters of the same guide.
- `1b-rule-order`, distractor c: the classification page prints both `contain` and `contained` for a malicious rogue. The exhibit uses `contained`; the answer doesn't depend on it.
- General radio knowledge (sum of noise powers, pattern that turns with the antenna, front-to-back ratio as a subtraction): right, but no page read says it word for word. The values are in the stems.

## Priority for the human review

- `wlcor-1d-us-six-ghz-detachable-antenna`: the 17.18 "AP Configuration" page still says that 6 GHz antennas are always internal, against the CW9174 guide. The answer rests on the US rule.
- `wlcor-1a-shadow-deeper-at-6ghz`: P.1238-13 says that higher loss through obstacles and weaker diffraction are partly offset by a less obstructed Fresnel zone. The answer is right for a deep shadow behind a wide column, as in the stem.

## Access

- **Three slips on www.cisco.com**: `m_manage_rogue.html` was fetched in the same message as a local search; `m_enabling_ap_console.html` and the CW9174 guide were fetched in one message; the mesh guide 8.0 (site preparation) was fetched with a local read of the ITU texts. The other fetches were alone. No `curl` on that site.
- No refusal, no instruction addressed to an AI seen. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- Nothing beyond the points already listed by Q-wlcor-1d and QZ-wlcor-15 for chapter 15.
