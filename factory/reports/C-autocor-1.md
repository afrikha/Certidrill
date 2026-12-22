# C-autocor-1 — report (course, 350-901 AUTOCOR v2.0)

Date: 2026-12-22. Chapters written (English only, `status` unchanged in course.yaml, which was not edited):

- `content/autocor/course/chapters/00-getting-started.en.md` (intro, no objective)
- `content/autocor/course/chapters/11-ansible.en.md` (1.1.1)
- `content/autocor/course/chapters/12-terraform.en.md` (1.2.1)
- `content/autocor/course/chapters/13-restconf.en.md` (1.3.1)

## Checks

- `npx tsx factory/check-cert.ts autocor 00-getting-started 11-ansible 12-terraform 13-restconf`: referential OK, course problems (your chapters) 0 (all chapters: 9, the chapters of other tasks not yet written).
- `npm run -s content:validate -- --cert autocor --course --chapters …`: 0 problem(s).
- Code checked in a throw-away folder of the scratch directory (nothing run in the repository):
  - Terraform 1.17.3 (`init`, `validate`, `fmt -check`) on every HCL block of chapter 12 with `CiscoDevNet/iosxe` 1.3.0: all valid against the provider schema (the ACL block alignment was fixed after `fmt`).
  - Ansible: every `cisco.ios` task of chapter 11 validated against the module argument specs (`ArgumentSpecValidator`, collection 12.0.0) and rendered offline with `state: rendered`; the commands quoted in the chapter (`router ospf 1` … `no passive-interface GigabitEthernet0/0/1`, `10 permit tcp any host 192.0.2.80 eq www`, `ip address 10.10.10.1 255.255.255.0`…) are the module's own output.
  - JSON blocks parsed; Python blocks parsed; `requests` behaviour checked (a session `Content-Type` survives `json=`; without it `application/json` is sent); `quote(..., safe='')` gives `%2F`.
- Word counts by `wc -w` (code and table syntax included): 00 1,837; 11 2,263; 12 2,354; 13 2,283, in line with the ENSDWI chapters (11: 2,338). Prose alone is under 2,200.

## Sources fetched

docs.ansible.com (cisco.ios 11.7.1 module pages: ios_vlans, ios_interfaces, ios_l2_interfaces, ios_l3_interfaces, ios_ospfv2, ios_acls, ios_acl_interfaces, ios_facts, ios_config; IOS platform options; check and diff mode; variables precedence; network resource modules), developer.hashicorp.com (state, plan, import, generating configuration, data sources, removed block, locking, variables, dependency lock), github.com/CiscoDevNet/terraform-provider-iosxe (docs and `gen/definitions` at tag v1.3.0, changelog) and registry.terraform.io API (latest 1.3.0, published 2026-12-15), www.rfc-editor.org (RFC 8040, 7951, 8343, 8344), www.cisco.com (Programmability Configuration Guide IOS XE 17.18.x: RESTCONF and model-driven telemetry chapters), docs.gitlab.com (caching), docs.docker.com (services reference), modelcontextprotocol.io (transports, 2025-11-25).

## Doubts and decisions

1. **IOS XE Terraform provider is NETCONF-only.** Changelog 1.0.0: "Remove RESTCONF protocol support … Remove `protocol`, `url` provider attributes". Many study resources still show `url = "https://…"` and RESTCONF. Chapter 12 teaches 1.x (NETCONF, `netconf-yang`, port 830). Questions must not present `url`/`protocol` as valid, and should not depend on pre-1.0 behaviour. `insecure` defaults to `true` (SSH host key not verified): taught as an exam tip.
2. **YANG types come from a host not accepted by `lib/vendors.ts`.** Paths of the native model (VLAN, OSPF, ACL, interface) are confirmed by the provider's `gen/definitions` (github.com `/ciscodevnet/`, accepted). Leaf types and some node names were checked only on `github.com/YangModels/yang/vendor/cisco/xe/17181` (not accepted): `vlan-list` id `uint16`, ACL `sequence` `uint64` (hence a JSON string), `any` `empty`, `dst-host-address`, `dst-eq` (union port/name), `ospf-area-type` union `uint32`/IPv4, `ip/address/primary` under interfaces, `Cisco-IOS-XE-device-hardware-oper` (`device-hardware-data/device-hardware/device-inventory`, `device-system-data/software-version`), namespaces `http://cisco.com/ns/yang/Cisco-IOS-XE-…` and prefixes `ios-vlan`, `ios-ospf`. No reference to that host was written. If question writers need to cite a YANG module, the orchestrator may add the `/yangmodels/` path to github.com in the cisco entry.
3. **Cisco's own RESTCONF example is not RFC 7951 compliant.** The 17.18 guide's PATCH example sends `{"native": {…}}` without the module name. The chapter teaches the RFC form (module-qualified top-level member). No answer should rely on IOS XE accepting unqualified names.
4. **Status codes not documented by Cisco.** 415 for `application/json`, 404 versus 409 for PATCH or DELETE of a missing resource: RFC 8040 allows several codes (404 "MAY", `data-missing` maps to 409). The chapter states RFC rules only ("a strict server answers 415"; 404 only for GET of a missing instance). Questions should not depend on the exact IOS XE code in those cases.
5. **`ios_vlans` `deleted` versus `purged`.** The module page says `deleted` removes the attributes of the listed VLANs, but its own example shows the VLANs gone after `deleted`; `purged` removes VLANs. The chapter gives the generic resource-module definition of `deleted` and mentions `purged` once; no question should hinge on the difference for VLANs.
6. **Collection version.** Module pages document cisco.ios 11.7.1; Galaxy serves 12.0.0 (changelog: BGP BMP options removed, new ip_sla/track modules), nothing used in chapter 11 changes. The chapter names 11.7.1.
7. **"Asset management"** is not defined by the exam topics. Chapters 11–13 treat it as reading inventory data (Ansible `ios_facts` serial, model, version; RESTCONF `*-device-hardware-oper`) and writing asset labels (hostname, SNMP `location`/`contact`, interface descriptions; Terraform `iosxe_system`, `iosxe_snmp_server` with `delete_mode = "attributes"`).
8. **Plan exhibit** in chapter 12: the `# (6 unchanged attributes hidden)` count is illustrative (6 = the other configured attributes plus `id`); questions reusing it should not ask about that number.
9. **Getting started:** concentration exams named as examples (300-435 ENAUTO, 300-635 DCNAUTO, from R-cisco-11); "results within 48 hours", 3-year validity and formats taken from the blueprint header (R-cisco-11), not refetched. Confusing-pairs rows for Git, GitLab `needs`, Compose, pyATS, telemetry, MCP and AI risks are summary definitions; GitLab cache/artifacts, Compose `links`, telemetry dial-in/dial-out and MCP transports were checked on their documentation this run; Git reset/revert/squash and pyATS learn/parse are standard behaviour to be detailed (and rechecked) by chapters 21 and 33.
10. `course.yaml` `references: []` left as is for these chapters (file not mine to edit).
