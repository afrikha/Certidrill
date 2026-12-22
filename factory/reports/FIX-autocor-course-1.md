# FIX-autocor-course-1 — corrections, AUTOCOR chapters 00 to 27 and their quizzes

Everything stays `status: draft`. Section markers, headings, ids, objectives, types and difficulty are unchanged. Chapters 00, 23 and 25, and the quizzes not listed below, needed no change. Chapters 31 to 45 were not touched.

Checks: `npm run -s content:validate -- --cert autocor` → 0 problem(s), 0 warning(s); `npx tsx factory/check-cert.ts autocor` → 0 course problem; `npx tsx factory/check-quiz.ts autocor` → 0 problem(s), 0 warning(s).

## Chapters

- `11-ansible`: `delegate_to: localhost` is not required with `network_cli` (https://docs.ansible.com/projects/ansible/latest/network/getting_started/network_differences.html). `ios_vlans`: `deleted` resets attributes, `purged` removes the VLAN, `rendered` opens a connection in cisco.ios 12.0.0. Run repeated here: `ios_vlans` fails with "Unable to connect", `ios_l2_interfaces` and `ios_ospfv2` render offline. https://docs.ansible.com/projects/ansible/latest/collections/cisco/ios/ios_vlans_module.html
- `12-terraform`: OSPF example keeps the uplink active with `passive_interface_disable_gigabit_ethernets` (IOS XE 17.16.1 or later) (https://github.com/CiscoDevNet/terraform-provider-iosxe/blob/main/docs/resources/ospf.md); a refresh-only apply does not replace the code update (https://developer.hashicorp.com/terraform/tutorials/state/resource-drift); lost state: "import them back" without "fails or duplicates" (https://developer.hashicorp.com/terraform/language/import); `depends_on` for `iosxe_commit` (https://github.com/CiscoDevNet/terraform-provider-iosxe/blob/main/docs/guides/netconf.md).
- `13-restconf`: error example uses `resource-denied` (RFC 8040 §4.4.1; `data-exists` also maps to 409, §7); `fields` returns 400 with other methods, like `content` and `depth` (§4.8.1 to 4.8.3); 401 for a read, 403 for a write (§4.3 to 4.7). https://www.rfc-editor.org/rfc/rfc8040.html . Saving over RESTCONF with `cisco-ia:save-config`: https://github.com/YangModels/yang/blob/main/vendor/cisco/xe/17181/cisco-ia.yang
- `14-python-configuration`: 409 without the wrong tag (RFC 8040); `set_interface` has no default for `enabled` and takes it from the intent file; it also takes the device address, because the multi-switch script always wrote to the same device; a check on `oper-status` between the two commits; rollback when the session closes, `cancel_commit()`, `operation` attribute (https://www.rfc-editor.org/rfc/rfc6241.html, https://ncclient.readthedocs.io/en/latest/operations.html); `SSLError` is not an `HTTPError`.
- `15-automation-approach`: required approvals are Premium and Ultimate only, GitLab CE relies on the protected branch (https://docs.gitlab.com/user/project/merge_requests/approvals/, https://docs.gitlab.com/user/project/repository/branches/protected/); two tools must not write the same setting (quiz 15-08); a cloud platform is ruled out for an isolated network (quizzes 15-06 and 15-10).
- `16-rest-api-consumption`: `POST /jwt/refresh` does not renew the refresh token (https://developer.cisco.com/docs/sdwan/authentication/); session limit without a figure, because two Cisco pages give 100 and 250; urllib3 retries 413, 429 and 503 with `Retry-After` outside `status_forcelist`, and 401 does not belong in the list (https://urllib3.readthedocs.io/en/stable/reference/urllib3.util.html); objects skipped by offset pages (quiz 16-10).
- `21-git-operations`: a squash records no link, so repeated squash merges of one branch can conflict (https://git-scm.com/docs/git-merge, reproduced in QZ-autocor-21); `-m 2` when reverting a merge.
- `22-gitlab-pipeline`: `needs: [plan]` removed from `apply`, with an exam trap (https://docs.gitlab.com/ci/yaml/needs/); `allow_failure: true` keeps a later `on_failure` job from starting, artifact lifetime, `dependencies` with `needs` ("should not") (https://docs.gitlab.com/ci/yaml/); `after_script`: by default only, job timeout and the three variables (https://docs.gitlab.com/ci/runners/configure_runners/); two-stage pipeline; an idempotence re-run with changes returns 0. `site.yml` now configures switch ports and OSPF, because `ios_vlans` cannot be rendered offline.
- `24-cml-simulation`: `join_existing_lab` (https://pubhub.devnetcloud.com/media/virl2-client/docs/latest/api/virl2_client.html); PATty node ports need a NAT connector (https://developer.cisco.com/docs/modeling-labs/patty-tool-mapping-configuration/); Extract Config (https://developer.cisco.com/docs/modeling-labs/extracting-configurations/); new MAC addresses after a wipe (https://developer.cisco.com/docs/modeling-labs/starting-stopping-and-wiping-nodes/); `after_script` by default and at the timeout (GitLab runner page above).
- `26-source-of-truth`: repeated tags are combined with AND, `tag__any` for OR (https://netboxlabs.com/docs/netbox/reference/filtering/); an empty dictionary replaces the value (https://netboxlabs.com/docs/netbox/features/context-data/); `netbox_ip_address` `present` converges only with an interface or an address (https://docs.ansible.com/projects/ansible/latest/collections/netbox/netbox/netbox_ip_address_module.html); `nb_inventory` sends `Token` unless `token` is a dictionary with `type: Bearer`, and `plurals` changes the `group_by` keys (https://docs.ansible.com/projects/ansible/latest/collections/netbox/netbox/nb_inventory_inventory.html); write-back loop of an event rule (quiz 26-10). The header was observed against a local stub server: `Token nbt_…` with the environment variable alone, `Bearer nbt_…` with the dictionary now in the example.
- `27-yang-data-representation`: identityref on a leaf that comes from a grouping: the leaf belongs to the module with `uses`, the identity stays in its own module (RFC 7950 §7.13 https://www.rfc-editor.org/rfc/rfc7950.html, RFC 7951 §6.8 https://www.rfc-editor.org/rfc/rfc7951.html).

## Quizzes (missing condition added to the stem, answer unchanged)

- `14-python-configuration`, `autocor-qz-14-07`: the routers handle confirmed commits as RFC 6241 defines them. https://www.rfc-editor.org/rfc/rfc6241.html
- `23-pipeline-failures`, `autocor-qz-23-10`: a client older than its controller, within the same major version, only logs a warning (read in the package code only). https://pubhub.devnetcloud.com/media/virl2-client/docs/latest/api/virl2_client.html
- `26-source-of-truth`, `autocor-qz-26-08`: the plugin sends both filter lists in one request (the plugin page also has a contradictory "logical OR" comment). https://netboxlabs.com/docs/netbox/reference/filtering/
- `27-yang-data-representation`, `autocor-qz-27-08`: the body must follow RFC 7951. https://www.rfc-editor.org/rfc/rfc7951.html

The other answers marked "deduced" in the QZ reports already have their condition in the stem or in an exhibit.

## Examples checked

- All JSON, YAML and Python blocks of chapters 00 to 27 parse or compile.
- Chapter 12 provider and resource blocks: `terraform validate` and `fmt -check` with Terraform 1.17.3 and provider 1.3.0.
- Chapter 14 scripts run with stubs, not on a device: with `oper-status` "up" the second commit is sent, with "down" it is not.

## Bank questions to change (not edited)

- `autocor-2f-vlans-rendered`: the scenario renders `ios_vlans` on a runner without access to the switches, which fails in cisco.ios 12.0.0. Use `ios_l2_interfaces` and switch port data instead.
- `autocor-2c-after-script-teardown`: "it does not change the job result" → "by default".
- `autocor-1b-asset-for-each`, `autocor-1b-count-index-shift`: reference title is now "for_each meta-argument reference | Terraform | HashiCorp Developer", as in `autocor-2f-terraform-yaml-foreach`.
- `autocor-4e-restconf-409-error-tag`: correct as it is (it explains both tags); no change needed.

## Not confirmed / left as is

- `ios_vlans` `deleted`: the module page is inconsistent (its text says attributes, its sample output shows the VLANs gone). The chapter follows the module code read for QZ-autocor-11; not tested on a device.
- Default artifact lifetime: the YAML and artifacts pages refer to the instance setting, the caching page says 30 days. The chapter gives both.
- SD-WAN Manager session limit: 100 or 250 depending on the page; no figure given.
- GitLab behaviour (no `needs` on `apply`, `after_script` at the timeout) rests on the documentation; no GitLab instance was available.
- Chapter 22 is now about 2,430 words of prose and chapter 23 stays at 2,380, above the 2,200 guideline.
