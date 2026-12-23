# Q-wlcor-7a — 61 questions, domain `automation` (350-101 WLCOR v1.0), English only

Date: 2026-12-23. Files: `content/wlcor/questions/automation/wlcor-7a-*.yaml`.

| Objective | Questions | Easy / medium / hard |
|---|---|---|
| 7.1.1 | 19 (`py-`) | 5 / 10 / 4 |
| 7.2.1 | 19 (`nc-`) | 5 / 9 / 5 |
| 7.3.1 | 23 (`api-`) | 5 / 12 / 6 |

- Types: single 45, multi 10, dragdrop 4, ordering 2. 35 questions have an exhibit.
- The correct answer is strictly the longest option in 1 of 45 `single` questions; it ties for the longest in 12 others.
- Positions of the correct answer in `single`: a 10, b 12, c 13, d 10.
- Check: `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-7a-` → 61 files, 0 problem(s).
- Python: the statements and outputs of 16 of the 19 questions were run or evaluated by script. Not run: `py-import-runs-what` (behavior of the Python tutorial), `py-review-security` (would call the dashboard). `py-error-body-counted`: only the `len()` of the error body was evaluated.
- No NETCONF, RESTCONF or REST request was sent to a real controller, dashboard or Catalyst Center.
- Overlap: a question on the requirements of a webhook receiver was removed, because `wlcor-6d-webhook-receiver-requirements` tests the same decision. The stems of 7b were compared by file name only.

## Sources read (2026-12-23)

- `www.cisco.com`, with WebFetch (extracts): 17.18 programmability guide, pages `m_1718_prog_yang_netconf`, `m_1718_prog_restconf` and `model-driven-telemetry`; 17.14 telemetry page; Catalyst 9800 Programmability and Telemetry Deployment Guide.
- Copies already in the scratch folder, downloaded by earlier tasks: the NETCONF page of the **17.17** guide (full text) and the 17.18 telemetry page. The extract of the 17.18 page confirms `in-use`, the session ID 0, the candidate that replaces writing to running, the 600 seconds and the role of `nginx`. The refusal of a lock on a modified candidate (`nc-candidate-lock-refused`) and the layout of `show netconf-yang datastores` come from the 17.17 text and RFC 6241.
- `developer.cisco.com`: Meraki dashboard API v1 (1.77.0) and Catalyst Center API 3.1.6 reference pages cited in the questions, plus the DevNet telemetry sample. Partly copies made by C-wlcor-9 today, partly downloaded again.
- RFC 6241, 7950, 8040, 8340; docs.python.org (3.15.3); requests documentation.

## Doubts

1. **`nc-commit-in-use-zero`**: the session ID 0 for a lock taken from the CLI is in the Cisco guide. The layout of the error in the exhibit is written from RFC 6241, not copied from a controller. Same remark for `nc-create-every-night`.
2. **`nc-second-collector`**: the 17.18 page says in one place that several receivers aren't supported, and in another that only the first valid one is used. The answer is the same in both cases.
3. **`nc-replace-loses-security`**: follows the rule of RFC 6241. The page of the controller has no example of `replace` on a WLAN.
4. **`nc-filter-one-client`**: the namespace of `wireless-client-oper` is the one of chapter 72, which C-wlcor-9 didn't read on a page. The answer doesn't depend on it.
5. **`api-rc-post-conflict`**: the code 409 is from RFC 8040, the message `object already exists` from an example of the 17.18 page with another resource.
6. **`api-rc-fields-two-leaves`**: the 17.18 page uses `fields` in its examples, but not on `ap-tags`. The leaf names `site-tag` and `rf-tag` are given in the stem; only `ap-mac` and `policy-tag` were seen on a page.
7. **`api-cc-timestamp-ms`**: the unit is documented; the exact answer of Catalyst Center to a value in seconds isn't, so the stem only says that the expected data is missing.
8. **`api-mk-guest-not-on-air`**: the reference defines `broadcasting` as the state "based on an availability schedule"; the values of the exhibit are invented, as in the other API exhibits.
9. **`api-cc-health-score-value`**: the category name `CLIENT_TYPE` isn't in the reference text that was read. The answer rests on `scoreValue`.

