# Q-wlcor-4c — QUESTIONS, WLCOR domain `operation` (2026-12-23)

33 questions in `content/wlcor/questions/operation/`, prefix `wlcor-4c-`, all for 4.3.1 (AP modes).
`CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-4c-`: 33 files, 0 problem(s). `content:validate`: 0 problem, 0 warning.

| Item | Result |
|---|---|
| Types | single 24, multi 6, dragdrop 2, ordering 1 |
| Difficulty | easy 8, medium 17, hard 8 |
| Exhibits | 15 questions |
| Right answers of the singles | a 7, b 5, c 6, d 6 |
| Correct option strictly the longest | 3 of 24 singles; 2 others tie with another option |

Subjects: FlexConnect and standalone 7, sniffer 6, monitor 5 (one on the dashboard), bridge and Flex+Bridge 6 with the ordering, management mode 4, site survey 1, choice and verification 4.

## Rule slip

- **www.cisco.com**: one WebFetch (`m_mesh_ewlc.html`, second part) went out in the same message as a shell command (`sleep 1`). All the others were alone. No `curl` on that site, no git, no sub-agent.

## Pages read

`www.cisco.com` pages were read with WebFetch, which returns extracts.

- 17.18 guide: `m-sniffer-cg.html` (AP modes; characters 0 to about 200,000 of 224,150), `m_mesh_ewlc.html` (0 to 200,000 of 220,764), `m_manage_rogue.html`. 17.9 guide: `m_access_points_survey_mode.html`.
- Notes 217057 (sniffer), 215100 (mesh), 213945 (FlexConnect); global use access point guide; DNA to Meraki management mode guide.
- documentation.meraki.com: 916X management mode checklist, Air Marshal, Wireless Mesh Networking, Packet Capture Overview (the last two aren't used).
- No refusal, no instruction addressed to an AI.

## Doubts

1. **Local mode to FlexConnect: reboot or not.** Pages disagree (note 213945: reboot). The questions only say that the access point leaves the controller and joins again.
2. **Backhaul client access.** The mesh chapter says "disabled by default", but its sample output of `default-mesh-profile` shows ENABLED. No question of this batch uses it; `wlcor-3a-mesh-only-24ghz-clients` rests on the default (its reviewer should know).
3. **Local accounts in the flex profile** (`flex-outage-new-device`, WLAN `LAB`): the guide gives `local-auth ap username` and says that local authentication with local switching works in standalone mode. The stem states that the accounts are in the flex profile.
4. **Flexible radio** (`monitor-one-radio`): the guide says that the radio role avoids switching the entire access point to another mode. It doesn't say in words that the other radios continue to serve clients; the stem gives this as the requirement.
5. **`monitor-auto-containment`**: the guide says that automatic containment can be limited to monitor mode access points. The exhibit is a table of my own, not a `show` output.
6. **MAC address with separators** (`bridge-mac-format`): note 215100 announces that future releases will accept all formats; the 17.18 guide still says that an address with delimiters fails.
7. **Extracts of `show ap name ... tag detail`**: note 213945 describes the fields, but the tool didn't return the block word for word. Layout and field names (`Central Switching`, `Local-site`) are written from knowledge and shortened. To compare with the page.
8. **Reason `Ap auth pending`** (`bridge-auth-list-name`): read in note 215100, for a wrong authorization method name. The configuration extract is mine.
9. **Survey mode**: only the 17.9 page exists at the address that I know. The stem names no model.
10. **Site survey, management mode**: CW9164 and CW9166 are named, but the model doesn't decide.

Close subjects in other batches: `wlcor-4a-dd-setting-to-profile` and `dd-where-configured` (different settings), `wlcor-4d-local-mode-ap-local-switching` and `flex-still-central` (opposite cases). In batch 4b, `cw916x-ready-for-wlc` covers the controller side of the same migration as `management-mode-mesh-block`.

## Chapter to complete / correct

- `44-ap-modes`, section *bridge*: "By default, clients can't associate on the **backhaul** radio" agrees with the sentence of the guide, but not with its sample output (doubt 2). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_mesh_ewlc.html. Nothing to change unless a second source contradicts it.
- `44-ap-modes`, section *management-mode*, could add that meshing must be disabled in the dashboard network before a migration to the controller (tested in `management-mode-mesh-block`). Source: https://documentation.meraki.com/Wireless/Operate_and_Maintain/How_Tos/Features_and_Integrations/916X_Management_Mode_Checklist_and_Troubleshooting
- The same chapter could name the command that ends survey mode, `ap-type capwap` (tested in `site-survey-return`). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-9/config-guide/b_wl_17_9_cg/m_access_points_survey_mode.html
