# Q-dcit-4a — QUESTIONS, DCIT (300-615 v1.2), domain automation, English only (2026-12-23)

53 questions in `content/dcit/questions/automation/`, prefix `dcit-4a-`. `CERT=dcit npx tsx factory/validate.ts --prefix dcit-4a-`: 0 problem.

| | Count |
|---|---|
| Objectives | 4.1.1: 11; 4.1.2: 9; 4.2.1: 10; 4.2.2: 14; 4.2.3: 9 |
| Types | single 38, multi 9, dragdrop 4, ordering 2 |
| Difficulty | easy 13, medium 26, hard 14 |
| Questions with an exhibit | 31 |
| Correct answer = longest option, ties included (single) | 11 of 38 |
| Position of the correct answer (single) | a 9, b 9, c 10, d 10 |

## Rule broken

One www.cisco.com fetch (APIC REST API guide, "Using the REST API") was sent in the same message as a docs.ansible.com fetch. All the other www.cisco.com fetches were alone in their message. No page refused access, none addressed an instruction to an AI. No git command, no sub-agent.

## Pages read (WebFetch, extracts: quotes not checked character by character)

- Nexus 9000 10.6(x): EEM chapter and its appendix; scheduler; Bash; Guest Shell (with its troubleshooting section); NX-API CLI; NX-API REST; troubleshooting guide, NX-API chapter.
- APIC: "Using the REST API" (first 100,000 of 117,000 characters); note 217879 "Troubleshoot a Slow APIC GUI".
- docs.ansible.com ACI guide 2.9 (the current address answers 404 according to C-dcit-6); RFC 8259; XML 1.0; Python `json`.

## What was run

The JSON and XML exhibits of 4.2.3, the script of `enc-duplicate-names` up to the POST, and the parser messages, with Python 3.13. Nothing was run on a switch or an APIC.

## Doubts

1. **`eem-dd-autocollect-status`**: the guide prints `RATELIMITED`, `NOYAMLFILEFOUND` and `DROPPED-LASTACTIONINPROG` in a sample, without a definition. The pairs join each name with the rule that the same page gives (300 seconds, one collection at a time).
2. **`eem-syslog-window`**: the guide does not say how the period is counted (sliding or fixed). The question gives 6 messages in 85 seconds, never 6 in 60 seconds.
3. **`eem-trigger-burst`**: the guide gives the limit of 10 triggers per second and per client. The counter that increases by 10 is an illustration of this limit.
4. **`eem-tagged-no-default`**: the guide says that the default action is not supported with tagged events. It does not describe the symptom; the stem states it.
5. **`eem-last-override-wins`**: the sentence "only the last policy is executed" is tied to 10.4(3)F; the stem says 10.6(2). "Last" is read as the last one configured.
6. **`nx-chunk-lost`**: the same `sid` returns the same chunk as long as the temporary file exists (60 seconds without access after its creation). The stem says "a few seconds later".
7. **`apic-status-created`**: the failure on an existing object comes from the Ansible ACI guide 2.9, not from a Cisco page. The stem states the symptom.
8. **`apic-multi-query-faults`**: the guide says that the condition must not contain spaces and that the class has no colon in a URI. It does not print the error, so the stem only says that the APIC refuses the query.
9. **`gs-shared-route-missing`**: the output of `ip route` in the container is written for the question. The missing shared routes are a documented limitation.
10. **`nx-order-not-responding`**: order of the troubleshooting guide, without its step on long-running commands. The stem gives the logic of the order.
11. **`sched-feature-removed`**: the guide says that a conditional feature must be enabled before it is used in a job. The exhibit shows the disabled feature.
12. **`eem-bypass-locked-out`**: the scope of `terminal event-manager bypass` (session or switch) is still not found; no question depends on it.

Points avoided: abbreviated keywords in `event cli`, what the screen shows when EEM blocks a command, 401 or 403 codes of the APIC, message of an expired token, number of NX-API workers, PUT on NX-API REST.

