# FIX-wlcor-course-1: correction pass, WLCOR chapters 11 to 15 and their quizzes (2026-12-23)

Checks: `check-cert.ts wlcor`: 0 problem; `check-quiz.ts wlcor`: 0 problem, 0 warning; `content:validate -- --cert wlcor`: 0 problem, 3 warnings, all on `docs.redhat.com` references of the `5c` bank questions (outside this scope). One real error found (chapter 15, beamwidth line); the rest is precision and gaps that the bank relies on. No bank question changed: none became wrong.

## Changed files

- `course/chapters/11-radio-wave-propagation.en.md`: "Upfade" and "Downfade" don't exist on the Cisco page; replaced by its terms (increased and decreased signal amplitude, signal nulling, data corruption), which `1a-dd-multipath-effects` uses. https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/27147-multipath.html
- `course/chapters/13-signal-strength-client-devices.en.md`: added PMF optional or required for Intel adapters in device analytics, and the HTTP/DHCP classification of an iPhone or iPad that sends nothing (`1b-pc-analytics-missing`). Removed the "600 devices" example (802.11ac era). https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_device_ecosystem.html
- `course/chapters/14-interference-noise-snr.en.md`:
  - event-driven RRM thresholds 35/50/60 and local mode, rogue contribution (off, 80 %), persistent device avoidance: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m-clean-air.html
  - definition of a rogue as in the guide, minimum RSSI for detection (default -128 dBm): https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_manage_rogue.html
  - QBSS channel utilization from 0 to 255 (`1b-qbss-channel-use`): https://www.cisco.com/c/en/us/support/docs/wireless/5500-series-wireless-controllers/116057-site-survey-guidelines-wlan-00.html
  - Air Marshal: malicious broadcasts and packet floods: https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Monitoring_and_Reporting/Air_Marshal
  - containment frames use the site's own airtime (`1b-neighbor-tenant-containment`): same Air Marshal page.
  - removed: the tip on the dashboard SNR (already in chapter 13) and three short sentences.
- `course/chapters/15-antennas.en.md`:
  - wrong line of the beamwidth table: 30 degrees is the 2.4 GHz value (4 dBi) of AIR-ANT2547V-N; in 5 GHz it is 14 degrees (7 dBi). The line now gives the 2.4 GHz values, so the table still shows "more gain, thinner beam". https://www.cisco.com/c/en/us/products/collateral/wireless/aironet-antennas-accessories/product_data_sheet09186a008008883b.html
  - declared gain, `ext-ant-gain` (0.5 dBi, 0 to 40), self-identifying antennas: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_enabling_ap_console.html ; antenna model on the dashboard: https://documentation.meraki.com/Wireless/Operate_and_Maintain/User_Guides/Radio_Settings/Transmit_Power_and_Antenna_Configuration
  - opposite polarizations for parallel links: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/wireless-rf-reference-guide.html ; same type and gain for a diversity pair: the 27147 page above
  - wall mounting, both positions: https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/guide-c07-742311.html and https://documentation.meraki.com/Wireless/Operate_and_Maintain/FAQs/Frequently_Asked_Questions_regarding_Cisco_Meraki_Antennas
  - tilt of a directional antenna on a wall: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments
  - removed: the balloon comparison and a repeated conversion sentence.
- `quizzes/12-rf-mathematics.yaml`, 08: the stem now says that both directions use the same path, cable and antennas. Source of the question unchanged (23231).
- `quizzes/14-interference-noise-snr.yaml`, 06: second reference replaced by the Meraki high density page, which supports narrower channels (the channel planning page supports the power reduction); 03: explanation aligned with the definition of a rogue.
- `quizzes/15-antennas.yaml`, 03: the stem now says that each port serves one chain. Meraki antenna FAQ, above.

Unchanged: chapter 12 (no error reported or found; link budgets worked through again by hand), quizzes 11 and 13.

## Not confirmed / left as is

- Chapter 13, the controller shows the level measured by the access point: no page read says it for this line of the output (search done again). Left as is; the bank states the direction in the stem.
- Rogue detection, minimum RSSI: the 17.18 page writes the command in two ways (`rssi` and `min-rssi`), so the chapter gives the setting without a command.
- External antennas in 6 GHz: the 17.18 "AP Configuration" page still says "always internal"; the chapter follows the US rule and the CW9174 guide, as FIX-wlcor-bank-rf settled it.
- Quiz 14-10: the channel planning page gives both mechanisms (devices on one channel wait, overlapping channels collide), but not the diagnosis from retries and channel use. Quiz 14-08, first case: Air Marshal says to find the device and remove it; shutting the port is general practice. Quiz 13-08, unused RX-SOP cause: reasoning. Kept, because the chapters teach these points.
- More spatial streams need a stronger signal (optional point of Q-wlcor-1a): not added, no question relies on it.
- Chapters 14 and 15 are slightly over 2,200 words (about 2,245 and 2,217).

## Priority for the human review

- Chapter 15, sections `external-antennas` and `choose-mount` (most of the new text).
- Chapter 14, section `find-interference` (event-driven RRM).

## Access

- **One slip on www.cisco.com**: two fetches of the antennas reference guide (start and end of the page) went out in one message. The others were alone. No `curl` on that site; `curl` for the Meraki pages. WebFetch returns extracts, and long pages were read in part.
- No refusal, no instruction addressed to an AI seen. No git, no sub-agent, no page saved in the repository.
