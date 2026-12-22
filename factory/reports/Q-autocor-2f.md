# Q-autocor-2f — report (questions, 350-901 AUTOCOR v2.0, objective 2.6.1)

Date: 2026-12-22. 47 standalone questions in `content/autocor/questions/iac/`, prefix `autocor-2f-`, English only, all `status: draft`.

- Types: single 34, multi 8, dragdrop 3, ordering 2.
- Difficulty: 12 easy, 23 medium, 12 hard.
- Exhibits: 15 of 47 (code, inventory files, playbook task, HTTP request, webhook body, config contexts, Terraform plan error, traceback, repository tree, drift report). All 15 lines or fewer.
- Single answers spread over a 7 / 10 / 10 / 7 split (a / b / c / d). Multi answer pairs varied.

## Checks

- `CERT=autocor npx tsx factory/validate.ts --prefix autocor-2f-`: 47 files, 0 problem(s).
- `npm run -s content:validate -- --cert autocor --prefix autocor-2f-`: 0 problem(s), 0 warning(s).
- Scratch checks, run in a throw-away folder and never in the repository:
  - The Python exhibits parse, and the YAML exhibits (inventory files, playbook task) load.
  - The `TypeError: 'NoneType' object is not subscriptable` traceback comes from a real run on Python 3.13 (script path changed).
  - Re-serializing JSON with `json.dumps` changes the bytes of a compact body. This is the premise of `hmac-raw-body`.
  - Terraform 1.14.3: a YAML list passed straight to `for_each` gives the error quoted in the exhibit. `toset`, `tomap` and `flatten` fail, and `{ for v in local.vlans : v.name => v }` plans two instances. The exhibit's `iosxe_vlan` configuration passes `terraform validate` with the CiscoDevNet/iosxe provider.
- Overlap with other batches: I grepped existing stems (`netbox`, `nautobot`, `source of truth`, `overridden`, `yamldecode`, `host_vars`). The only close neighbours are `autocor-4e-source-of-truth-vlan` (AI output against the source of truth) and the 1a/4e `overridden` items. This batch tests different decisions there: approved hand change and drift direction, and `rendered` for review.
- Consistency with chapter 26: every answer follows the chapter. A few verified points go beyond it and are noted below.

## Sources fetched

- netboxlabs.com/docs: Introduction, REST API Overview, REST API Filtering, Context Data, Configuration Rendering, GraphQL API Overview, Webhooks (integration and model pages), EventRule.
- docs.ansible.com: `netbox.netbox.nb_inventory`, `netbox.netbox.netbox_ip_address`, `cisco.ios.ios_vlans`, "How to build your inventory".
- docs.nautobot.com: GraphQL, Git Repositories.
- docs.python.org: `hmac`.
- docs.gitlab.com: CI/CD variables, Protected branches.
- developer.cisco.com: Catalyst Center API 3.1.6 introduction.
- developer.hashicorp.com: `for_each` reference, `yamldecode`.

Reference titles are the HTML `<title>` of each page.

## Doubts and points for the FIX pass

1. **Tag filters**: the NetBox filtering page says that repeated `tag` values are combined with AND (the exception to the OR rule), and that `tag__any` gives OR.
   - Chapter 26 says only "several values of the same filter are combined with OR".
   - The chapter's `nb_inventory` table says "repeated keys are combined with OR", following the plugin page, which itself says you can repeat tags.
   - Suggest adding the tag exception to the chapter. `autocor-2f-tag-filter-any` relies on the NetBox page. Its distractor explanation says `tag_id` follows the same AND logic as `tag`; the page gives `n` and `any` for both filters but states the AND rule only for `tag`.
2. **`nb_inventory` and v2 tokens**: the plugin page says the authorization header defaults to `Token` unless `token` is given as a dictionary with `type` (for example `Bearer`) and `value`.
   - With current NetBox v2 tokens (`Bearer nbt_…`), relying on `NETBOX_TOKEN` alone may send the wrong scheme. Chapter 26 does not mention this.
   - No question depends on it. Worth a sentence in the chapter.
3. **Config context dictionary merge**: the NetBox page merges dictionaries only when the higher-weight dictionary is not empty. An empty `{}` or `null` replaces the value. The chapter simplifies this; `cc-dict-merge` uses a non-empty dictionary.
4. **Config context exclusion**: since v4.7, `?exclude=config_context` is silently ignored, because of the pre-rendered cache. Not used; noted for the chapter.
5. **`netbox_ip_address` with `present` and a prefix**: the module page requires the legacy `interface` key ("Required if state is present and a prefix specified"). Its `assigned_object` example uses `state: new`. The exhibit of `ip-address-rerun` therefore uses `interface`; I did not verify `present` + `assigned_object`.
6. **Webhook snapshots**: the page lists `snapshots.prechange` / `postchange` but shows no VLAN example. `snapshot-vid-change` assumes that the snapshot keys are the model field names (`vid`). The body in its exhibit is an extract, with no timestamp line.
7. **Controller as authoritative source**: the Catalyst Center reference (API introduction) supports "the controller manages device configuration through its Intent API". The "two writers" principle itself comes from chapter 26, not from a Cisco sentence.
8. **Illustrative outputs**: the drift report (`drift-approved-change`) and the config-context listings (`cc-list-replace`, `cc-dict-merge`, `render-role-template`) are invented summaries, not NetBox screens. Their values are consistent with the documentation.
9. No commercial model name, no retired product name (DNA Center, vManage) and no `fr` key in any file.
