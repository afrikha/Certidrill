# FIX-dcit-bank-automation — correction pass, DCIT, domain `automation` (2026-12-23)

102 questions read, 13 files changed. `CERT=dcit npx tsx factory/validate.ts --prefix dcit-4`: 102 files, 0 problem. `npm run -s content:validate -- --cert dcit`: 0 problem, 0 warning. In the `single` questions, the right answer is the longest option (ties included) in 24 of 74.

Rule broken: one www.cisco.com fetch (APIC guide, "Using the REST API") was sent in the same message as a docs.ansible.com fetch. Every other www.cisco.com fetch was alone in its message. No refusal, no page instruction addressed to an AI, no git command, no sub-agent, no page saved in the repository.

Short names of the sources:

- EEM: https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-eem.html
- EEM appendix: https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/appendix-eem-events-and-configuration-examples.html

## Changed files

| File | Change | Source |
|---|---|---|
| `dcit-4a-eem-dd-autocollect-status` | Rewritten. `RATELIMITED`, `NOYAMLFILEFOUND` and `DROPPED-LASTACTIONINPROG` have no definition in the guide, and a search found none elsewhere: they are no longer in the question. The pairs now join documented settings (`rate-limit`, `max-triggers`, `purge-time`, one bundle for a component) with observations. The only status left, `EVENTLOGLIMITREACHED`, is defined by the guide. | EEM |
| `dcit-4a-eem-override-no-action` | Same policy and same symptom as `eem-override-loses-default`: now uses the temperature policy `__pfm_tempev_major`. Same decision tested (no action, no failure reported). | EEM, EEM appendix |
| `dcit-4a-eem-trigger-burst` | The guide limits the triggers of one client, but does not name the client of `event syslog`. The stem now says that the messages come from the same client. | EEM |
| `dcit-4a-eem-syslog-window` | Question and explanation no longer say how the period is counted. | EEM |
| `dcit-4a-eem-multi-track-port` | "The actions share one CLI context" is not in the guide: replaced by the reason (configuration commands) and the port tracking example. List of the events that need `evmed` completed (`application`). | EEM appendix, EEM |
| `dcit-4a-eem-long-cli-list` | Same `evmed` list completed; one distractor made longer. | EEM |
| `dcit-4b-py-two-commands-list` | The exhibit gave a structured answer for `show clock`, a command that the Python API troubleshooting page uses as its example without structured output. Replaced by `show version`, with fields printed by the Python API page. | https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-python-api.html |
| `dcit-4b-py-json-loads-cli-text` | Position of the parser error removed: it depends on the first characters of the CLI output, and the message was the same as in `enc-dd-parser-messages`. | Same page |
| `dcit-4b-py-dd-exception-cause` | Full title of the reference. | https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/troubleshooting/cisco-nexus-9000-series-nx-os-troubleshooting-guide-106x/m-troubleshooting-the-python-api.html |
| `dcit-4a-enc-dd-parser-messages`, `dcit-4a-enc-duplicate-names`, `dcit-4a-enc-python-str-file` | Full title of the reference. | https://docs.python.org/3/library/json.html |
| `dcit-4b-is-order-new-vlan` | The stem now says that `Auto Allow on Uplinks` is disabled for VLAN 230, a condition given by `dcit-2a-nt-mu-imm-disjoint-refused` for a VLAN in an uplink group. The answer does not change. | Reference of that question, not opened again here: https://intersight.com/help/saas/resources/domain_policies |

## Orchestrator notes on DCIT for this domain

