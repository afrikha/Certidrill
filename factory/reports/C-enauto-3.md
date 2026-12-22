# C-enauto-3 — COURSE, ENAUTO (300-435 v2.0), English only

Files written in `content/enauto/course/chapters/` (words from `wc -w`, code included):

| Chapter | Objective | Words |
| --- | --- | --- |
| `26-troubleshooting-netconf-restconf.en.md` | 2.6.1 | 2,204 |
| `27-eem-guest-shell-python.en.md` | 2.7.1 | 2,206 |
| `31-controller-day-0.en.md` | 3.1.1 | 1,946 |
| `32-controller-python.en.md` | 3.2.1 | 1,807 |

## Checks

- `check-cert.ts enauto` and `content:validate -- --cert enauto --course --chapters ...`: 0 problems in the four chapters.
- All `python` blocks compile and the `json` block parses (`json.loads`).
- Chapter 32: `deploy()` and `show()` were run with catalystcentersdk 3.2.3.0.5 against **mocked** HTTP replies (paths and bodies as expected); the Meraki action-batch helper was called for its return value. Method names used in chapters 31 and 32 were checked in the installed packages (meraki 4.7.0).
- Nothing was run on a real device or controller: the SD-WAN Manager code, the PnP functions, the EEM applets and the Guest Shell scripts are **not executed**, only compared with the documentation.

## Sources

- IOS XE 17.18 Programmability guide: NETCONF, RESTCONF, model-based AAA, Guest Shell, Python API, EEM Python module. Service-level ACLs: 17.17 page (the 17.18 address answers 404). Programmability command reference 17.9. Tech note 200933 (NETCONF/YANG validation, rpc-error samples).
- RFC 6241, RFC 8040, RFC 7951.
- EEM command reference (a1, a2, e1, e2, s1), System Management guide 17.x (EEM policies with the CLI), tech note 216091 (EEM best practices).
- Catalyst Center: User Guide 3.2.x (Plug and Play), tech note 225887, DevNet guides and OpenAPI 3.1.6.
- SD-WAN Manager: DevNet guides and OpenAPI 26.2 (authentication, device template, configuration groups, certificates, bootstrap).
- Meraki: SDK docstrings (4.7.0) and dashboard API documentation.
- DevNet pages were read from their source files on `pubhub.devnetcloud.com`, because `developer.cisco.com` was often unreachable. The repositories named in the task were not fetched or cited.

## Doubts

1. **SD-WAN job status.** The OpenAPI file documents the reply of `GET /device/action/status/{id}` only as `tasks`. The chapters say to read the job until it is finished, without naming response fields. Do not write a question on these fields.
2. **`edit-config` on running with the candidate datastore enabled.** Cisco says that running is then not writable; the exact error is not documented, so none is given.
3. **Guest Shell page.** It contains a NAT typo (`ip nat outside source list ... overload`) and inconsistent spellings (AppGigEthernet, `nameserver`). The chapter uses `AppGigabitEthernet` and `name-server0`. The Python API page still describes `guestshell run python` as Python 2; the chapter always uses `python3`.
4. **EEM Python policy.** Cisco's sample is Python 2 and mixes `eem_event_reqinfo` with `eem.env_reqinfo`. The chapter's sample uses only the event registration line, `eem.action_syslog` and `cli`. Mixing `eem` and `cli` in a registered policy is **not shown by Cisco**.
5. **Policy file changes.** "Register the policy again" after an edit comes from a Cisco Community article about Tcl policies, not from the Python page.
6. **`ratelimit`** appears in tech note 216091 but not in the command reference pages read; its description is kept general. `debug event manager action cli` was not found in the pages read either; it is already used in ENCOR chapter 64.
7. **PnP option 43.** Cisco pages disagree on the debug digit (`5A1N` / `5A1D`): only `5A1N` is taught. Endpoints for network profiles differ between the DevNet guide and the 3.1.6 OpenAPI, so chapter 31 describes that step in words.
8. **Session limits of SD-WAN Manager.** Two DevNet pages give 100 and 250 sessions: no figure is stated.

## Deviations

- Chapters 26 and 27 are 4 and 6 words over 2,200.
- `cisco.dnac` is not mentioned: these chapters contain no Ansible (chapter 34).
- Chapter 31 uses an authenticated client and refers to chapter 32 for authentication, which follows it in the reading order.
