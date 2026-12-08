# Q-ccna-auto-5c — report

48 standalone questions in `content/ccna-auto/questions/automation/`, prefix `ccnaauto-5c-`, English only.

- 5.7.1: 16 (single 11, multi 3, dragdrop 1, ordering 1); 5.8.1: 16 (single 12, multi 3, dragdrop 1); 5.9.1: 16 (single 12, multi 2, dragdrop 1, ordering 1).
- Total: single 35, multi 8, dragdrop 3, ordering 2. Difficulty 15 / 24 / 9 (31 / 50 / 19 %).
- Check: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-5c-` → 0 problem(s); `npm run content:validate -- --cert ccna-auto --prefix ccnaauto-5c-` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-08)

- cisco.com: APIC REST API Configuration Guide 4.2(x) and later, "Using the REST API" (aaaLogin, APIC-cookie, 600 s timeout, aaaRefresh, aaaLogout, mo/class queries, query-target self/children/subtree, imdata, POST create/update, delete by `status: deleted` or DELETE); tech note 222190 "Use Catalyst Center APIs with Python" (token, `Token`, `X-Auth-Token`, 1 hour, network-device with `managementIpAddress`/`serialNumber`, fields `family`, `serialNumber`, `softwareVersion`, `response`); IOS XE 17.12 RESTCONF chapter (methods, 201/204, media types, `%2F`).
- developer.cisco.com Meraki: Get Organization Networks (perPage 3–100000, Link header tokens, productTypes values), Get Device Switch Ports, Update Device Switch Port (`allowedVlans`, `vlan`, `type`); documentation.meraki.com "How to Use the Cisco Meraki Dashboard API" (Bearer, 10 calls/s per org, 429 + Retry-After).
- RFC 8040 (PATCH merge, PUT 201/204, POST 201/409, DELETE 204, depth/fields/content).
- requests "Advanced Usage" (Session cookies, `r.links`).
- docs.ansible.com: service, user, apt, package, lineinfile, template, file modules; Handlers; Conditionals; privilege escalation.
- man7.org: useradd(8), usermod(8), userdel(8), bash(1) (special parameters, `&&`/`||`, conditional expressions, redirection order), systemctl(1), find(1), chmod(1), ln(1).
- Bash behaviors also run locally (bash 5.2): `set -u` exit at first unset expansion, failed `cd` without `set -e` continues in the current directory, `>> file 2>&1` vs `2>&1 >> file`, `false || echo` under `set -e`, `IFS=, read`, `cd ../..`, `chmod 640`; `dpkg -s` exit status (0 installed, 1 missing) checked locally, not on a documentation page.

## Doubts and deviations

1. **Exhibits in 44 of 48 questions** (task: about a third). The three objectives are "interpret the workflow of a script / playbook", so the script itself is the stem material; only the four matching/ordering items have none.
2. **Meraki `GET /networks/{networkId}/devices`** (ordering `ccnaauto-5c-meraki-port-order`): developer.cisco.com returned 404 for the Get Network Devices page (and for Get Organization Devices). The endpoint is the one chapter 54 uses; not verified on a fetched page. References point to the two Meraki pages that were fetched.
3. **Meraki create-network body `timeZone`** (`meraki-create-multi`) and **absence of a `next` link on the last page** (`meraki-link-pages`): from memory, not on a fetched page.
4. **Catalyst Center `family` value `Switches and Hubs`** (`cc-version-report`): not verified; the stem states it as data of the scenario so that the answer does not depend on it.
5. **APIC session timer**: the guide says the default timeout is 600 s and that `aaaRefresh` resets it; whether ordinary requests also reset it is not stated. `aci-refresh-loop` only asks for the purpose of `aaaRefresh`, which holds either way.
6. **RESTCONF PATCH success code**: RFC 8040 allows 200 or 204; `restconf-enable-multi` says 204 because the IOS XE guide shows 204 for PATCH.
7. **Ansible user module**: the fetched page says `append` becomes required with `groups` from Ansible 2.21. Every exhibit that uses `groups` sets `append` explicitly (`false` in `ans-groups-replace`, `true` in `ans-loop-operators`).
8. **`copy` module** "replaces only when content differs" (explanation of `ans-restarted-task`): module page not fetched.
9. gnu.org (Bash manual) answered 429 on every attempt; man7.org bash(1) is used as the Bash reference instead.
10. Overlap check: other batches already test ACI class vs mo URL, POST vs PUT on the APIC, Catalyst Center token flow and renewal on 401, RESTCONF PUT replace and 409; the 5c questions test other decisions (query-target children, delete by status, aaaRefresh purpose, PATCH merge, Link-header pagination, Retry-After, allowedVlans replacement).
