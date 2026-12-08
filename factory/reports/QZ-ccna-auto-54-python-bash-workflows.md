# QZ-ccna-auto-54-python-bash-workflows — report

File: `content/ccna-auto/quizzes/54-python-bash-workflows.yaml`, 10 questions (`ccnaauto-qz-54-01` to `-10`), English only.
Check: `npx tsx factory/check-quiz.ts ccna-auto 54-python-bash-workflows` → 0 problem(s), 0 warning(s), before and after the candidate reread.
(`content:validate --cert ccna-auto` reports 4 problems, all missing quizzes of other chapters: 56, 62, 63, 64.)

## Layout

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 5.7.1 | 1 | single | Catalyst Center: the token goes in `X-Auth-Token` (not Bearer, `APIC-cookie` or `Token`) |
| 2 | 5.9.1 | 1 | single | `cd -` returns to `OLDPWD`, so `tar` archives `/etc/collector` |
| 3 | 5.7.1 | 2 | single | Meraki SDK: `DashboardAPI()` with the key in `MERAKI_DASHBOARD_API_KEY`, no login, lists all orgs |
| 4 | 5.9.1 | 2 | single | `systemctl is-active --quiet … \|\| { restart; >> log }` watchdog |
| 5 | 5.7.1 | 2 | single | RESTCONF POST loop: 201 for new loopbacks, 409 for the existing one, no exception without `raise_for_status()` |
| 6 | 5.9.1 | 3 | multi | `set -eo pipefail`: a failing `cat` in a pipeline stops the script; `grep` still writes the count |
| 7 | 5.7.1 | 3 | dragdrop | APIC class query, MO query, `query-target=subtree` + `target-subtree-class`, `query-target-filter=eq()` |
| 8 | 5.9.1 | 3 | ordering | User onboarding script: functions run in call order, `if id` branch, `[ -d ] &&` link, `usermod -aG` |
| 9 | 5.7.1 | 3 | multi | RESTCONF PUT on an ietf-interfaces entry without `enabled`: description replaced, `enabled` reverts to its default `true` |
| 10 | 5.7.1 | 3 | ordering | ACI script: login, filtered class query per tenant, subtree EPG query or tenant creation |

I read the 32 mock-exam questions of 5.7.1 and 5.9.1 (`ccnaauto-5c-*`) first. Points close to them, and how the quiz differs:
- Q9 (PUT): `ccnaauto-5c-restconf-enable-multi` tests the opposite method (PATCH keeps the other leaves). Q9 tests the effect of PUT on a leaf with a YANG default.
- Q7 (ACI queries): `ccnaauto-5c-aci-query-children` tests `query-target=children` only. Q7 tests the other scopes and filters, and `children` is only a distractor.
- Q1 (token header): `ccnaauto-5c-cc-poll-multi` uses `X-Auth-Token` as part of a longer script. Q1 asks only for the header, as a recall item.

## Sources fetched (2026-12-08)

- Cisco tech note "Use Catalyst Center APIs with Python": token POST, basic auth, `Token` field, `X-Auth-Token`, valid 1 hour.
- APIC REST API Configuration Guide, "Using the REST API": `query-target` self/children/subtree, `target-subtree-class`, `query-target-filter` with `eq(...)` (examples include `.../tn-ExampleCorp.xml?query-target=subtree&target-subtree-class=fvAEPg`), `rsp-subtree`, 600 s session, `aaaRefresh`, delete by `status: deleted`.
- RFC 8040: POST 201 and 409 (`resource-denied`) when the resource exists; PUT 201 or 204; plain PATCH merges; DELETE 204.
- RFC 8343: `enabled` boolean with default `true`; `type` mandatory; list key `name`.
- IOS XE 17.17 Programmability Guide, RESTCONF: methods table, `%2F` encoding, Loopback example under `Cisco-IOS-XE-native:native/interface` (YANG-Patch, `name` 1).
- man7 `bash(1)`: pipeline status, `pipefail`, `set -e` exceptions (if tests, `&&`/`||` lists except the last command), `set -u`.
- GNU Bash manual "Bourne Shell Builtins": `cd -` = `$OLDPWD` and prints the new directory.
- man7 `systemctl(1)`: `is-active` exit code and `--quiet`, `restart` starts units that are not running, `enable` does not start.
- man7 `useradd(8)`: `-m`, `-G`, `-s`, default base directory `/home`.
- GitHub `meraki/dashboard-api-python` README: key in `MERAKI_DASHBOARD_API_KEY`, `dashboard = meraki.DashboardAPI()`, `getOrganizations()`, 429 honours `Retry-After`.
- Meraki "How to Use the Cisco Meraki Dashboard API": base URL, `Authorization: Bearer`, 10 calls per second per organization, `GET /organizations`.

I ran the Bash behaviour of Q2, Q6 and Q8 locally with bash 5.2 (Q8 with stubbed commands): `cd -` lands in the first directory; with `pipefail`, the script exits 1 after writing `3`, and without it, it prints and exits 0; the order of Q8 is useradd, mkdir, chown, ln, usermod.

## Doubts and unverified points

1. **Q9, IOS XE behaviour.** The answer follows RFC 8040 (PUT replaces) and RFC 8343 (`enabled` defaults to `true`). The stem therefore says "assume the switch applies RFC 8040 and the ietf-interfaces YANG model exactly". I did not verify that a real IOS XE switch runs `no shutdown` on such a PUT, because the IOS XE guide has no ietf-interfaces PUT example.
2. **Q5, native Loopback body.** `{"Cisco-IOS-XE-native:Loopback": {"name": 101, "description": ...}}` posted to `.../Cisco-IOS-XE-native:native/interface` matches the structure of the guide's YANG-Patch example (list `Loopback`, key `name`, numeric). The JSON POST form and the `description` leaf of the native Loopback are not shown on the fetched page. The 409 behaviour comes from RFC 8040; it was not checked on an IOS XE page.
3. **Q10, empty result.** That a class query whose filter matches nothing returns an empty `imdata` list is not stated on the APIC page. It is implied by the filter examples ("returns all aaaUser objects whose last name equals …").
4. **Q3, SDK.** The README shows `meraki.DashboardAPI()` after exporting the key, but it does not say in so many words that the constructor reads the variable. The method name `getOrganizations` is from the README. The developer.cisco.com Meraki endpoint pages (`get-organization-networks`, `get-network-devices`) returned 404 to the fetch tool today, so I used no other SDK method or endpoint.
5. **Catalyst Center asynchronous tasks** (chapter section, `/dna/intent/api/v1/task/{taskId}` polling). The developer.cisco.com page returned 404, and the `dnacentersdk` API page is too large to search. I did not test this pattern in the quiz. This is the same gap that earlier reports noted (Q-ccna-auto-2d, C-ccna-auto-6).
6. **Chapter remarks** (no edit made):
   - The Catalyst Center tech note's own code uses `/api/system/v1/auth/token` and the misspelled parameter `managementIpAddresss`. The chapter correctly uses the documented `/dna/system/api/v1/auth/token`.
   - The Meraki how-to page mentions `Retry-After` only for the claim endpoints (10 requests per 5 minutes per IP). The SDK README says that 429 responses honour `Retry-After`. The chapter's general statement "429 with a `Retry-After` header" is consistent with the SDK, but the how-to page does not state it for all endpoints.
