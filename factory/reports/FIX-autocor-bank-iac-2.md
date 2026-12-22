# FIX-autocor-bank-iac-2 — correction pass, batches 2e, 2f, 2g (domain iac)

Date: 2026-12-22. 141 questions reviewed (47 per batch) against chapters 25, 26 and 27; 21 files changed, all `status: draft`. Ids, objectives, types and difficulties unchanged.

Checks: `npm run -s content:validate -- --cert autocor` → 0 problem(s), 0 warning(s); `factory/validate.ts` with the prefixes `autocor-2e-`, `autocor-2f-`, `autocor-2g-` → 47 files and 0 problem(s) each.

## Changed files

Batch 2e
- `autocor-2e-links-networks`: rewritten on the text of the Compose Specification only (links do not override the declared networks; services without a shared network cannot communicate). The answer no longer depends on what the Docker Engine does. https://docs.docker.com/reference/compose-file/services/
- `autocor-2e-container-name`: scaling a service that has `container_name` results in an error; the answer and explanations now say so. https://docs.docker.com/reference/compose-file/services/
- `autocor-2e-alias-scope`, `autocor-2e-dollar-escape`, `autocor-2e-down-volumes`, `autocor-2e-depends-restart`: exhibits of 16 to 22 lines shortened to 15 or fewer, checked with `docker compose config -q` (v5.7.1); same answers. https://docs.docker.com/reference/compose-file/workload-spec/
- `autocor-2e-order-start`: exhibit cut from 25 to 15 lines (image lines omitted, as its title says); checked with images added back. https://docs.docker.com/compose/how-tos/startup-order/
- `autocor-2e-links-implicit`: exhibit cut from 17 to 15 lines (image lines omitted); output reproduced with Compose v5.7.1. https://docs.docker.com/reference/compose-file/services/

Batch 2f
- `autocor-2f-filter-or-and`: OR is stated only for a field with one value, such as `site`; repeated values of a field that can hold several, such as tags, are ANDed. https://netboxlabs.com/docs/netbox/reference/filtering/
- `autocor-2f-tag-filter-any`: explanations aligned with the page (AND for `tag` and `tag_id`, OR with `any`, NOR with `n`). Same answer. https://netboxlabs.com/docs/netbox/reference/filtering/
- `autocor-2f-nautobot-sync`: the repository is now defined through the REST API, the case for which the page says that no sync follows automatically (the GUI guides the user into a sync). https://docs.nautobot.com/projects/core/en/stable/user-guide/platform-functionality/gitrepository/
- `autocor-2f-secrets-location-multi`: the question now asks for "which two locations". https://docs.gitlab.com/ci/variables/

Batch 2g
- `autocor-2g-native-no-shutdown`: rewritten. It tested the same decision, with the same distractors, as `autocor-1c-delete-shutdown` (DELETE of the leaf). It now asks how to represent "not shut down" in an entry sent with PUT: leave the `empty` leaf out. https://www.rfc-editor.org/rfc/rfc7950.html (9.11), https://www.rfc-editor.org/rfc/rfc8040.html (4.5)
- `autocor-2g-loopback-mandatory-type`: rewritten. The qualified identity was the decision of `autocor-1c-identityref-loopback` and part of `autocor-1d-rc-json-types`. It now tests key, mandatory leaf, optional leaf and default (shortest valid entry). https://www.rfc-editor.org/rfc/rfc8343.html
- `autocor-2g-ipv6-address`: rewritten. The single-entry payload was too close to `autocor-1d-rc-ietf-ip-augment` and `autocor-1c-ietf-ip-body`. It now tests two entries of one list (one array, unique member names). https://www.rfc-editor.org/rfc/rfc7951.html
- `autocor-2g-native-two-fixes`: one distractor explanation made precise (type of `mask`). Kept: `autocor-1d-rc-vlan-native` tests the qualification of an augmented list, not the native key and mask. https://www.rfc-editor.org/rfc/rfc7951.html
- `autocor-2g-yaml-octal-vlan`: the output of the loader (reproduced with PyYAML 6.0.3) is now an exhibit, and the question asks for the fix, so the answer follows from the exhibit. https://pyyaml.org/wiki/PyYAMLDocumentation
- `autocor-2g-yaml-implicit-types`: the octal and base-60 values are replaced by a float (`17.10`) and an integer (`0`); the PyYAML page shows booleans, integers and floats. All six values run with PyYAML 6.0.3. https://pyyaml.org/wiki/PyYAMLDocumentation
- `autocor-2g-yaml-enum-off`, `autocor-2g-yaml-equivalent`, `autocor-2g-yaml-list-forms`: exhibits of 18 to 21 lines split in two; every YAML snippet loaded with PyYAML, same answers. https://pyyaml.org/wiki/PyYAMLDocumentation

