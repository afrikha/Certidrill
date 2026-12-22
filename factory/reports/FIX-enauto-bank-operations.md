# FIX-enauto-bank-operations — questions `enauto-4a-*`, `enauto-4b-*` and `enauto-4c-*` (137 files)

Date: 2026-12-22. All 137 questions read against chapters 41 to 45 and the pages below. 12 files changed; everything stays `status: draft`; ids, objectives, types, difficulty and answer positions unchanged. `content:validate -- --cert enauto`: 0 problem(s), 0 warning(s) for the questions (the problems that the command still lists are quizzes that don't exist yet). No question was tested on a device, a controller or a cloud account.

Shortcuts: PCG = https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg

## `mdt-receivers` and IOS XE 17.18.1

- In `Cisco-IOS-XE-mdt-cfg` as published for 17.18.1, the list `mdt-receivers` has `status deprecated` ("Use mdt-receiver-names instead"). The revision note is dated 2020-11-01, so the deprecation is older than 17.18.1.
- The NETCONF guide says that deprecated NETCONF-YANG elements are enabled by default up to 17.17, disabled by default from 17.18.1, and enabled again with `yang-interfaces feature deprecated enable`. PCG/netconf_protocol.html
- The 17.18.x telemetry guide still prints samples with `mdt-receivers`, which it calls legacy receivers, and documents named receivers beside them: `rcvr-type` = `rcvr-type-protocol`, then `mdt-receiver-names`. The two kinds can't be mixed. PCG/model-driven-telemetry.html
- Rule applied: a payload for 17.18 uses named receivers. A question that needs `mdt-receivers` names 17.15 and says in its explanation that the list is deprecated and what changes in 17.18.1.
- The CLI command `receiver ip address` isn't concerned, and the operational list `mdt-receivers` of `mdt-oper-v2` isn't deprecated: those questions are unchanged.

## Changed files

- enauto-4a-val-bfd-total-also-drops: rewritten. No page defines how the total `bfdSessions` behaves when tunnels are removed, so the script now reads the list of sessions, the counts are given as data, and the correct answer compares with the list saved before the change. https://developer.cisco.com/docs/sdwan/device-realtime-monitoring/
- enauto-4a-val-round-before-change: `date` is documented as the data point date, not as the start of the round; option b and the explanation no longer depend on it. https://developer.cisco.com/docs/thousandeyes/get-network-test-results/
- enauto-4b-ansible-play-without-activation: exhibit reduced from 17 to 14 lines with two variables, named in the stem. https://docs.ansible.com/ansible/11/collections/cisco/dnac/swim_workflow_manager_module.html
- enauto-4b-cc-empty-time-window: removed the general statement that the API returns an empty result rather than an error; the empty list remains a premise of the stem. https://developer.cisco.com/docs/catalyst-center/devices/
- enauto-4b-cc-issues-filter-conflict: request moved from the stem to an exhibit; rule on `priority` and `aiDriven` confirmed. https://developer.cisco.com/docs/catalyst-center/issues-issues/
- enauto-4c-mdt-dd-cli-to-yang: the stem names 17.15 and the explanation gives the deprecation; NETCONF guide added. PCG/netconf_protocol.html
- enauto-4c-mdt-four-uplinks-filter: the id says four and the stem had two; now four uplinks and four subscriptions, also further from two-paths-over-grpc. PCG/model-driven-telemetry.html
- enauto-4c-mdt-netconf-on-change: payload for 17.18 with a named receiver; explanation of option d completed, since the initial synchronization can't be turned off. PCG/model-driven-telemetry.html
- enauto-4c-mdt-restconf-body-xpath: body for 17.18 with a named receiver. PCG/model-driven-telemetry.html
- enauto-4c-mdt-restconf-missing-destination: stays on 17.15; the explanation gives the deprecation, the default of 17.18.1 and the command; NETCONF guide added. PCG/netconf_protocol.html
- enauto-4c-mdt-two-paths-over-grpc: XPath filter moved from the stem to an exhibit. PCG/model-driven-telemetry.html
- enauto-4c-wh-meraki-one-alert-type: the stem now mentions its exhibit. https://developer.cisco.com/meraki/api-v1/update-network-alerts-settings/

## Doubts of the Q reports, settled without a change

- sim-bfd-timing, sim-accepted-is-not-hardware-limit: the CML page says that the images are rate-limited, have no synchronized clock and aren't suited to throughput or timing tests, and that the Catalyst 9000v emulates the data plane in software. The conclusions follow from it. https://developer.cisco.com/docs/modeling-labs/vm-images-for-cml-labs/
- sim-bridged-lab-joins-ospf: NAT is for traffic that the lab nodes initiate; the stem asks for a single change. https://developer.cisco.com/docs/modeling-labs/external-connectors/
- sim-wireless-controller-node: the HA options are present on the 9800-CL node "but they do not work". https://developer.cisco.com/docs/modeling-labs/catalyst-9800-cl/
- sim-sdwan-fabric-certificates, sim-inject-bgp-routes: certificates before the edges, and `routem`, confirmed on the CML pages Catalyst SD-WAN and Alpine.
- val-instant-test-no-alert: "The ThousandEyes Alerts feature is not available for instant tests." https://docs.thousandeyes.com/product-documentation/tests/working-with-instant-tests
- val-unconfirmed-batch: deletion after one week, atomic execution, no deletion after confirmation. https://developer.cisco.com/meraki/api-v1/action-batches-overview/
- SWIM questions: `installedImages`, `distributedImages`, add-on and untag rules, statuses and validations confirmed on the Catalyst Center 3.1.6 pages.
- cc-percentage-with-maintenance, cc-score-of-one-switch, cc-maintenance-mode-effects: 40/50 = 80 %; CPU above 95 % gives 1; the device score is the minimum; no health data and no issues in maintenance mode. https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_0110/c_understand_network_health_score_and_kpi_metrics.html
- cc-issues-with-actions, cc-latest-site-summaries: default of 24 hours, wildcard on `siteHierarchy`, failure when the end time is too recent, latest data without `endTime`.
- sdwan-back-to-earlier-release: an installation accepts only a later release; an activation can select an earlier one. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/Monitor-And-Maintain/monitor-maintain-book/maintain.html
- sdwan-identifiers-in-body, sdwan-install-without-reboot, sdwan-alarm-query-result: bodies match the examples of the SD-WAN Manager 26.2 reference.
- wh-sdwan-threshold, wh-sdwan-custom-channel: threshold per minute, undelivered excess, username, password and source VPN 0 or 512 of the Custom channel. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/network-monitoring/network-monitoring-guide/managing-alarms/alarm-notifications.html
- Meraki webhooks: less than 2 seconds, two retries, trusted CA. ThousandEyes: `type.id` 1 = clear, 2 = trigger, nine retries over two hours.
- wh-meraki-enqueued-test: the status is one of `abandoned`, `delivered`, `enqueued`, `processing`, `retrying`. https://developer.cisco.com/meraki/api-v1/create-network-webhooks-webhook-test/
- wh-meraki-new-url: "Once set, cannot be updated" for `url`, read in the `meraki` Python package, whose update operation has no `url` argument.
- Epoch values, percentages and thresholds of the exhibits recomputed: correct.

## Not confirmed / left as is

- sim-interface-names: the position of the caret in the console message wasn't seen on a CAT 8000V. The answer doesn't depend on it.
- sim-release-of-the-twin: no YANG node that differs between 17.12 and 17.18 is named; the error tag is the standard one, and the stem asks for the most probable cause.
- What a 17.18.1 device answers to a payload with a disabled deprecated element isn't documented. No question states it.
- mdt-restconf-body-xpath, mdt-one-interface-events: the guide says that such filters aren't supported; the state `Invalid` wasn't seen on a device for these exact filters.
- wh-cc-subscription-body (code 400) and wh-cc-duplicate-key (same `instanceId` at the end of an issue): premises of the stems, not documented.
- wh-te-clear-fails: deduced from the values of `type.id` and from Handlebars.
- wh-cc-*: the event pages publish the fields almost without descriptions; the questions rely on field names and on the event management guide.
- Near-duplicates kept, with a different decision: wh-meraki-triple-tickets (cause of repeated deliveries) and wh-receiver-three-fixes (three defects); mdt-restconf-missing-destination (element of the model) and mdt-named-receiver-link (two CLI commands). No contradictory answers found.

## Chapter corrections for the course task

- Chapter 44, NETCONF payload (line 115), RESTCONF payload (line 167) and table (line 191): `mdt-receivers` is deprecated and disabled by default from 17.18.1. Use `rcvr-type` and `mdt-receiver-names` with a named receiver, or keep the payload with a note on `yang-interfaces feature deprecated enable`. The two questions on 17.18 use `rcvr-type-protocol`, which the chapter should introduce. PCG/netconf_protocol.html
- Chapter 44, line 127: add that `no-synch-on-start-v2` must stay `false`, because the user can't turn off the initial synchronization. PCG/model-driven-telemetry.html
- Chapter 41, line 156: "CML provides no image of an access point or wireless client" is out of date. The list of reference platforms has vAP, Wireless AP and Wireless Client, in beta, although the 9800-CL page still says the contrary. https://developer.cisco.com/docs/modeling-labs/reference-platforms-and-images/
- Chapter 41, line 72: advise comparing the list of BFD sessions with the baseline, not only their number: a session can disappear while another one appears.
- Outside this task: `enauto-3f-te-time-range-400` uses `from` and `to`; the ThousandEyes v7 pages read today name the parameters `startDate` and `endDate`. https://developer.cisco.com/docs/thousandeyes/get-network-test-results/
