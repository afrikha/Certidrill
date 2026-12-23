# FIX-wlsd-course, chapters 26, 27, 28, 29 and 210 (2026-12-23)

Checks: `check-cert.ts wlsd` 0 problem; `check-quiz.ts wlsd` 0 problem, 0 warning; `content:validate -- --cert wlsd` 0 problem, 0 warning. Words: 26 = 2,153, 27 = 2,152, 28 = 2,185, 29 = 2,194, 210 = 2,021.

`CG/` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/ ; `BP` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html ; `HD` = https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html

## Doubtful sentences, settled on the page

| Point | Result | Source |
|---|---|---|
| 26 data-design, SNR 25 | **Right.** The "Site survey" section says "High-quality RF links have good signal-to-noise ratios (SNRs) of 25 or better". The mesh sentence is a different one. Kept, attributed more exactly | `BP` |
| 27 placement, center | **Right.** Access points in the center help for devices "that would otherwise appear equidistant from all other APs". Not changed | https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/m_work-with-wireless-2d-and-3d-maps.html |
| 28 channels-first, 80 MHz in the United States | **Right, made more exact.** 40 MHz is "a no-brainer", 80 MHz "is not unreasonable", larger widths must not be used | `HD` |
| 28 review-validate, containment | **Right.** "Rogue containment is often forbidden by regulatory rules" | `HD` |

## Changed files

- `26-data-voice-video-design.en.md`: SNR sentence; load balancing window of five clients or more (`BP`); same width between neighbors (`HD`, already in chapter 28); "Platinum" attributed to the 9821 guide (https://www.cisco.com/c/dam/en/us/td/docs/voice_ip_comm/cuipph/9821/deployment_guide/wp9821-wlan-deployment-guide-abbr.pdf, quoted from QZ-wlsd-26, not reread).
- `27-location-design-spaces.en.md`: automatic placement needs IOS XE 17.12.1 or later and a listed model (https://www.cisco.com/c/en/us/td/docs/wireless/spaces/config-guide/ciscospaces-configuration-guide/m-device-placement.html).
- `28-high-density-design.en.md`: 6 GHz widths, containment, ACL between WLANs, N+1 controller for tests, mDNS, no rate limit, about 10 % in Web Auth Pending (`HD`). CW9179F on 802.3at: "2x2 instead of 4x4", and chapter 21 is cited for the switch check only, because it doesn't name this model (https://www.cisco.com/c/en/us/support/docs/wireless/wireless-9179f-access-point/224989-cisco-wireless-9179f-access-point.html). Five short sentences cut or shortened.
- `29-mesh-ethernet-bridging.en.md`: leaf node, fast teardown, mesh admission control and site tag, Flex+Bridge without the controller (wording of FIX-wlsd-bank-infrastructure-de, not that of Q-wlsd-2e), conditions of the chained access point, exception to the restart (`CG/m_mesh_ewlc.html`). Repetitions cut.
- `210-workgroup-bridge-roaming.en.md`: BPDUs dropped, one-to-one Layer 2 NAT (https://www.cisco.com/c/en/us/td/docs/wireless/outdoor_industrial/iw9167/software/configuration/1718/b-iw9167-ap-scg-17-18/m-workgroup-bridges-9167e.html).
- `quizzes/29-mesh-ethernet-bridging.yaml`, `wlsd-qz-29-09`: the stem now says that the locally switched traffic leaves the mesh at the root. The answer is unchanged.

The quizzes of 26, 27, 28 and 210 were read in full and not changed. No bank question was changed. The profile was not changed. The references between chapters were checked by search; only the one to chapter 21 above needed a correction.

## Not confirmed / left as is

- 29 roles-modes, "it enters the wired network at the switch port of the RAP": no page read says it word for word. The table keeps it, and `wlsd-qz-29-09` gives it in the stem.
- 29, new clients without the controller in Flex+Bridge: the 17.18 guide and the 17.1 mesh guide differ. The chapter doesn't speak of it.
- 27, second instance of the connector (`wlsd-qz-27-08`): taken from WLSI chapter 54, not reread.
- 28, SSO, FRA and DCA freeze: not in the extracts read today; already sourced in C-wlsd-5.

## Priority for the human review

- 28, 6 GHz widths: opinion of one Cisco guide, which can change.
- 27, list of models for automatic placement: it changes; the chapter doesn't name the models.
- `wlsd-qz-29-09`: see above.

## Access and rules

- **Rule slip, once**: the first WebFetch of the mesh chapter (www.cisco.com) went out in the same message as a local command (search in the question files). The 10 other www.cisco.com WebFetch calls were alone in their message.
- WebFetch returns extracts. No refusal, no `curl`, no git command, no sub-agent, no page saved in the repository, no instruction addressed to an AI in what was read. The text of the 17.1 mesh guide was read from the private folder of an earlier task.
