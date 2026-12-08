# Q-ccna-auto-5a — CCNA Automation questions, domain `automation`, objectives 5.1.1, 5.2.1, 5.3.1

Written: 48 standalone questions in `content/ccna-auto/questions/automation/`, prefix `ccnaauto-5a-`, all `status: draft`, English only.

- 5.1.1 (model-driven programmability, `md-*`): 16; 5.2.1 (controller vs device level, `ctl-*`): 16; 5.3.1 (CML and pyATS, `sim-*`): 16.
- Types: single 35, multi 8 (7 "Choose two.", 1 "Choose three." with 6 options), dragdrop 3, ordering 2. No scoring NOTE.
- Difficulty: 15 easy, 24 medium, 9 hard (5/8/3 per objective).
- 14 questions have a ```` ```text ```` exhibit: Python scripts, NETCONF RPCs, IOS XE configuration, telemetry subscription, APIC request, pyATS testbed and job files, `genie` commands and diff output.
- Correct single answers: a 9, b 8, c 10, d 8 (options are shuffled at display anyway).
- Checks: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-5a-` → `48 files, 0 problem(s)`; `npm run -s content:validate -- --cert ccna-auto --prefix ccnaauto-5a-` → `0 problem(s), 0 warning(s)`.

## Sources fetched (2026-12-08)

- rfc-editor.org: RFC 3535 (CLI drawbacks for automation), RFC 6244 (NETCONF/YANG architecture, operator requirements, YANG constraints), RFC 6241 (config vs state, `get-config`/`get`, candidate, confirmed commit 600 s default and revert, `persist`, session termination, `error-option` values, `:rollback-on-error`, hello capabilities), RFC 7950 (title only), RFC 8040 (RESTCONF CRUD on a conceptual datastore, XML/JSON), RFC 7426 (northbound/southbound interfaces).
- cisco.com IOS XE 17.12 Programmability Configuration Guide: NETCONF chapter (SSH port 830, privilege 15, candidate datastore makes running read-only for NETCONF, lock lets others read but not edit, confirmed commit, RESTCONF has no confirmed commit), RESTCONF chapter (methods, media types, AAA), Model-Driven Telemetry chapter (dial-in vs configured subscriptions and persistence, periodic in centiseconds, the `telemetry ietf subscription 101` example, on-change limited to some paths, NETCONF/RESTCONF/gNMI).
- cisco.com APIC REST API Configuration Guide 4.2(x) "Using the REST API" (MIT, logical vs concrete model, policy pushed to switch nodes, `aaaLogin.json` body, `APIC-cookie`, `/api/mo` and `/api/class`, 600-s session timeout); Catalyst Center 2.3.7 user guide "Get Started" (central management, Assurance health score, discovery credentials CLI/SNMP/NETCONF for IOS XE wireless controllers); tech note 222190 (token API, `X-Auth-Token`, Get Device List).
- documentation.meraki.com: "Meraki Cloud Architecture" (user data not through the cloud, last known configuration when offline, configuration fetched on reconnect, pre-provisioning), "How to Use the Cisco Meraki Dashboard API" (base URL, bearer key, 10 calls/s per organization).
- cisco.com "Cisco Modeling Labs" training page (on-premises simulation, real images, digital twin, API, external networks).
- pubhub.devnetcloud.com: pyATS "Getting Started" (pip extras, testbed, connect/execute/configure, AEtest structure, job file, testbed plugin, `__main__` block ignored in jobs), Genie cookbook (device name must match hostname or the connection hangs, `parse`, `learn`, `os: iosxe` in examples), "Genie Learn", "Genie Diff" (default exclusion of counters/timestamps/uptime, `--no-default-exclusion`, `-`/`+` meaning); virl2_client docs: Introduction (version compatibility, `virl2-client<2.3.0` example), Examples (`stop`, `wipe`, `remove`), models API (`remove()` requires a stopped and wiped lab, `download()` returns YAML, external connector).
- Not a reference, only a check: virl2_client source on GitHub and PyPI description (method signatures; `get_pyats_testbed` and `Lab.pyats` are deprecated, so no question uses them).

## Doubts and choices

- **`stop-on-error` explanation** (`md-rollback-on-error`): RFC 6241 says only that `stop-on-error` aborts at the first error, and that `rollback-on-error` restores the configuration to its state at the start of the operation. The explanation therefore says that restoring is what `rollback-on-error` adds; it does not claim what a given server leaves applied with `stop-on-error`.
- **`md-telemetry-persist`**: the configured subscription persists after a reload only if the configuration is saved; the option says "saved in each router's configuration".
- **`ietf-interfaces` and `Cisco-IOS-XE-native`** (`md-standard-native-models`): the model names come from the RESTCONF chapter (native) and general knowledge (ietf-interfaces, RFC 8343, not fetched); the stem states that every router supports `ietf-interfaces`.
- **`sim-genie-diff-read`**: the BGP `session_state` values `idle` and `active` are those of the Genie Diff page example; the file name `bgp_iosxe_R1_ops.txt` follows its naming pattern. `genie learn interface` storing counters (`sim-diff-default-exclusion`) is inferred from the exclusion list, not from a fetched Ops model page.
- **East-west** (distractor of `ctl-northbound-southbound`): RFC 7426 does not define it; the explanation says "usually".
- **External connector** (`sim-cml-external-connector`): the CML page says the API lets you "connect to external networks"; the node name "external connector" is confirmed by the virl2_client models API page (`external_connectors`, "running external connector node"), not by a product page that describes the node.
- **CML editions and node limits** left out (not on any fetched page). developer.cisco.com still answers 404 to the fetch tools; CML and pyATS references are on pubhub.devnetcloud.com and cisco.com.
- **Reference titles**: cisco.com titles are the full HTML titles (with the " - Cisco" suffix); virl2_client titles keep the double space of the HTML title ("virl2_client  documentation").
- **Overlap**: checked against existing `ccnaauto-2*` NETCONF/RESTCONF questions (message-id, port 830 vs RESTCONF, REST vs RPC, NETCONF style); none tests the same decision. Batches 5b–5d (5.4–5.14) were being written at the same time; 5.4.1 pipeline questions may also mention CML and pyATS, but this batch tests the tools' roles, not pipeline stages.
