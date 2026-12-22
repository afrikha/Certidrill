# Q-autocor-2g — report

47 questions, objective 2.7.1, `content/autocor/questions/iac/autocor-2g-*.yaml`, all `status: draft`.
Types: single 34, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy / 24 medium / 11 hard. 24 questions with an exhibit.
Correct-answer positions (single): a 8, b 9, c 8, d 9.
Checks: `CERT=autocor npx tsx factory/validate.ts --prefix autocor-2g-` → 47 files, 0 problem(s); `npm run content:validate -- --cert autocor --prefix autocor-2g-` → 0 problem(s), 0 warning(s).

## How the facts were checked

- RFC texts fetched from www.rfc-editor.org: 7950, 7951, 8040, 8340, 8343, 8344, 8519, 7317.
- JSON payloads (correct answers and distractors) were validated in a scratch folder with `yangson` against the IETF modules from YangModels/yang (`ietf-interfaces`, `ietf-ip`, `iana-if-type`, `ietf-access-control-list`, `ietf-packet-fields`, `ietf-system`) and against OpenConfig modules from openconfig/public. Each correct answer validates; each distractor fails for the reason its explanation gives.
- In the OpenConfig check, the `when` of the `openconfig-if-ethernet` augment (`type = 'ianaift:ethernetCsmacd'`) had to be removed from the scratch copy, because yangson compares the identity with its prefix as a plain string. No question depends on that condition.
- IOS XE native structures (`GigabitEthernet` list, key pattern, `ip/address/primary/address|mask`, `shutdown` of type `empty`, `Cisco-IOS-XE-interfaces` as a submodule of `Cisco-IOS-XE-native`, `Cisco-IOS-XE-ntp` augmenting `/native/ntp` with `server/server-list`, `Cisco-IOS-XE-interfaces-oper` being `config false`) were read in the 17.18 (`17181`) YANG files of YangModels/yang. No device was available to test them.
- PyYAML behaviour (`on`/`off`/`no` → bool, `010` → 8, `22:30` → 1350, IPv4/IPv6 addresses kept as strings, empty value → `None`) was checked by running PyYAML 6 in the scratch venv.

## Doubts and points for FIX

- PyYAML documentation (pyyaml.org) shows only that `on`/`off` load as booleans. The octal (`010`) and base-60 (`22:30`) rules come from the YAML 1.1 type definitions on yaml.org, which is not an accepted host. They were confirmed by running PyYAML. Questions concerned: `yaml-octal-vlan`, `yaml-implicit-types`.
- `acl-type-when`: RFC 8519 writes the `when` of the `ipv4` match container with an absolute path (`/acls/acl/type`). With several ACLs this expression is questionable. The question uses a single ACL without `type`, and the answer (add `ipv4-acl-type`) holds in every reading.
- `native-no-shutdown`: the answer (DELETE the `shutdown` leaf resource) follows RFC 7951 (an `empty` leaf has no "false" value) and RFC 8040 (DELETE of a data resource). It was not tested on IOS XE.
- `decimal64-string` and `yaml-enum-off` use small example modules (`example-sla`, `example-poe`) shown in the exhibit, in the RFC style, so that they can test one encoding rule. No real module is attributed to them.
- Chapter 27 says Cisco YANG Suite builds sample RESTCONF, NETCONF and gNMI payloads. The YANG Suite welcome page (developer.cisco.com/docs/yangsuite/) lists model browsing, NETCONF and a separate RESTCONF plugin, and does not mention gNMI. To check in the chapter FIX pass. No question uses YANG Suite.
- Pairs close to batch 1d (RESTCONF payloads, objective 1.x) to compare in FIX. The decisions differ, but the topic is the same:
  - `2g-ipv6-address` vs `1d-rc-ietf-ip-augment`: IPv6 address list vs IPv4 augment qualification.
  - `2g-native-two-fixes` vs `1d-rc-vlan-native`: native interface key and mask vs VLAN augment.
  - `2g-loopback-mandatory-type`: has an unprefixed identity as a distractor, a point that `1d-rc-json-types` tests directly.
- OpenConfig references: the openconfig.net yangdoc page for `openconfig-interfaces` is a long generated page. It shows the leafref key `../config/name` and the read-only `state` container, which is what the questions rely on.
