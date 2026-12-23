# FIX-clhct-bank-cloudmgmt: correction pass, CLHCT domain `cloudmgmt`, batches 2a and 2b (2026-12-23)

68 questions read in full. Their deciding facts were compared with the source pages, the longest pages (`zqvufbb`, `n0rlwxe`, `uil72l`, `ni3wlvw`, `frj1efb`) by search and not from end to end. 11 files changed. No wrong answer key found, no retired product as a correct answer. Ids, objectives, types, difficulty and `status: draft` are unchanged.

Checks: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-2`: 68 files, 0 problem(s). `npm run -s content:validate -- --cert clhct`: 682 question files, 0 problem(s), 0 warning(s); the only problem shown is outside this task (quiz of chapter 71 not written yet). Correct answer strictly the longest option: 14 of 50 single questions.

`WX/` = `https://help.webex.com/en-us/article/`.

## Changed files

- `clhct-2a-scim-migrate-existing-app-fails`: the stem spoke of an "older" application, but the tenant URL had the SCIM 2.0 form. It is now the Cisco Webex gallery application (SCIM 1.1), with the form `.../v1/scim/<organization ID>`; reference added. WX/6ta3gz, WX/heauzeb, WX/3211gv
- `clhct-2a-scim-group-type-not-supported`: the explanation said that security groups are supported, which the page doesn't write. It now rests on the documented limit of distribution groups and on the exhibit. WX/heauzeb
- `clhct-2a-scim-renamed-inactive-user`: "string" instead of "digits", because the name in the exhibit also contains letters. WX/d3p9vfb
- `clhct-2a-dc-tls-inspection-connector`: the explanation spoke of all the hybrid connectors; the table names only three. Limited to Directory Connector. WX/WBX000028782
- `clhct-2b-marked-but-no-queue`: the filter `include drops|Queueing` would also show the line "unknown protocol drops" of `show interfaces`. Now `include output drops|Queueing`, which agrees with the lines shown. Full title of the reference. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html
- `clhct-2b-loss-on-the-way-down`, `clhct-2b-where-the-marking-fails`, `clhct-2b-which-sites-need-a-queue`: full title of the same page.
- `clhct-2b-policies-forget-the-meetings`, `clhct-2b-policy-precedence-windows`: full title of the page. https://learn.microsoft.com/en-us/windows-server/networking/technologies/qos/qos-policy-manage
- `clhct-2b-dscp-of-app-and-phone`: "CS5 isn't in Cisco's table" instead of "isn't used by Webex Calling". WX/b2exve

## Doubts of the batch reports, settled without a change

- `2a-dc-pending-after-new-domain`: the connector guide writes that the status becomes Pending after the full synchronization if the new domain isn't verified. WX/zqvufbb
- `2a-dc-claimed-user-inactive`: same guide, "inactive" for this exact case, with the same solution. WX/zqvufbb
- `2a-dc-pictures-never-sent`: the deletion of the cache file is the documented solution for this case; the utility isn't among the options. WX/zqvufbb
- `2a-scim-quarantine-credentials`: `EncounteredQuarantineException` means invalid credentials. https://learn.microsoft.com/en-us/entra/identity/app-provisioning/application-provisioning-quarantine-status
- `2a-rbac-external-admin-meeting-site`: the page now writes both conditions, the explicit site role and the sign-in to Control Hub after the external full administrator role. WX/nk1ktdo
- `2a-rbac-location-admin-agents`: the different rules of hunt groups and call queues are confirmed. WX/760wbi
- `2b-proxy-inspects-meeting-media`: exemption confirmed for the media hosts; the symptom is in the stem. WX/WBX000028782
- `2b-policy-precedence-windows`: "the policy that specifies the application is considered more specific" than one with only addresses or ports. Microsoft page above.
- `2b-bw-ice-steps-order`: media starts through the cloud after the 200 OK and before the connectivity checks. Preferred Architecture for Webex Calling, August 2025 (text saved by task Q-clhct-2b, not fetched again): https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- `2b-bw-sum-of-call-legs`: two legs for an internal call and for a PSTN call through the Local Gateway, one for the voicemail: 960 + 4,000 + 160 = 5,120 kbps. Same source.
- `2b-which-sites-need-a-queue`: totals A 15 of 10, B 14 of 10 (media alone 13), C 14 of 50, D 25 of 20, E 13 of 50 Mbps. The answer A and D is right.
- `2b-poor-sessions-by-provider`: charts by provider, connection type and location exist. WX/n0rlwxe
- `2b-phones-send-zero`: the QoS parameter exists in the device settings. WX/uil72l

Close pairs compared, all kept because the decision differs: `2a-dc-407-at-opening` and `2b-proxy-ntlm-outside-domain`; `2a-dc-tls-inspection-connector` and `2b-proxy-inspects-meeting-media`; `2a-scim-dry-run-add-deactivate` and `1a-dir-wizard-report-deactivate`; `2b-bw-ice-blocked-inside` and `3a-ts-dd-insights`; `2b-firewall-names-and-subnets` and `3c-mt-media-subnets-one-region` (the region filter is the whole question there, one wrong option here). No pair has opposite answers.

Reference titles: the pages of help.webex.com and learn.microsoft.com were compared by script with the browser titles. No difference remains.

## Not confirmed / left as is

- Webex App source ports: 8500–8599 and 8600–8699 in WX/b2exve, 8500–8598 and 8600–8698 in WX/3btu5u. The range is in the stem or exhibit, and no question uses the last port.
- `2b-windows-one-shared-port`: WX/3btu5u says that its installation steps don't apply to Webex Calling, while WX/b2exve links to it for this purpose and also says to contact the account team. The question asks only for the separation of the ports, not for the method. The port values in the exhibit are invented.
- `2b-nat-port-conflict`: strict preservation of the source port is documented as a cause of failed registrations; the log is ours. WX/b2exve
- `2b-loss-on-the-way-down`, `2b-where-the-marking-fails`, `2b-which-sites-need-a-queue`: general network reasoning; the place of the loss or the counters are in the question.
- Preferred Architecture: the questions cite it with the title of its cover ("…, Design Overview"), other batches without these two words. Not changed.
- The line "unknown protocol drops" of `show interfaces` comes from general knowledge of IOS XE; no command reference was opened for it. The new filter is right in both cases.
- DNS and NTP with internal servers, source ports of room devices: pages in disagreement, no question.

Access: one WebFetch on www.cisco.com (QoS Scheduling, first 100,000 characters), alone in its message; the other sites with `curl`, code 200. No refusal. The Microsoft pages contain a link to an index for language models, which was ignored.

## Priority for the human review

- `clhct-2a-scim-migrate-existing-app-fails`: the exhibit was changed, and the page gives only one sentence on the cause of the failure.
- `clhct-2b-windows-one-shared-port`: two Webex pages don't agree on how the separate ports are enabled for Webex Calling.

## Chapter to complete / correct

Nothing new: see Q-clhct-2a, Q-clhct-2b and QZ-clhct-21 to 23.
