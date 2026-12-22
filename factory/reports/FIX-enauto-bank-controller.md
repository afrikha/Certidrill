# FIX-enauto-bank-controller — report (batches 3a to 3f; 205 questions, domain `controller`)

Date: 2026-12-22. All 205 questions were read and compared with the API descriptions (Catalyst Center 3.1.6, SD-WAN Manager 26.2, ThousandEyes v7, Meraki v1), the ISE, Catalyst Center, SD-WAN and TrustSec guides, and the Ansible module pages. Some of these pages were read in copies saved by the earlier enauto tasks, the others today. 14 files changed: 3 for content, 11 for references only. Ids, objectives, types, difficulty and `status: draft` are unchanged; no question file created or deleted.

Check: `npm run -s content:validate -- --cert enauto` → questions: 0 problem(s), 0 warning(s). The same command also reports quizzes not written yet (10 at the last run), which are outside this task.

## Changed files

- `3f-te-time-range-400`: now uses `startDate` and `endDate`, the parameters of the endpoint, instead of `from` and `to`. The stem asks which query strings break the documented rules, so the answer doesn't depend on the status code; `window=7200` became `window=7200s` — https://developer.cisco.com/docs/thousandeyes/get-network-test-results/ and https://developer.cisco.com/docs/thousandeyes/time-ranges/
- `3f-te-window-unit`: relied on `window=12` without a unit, which the guide accepts and the endpoint pattern refuses. The mistake is now `12m` instead of `12h`, valid on both pages — same two URLs
- `3c-commit-before-profile`: rewritten (see "Close pair") — https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-1-x/user_guide/b_cisco_catalyst_center_user_guide_3_1_x/b_cisco_catalyst_center_ug_3_1_x_chapter_01000.html
- `3b-cc-command-runner-report`: question unchanged; the page that shows the structure of the result file is added to the references — https://developer.cisco.com/docs/catalyst-center/command-runner/
- `3a-cc-certificate-name`, `3a-cc-dd-pnp-states`, `3a-cc-option43-fields`, `3a-cc-rerunnable-script`, `3a-cc-reset-after-error`, `3a-cc-reused-switch`, `3a-cc-startup-vlan`: reference title completed with "- Cisco" — https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-3-x/user-guide/cisco-catalyst-center-user-guide-3-3-x/m_onboard-and-provision-devices-with-plug-and-play.html
- `3f-dd-symptom-cause`, `3f-mk-hidden-organization`, `3f-mk-post-becomes-get`: reference title completed with "- Cisco Meraki Documentation" — https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Operate_and_Maintain/How-Tos/How_to_Use_the_Cisco_Meraki_Dashboard_API

## Three points named in the task

- **ThousandEyes time parameters**: the two Cisco pages disagree. The reference of the endpoint names `window` (unit required by its pattern), `startDate` and `endDate`. The Time Ranges guide names `window` (unit optional, seconds by default), `from` and `to`, and gives 400 for `window` with `from`/`to` and for `to` without `from`. The bank follows the endpoint; the explanation mentions the names of the guide.
- **Command Runner**: `deviceUuid`, `commandResponses`, `SUCCESS`, `FAILURE` and `BLACKLISTED` are confirmed by the Command Runner guide. The content of a `FAILURE` entry isn't shown there; the answer depends only on an empty `SUCCESS`.
- **Close pair**: `3a-cc-template-not-committed` keeps the commit rule. `3c-commit-before-profile` now starts from a committed template that is missing in Advanced Configuration: it must be associated with a network profile assigned to the site. Its id describes the old decision; it was kept as the task requires.

## Doubts of the Q reports settled, no change needed

- `3a-sdwan-bootstrap-filename`: the page confirms `ciscosdwan.cfg` for hardware and `ciscosdwan_cloud_init.cfg` for software and OTP devices — https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/onboarding/sdwan-onboarding-guide/bootstrap-onboarding/on-site-bootstrap-process-for-cisco-sd-wan-devices.html
- `3a-meraki-claim-loop-limit`, `3a-meraki-atomic-claim`: ten uses in five minutes, `addAtomically` true by default, `serials` and `errors` in the reply; the inventory claim has the same limit — https://developer.cisco.com/meraki/api-v1/claim-network-devices/ and https://developer.cisco.com/meraki/api-v1/claim-into-organization-inventory/
- `3c-partial-failure`, `3c-day0-restrictions`, `3c-dollar-in-hash`: no rollback, no special keywords or binding in Day-0 templates, and the advice against `$` in Velocity are in the 3.1.x guide (URL of `3c-commit-before-profile`)
- `3d-backup-site-plus-filter`: the module page says that `site_list` and the other criteria are added together — https://docs.ansible.com/projects/ansible/latest/collections/cisco/dnac/device_configs_backup_workflow_manager_module.html
- `3e-multi-template-false-alerts`: abbreviations and ranges are both flagged by the comparator — https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-3-x/user-guide/cisco-catalyst-center-user-guide-3-3-x/m-compliance-audit-for-network-devices.html
- `3f-ise-ers-after-upgrade`, `3f-ise-two-refusals`: ERS disabled by an upgrade, time-out on port 9060, Admin and Operator rights, 100 resources per page — https://developer.cisco.com/docs/identity-services-engine/latest/setting-up/ and https://developer.cisco.com/docs/identity-services-engine/latest/pagination/
- `3f-ise-too-many-threads`: 20 concurrent requests in total — https://www.cisco.com/c/en/us/td/docs/security/ise/performance_and_scalability/b_ise_perf_and_scale.html
- Every Catalyst Center path used in the questions exists in the 3.1.6 API description.
- Near-duplicates: no other pair with the same objective and the same decision.

