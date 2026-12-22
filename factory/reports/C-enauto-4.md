# C-enauto-4 — COURSE, ENAUTO (300-435 v2.0), English only

Files written in `content/enauto/course/chapters/` (words from `wc -w`, code included):

| Chapter | Objective | Words |
| --- | --- | --- |
| `33-jinja-templates.en.md` | 3.3.1 | 2,041 |
| `34-controller-ansible.en.md` | 3.4.1 | 1,752 |
| `35-security-automation.en.md` | 3.5.1 | 1,827 |
| `36-troubleshooting-rest-apis.en.md` | 3.6.1 | 1,971 |

## Checks

- `check-cert.ts enauto` and `content:validate -- --cert enauto --course --chapters ...`: 0 problems in the four chapters.
- All `python`, `yaml` and `json` blocks parse.
- Chapter 33: the Jinja templates and results shown were rendered with Jinja2 3.1.6. The Catalyst Center keywords and API payloads were not executed.
- Chapter 34: the behaviour of `ansible.builtin.uri` (202 refused by default, `changed: false` after a POST, skipped with `--check`) was observed with ansible-core 2.22.1 against a local test server. The controller modules were **not run**; option names come from their documentation pages.
- Chapter 35: the ISE class, the ANC function and the compliance report, and chapter 36: the corrected `wait()`, were run against **mocked** replies. Nothing was run on a real controller.
- The HTTP exhibits in chapter 36 (SD-WAN login page, ThousandEyes 429, Meraki error text) are written from the documented behaviour; they are not captures.

## Sources

- Jinja: Template Designer Documentation and API (stable). Ansible: `template` and `uri` module pages.
- Collection pages on docs.ansible.com: `cisco.dnac` 6.31.3, `cisco.meraki` 2.25.1, `cisco.ise` 2.10.0. Action plugins of `cisco.meraki` (Galaxy archive) for idempotency.
- Catalyst Center: User Guide 2.3.7.x and 3.1.x (templates, group-based access control, compliance), tech note 225714, DevNet guides 3.1.6, catalystcentersdk 3.2.3.0.5 for paths and fields.
- ISE: DevNet API framework and ERS guides, ciscoisesdk 2.4.7 for the JSON root objects, Performance and Scalability Guide (20 concurrent requests).
- SD-WAN Manager 26.2: DevNet authentication, device template, errors pages. Meraki: DevNet API v1 and documentation.meraki.com. ThousandEyes: DevNet API v7 guides and docs.thousandeyes.com (account groups).
- The repositories named in the task were not fetched or cited.

## Doubts

1. **`cisco.catalystcenter`**: its options were not read. The chapter says once that `cisco.dnac` is deprecated in its favour and shows only `cisco.dnac` options.
2. **Catalyst Center template editor**: the built-in system variables and the Jinja `include` path syntax are not documented in the pages read, so they are not taught. Do not write a question on them.
3. **Group-based access control API**: no public API for access contracts or policies was found in 3.1.6. The chapter describes the GUI behaviour and does not state that the API is absent.
4. **ISE**: the DevNet pages for `sgt`, `sgacl`, `egressmatrixcell` and `ancendpoint` did not show the bodies; fields and root objects come from ciscoisesdk and the Ansible pages. The rejection of a duplicate name and the exact CSRF error code are not documented there: no code is given.
5. **ISE request limit**: DevNet gives 100 transactions per second, the scalability guide 20 concurrent requests. Only the second is stated.
6. **SD-WAN job status**: as in chapters 31 and 32, no response field is named. The number of concurrent sessions (100 or 250 depending on the page) is not stated.
7. **SD-WAN 403 without the XSRF token**: consistent with chapter 32, but the DevNet page only says that the token is required for POST.
8. **Meraki 401 and 404**: Cisco pages disagree on the status for an incorrect key. The chapter uses 401 for a missing or malformed header and 404 for an organization that the key cannot see.
