# FIX-wlsd-bank-survey-cd — correction pass, bank, domain `survey`, batches 1c and 1d (2026-12-23)

91 questions read in full (`wlsd-1c-` 52, `wlsd-1d-` 39); figures of the exhibits recomputed. 68 files changed: 32 in 1c, 36 in 1d (34 of the 68 for the reference titles only). No wrong answer found. One question rewritten, three stems completed.
Checks: `CERT=wlsd npx tsx factory/validate.ts --prefix wlsd-1c` → 52 files, 0 problem; `--prefix wlsd-1d` → 39 files, 0 problem. `content:validate -- --cert wlsd` → 0 problem, 0 warning for these files (the 2 remaining warnings are in `wlsd-3b-`).

## Access
- Every www.cisco.com WebFetch was alone in its message, no `curl` on that site. One guessed address answered 404 (CleanAir guide); the right one came from a search. Those pages were read as WebFetch extracts: check the wording before quoting.
- Hamina, Meraki, Oscium, Ekahau `/products/`: read with `curl`, no refusal. The Hamina pages point readers to an `llms.txt` index: ignored. No git command, no sub-agent. `lib/vendors.ts` not changed.

Short names used below:
- **Guidelines**: https://www.cisco.com/c/en/us/support/docs/wireless/5500-series-wireless-controllers/116057-site-survey-guidelines-wlan-00.html
- **CleanAir guide**: https://www.cisco.com/c/en/us/support/docs/wireless/5500-series-wireless-controllers/112139-cleanair-uwn-guide-00.html
- **Best practices**: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- **VoWLAN**: https://www.cisco.com/c/en/us/td/docs/wireless/technology/vowlan/troubleshooting/vowlan_troubleshoot/8_Site_Survey_RF_Design_Valid.html
- **Large networks**: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html

## Changed files: content
- `wlsd-1c-dd-evidence-to-next-step`: rewritten. Three of its four readings asked the same decision as `wlsd-1d-met-dd-readings-to-cause`. It now asks where the correction belongs: mounting, predictive model, RF tag or DHCP. Best practices; https://docs.hamina.com/hamina/simulation/walls
- `wlsd-1c-busy-air-between-two-fairs`: the stem says that the channels are 20 MHz wide. Without this, a narrower width was a defensible answer. The answer (RX-SOP, more than 10 % without clients) is confirmed. Large networks
- `wlsd-1c-controller-of-another-country`: the stem says that the survey must use the channels and the power allowed in Germany, so the answer isn't a deduction any more. Country code kept from the controller: confirmed. https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/cw9176-dg.html
- `wlsd-1c-ten-access-points-not-connected`: no page states the rule, so the contract of the stem gives it. Guidelines (Ekahau reference removed)
- `wlsd-1c-dd-pattern-to-source`: explanation limited to what the pages say (radar, microwave oven, analog camera at 100 % duty cycle, Bluetooth hopping). CleanAir guide; https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Common_Sources_of_Wireless_Interference
- `wlsd-1c-analyzer-that-shows-nothing`: explanation on sweep rates. https://www.cisco.com/c/en/us/td/docs/wireless/spectrum/expert/4-1/users/guide/se41/seplots.html ; https://docs.hamina.com/hamina/onsite/hardware
- `wlsd-1c-battery-with-too-little-power`: explanation, read the power table of the model. CW9176 guide (address above)
- `wlsd-1c-fire-doors-held-open`: explanation, Cisco asks for closed doors when the data is collected. Guidelines (Ekahau reference removed)
- `wlsd-1c-workstations-among-vehicles`: explanation of option c no longer rests on the Ekahau blog. https://docs.hamina.com/hamina/onsite/site-surveys
- `wlsd-1d-met-arena-without-visitors`: explanation, "the design or its settings" (the guide speaks of tuning RX-SOP). Large networks
- `wlsd-1d-met-office-with-wider-channels`: the fall of the SNR with a wider channel now has a source. Best practices
- `wlsd-1d-tool-design-sent-to-catalyst-center`: see the notes below. https://docs.hamina.com/hamina/live/cisco-catalyst-center ; https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/m_work-with-wireless-2d-and-3d-maps.html