## Not confirmed / left as is

- Nothing was run on a device or a controller.
- `3a-sdwan-organization-name`: the API example of the bootstrap has no `otp` line; the guides say that a software device needs `otp`, `uuid`, `vbond` and `org`.
- `3a-cc-import-partial`: the first value of `index` in `failureList` isn't documented; no answer depends on it.
- `3b-cc-v1-deployment-status`, `3b-mk-simulate-traceback`: based on the documented reply and on the SDK, not on a controller.
- `3c-dollar-in-hash`: that Jinja leaves `$` unchanged was checked by the author with Jinja2, not in the Catalyst Center editor.
- `3d-meraki-drift-not-seen`, `3d-bind-only-unbound`: observed by the author in a local test, not stated on the pages.
- `3d-ise-cell-needs-ids`: the page only gives the parameter names.
- 3d questions use `cisco.dnac`, which is deprecated in favor of `cisco.catalystcenter`. docs.ansible.com has no page for the new collection (404 today), so its option names can't be checked there. Left as is, in line with chapter 34.
- `3e-policy-not-pushed`, `3e-return-traffic-cell`: the push with CoA and the one-way stateless SGACLs are documented; the delay and the exact example are deduced.
- `3f-sd-stale-xsrf`: the status code isn't documented; the stem says only that the POST is refused.
- `3f-mk-hidden-organization`: Cisco's two sites give different codes for an incorrect key (401 and 404); the question uses a valid key.
- `3f-ise-csrf-enabled`: the header value `fetch` was read in the SDK code, not in a current guide.
- Reference titles: 47 were compared with the live page and are equal. Most developer.cisco.com pages returned no title or the DevNet home page to the script; their titles follow the usual pattern of the site and were not all compared today. The www.cisco.com titles were reviewed for form, and not all compared.

## Chapter corrections for the course task

- **Chapter 36**, ThousandEyes table, "400 on test results": use `startDate` and `endDate`, the parameters of the test results endpoints, and add that the Time Ranges guide calls them `from` and `to`. https://developer.cisco.com/docs/thousandeyes/get-network-test-results/
- **Chapter 36**, same table, "`window=12`: without a unit, seconds": the guide says so, but the endpoint pattern requires a unit. Advise to always give the unit. Same URL, and https://developer.cisco.com/docs/thousandeyes/time-ranges/
- **Chapter 36**, SD-WAN Manager table, "Logins refused after many script runs": when the maximum is reached, SD-WAN Manager invalidates the least recently used session and accepts the new login. https://developer.cisco.com/docs/sdwan/authentication/
- **Chapter 35**, "ISE prerequisites" and the summary: only ERS is disabled by default; OpenAPI is enabled by default since ISE 3.4. https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_basic_setup.html
- **Chapter 34**, "Check mode is not supported by the modules of these three collections" and the summary: too broad. `network_device_info` and `task_info` support it; the workflow managers don't. https://docs.ansible.com/projects/ansible/latest/collections/cisco/dnac/task_info_module.html
- **Chapter 34**, from the Q-enauto-3d report, not checked again: modules with an action plugin need the SDK in the Python that runs `ansible-playbook`; `networks_bind` reports `ok`, not `changed`.
- **Chapter 32**, Command Runner: the structure is confirmed; the Command Runner guide can be cited. https://developer.cisco.com/docs/catalyst-center/command-runner/
- **Chapter 33** (optional): one line each on `raw`, `batch` and `slice`, `tojson`, custom filters, `include` with a list, `loop.depth` and list slices, which the questions use.
- **Chapter 36** (optional): ERS disabled by an upgrade, SD-WAN bulk scroll ID valid for 10 minutes, one transaction per resource in an ISE bulk request, "VLANs are not enabled for this network", XSRF token tied to its session.

## Incident

At the start, I wrote a script named `r.py` in the shared temporary folder `w/`, which another task was using, then moved it to my own folder. I can't tell whether a file of the same name was there before. If a parallel task lost its `w/r.py`, this is the cause.
