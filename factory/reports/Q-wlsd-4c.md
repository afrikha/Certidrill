# Q-wlsd-4c — questions report (2026-12-23)

50 questions in `content/wlsd/questions/availability/`, prefix `wlsd-4c-`, English only, `status: draft`.

- Objectives: 4.2.1 18, 4.2.2 25, 4.2.3 7. Types: single 37, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 25 medium, 13 hard.
- 17 questions have an exhibit. The right answer is the only longest option in 5 of the 37 `single` questions. Positions: a 9, b 9, c 10, d 9.
- Check: `CERT=wlsd npx tsx factory/validate.ts --prefix wlsd-4c-` → `50 files, 0 problem(s)`.

## Sources read

www.cisco.com pages were read with WebFetch, which returns extracts and paraphrases: check the wording before quoting.

| Point | Source |
|---|---|
| Failover priority 1 to 4, only when requests exceed the capacity; tertiary to primary only; joins in waves; priming override against rolling upgrades | 17.18 guide, AP Joining |
| Order of the five controllers, the two of the join profile not used for fallback | 17.18 guide, New Configuration Model (first 100,000 of 135,841 characters) |
| CAPWAP timers, fast heartbeat, fallback, new primary = CAPWAP reset, embedded controller switchover | Catalyst 9800 best practices (characters 0 to 300,000 of 324,861) |
| No shared state, "push out low priority APs", timers | N+1 white paper, 17.4 (text of the PDF extracted locally from the copy that WebFetch stored) |
| End of sale, conversion to CAPWAP, SD-Access switches | End-of-sale notice of the embedded controller on access points |
| 50 access points and 1,000 clients, Wi-Fi 6E refused, C9105AXW and Wave 2 can't run the controller | FAQ of the embedded controller |
| One Layer 2 broadcast domain, 16 WLANs, election | White paper of the embedded controller |
| Embedded controller on switches: small branch, fabric SSIDs only, no RLAN, Catalyst 9300, 9400, 9500 | SD-Access validated profile (first 100,000 of 404,998 characters) |

## Doubts

- **`pr-offices-lost-later`**: the exact sentence that low-priority access points are pushed out is only in the 17.4 white paper. The 17.18 guide says that higher priorities are favored. The stem says that all the access points belong to the failed controller, so the question doesn't touch the backup's own access points.
- **`pr-dd-airport-after-failure`, `pr-two-clinics-two-scales`, `pr-clinical-areas-two-backups`**: calculations on data of the stem, with strict ranking of the levels. No question asks which access points of the same level win.
- **`fb-subsidiary-after-power-cut`**: the best practices define the primed join timeout, but give no example with a start after a power cut. The case applies the definition.
- **`fb-old-controller-in-the-lab`**: applies the rule of fallback (an access point on another controller keeps looking for its primary). The scenario itself isn't in a Cisco page.
- **`fb-which-site-detects-faster`**: Cisco gives no limit in milliseconds or percent. The values in the exhibit are clearly good or clearly bad.
- **`ewc-hotel-extension-limits`**: the limit of 50 and 1,000 is in the stem, because the white paper gives 100 and 2,000 for older releases.
- **`ewc-only-one-can-take-the-role`**: the FAQ says which models can run the controller. That no standby exists in this network is the consequence.
- Not used, sources disagree: tertiary controllers in Catalyst Center, seen in search results only.

## Neighbors to compare in the correction pass

- `fb-hotel-unexpected-controllers` and `3b-random-join-after-power-cut`: same basic rule; here two settings, destination and return.
- `fb-floors-mixed-after-a-failure` and `3a-grp-alternate-aps-for-availability`: here the mix appears only after a failure, through the secondary controllers.
- `fb-tune-until-calls-survive` and `4b-np-sentence-for-the-contract`: limit of the timers here, sentence for the customer there.
- `fb-ring-of-four-controllers` and `fb-two-towers-of-one-controller`: a review and a distribution, both with sums.
- `fb-which-site-detects-faster` and `fb-branches-leave-all-day`: same condition of the fast heartbeat, as a choice and as a symptom.

## Chapter to complete / correct

No error found in `45-ap-priority-fallback-embedded`. It has about 2,150 words: cut before adding.

- Section `detection`, after "Shorter timers mean a faster decision, and more false alarms.": the chapter doesn't name two timers that the questions use. The primary discovery timeout is the interval at which an access point on another controller looks for its primary. During the primed join timeout, an access point tries only its primary, secondary and tertiary controllers. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
- Section `controller-order`: AP priming profiles give the three names to a group of access points; priming override must be disabled before an N+1 rolling upgrade. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_set_ap_priority.html
- Section `detection`: the capacity of a controller doesn't say how fast access points join; they may come in several waves. Same source.
- Section `embedded-controllers`, limits: Wi-Fi 6E access points can't join; C9105AXW and Wave 2 models join but can't be active or standby. Source: https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/q-and-a-c67-743152.html
- Section `embedded-controllers`, table row "On Catalyst 9000 switches in an SD-Access fabric": fabric SSIDs only, no RLAN, Catalyst 9300, 9400 and 9500. Source: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/cisco-validated-solution-profiles/validated-profile-sda-deployment.html

## Access and rules

- **Rule slip, once**: the WebFetch of the end-of-sale notice (www.cisco.com) went out in the same message as a local shell command (`sed`, `ls`, `grep`). Each of the other www.cisco.com WebFetch calls was alone in its message. No `curl` on that site.
- No refusal, and no instruction addressed to an AI seen in the extracts. No git command, no sub-agent. Scripts and the extracted text are in the private scratch folder only.