## Overlaps to know

DCCOR and DCNAUTO already test the missing `event-default`, `feature evmed`, the missing `time`, the log size, `dohost`, `chvrf`, the consent token, 405 and 413 errors, the 1 MB rule and the single-row object: not repeated here. Close, with another decision: `sched-daily-missing-hour` and `dccor-4a-sched-monthly-implied` (missing part of the time); `bash-multi-sync-list` and `dcnauto-3b-bootflash-sync-standby`; `gs-dd-symptom-command` and `dccor-4a-gs-resize-apply`; `eem-override-no-action` and `eem-override-loses-default` (same batch: no action at all, or a missing default action). `dcit-4b-` was not there yet: compare its Python questions with `enc-python-str-file`, `enc-duplicate-names` and `enc-dd-parser-messages`.

## Chapter to complete / correct

- `41-eem-scheduler-shells`, section `eem-no-effect`. Table row "Two overrides, one works": add the release (10.4(3)F). Not in the chapter: list of CLI actions limited to 1024 characters (second applet with the same trigger); automatic log collection (`version: 1`, history statuses, 300 seconds). Source: https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-eem.html
- `41-eem-scheduler-shells`, same section. Sentence: "The threshold is five flaps in ten seconds." The exhibit shows it, but the appendix gives more than 30 flaps in 420 seconds for `__ethpm_link_flap`. Say that the value is the one of the exhibit. Port tracking (one applet per state, `cli conf term` first) is not in the chapter. Source: https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/appendix-eem-events-and-configuration-examples.html
- `41-eem-scheduler-shells`, section `scheduler`. Not in the chapter: missing parts of a time take the current time; 29, 30 and 31 mean the last day of the month; day 1 of a week is Sunday; job commands have two leading spaces since 9.3(5); a conditional feature must be enabled before a job uses it; the stored password is compared with the AAA server before each job. Source: https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-the-scheduler-10x.html
- `41-eem-scheduler-shells`, section `bash`. Not in the chapter: `/bootflash/bootflash_sync_list` (one entry per line, below `/bootflash`). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-bash.html
- `41-eem-scheduler-shells`, section `guest-shell`. Not in the chapter: owner 65534 and "Permission denied" as root; `guestshell reboot` when `run guestshell` cannot connect; routes shared between VRFs missing in the container; no Python 2 in 4.x. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-guest-shell.html
- `42-rest-json-xml-python`, section `nx-api-errors`. Table row "429 | `MAX_SESSIONS_ERR`": add `EXCEED_MAX_INFLIGHT_CHUNK_REQ_ERR` (429, two chunk requests at most, `sid` `clear`). Not in the chapter: the same `sid` returns the same chunk; certificate errors (HTTPS 400: invalid, revoked, expired CRL; -32004: user or cookie). Sources: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-nx-api-cli.html and https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/troubleshooting/cisco-nexus-9000-series-nx-os-troubleshooting-guide-106x/m-troubleshooting-nx-api.html
- `42-rest-json-xml-python`, section `rest-objects`. Table row "**503** during a loop that logs in for every query": add the second throttle, set by the administrator (zone `httpsClientTagZone` in error.log; logins use `aaaApiHttps`). Source: https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/217879-troubleshoot-a-slow-apic-gui.html
- `42-rest-json-xml-python`, same section. Not in the chapter: passwords are read as blank; pages start from 0; a subscription lasts one minute without `subscriptionRefresh`; no space in a filter and no colon in a class name. Source: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-rest-api-configuration-guide/cisco-apic-rest-api-configuration-guide-42x-and-later/m_using_the_rest_api.html
- `42-rest-json-xml-python`, section `encodings`. Not in the chapter: consistency checker commands support XML and no variant of JSON (NX-API CLI page above); escape of the backslash in `apic:domain\\user` and repeated names. Sources: https://www.rfc-editor.org/rfc/rfc8259 and https://docs.python.org/3/library/json.html
