# Q-enauto-1a — question report (2026-12-22)

28 questions in `content/enauto/questions/foundation/` (prefix `enauto-1a-`), English only, draft: 14 on 1.1.1, 14 on 1.2.1.
Types: single 20, multi 5, dragdrop 2, ordering 1. Difficulty: 7 easy, 14 medium, 7 hard. 16 questions have an exhibit.
`CERT=enauto npx tsx factory/validate.ts --prefix enauto-1a-`: 0 problem(s). `content:validate` with the same prefix: 0 problem(s), 0 warning(s).

## Sources and checks

- RFC 6241, 6242, 7895, 7950, 8040, 8343: the passages behind the questions were searched in the full text and read there. RFC 6022, 8340, 8344: cited for a definition, not reread for this task.
- IOS XE 17.18.x Programmability Configuration Guide (NETCONF, RESTCONF, telemetry) and the Catalyst Programmability and Automation white paper: read with WebFetch, which summarizes; quotes not compared with the original page.
- openconfig.net: data models page and `openconfig-interfaces` schema page.
- YANG modules of IOS XE 17.18.1 (native, eem, vtp, openconfig-interfaces, ietf-interfaces, deviations): read with pyang 2.7.1 from the clone of `YangModels/yang` already present in the scratch folder of task Q-autocor-1c. Nothing was downloaded from GitHub for this task. The questions cite RFCs and Cisco pages, not these files.
- Exhibits: tree excerpts are shortened from pyang output. The `example-ports` tree is a teaching module. NETCONF and RESTCONF exchanges, YANG library entries and logs were written by hand from the RFCs. No device was used.

## Chapter doubts now settled

- **`ietf-interfaces` on IOS XE 17.18.1** is revision 2014-05-08 (RFC 7223) in the published 17.18.1 files, so operational data is under `/interfaces-state` (question `interfaces-state-rev`). Chapter 11 is correct on RFC 8343 but could add this for IOS XE.
- **Native `description` path**: confirmed in the 17.18.1 model (`/native/interface/GigabitEthernet[name]/description`, key = number only).

## Doubts for the reviewer

- **`deviation-mtu`**: the deviation is real (`cisco-xe-switching-openconfig-interfaces-deviation`, dated 2018-12-12, in the 17.18.1 files). The rejection by a Catalyst 9300 and the acceptance by the routers are deduced from the models, not tested.
- **`deprecated-1718`**: the default change and the command are in the Cisco guide. The guide does not say what a client sees when it uses a disabled element, so the stem only says that the change "no longer works".
- **`rollback-on-error`** and **`action-uri`** follow the RFCs on a generic device; the stems name no IOS XE release.
- **`netconf-only-multi`**: "RESTCONF cannot receive telemetry" rests on the restriction "notifications and event streams" of the RESTCONF page and on NETCONF being the documented dial-in transport. Cisco has no single sentence that says it.
- **`ports-firewall`**: port 443 is the HTTPS default; the RESTCONF page was not seen stating the number.
- No question depends on YANG Patch, on a RESTCONF edit during a NETCONF lock (409), on unqualified JSON names or on the ncclient host key behaviour.
- Overlap with AUTOCOR (`autocor-1c-`, `autocor-1d-`): stems compared; `data-exists-create` and `candidate-effects-multi` are the closest in topic, with different decisions.
