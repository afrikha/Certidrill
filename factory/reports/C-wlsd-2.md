# C-wlsd-2 — course chapters 14 to 17 of WLSD (2026-12-23)

Files: `content/wlsd/course/chapters/` `14-materials-attenuation.en.md` (1.2.1), `15-layer1-survey.en.md` (1.3.1), `16-predictive-survey-planning-tools.en.md` (1.6.1, 1.7.1), `17-pre-deployment-survey.en.md` (1.4.1). English only, each under 2,200 words. `check-cert`: 0 problem for these four chapters.

## Rule slip

- **One www.cisco.com WebFetch was not alone in its message.** The first try of the Site Survey FAQ (an address that answered 404) went out together with a local Bash command, which itself read `www.ekahau.com` with curl. It breaks the rule "one WebFetch, nothing else". The other 12 of the 13 www.cisco.com fetches were alone. No `curl` on www.cisco.com. No git command, no sub-agent.

## Sources read

| Page | Used for |
|---|---|
| https://www.cisco.com/c/en/us/support/docs/wireless/5500-series-wireless-controllers/116057-site-survey-guidelines-wlan-00.html | Kinds of survey, BSSID and SSID methods, what passive misses, model and power of the survey access point, -67 dBm, 25 dB, noise -92 dBm, bleed-through |
| https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/68666-wireless-site-survey-faq.html (old) | Steps, same model, metal racks |
| https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html (first 100,000 characters) | 3, 10 and 12 dB; 5 and 6 GHz similar; metal near an antenna |
| https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html (first 100,000 characters) | Bodies, full and empty venue, visit as "the bare minimum" |
| https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/cw9176-dg.html and `.../9800/17-9/config-guide/b_wl_17_9_cg/m_access_points_survey_mode.html` | Site survey mode |
| `.../9800/17-18/config-guide/b_wl_17_18_cg/m-clean-air.html` and `m_spectrum_analysis.html` | CleanAir scope, persistence, waterfall, short live capture |
| https://www.cisco.com/c/en/us/td/docs/wireless/technology/vowlan/troubleshooting/vowlan_troubleshoot/8_Site_Survey_RF_Design_Valid.html | Read, nothing used beyond matched power |
| https://www.cisco.com/c/dam/en/us/td/docs/voice_ip_comm/cuipph/9821/deployment_guide/wp9821-wlan-deployment-guide-abbr.pdf (text extracted from the copy that WebFetch saved) | -67 dBm, 25 dB, overlap 15 to 20 % |
| https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Conducting_Site_Surveys_with_MR_Access_Points and `.../GNSS_Validation_in_Site_Survey_Mode` | Same model, away from metal and concrete, worst client; battery rig and standard power |
| https://docs.hamina.com/hamina/ : `simulation/walls`, `simulation/attenuating-objects`, `guides/scaling-maps`, `guides/surveys-to-design`, `basics/heatmaps`, `onsite/site-surveys`, `onsite/apos` | Wall and dB-per-meter method, scale, maps, -82 dBm, survey paths |
| https://www.ekahau.com/blog/ : `how-to-measure-wall-attenuation-for-spotless-wi-fi-network-designs`, `how-to-perform-ap-on-a-stick-survey`, `validating-your-wireless-design-with-a-wi-fi-site-survey`, `a-few-active-survey-considerations`, `not-all-spectrum-analyzers-are-created-equally`, `identifying-wi-fi-interference-with-ekahau-analyzer`; https://www.ekahau.com/products/ | Measured examples (12 dB, 16 dB, 3 to 7 access points), stock in a warehouse, sweep speed, shapes of interferers |
| https://www.oscium.com/products/chanalyzer/ | Needs Wi-Spy, three bands, recording |

WebFetch returns extracts of Cisco pages: check the wording before quoting. The 17.18 address guessed for the survey mode chapter answers 404; the 17.9 chapter was read instead. The pages of docs.hamina.com carry an "Agent Instructions" block addressed to AI agents: ignored.

## Doubts (no question may depend on them)

- **Loss of materials**: pages disagree (brick 10 dB in the RF guide, 5 dB in a Hamina preset; concrete 12 against 15). Give the loss in the stem.
- **Distance for measuring a wall**: Ekahau says at least 5 m, Hamina 3 to 5 m. The chapter says 5 m. Don't ask the figure.
- **Site survey mode command**: `ap site-survey` in the CW9176 guide, `ap-type site-survey` in the 17.9 guide. The survey SSID is open or OWE in the first, with a password in the second. The chapter gives neither.
- **Head and body, 5 and 9 dB**: old Cisco voice guide, seen today in search results only (already in WLCOR chapter 11). Give the value in the stem.
- **Order "spectrum first, then design"**: Cisco puts spectrum analysis in the planning of the survey; "before finalizing the design" comes from Ekahau.
- **Is AP on a stick an addition or an alternative to a model?** Ekahau: it validates the predictive design. Hamina: an alternative to it. The chapter gives both; don't ask which is right.
- **Causes read from a pattern of differences** (constant, behind one material, growing with distance; chapters 16 and 17) and the **offset between survey device and client** are reasoning, not a quoted rule. A question must give the measurements that decide.
- **-82 dBm as the end of a walk**: Hamina only.
- **CleanAir with a dedicated scanning radio** covers more than the serving channel: a stem must say that the radios serve clients.
- **Catalyst Center import of an Ekahau project**: taken from R-cisco-35, not reread.

## Figures (invented cases, recomputed)

- 14: 14 + 4 - 67 - 5 = -54, budget 13 dB; uplink 12 + 4 - 67 - 5 = -56, budget 11 dB. Free space at 5.5 GHz: 61 dB at 5 m, 67 at 10 m, 73 at 20 m.
- 15: -65 against -58 = -7 dB, 32 dB short of 25; -60 against -84 = 24 dB.
- 16: 25 m against 20 m = 1.9 dB; area x 1.56; SNR = signal + 92; uplink = downlink - 4.
- 17: 20 dBm against 14 = 6 dB; row of racks 4 + 9 = 13 dB; offset 5 dB, threshold -62 dBm.

## Chapter to complete / correct

None found in these chapters.
