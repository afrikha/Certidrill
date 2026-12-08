# FIX-encor-bank-automation — question bank, domain `automation` (165 questions)

Date: 2026-12-08. Scope: `content/encor/questions/automation/` only. All questions stay `status: draft`; ids, objectives, types and difficulty unchanged.

## Changed files

| File | Change | Source |
|---|---|---|
| encor-6c-dd-orch-models.yaml | Target "Chef Infra Client with Chef Infra Server" (retired server as a correct answer) replaced by "Chef Infra Client in Agentless mode" → agentless; explanation and one reference updated | https://docs.chef.io/client/19/features/agentless/ ; https://docs.chef.io/server/ (banner: "Chef Infra Server is deprecated and will reach end-of-life status in November 2026") |
| encor-6c-multi-orch-pull-agents.yaml | Correct option "Chef Infra Client with Chef Infra Server" replaced by ansible-pull run by cron against a VCS repository; stem says "server or repository"; explanation of option a and one reference updated | https://docs.ansible.com/ansible/latest/cli/ansible-pull.html ; https://help.puppet.com/core/current/Content/PuppetCore/nix_agent_as_service.htm |
| encor-6c-multi-orch-agentless-options.yaml | Distractor "Chef Infra Client" became arguably correct (Chef Agentless mode runs over SSH on Linux nodes): now "Chef Infra Client installed on each new host", explanation names Agentless mode | https://docs.chef.io/client/19/features/agentless/ |
| encor-6c-multi-orch-chef.yaml | Option e replaced by "Recipes can be written only in Ruby…" (false: JSON and YAML recipes exist); explanation of a no longer says Ruby only; no reliance on Chef Infra Server | https://docs.chef.io/client/latest/cookbooks/recipes/ |
| encor-6c-dd-orch-languages.yaml | Chef item "Recipes, most often authored in Ruby, stored in cookbooks"; explanation mentions JSON/YAML recipes; reference Puppet language overview → About Recipes | https://docs.chef.io/client/latest/cookbooks/recipes/ |
| encor-6c-orch-agent-drawback.yaml | Explanation of b no longer gives Chef Infra Client (pull from the retired server) as an example | https://docs.chef.io/client/latest/ |
| encor-6c-order-cmdrunner.yaml | Near-duplicate of encor-6b-order-cc-command-runner (same five-step Command Runner sequence): rewritten as the add-device flow (token → POST network-device → poll task until endTime → isError false → GET network-device/ip-address); references API Quick Start + Asynchronous APIs | https://developer.cisco.com/docs/catalyst-center/api-quick-start/ ; https://developer.cisco.com/docs/catalyst-center/2-3-7-9/asynchronous-apis/ |
| encor-6a-json-uint64-string.yaml | Overlap with encor-6b-yang-json-augment-member (module qualification decided by both): all options now correctly qualified, only number vs string encoding decides | https://www.rfc-editor.org/rfc/rfc7951 (section 6.1) |
| encor-6a-dd-yang-json-encoding.yaml | `empty` → `[null]` target duplicated encor-6a-json-empty-null: target now a `boolean` leaf (JSON literal), `[null]` is the unused item | https://www.rfc-editor.org/rfc/rfc7951 (sections 6.3, 6.9) |
| encor-6a-json-empty-null.yaml | Exhibit cut to the first lines of the guide's `format restconf-json` output (it had dropped the guide's `boot` container between the markers) | https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1717/b_1717_programmability_cg/restconf-protocol.html |
| encor-6c-multi-cc-device-list.yaml | "Unreachable" value confirmed; tech-note reference replaced by getDeviceListResponse; explanation of b no longer claims what `version` means | https://developer.cisco.com/docs/catalyst-center/getdevicelistresponse/ |
| encor-6c-cc-202-poll-task.yaml, encor-6c-dd-cc-task-fields.yaml | Explanations no longer claim that `version` is the response-format version (undocumented: empty description in the schema) | https://developer.cisco.com/docs/catalyst-center/getdevicelistresponse/ |
| encor-6a-json-empty-null, encor-6a-json-restconf-reply, encor-6c-multi-empty-body-success… (14 files) | Reference titles completed: "… RESTCONF Protocol [Cisco IOS XE 17]" and "… About Catalyst Center Platform [Cisco Catalyst Center]" | page titles fetched |

## Review / FIX notes settled

- Chef Infra Server end of life: no question now gives Chef Infra Server as a correct answer or relies on it. No question says that Chef cannot be agentless or that recipes can only be Ruby. Chef Infra Client and Ohai (encor-6c-orch-chef-ohai) are current. In encor-6c-orch-nothing-installed, option b is still wrong because it installs Chef Infra Client on each device.
- YANG-JSON overlap between 6a and 6b: module qualification is now tested only by encor-6b-yang-json-augment-member, `[null]`/`empty` only by encor-6a-json-empty-null. encor-6a-json-restconf-reply (JSON syntax of a qualified name) and encor-6b-dd-yang-node-types (RFC 7950 definitions) test other decisions.
- encor-6b-sdwan-login-check: confirmed. The Authentication page documents HTTP 401 only for a failed JWT login, and for a session login it says to check the body for `<html>`. The question does not depend on the session failure code.
- encor-6b-sdwan-jwt-*: confirmed (1,800 s default, refresh does not renew the refresh token, no JWT logout, 100 sessions LRU, 30 min idle).
- EEM debug and history exhibits checked against tech note 217013: same line layout, and both debug command forms are there. The 2026 dates match the weekdays shown.

## Not confirmed / left as is

- encor-6a-json-empty-null: that `boot-start-marker` is an `empty` leaf is still deduced from RFC 7951 §6.9 (`[null]` only encodes `empty`). The YANG module was not fetched, but the answer rests on the RFC rule alone.
- The Chef Infra Client page still describes the pull model through Chef Infra Server. The replacement, Chef 360 Platform, was not studied, so no question uses it.
- encor-6b-cc-path-prefixes: the odd description of `/dna/intent/api/` in DevNet 3.1.6 was not re-checked. The question only asserts the system and data rows.
- encor-6c-order-cmdrunner keeps its id although it no longer covers Command Runner (ids are frozen).
- Python fences and `count: 6` in encor-6a-order-json-lines were left as written (format deviations from Q-encor-6a, not errors).
- Checks: `npm run -s content:validate -- --cert encor` gives 1102 files, 0 problem(s), 0 warning(s) for the bank. The 26 quiz "missing" problems belong to the quiz writers. `factory/validate.ts --prefix encor-6a-/6b-/6c-` gives 0 problem(s).