- Three auto-collection statuses: settled, see the first line of the table.
- EEM blocks a command (chapter 41): no question asks or shows what the screen displays. `eem-bypass-locked-out` and `eem-tagged-no-default` state the effect in the stem.
- 401 and 403 of Intersight and of the APIC: no question of the domain uses them. The only 401 (`nx-crl-expired`, a distractor) is `PERM_DENY_ERR` of NX-API, read in the NX-API CLI guide.
- Five overlaps of Q-dcit-4b: the other questions were read. The file `dcit-2a-nt-imm-split-uplinks` named by that report does not exist; the closest one, `dcit-2a-nt-mu-imm-disjoint-refused`, was read instead. `py-json-loads-cli-text` changed. The three DCID pairs and the pinning pair test another decision and give compatible results, once the condition above is in the stem (a percentage must be exceeded, an array sent in `application/json` replaces the old one, 100 objects by default and 1000 at most): no change.

## Doubts settled by the pages, no change needed

- `eem-last-override-wins`: "only the last policy is executed" (10.4(3)F and later; the stem says 10.6(2), and the symptom shows which applet ran). `eem-tagged-no-default`: default action not supported with tagged events; the symptom is in the stem. `eem-multi-collect-faults`: `version` 1, `collect` first, file in `/bootflash/scripts`. Source: EEM.
- `nx-chunk-lost` and `nx-order-not-responding`: same `sid`, same chunk while the temporary file exists; order of the steps. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/troubleshooting/cisco-nexus-9000-series-nx-os-troubleshooting-guide-106x/m-troubleshooting-nx-api.html
- `nx-crl-expired`, `nx-multi-32004-causes`, `nx-429-clear-chunks`, `enc-consistency-checker`: confirmed. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-nx-api-cli.html
- Guest Shell (`gs-shared-route-missing`, `gs-dohost-connections`, `gs-order-upgrade-keep-files`, `gs-multi-python2-gone`, `gs-no-prompt-sshd`): confirmed. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-guest-shell.html
- `bash-multi-sync-list`: one entry per line, below `/bootflash`. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-bash.html
- Scheduler questions: time fields, days 29 to 31, day 1 = Sunday, two spaces, conditional features, password check before a job. https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-the-scheduler-10x.html
- APIC questions: colon, spaces, page 0, blank password, subscription of one minute, `attributes` first; throttle zones and login limit. https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-rest-api-configuration-guide/cisco-apic-rest-api-configuration-guide-42x-and-later/m_using_the_rest_api.html and https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/217879-troubleshoot-a-slow-apic-gui.html
- `apic-dd-error-fix`, `apic-status-created`: messages and failure of `created` on an existing object. https://docs.ansible.com/ansible/2.9/scenario_guides/guide_aci.html
- `an-log-text-read-as-error`, `an-bastion-delegate`, `an-raise-command-timeout`: confirmed. https://docs.ansible.com/projects/ansible/latest/network/user_guide/network_debug_troubleshooting.html

## Not confirmed / left as is

- WebFetch gives extracts and short quotes, not the full text of the pages.
- `sched-remote-password-changed`: the guide gives the comparison with the AAA server before each job, not the result of a mismatch. The stem states the symptom.
- `bash-multi-sync-list`: the guide does not say what happens to an invalid entry. The stem states the symptom.
- `py-two-commands-list`: no Cisco sample with two commands was found. The list is in the exhibit.
- `apic-status-created`, `apic-dd-error-fix`: rest partly on the ACI guide of Ansible 2.9, an old edition.
- Terraform pages and the other Ansible, Requests and Intersight pages were not opened again: no doubt of the Q- report remains open on them. The Intersight query page needs JavaScript and gave no text to WebFetch; `is-inventory-stops-at-100` keeps the values read by Q-dcit-4b.

## Priority for the human review

- None: no answer rests on two pages that contradict each other. The weekly schedule example of the scheduler guide contradicts itself on the default day, and no answer depends on it.

## Chapter to complete / correct

- `41-eem-scheduler-shells`, section `eem-no-effect`: if automatic log collection is added (proposed by Q-dcit-4a), do not explain the three undefined statuses. Give `rate-limit` (seconds, 300 by default), `max-triggers`, `purge-time` (minutes, 12 hours by default, applied when space is missing) and `EVENTLOGLIMITREACHED`. Source: EEM.