Avoided on purpose: named AAA method lists of NETCONF, RESTCONF with SSO, saving to startup, keys of the wireless lists in a URL, the deployment guide's deletion example, level 1 users.

## Access

- **Two slips**: the WebFetch of the 17.14 telemetry page and the one of the 17.18 telemetry page (`www.cisco.com`) each went out in the same message as one shell command: a local search in a file for the first, downloads from `www.rfc-editor.org` for the second. The other four were alone. No `curl` on that site.
- `developer.cisco.com` answered 404 for `meraki/api-v1/webhooks/`, `docs/catalyst-center/ap-provision-v2/` and `docs/catalyst-center/asynchronous-apis/`: not used. During the final check of the links, `create-wireless-profile/` and `get-network-wireless-air-marshal/` answered 404 once, then 200 on one new request.
- The links to `www.cisco.com` were not part of this final check.
- No page gave an instruction to an AI. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

Nothing wrong was found in chapters 71, 72 and 73. These are facts that a question tests and that the chapters don't teach.

| Chapter and place | Change | Source |
|---|---|---|
| 71, "`client` is a required parameter. `min_rssi` and `min_snr` have **default values**, so the call can leave them out." | Add: a default value is created once, so a list as a default value is shared by all calls | `https://docs.python.org/3/tutorial/controlflow.html` |
| 71, section `values-containers` | Add sets (`expected - joined`) and the order of strings that contain numbers (`"100"` before `"36"`) | `https://docs.python.org/3/tutorial/datastructures.html`, `https://docs.python.org/3/howto/sorting.html` |
| 72, "The candidate is **shared** by all sessions." | Add: the lock on the candidate is refused while it contains uncommitted changes; send `discard-changes` first | `https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/m_1718_prog_yang_netconf.html` |
| 72, table line "`lock-denied`" | Add: `commit` fails with `in-use` when another party holds a lock; the session ID 0 is a lock from the CLI | same page |
| 72, "**Confirmed commit.**" | Add: a second confirmed commit restarts the timer; without `persist`, the end of the session cancels the change | `https://www.rfc-editor.org/rfc/rfc6241.txt` |
| 72, section `yang-models` | Add the tree diagram: `rw`, `ro`, `?`, `[key]`, and `mandatory`, `range` | `https://www.rfc-editor.org/rfc/rfc8340.txt`, `https://www.rfc-editor.org/rfc/rfc7950.txt` |
| 72, "The other policy is **on-change**" | Add: its first update contains all the data; one receiver for each subscription | `https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/model-driven-telemetry.html` |
| 73, "Then `GET /dna/intent/api/v1/tasks/{id}` gives the `status`" | Add: a task created a moment ago can answer 404 with `Retry-After` | `https://developer.cisco.com/docs/catalyst-center/get-tasks-by-id/` |
| 73, table of Catalyst Center calls | Add: times in milliseconds; `assuranceIssues` covers the last 24 hours by default; `offset` starts at 1 | `https://developer.cisco.com/docs/catalyst-center/get-client-detail/`, `https://developer.cisco.com/docs/catalyst-center/issues-get-the-details-of-issues-for-given-set-of-filters/` |
| 73, table "Two monitoring calls" | Add: 7 days at most for each request, `t0` and `t1` for older data; the calls `airMarshal` (`rogue`, `spoof`) and `wireless/status` | `https://developer.cisco.com/meraki/api-v1/get-network-wireless-connection-stats/`, `https://developer.cisco.com/meraki/api-v1/get-network-wireless-air-marshal/` |
| 73, section `restconf` | Add the parameter `fields` | `https://www.rfc-editor.org/rfc/rfc8040.txt` |