## Doubts settled without a change

- `tag_id`: the task said that the claim in `autocor-2f-tag-filter-any` was not documented. The filtering page fetched today does document it: "Passing multiple values for tag/tag_id without a lookup expression uses a logical AND". The claim is kept and attributed to NetBox.
- DELETE on an `empty` leaf: a leaf is a data resource (RFC 8040, 3.5) and DELETE deletes the target resource (4.7), so `autocor-1c-delete-shutdown` is right as it stands (not my file, not changed).
- `autocor-2f-ip-address-rerun`: the module page confirms `present` with a prefix and an interface, and `new`.
- `render-config` order and `config_template_id`, `MAX_PAGE_SIZE`, all-or-none bulk creation, v2 tokens, webhook body, signature and queue, GraphQL pagination: confirmed on the NetBox pages.
- Compose exhibits: the 33 `compose.yaml` files were run through `docker compose config -q`; only the three meant to fail do, with the quoted message.
- Reference titles: every page outside github.com and rfc-editor.org was fetched and its title compared; no difference.
- `autocor-2g-loopback-mandatory-type` and `autocor-2g-ipv6-address`: payloads validated with yangson against the IETF modules; the results match the explanations. Option a of the IPv6 question has a duplicate member name, which Python's parser accepts by keeping the last one; the explanation says so.

## Not confirmed / left as is

- github.com answers 403 in this session (repository access not enabled), so the YangModels and OpenConfig references were not fetched again. The facts were checked in the copies that Q-autocor-2g downloaded: type `empty` of `shutdown`, `GigabitEthernet` key pattern, address type, `vlan-list` `id`, `server-list` key, `vlan-range` pattern, submodule statement.
- YAML 1.1 octal integers: no accepted host states the rule in full. `autocor-2g-yaml-octal-vlan` shows the reproduced output, so its answer does not rest on that rule alone.
- No Docker daemon and no IOS XE device were available: container creation and device answers were not tested. No answer depends on them.
- Webhook snapshots: the NetBox page shows a site, not a VLAN; `autocor-2f-snapshot-vid-change` still assumes that the snapshot of a VLAN has the field `vid`.

## For FIX-autocor-course

1. Chapter 26, "Reading and updating NetBox through its REST API": "several values of the same filter are combined with OR". Correction: OR in general, but AND for fields that can hold several values, such as tags (`tag=a&tag=b` returns objects with both); `tag__any` gives OR. https://netboxlabs.com/docs/netbox/reference/filtering/
2. Chapter 26, `nb_inventory` table: "repeated keys are combined with OR". Correction: same exception for tags. https://netboxlabs.com/docs/netbox/reference/filtering/
3. Chapter 26, `netbox_ip_address`: "`state: present` first looks for a matching address and only allocates the next free one if none exists", and the key point "`present` converges". Correction: with a `prefix`, this holds when an interface is given; without one, the module page says that it takes the next available address. https://docs.ansible.com/projects/ansible/latest/collections/netbox/netbox/netbox_ip_address_module.html
4. Chapter 26, config contexts: "nested dictionaries merge, but any other value, lists included, is replaced". Addition: an empty dictionary in the higher-weight context also replaces the value. https://netboxlabs.com/docs/netbox/features/context-data/
5. Chapter 26, `nb_inventory` token (reported by Q-autocor-2f, confirmed today): the plugin page says that the header defaults to `Token` unless `token` is a dictionary with `type` and `value`; worth a sentence for v2 tokens. https://docs.ansible.com/projects/ansible/latest/collections/netbox/netbox/nb_inventory_inventory.html
6. Chapter 27, YANG Suite and gNMI payloads: no correction needed. The documentation has a page "Using gNMI with YANG Suite". https://developer.cisco.com/docs/yangsuite/
7. Chapter 25: no error found.