## Changed files: Ekahau blog references only (33 references in 29 files, with the files above)
- Replaced by the CleanAir guide: `wlsd-1c-band-lost-for-two-years`, `-dd-finding-to-decision`, `-energy-without-a-network`, `-finding-that-needs-a-decision`, `-questions-before-the-visit`, `-scan-lists-no-network`, `-test-bench-on-channel-44`, `-visits-and-working-hours`.
- `wlsd-1c-forty-mhz-channels-left`: https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Design_and_Configure/Architectures_and_Best_Practices/Cisco_Meraki_Best_Practice_Design/High_Density_Wi-Fi_Deployments
- `wlsd-1c-green-map-without-a-verdict`: https://docs.hamina.com/hamina/basics/heatmaps
- `wlsd-1c-loss-of-wall-type-b`: https://docs.hamina.com/hamina/simulation/walls ; https://docs.hamina.com/hamina/onsite/site-surveys
- `wlsd-1c-one-access-point-at-93-megabits`: VoWLAN ("evaluation of the wired infrastructure is important")
- `wlsd-1c-projects-to-test-before-cabling`, `-what-one-access-point-cannot-show`: https://docs.hamina.com/hamina/onsite/apos
- `wlsd-1c-retries-of-one-model`: https://documentation.meraki.com/Wireless/Troubleshooting_and_Support/Troubleshooting/Tools_for_Troubleshooting_Poor_Wireless_Performance
- `wlsd-1c-validation-on-a-sunday`: Best practices (survey devices in the condition of the live network)
- Removed, the other reference is enough: `wlsd-1c-change-that-needs-a-new-survey` (Large networks), `-installer-far-from-the-survey` and `-survey-set-up-review` (Best practices), `-rates-and-retries-at-the-tables` and `-three-changes-in-one-night` (Guidelines), `-six-db-at-every-point` (Hamina, AP on a stick: power of the final deployment).

## Changed files: full page titles only
- `wlsd-1c-order-survey-from-the-diagram`: "Wireless Site Survey FAQ - Cisco"; the order of the six steps is confirmed. https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/68666-wireless-site-survey-faq.html
- 33 files of `wlsd-1d-`: all except the three named above and `wlsd-1d-tool-chanalyzer-on-a-laptop`, `-tool-dd-task-to-tool`, `-tool-program-without-a-device`, whose titles were right. Hamina and Meraki titles read on each page; Cisco titles as printed by the pages or the Cisco search result.

## Notes of the orchestrator, settled
- `tool-design-sent-to-catalyst-center`: on 2026-12-23, Hamina's page still says that the export has the floor plan and the name, model, coordinates, orientation and power of the access points, without walls, attenuating objects or network equipment. Cisco confirms that the heat maps are predictions and that each wall has a dB value used in the calculation. The stem lists the content of the export; the explanation gives the date.
- `dd-evidence-to-next-step` / `met-dd-readings-to-cause`: same decision, the first one rewritten.
- `green-map-without-a-verdict` / `tool-green-map-of-the-contractor`: kept. No measurable requirement in one, threshold and direction of the legend in the other.
- `busy-air-between-two-fairs` / `met-arena-without-visitors`: kept. Setting to work on, against judgment of a result. Both rest on the 10 % of the same guide.
- `proof-for-an-unused-channel` / `wlcor-1b-camera-not-reported`: kept. Two ways to get evidence, against the cause of an empty list, in two exams. Local mode reports on the current channel only: confirmed. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m-clean-air.html
- `met-before-and-after-the-change`, `met-average-of-a-floor`, `tool-circle-around-each-measure` against the results tables of 1c: nearest are `compare-after-six-months` and `mean-noise-of-the-plant`; other facts and other decisions, kept.
- Pairs across the two halves, 1d side left as is, 1a and 1b not touched: `pred-five-floors-five-models` / `1b-floors-stacked-aps` (flaw of the model against positions), `pred-three-inputs-still-missing` / `1b-missing-input-wall-loss` (wall losses known in one, missing in the other), `pred-tablet-power-in-the-model` / `1a-handset-not-heard` (reading of the maps against the design change), `pred-rack-rows-drawn-as-walls` / `1b-rack-loss-per-meter` (how to draw the racks against a calculation). No contradiction seen.

## Not confirmed / left as is
- `three-changes-in-one-night`, `compare-after-six-months`, `too-many-radios-on-the-floor`: no page states the method as a rule. The stem or the exhibit decides, the answers don't rest on a page.
- `analyzer-that-shows-nothing`: Cisco says that one view averages many FFTs per second and shows bursty devices better; Hamina says that analyzers differ in sweep rate. No page read says word for word that a slow sweep misses a burst. The 700 ms and the 40 ms are in the stem.
- The title of the Spectrum Expert page has the typing error of the page itself ("Chapte 8"). This guide and the CleanAir guide are old pages: they support general principles only, never a product to buy or a current command.
- `battery-with-too-little-power`: the behavior with 802.3af belongs to the model of the stem. On the CW9176, the table of the guide (IOS XE 17.15.2) shows all the client radios off.

## Priority for the human review
- `wlsd-1c-dd-evidence-to-next-step`: rewritten question.
- `wlsd-1d-tool-design-sent-to-catalyst-center`: right today, but the export of Hamina can change.

## Chapter to complete / correct
None.
