# Q-ensdwi-6b — report (2026-12-22)

## Result

- 34 standalone questions, all `status: draft`, English only, in `content/ensdwi/questions/operations/`, prefix `ensdwi-6b-`.
- Per objective: 17 for 6.3.1 (REST API monitoring), 17 for 6.4.1 (software image management).
- Types: single 25, multi 6, dragdrop 2, ordering 1.
- Difficulty: 8 easy, 17 medium, 9 hard.
- Exhibits: 9 questions (3 JSON request bodies, 1 JSON response excerpt, 1 bulk `pageInfo` with its request, 1 `curl` request, 1 list of statistics request URLs, 1 `show sdwan software`, 1 CLI configuration plus install command).
- Correct-answer positions of the singles: a 6, b 6, c 7, d 6. The correct pairs of the multis vary (c+e, a+c, b+d, b+e, a+d, b+c).
- Checks: `CERT=ensdwi npx tsx factory/validate.ts --prefix ensdwi-6b-` → `34 files, 0 problem(s)`; `npm run content:validate -- --cert ensdwi --prefix ensdwi-6b-` → 0 problem(s), 0 warning(s).
- Before writing, I grepped `content/ensdwi/questions/` for API and upgrade stems: none existed (the only hits were two 1b questions on ISR 1100 migration and SVI features). The 6a batch, written at the same time in the same folder, covers 6.1/6.2. I did not write questions on alarm notifications or webhooks, which chapter 61 places under 6.2.

## Sources fetched (2026-12-22)

- DevNet, Cisco Catalyst SD-WAN Manager API, Release 26.2: Authentication; Getting Started; Browsing Returned Results, Sorting Results, Filtering Results, and Rate Limits; Device Inventory; Device Realtime Monitoring; Bulk API; Alarm and Event; Query Format.
- Cisco Catalyst SD-WAN Monitor and Maintain Configuration Guide (no 26.x edition exists; the pages are dated 2026): Manage Software Upgrade and Repository; Software Upgrade Workflow; Software Maintenance Upgrade; Control Components Upgrade Workflow; Remote Server Support for ZTP Software Upgrade; Alarms, Events, and Logs (read only to avoid overlap with 6.2).
- Qualified Command Reference: Troubleshooting Commands (request platform software sdwan software install/activate/set-default/remove/upgrade-confirm, show sdwan software, read from the chapter PDF because the HTML page is cut off before `show sdwan software`); System Commands (`upgrade-confirm`).
- Tech note "Upgrade SD-WAN Controllers with the Use of vManage GUI or CLI" (Manager, then Validators, then Controllers). Its title still uses vManage; it appears only as the exact reference title of `ensdwi-6b-order-upgrade`, never in question text.

## Exhibits

- `show sdwan software` (`swim-show-default`) reproduces Example 2 (Release 16.12) of the command reference, with the prompt changed to `Edge1` and the blank lines removed. The release values are Cisco's (16.10 / 17.03), so the stem calls Edge1 a lab router. No answer depends on the release.
- CLI exhibit (`swim-upgrade-confirm-cli`): the `config-transaction` / `system` / `upgrade-confirm 15` lines follow the SMU page. The install command and file name are the command reference example.
- JSON exhibits use the key names and structures of the DevNet pages: login body, alarm query (`condition`, `rules`, `value`, `field`, `type`, `operator`, `size`), the `/dataservice/device` response keys, and the bulk state `pageInfo` (values copied from Cisco's first-batch example). The `curl` exhibit follows the DevNet style already used in chapter 62.

## Doubts and decisions

1. **Sessions limit**: the Rate Limits page gives 250 concurrent sessions on SD-WAN Manager, but the Authentication page says session-based authentication allows at most 100 concurrent sessions and drops the least recently used one. No answer depends on either figure. 250 appears only as a wrong option in `api-bulk-concurrency`, where the collector uses one session, so neither figure would make that option correct.
2. **Bulk state `startId`**: the Bulk API text says the next call sets `startId` to the previous `endId`, but Cisco's example follows `endId` 49:11133 with `startId=49:11134`. `api-bulk-state-next` and the drag-and-drop therefore say "continues from/after the `endId`" and never ask for the exact value.
3. **`upgrade-confirm` range**: the System Commands page gives 5-60 minutes; the SMU page and the controller tech note say 1-60 (the tech note adds a 12-minute default). No question depends on the range or the default; the exhibit uses 15, valid in both.
4. **`bfdSessions` vs `bfdSessionsUp`** (`api-device-json`): DevNet shows both keys only with placeholders. The answer reads `bfdSessionsUp` as the number of sessions up and `bfdSessions` as the total, as the key names suggest. Please check during review.
5. **Real-time endpoint platform labels**: DevNet labels some real-time endpoints "(on vEdge routers only)" or "(Controllers and vEdge routers only)". As C-ensdwi-6 asked, `api-realtime-synced` and `api-realtime-polling` do not depend on which platforms each endpoint supports. They only use the real-time versus `synced` (from the NMS) distinction.
6. **Sequential upgrade within a site** (`swim-site-sequential`): this follows the Manage Software Upgrade page. From 20.18.1, same-site devices upgrade sequentially and the rest are skipped after a failure, but only if every device with that site ID has a valid certificate status. The stem states 20.18.1 or later and valid certificates.
7. **Upgrade order**: the ordering question names its procedure (Maintenance > Software Upgrade, without the Control Components workflow), as the C-ensdwi-6 report asks. `swim-cc-workflow` tests another point of the workflow (patches cannot be uninstalled), not its order.
8. **Remote server protocols**: chapter 62 says the Remote Server option uses an FTP or HTTP server. The Add Remote Server form also offers SCP. `swim-remote-multi` uses HTTP/FTP/SCP only to show that "HTTPS only" is wrong. The chapter could add SCP in a FIX pass.
9. **`/apidocs`**: chapter 62 mentions it, but I found no current Cisco page in English that confirms it (only a Japanese how-to). No question uses it.
10. **N-2 compliance**: the Manage Software Upgrade page wording ("upgrades started through the UI are blocked if any device is older than N-2") does not say which upgrade is blocked. I left it out.
