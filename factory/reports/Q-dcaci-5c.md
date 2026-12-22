# Q-dcaci-5c — questions report (2026-12-22)

50 questions, domain `management`, prefix `dcaci-5c-`: 25 on 5.4.1 (`aaa-*`) and 25 on 5.5.1 (`upg-*`), English only, all draft.

- Types: 37 single, 8 multi, 3 dragdrop, 2 ordering. Difficulty: 11 easy, 26 medium, 13 hard. 16 questions have an exhibit, in the `exhibits:` field only.
- `CERT=dcaci npx tsx factory/validate.ts --prefix dcaci-5c-`: 0 problem(s). `content:validate`: 0 problem(s), 0 warning(s).

## Sources

- APIC Security Configuration Guide 6.2(x) (updated April 17, 2026) and APIC Installation, ACI Upgrade and Downgrade Guide (updated July 12, 2026), sub-pages only.
- I read the full text of the pages that C-dcaci-6 downloaded the same day. They were not fetched a second time. Titles and URLs of the references come from the title and canonical link of these pages.

## Exhibits

- Nothing was run on a fabric. The JSON payloads are conversions of Cisco XML examples with other names; they were not posted to an APIC.
- The other exhibits are lists of settings, AV pairs or states in tables, not device output. In `aaa-get-dn-not-found`, the messages "DN/Class Not Found" and "HTTP 401 Unauthorized" are quoted by the guide, but the table is not an output.

## Doubts and points for review

1. **AV pair without the last slash** (doubt 6 of C-dcaci-6): the guide requires both slashes, but some of its examples omit one. No question depends on it.
2. **`aaa-dd-predefined-roles`**: the predefined roles overlap in the guide (for example `tenant-admin` contains many access and VMM privileges). The mapping is the best fit among the five roles offered.
3. **`aaa-restricted-one-side`**: the direction of the restriction is the one of the guide's own example (domainA restricted, domainB not). It is counter-intuitive, so please confirm it on an APIC.
4. **`aaa-console-local-outage`**: that GUI, REST and SSH logins all follow the default authentication when no domain is named comes from the chapter; the guide says so in general words.
5. **`aaa-reachability-epg-inband`, `aaa-ldap-filter-ad`, `aaa-dd-symptom-setting`**: the symptoms are deduced from the role of each setting. The APIC connectivity preference is not offered as an option, because its interaction with the reachability EPG was not checked.
6. **`upg-apic-connected-leaves`, `upg-spine-groups-rr`**: the rules are documented, the topologies are mine.
7. **`upg-payload-node-block`**: that a node block includes all the IDs from `from_` to `to_` is general knowledge of the class; the guide shows only blocks of one node. The guide's REST example also names the policy and the relation differently, so no question tests this name.
8. **`upg-download-failed-nodes`**: the guide says to remove the failed nodes so that the others can move forward. That the group can't be installed before is deduced from it.
9. **`upg-downgrade-order`**: a downgrade from 6.2(1) or later to an earlier train is not supported without TAC. The stem says that the matrix supports the downgrade and names no release.
10. **Release numbers** in `upg-auto-firmware-replacement` and `upg-images-repository` are given without the letter. The answers do not depend on them.
11. **Avoided**: schedulers, enhanced mixed version pairs, the Resume function of 6.3(1) (only excluded in one stem), APIC1 as orchestrator, TACACS+ over TLS, UNIX user ID default (two pages differ), content of the RADIUS encryption.
