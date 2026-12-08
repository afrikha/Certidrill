# Q-encor-6c — ENCOR questions, domain automation (6.5.1, 6.6.1, 6.7.1)

Date: 2026-12-08. English only, all `status: draft`.

## Result

- 69 files in `content/encor/questions/automation/`, prefix `encor-6c-`.
- Per objective: 6.5.1: 23, 6.6.1: 23, 6.7.1: 23.
- Types: single 50, multi 12, dragdrop 5, ordering 2 (6.5.1: 16/4/2/1; 6.6.1: 17/4/1/1; 6.7.1: 17/4/2/0).
- Difficulty: 17 easy / 35 medium / 17 hard (6.5.1 6/11/6, 6.6.1 5/12/6, 6.7.1 6/12/5).
- 23 questions with an exhibit (JSON payloads, curl/RESTCONF exchanges, applet configurations, EEM debug and history output, Ansible group_vars, Salt roster).
- Correct single answers: a 14, b 12, c 13, d 11.
- Checks: `CERT=encor npx tsx factory/validate.ts --prefix encor-6c-` gives 0 problems; `npm run -s content:validate -- --cert encor --prefix encor-6c-` gives 0 problems and 0 warnings.

## Sources fetched (2026-12-08)

- RESTCONF: RFC 8040 (status codes per method, error-tag table, `ietf-restconf:errors`, `content`/`depth` limited to GET, 406/415, PATCH must not create its target, POST on an existing resource gives 409); RFC 9110 (401, 403, 202); IOS XE 17.17 Programmability Configuration Guide, RESTCONF chapter (GET/POST/DELETE/OPTIONS exchanges: the exhibits follow its curl layout, with some headers left out).
- Catalyst Center (DevNet): Asynchronous APIs 2.3.7.9 (202 body, task success and failure examples, "presence of an endTime value", "isError value of false"); API Quick Start 3.1.6 (network-device payload, task response, error body); Command Runner 2.3.7.9 (deviceUuids, fileId from progress, SUCCESS/FAILURE/BLACKLISTED); Get task by Id 3.1.6 (404 = no task matching the ID); Authentication API 3.1.6; tech note 222190.
- EEM: IOS EEM Command Reference pages e1, e2, a1, a2, s1 (syntax of event cli/syslog/timer/track/interface/none, `_exit_status` "Failure to set the exit_status to 1 will cause the default action which is to skip executing the CLI command", sync/skip rules, one event per applet, unregistered without event, `event manager run` needs `event none`, action cli/mail/info/puts/set/snmp-trap/track read/syslog, label sorting, `snmp-server enable traps event-manager`, `event manager history size {events | traps}`); IOS XE 17.x EEM overview; tech notes 216091 (maxrun 20 s, term length 0, label padding, cron and interface PPS examples) and 217013 (debug output layout, `show event manager history events` layout, statistics server).
- Orchestration: docs.ansible.com (Basic Concepts, How Network Automation is Different, IOS Platform Options); help.puppet.com (Run Puppet agent as a service, Puppet agent's run environment, Agent-server HTTPS communications, Puppet language overview, Bolt); docs.chef.io (Chef Infra Client, About Recipes); docs.saltproject.io (Salt overview, Salt SSH, Opening the Firewall up for Salt, Salt Proxy Minion, How Do I Use Salt States?).

## Doubts and deviations

- **Chef Infra Server end of life.** The docs.chef.io banner says: "Chef Infra Server is deprecated and will reach end-of-life status on November 30, 2026. Migrate to Chef 360 Platform as a replacement." The questions use Chef Infra Client and Chef Infra Server as the classic agent/pull example that the exam topic (6.7) still expects; no question depends on the server's support status. Chef also now documents an "Agentless" mode (Infra Client runs over SSH, Linux targets only) and JSON/YAML recipes: no question claims that Chef cannot be agentless or that recipes can only be Ruby, but chapter 64 ("Chef recipes are not YAML") should be rechecked in FIX-course.
- **IOS XE RESTCONF error bodies.** No IOS XE page showed a 404, 409 or 400 error body; the questions on these codes rely on RFC 8040 and either describe the response in the stem or use the RFC's exhibit layout (`encor-6c-rc-lock-denied`, `encor-6c-multi-rc-error-body`), presented as a generic RESTCONF server rather than IOS XE.
- **RFC 8040 inconsistency**: section 4.4.1 gives the error-tag `resource-denied` for a POST on an existing resource, while the example in section 7.1 shows `data-exists`. `encor-6c-rc-post-409` only tests the 409 code, not the tag.
- **Catalyst Center**: `reachabilityStatus` value `Unreachable` (used in `encor-6c-multi-cc-device-list`) is not shown on a fetched page (only `Reachable`). The Command Runner `progress` string `{"fileId":"..."}` is inferred from the guide's code (`json.loads(...['progress'])['fileId']`), so it is described in the stem, not shown as output. That a task without `endTime` is still running is the converse of the documented "presence of an endTime value also implies that the operation completed".
- **EEM**: the debug command appears as both `debug event manager action cli` and `debug embedded event manager action cli` in tech note 217013; `encor-6c-eem-enable-first` uses the first form. The `show event manager history events` exhibit follows the tech note's columns with event types seen there (`timer countdown`, `none`); applet names and dates are invented. `event timer` syntax in the command reference has no `maxrun`, so no timer event in the batch uses it. The meaning of `entry-type increment`/`rate` was not checked, so no option relies on it.
- **Overlap with other batches**: Catalyst Center token request, token header and token expiry are already tested by `encor-5c-cc-token-*`; this batch avoids them (the token step appears only in the Command Runner ordering item). `encor-6c-orch-*` and `encor-6a-*` do not overlap.
