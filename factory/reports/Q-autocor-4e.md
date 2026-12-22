# Q-autocor-4e — 44 questions, objective 4.5.1 (AUTOCOR, English only)

Date: 2026-12-22. Files: `content/autocor/questions/ai/autocor-4e-*.yaml` (44, all `status: draft`).

- Types: single 32, multi 7 (6 « Choose two », 1 « Choose three »), dragdrop 3, ordering 2. Difficulty: 11 easy, 22 medium, 11 hard.
- Exhibits: 18 questions (about 40 %), each 15 lines or fewer.
- Checks: `CERT=autocor npx tsx factory/validate.ts --prefix autocor-4e-` gives 44 files, 0 problem(s). `npm run content:validate -- --cert autocor --prefix autocor-4e-` gives 0 problems and 0 warnings, so every reference host is accepted.
- Code checked in the scratch folder: the JSON exhibits parse, the YAML tasks parse, and the Python version-comparison exhibit was run (it prints `SW1 False` / `SW2 False`, as the answer says). The behaviour of `git reset --soft` was tried in a throw-away repository.
- No model name anywhere. LLM configuration is only mentioned as `LLM_MODEL`. Security content is defensive: the injection question describes the planted text in prose and gives no payload.

## What is tested (one decision per question)

Replace instead of merge:
- `allowed vlan` without `add`, and the `no` form that resets the list to all VLANs
- RESTCONF PUT on a container compared with PATCH
- `ios_vlans` overridden compared with merged, and the reversed claim about replaced
- a Terraform `-/+` replacement shown in the plan
- `git reset --hard` compared with `--soft`, and `revert` on a shared branch

RESTCONF details: a 409 response read from its error tag (`data-exists` vs `lock-denied`), the media type, and RFC 7951 encoding (qualified top-level member name, lists as arrays).

Ansible: check mode with diff limited to one host, a module without check-mode support (it reports nothing), the missing `parents` in `ios_config`, `ansible-doc`, and an NX-OS collection used for IOS XE switches.

Terraform: what `validate` checks compared with `plan`.

Incomplete or ungrounded data:
- Catalyst Center pagination (500 records per page, 1-based offset)
- a claim about R3 that no tool output supports
- a weekly trend inferred from one snapshot, which needs telemetry instead

Errors in the assistant's reasoning:
- wildcard mask arithmetic
- an ACL entry appended after a deny (sequence numbers)
- longest prefix match compared with administrative distance
- an OSPF area mismatch where timers were blamed
- a port that is administratively down, not a cable fault
- string comparison of version numbers
- an SDK method that does not exist (`get_device_list`)
- NX-OS interface syntax rejected by the IOS XE parser

Process:
- stale product names (Catalyst Center, Catalyst SD-WAN Manager)
- the source of truth as the intended state
- injected device output
- independent evidence
- measuring accuracy, and when to rerun a known-answer test set
- genie learn/diff before and after, and post-change validation
- CML as the test bed
- overreliance
- the drag-and-drop and ordering items on the chapter's workflow

## Sources fetched

- Cisco: Catalyst 9300 IOS XE 17.18.x command reference (VLAN commands; Interface and Hardware commands for the `show ip interface brief` statuses), IOS XE 17.17 RESTCONF guide, IOS XE 17.18 model-driven telemetry, IOS XE 17.x ACL overview and ACL entry sequence numbering, IOS XE 17.x CLI basics (`% Invalid input detected at '^' marker.`), OSPF command reference A (`ip ospf process-id area area-id`), Nexus 9000 NX-OS 10.6 OSPFv2 guide (`ip router ospf ... area`), tech notes 13699-29 (OSPF neighbors) and 8651-21 (route selection), the Catalyst Center 2.3.7 data sheet (formerly DNA Center), the Catalyst SD-WAN Manager page (formerly vManage), and the CML page.
- RFC 8040 (PUT and PATCH semantics, 409 and error tags, percent-encoding of keys, media types) and RFC 7951.
- docs.ansible.com: `ios_vlans` (states), `ios_config` (parameters, no `state`), `nxos_vlans`, check mode and diff mode, `ansible-doc`.
- developer.hashicorp.com: `terraform plan` and `terraform validate`.
- Provider source on GitHub (CiscoDevNet/terraform-provider-iosxe): `iosxe_vlan.vlan_id` has `RequiresReplace`, and the format of the `id` path. This is used for the plan exhibit; the reference cited is the Terraform plan page.
- git-scm.com: git-revert and git-reset.
- docs.python.org: Expressions (string comparison) and `urllib.parse`.
- dnacentersdk 2.11.5, devices v3.1.6.0 (`get_device_list` offset and limit, at most 500 per page, `get_device_count`).
- pubhub: Genie Learn and Genie Diff.
- genai.owasp.org: LLM09:2025 Misinformation and LLM01:2025 Prompt Injection.
- netboxlabs.com/docs/netbox.

## Doubts and decisions

1. **pyATS CLI.** The questions write `genie learn` / `genie diff`, as documented on pubhub. They do not use `pyats learn`, which chapter 45 writes as an equivalent (see the C-autocor-6 report, doubt 4). No answer depends on the difference between the two names.
2. **Plan exhibit.** The Terraform plan exhibit (`iosxe_vlan.voice must be replaced`) follows the documented plan format and the provider's `RequiresReplace` on `vlan_id`. It is an authored example, not output copied from Cisco or HashiCorp.
3. **RAG triad.** OWASP's LLM09 page does not use the term « RAG triad », which chapter 45 attributes to OWASP. No question uses the term. The FIX pass should check the chapter's attribution.
4. **Overlap with sibling batches** (other objectives, checked on disk):
   - `autocor-4c-quote-interface-key` already tests the default `safe='/'` of `quote()`, so I wrote no question on key encoding.
   - `autocor-4d-regression-set` asks what to do after a prompt change. `autocor-4e-rerun-test-set` asks which changes should trigger a rerun.
   - The FIX pass can decide whether to keep both of these.
5. **No-form question.** `autocor-4e-trunk-no-form-reset` relies on the 17.18 command reference sentence « The no form of the allowed vlan command resets the list to the default list, which allows all VLANs ».
6. **Answer positions.** The correct letter of single questions is b in 11 of 32. Options are shuffled at display time (`shuffle` left at its default, true), so this has no effect on candidates.
