# Q-dcid-4a — question report (2026-12-23)

46 questions in `content/dcid/questions/automation/`, prefix `dcid-4a-`: 4.1.1 = 12 (`is-*`), 4.1.2 = 13 (`ra-*`), 4.1.3 = 11 (`md-*`), 4.1.4 = 10 (`an-*`). Types: single 33, multi 8, dragdrop 3, ordering 2. Difficulty: 10 easy, 24 medium, 12 hard. 15 questions have an exhibit. The correct option is the longest in 3 of 33 `single` questions; right answers a 9, b 9, c 7, d 8.

Check: `CERT=dcid npx tsx factory/validate.ts --prefix dcid-4a-` gives `0 problem(s)`; `content:validate` gives 0 problem and 0 warning. The calculations were redone.

## Sources (read on 2026-12-23)

- www.cisco.com with WebFetch, which returns extracts: NX-OS 10.6(x) Programmability Guide, chapters NX-API CLI (characters 0 to 100,000 of 106,000), NX-API REST, NETCONF Agent, gNMI, Telemetry (0 to 100,000 of 205,000), Original and OpenConfig YANG; Nexus Dashboard 4.3.1, Configuration Compliance.
- Playwright: Intersight API documentation (overview, security, runtime, query, methods, FAQ) and Help Center (features matrix, system requirements, claim targets, UCSM Managed Mode, emulator, appliance overview, software upload).
- `curl`: docs.ansible.com (strategies, free strategy, error handling, check mode, blocks, resource modules, NX-OS platform, network differences, execution environments), RFC 6241, 6585, 7950, 8040, 9110.

**Rule slip:** the WebFetch of the Configuration Compliance article went out in the same message as a local shell command. The other www.cisco.com fetches were alone. One guessed address (`m-netconf.html`) answered 404; I used `m-netconf-agent.html`. No refusal, no instruction addressed to an AI, no `curl` on www.cisco.com, no git command, no sub-agent.

## Doubts

- Invented figures, all in the stem or exhibit: durations, workers, path sizes, disk, failure thresholds, answer sizes.
- `is-domain-mode-change`: the page says that a change between the two modes erases the configuration and starts again from the initial setup, and that only domains with two fabric interconnects are supported. The move of the applications is ordinary design advice.
- `an-lost-access-return`: Ansible says that unreachable hosts don't trigger `rescue` or `always`. The NETCONF confirmed commit comes from the NX-OS guide; no page combines the two.
- `ra-vpc-pair-rollback`: the rollback option belongs to one request on one switch. That the program must cancel the change on the peer follows from it, and isn't a sentence of the guide.
- `md-prepare-and-lock` and `ra-dd-requirement-element`: the absence of a lock in gNMI comes from DCNAUTO chapter 14; the use of XML Schema tools is general knowledge.
- `md-change-larger-than-set`: the all-or-nothing commit is quoted from RFC 6241. The NX-OS extract doesn't repeat it. The stem says that the tool writes one entry for each path, which excludes one entry on a common parent.
- `an-ord-upgrade-batch` and `is-ord-key-rotation`: the order is design reasoning, fixed by the constraints of the stems.
- The Intersight page on methods says that POST is idempotent, against RFC 9110. `ra-mu-automatic-retry` tests the HTTP definition only and says so; no question uses the Intersight sentence.
- The gNMI page (extract) says that only one on-change subscription can be active at a time across gNMI and telemetry. No question depends on it.
- Page titles: every page of the Intersight API documentation has the title "Cisco Intersight API Docs".

## Overlap

Stems of DCCOR and DCNAUTO on the same functions were compared by their first lines, not one by one in full. Neighbours with another decision: `ra-one-parser-large` and `dccor-4a-nxapi-json-1mb`; `ra-session-budget` and `dcnauto-3d-nx-session-pool`; `md-two-stage-confirm` and `dcnauto-1b-pr-netconf-confirm-persist`; `ra-read-only-format` and `dcnauto-3d-nx-rpc-hidden-command`; `is-mu-firewall-table` and `dccor-4b-is-api-client-network`. No duplicate with the stems of `dcid-4b-` present at the time; `dcid-4c-` had no file yet.

## Chapter to complete / correct

- `41-intersight-rest-api`, section `intersight`, sentence "For Ethernet switches, the Help Center describes inventory, ports, VLANs, health and alarms, for switches claimed through **Intersight Assist**, a virtual appliance on site." Add that a switch claimed directly gives no basic inventory and serves the Connected TAC function (tested by `is-nexus-claim-method`). Source: https://intersight.com/help/saas/getting_started/claim_targets
- Same section, table of the three forms, row "**Connected Virtual Appliance**": add the traditional LDAP directory, which SaaS doesn't offer, and for SaaS the filter on client addresses (tested by `is-dd-deployment-form`). Source: https://intersight.com/help/saas/getting_started/supported_features_matrix
- Same section, sentence "An **emulator** can also represent fabric interconnects, chassis and servers, to test profiles and automation before the hardware arrives." Add the limit of 20 servers for one appliance and the absence of the virtual KVM (tested by `is-mu-emulator-goals`). Source: https://intersight.com/help/saas/intersight_emulator/overview
- `41`, section `intersight-api`, table row "Filters in the URL (`$filter`, `$select`, `$top`)": add 100 objects by default, 1,000 at most, and `$skip` (the stem of `is-inventory-pages` gives the limits). Source: https://intersight.com/apidocs/introduction/query/
- Same section: webhooks aren't mentioned; their address needs a certificate signed by a trusted root authority (tested by `ra-webhook-certificate`). Source: https://intersight.com/apidocs/introduction/security/
- Chapter 41 says nothing about a change between UCSM Managed Mode and Intersight Managed Mode, which erases the configuration (tested by `is-domain-mode-change`). Source: https://intersight.com/help/saas/getting_started/claim_targets
- `42-model-driven-programmability`, section `protocols`, table row "Automatic return if nobody confirms": add that the end of the session also reverts the change unless `persist` is used (tested by `md-two-stage-confirm`). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-netconf-agent.html
- Same table, row "Several changes, all or nothing, on one device": add that a gNMI `Set` accepts 20 paths at most on NX-OS. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-gnmi.html
- `42`, section `worked-example`: option D uses gNMI on-change for BGP. Check the sentence of the gNMI page on a single active on-change subscription before a design with two collectors is described. Same source.
- `43-ansible-python-terraform`, section `ansible`, table rows on `merged` and `overridden`: add `replaced`, which acts only on the elements of the task (tested by `an-uplinks-replaced`). Source: https://docs.ansible.com/projects/ansible/latest/network/user_guide/network_resource_modules.html
- Same section, sentence "The `serial` keyword divides the devices into batches, and `max_fail_percentage` or `any_errors_fatal` stops the run after failures." Add that the percentage applies to each batch and must be exceeded, not reached (tested by `an-failure-threshold`). Source: https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_error_handling.html
- Same section: `strategy: free`, `rescue` that isn't executed for an unreachable host, and execution environments aren't mentioned (tested by `an-slow-remote-sites`, `an-lost-access-return`, `an-same-runtime`). Sources: https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_blocks.html and https://docs.ansible.com/projects/ansible/latest/getting_started_ee/introduction.html
