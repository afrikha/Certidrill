# FIX-dcaci-bank-management — DCACI question bank, domain `management` (2026-12-22)

Scope: the 137 questions of `content/dcaci/questions/management/` (44 `dcaci-5a-*`, 43 `dcaci-5b-*`, 50 `dcaci-5c-*`), all read; 8 changed. Ids, objectives, types, difficulty, answers and `status: draft` unchanged; no question created or deleted.

Checks: `npm run -s content:validate -- --cert dcaci` → 683 files, 0 problem(s), 0 warning(s). Sources: a direct download of the reference pages was refused by the site (HTTP 403). The 5c pages, Fundamentals 6.2(x) and the Design Guide were read from the text saved the same day by the C-dcaci runs. The other pages were read with WebFetch, which answers with extracts, not with the full page. Reference titles: compared by script with the `<title>` of the saved pages (no difference, except white space in Management Tools); for the other pages, compared with the title that WebFetch reports, without a character-by-character check.

Sources:
- [MA] Management Access in Cisco ACI 6.2(x): https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/basic-configuration/cisco-apic-basic-configuration-guide-62x/management-62x/management-access-in-aci.html
- [INB] Tech note 218028: https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218028-troubleshoot-aci-management-and-core-ser.html
- [SYS] Tech note 225786 (syslog): https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/225786-configure-and-troubleshoot-syslog-in.html
- [SNMP] Tech note 225787: https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/225787-troubleshoot-snmp-in-cisco-aci-fabric.html
- [REST] REST API guide 4.0(x), chapter 1: https://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/4-x/rest-api-config/Cisco-APIC-REST-API-Configuration-Guide-401/Cisco-APIC-REST-API-Configuration-Guide-401_chapter_01.html
- [ND] Analyzing and Troubleshooting Your Network 4.3.1: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/analyzing-and-troubleshooting-your-network.html
- [WP] Deploying Cisco ACI Fabrics with Telemetry on Nexus Dashboard: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/getting-aci-ready-for-nd.html
- [UPG] Guidelines and limitations for upgrading or downgrading: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-installation-aci-upgrade-downgrade/Cisco-APIC-Installation-ACI-Upgrade-Downgrade-Guide/g-aci-upgrade-architecture/guidelines-and-limitations-for-upgrading-downgrading.html
- [PROV] Create a provider 6.2(x): https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-62x/tacacs-radius-ldap-62x/create-a-provider.html

## Changed files

- `dcaci-5c-upg-order-full-workflow.yaml`: the order was not unique. The workflow page of the guide places the download to the switches before the APIC upgrade when the release allows it. The stem now says that the images cannot be copied to the switches before the controllers run the target release; explanation adapted, reference added. Source: [UPG].
- `dcaci-5c-aaa-reachability-epg-inband.yaml`: the answer claimed that the reachability EPG alone moves the APIC to in-band, while [INB] says that the APIC connectivity preference takes precedence over the management EPG of a protocol (rule used by `dcaci-5a-mgmt-apic-static-route`). The stem no longer describes a failure: it gives the preference and a design requirement, and asks for the change in the payload. Same answer. Sources: [PROV], [INB].
- `dcaci-5c-aaa-dd-symptom-setting.yaml`: explanation no longer says that the reachability EPG "decides" the path. Sources: [PROV], [INB].
- `dcaci-5a-mgmt-verification-commands.yaml`: the `iping -V` commands are not in the two pages cited; reference added. Source: [SYS].
- `dcaci-5a-mgmt-switch-protocol-epg.yaml`: reference added for the rule that an out-of-band contract cannot deny NTP needed by a switch. Source: [MA].
- `dcaci-5a-snmp-v3-client-not-enforced.yaml`: reference added for the subnets of the instance profile, which filter the sources on the APIC. Sources: [MA], [SNMP].
- `dcaci-5b-nd-netflow-coexistence.yaml`: reference added for the metrics of traffic analytics (latency, congestion, drops). Source: [ND].
- `dcaci-5c-upg-payload-node-block.yaml`: reference added that shows a node block with a range (`from_="101" to_="104"` for the switches). Source: [REST].

## Doubts of the Q reports

Q-dcaci-5a
- 1, SNMP sources by scope: Fundamentals says that a source of the Common Policy (syslog, callhome or SNMP) covers the whole fabric; [SNMP] still asks for three sources. No question tests the difference.
- 2 and 3, `mgmt-oob-effective-access`: confirmed by [MA] (a switch without client entries accepts any source; the subnets apply to the APIC only; TCP 22 and 443 cannot be denied). ICMP stays out of the question.
- 4, `mgmt-apic-preference-metric`: metrics 8 and 16 confirmed by [INB].
- 5, strict security: 6.1(1) and `acidiag enableoobrecovery` confirmed by [MA].
- 6, `mgmt-inband-vrf-not-on-leaf`: rule confirmed by [MA]; the symptom remains deduced.
- 7, `snmp-v3-client-not-enforced`: [SNMP] recommends source filtering in the management contract; the use of the profile subnets is deduced from [MA].
- 8, LLDP: the requirement is confirmed by tech note 221867; the reason was not seen in the extracts read.

Q-dcaci-5b
- 1, 2 and 3: confirmed (no TCAM or switch software check; meaning of 0 and of the hyphen; Controller Unreachable as root cause, confidence from 50 to 100%). The values of the exhibits are invented.
- 4: out-of-band telemetry from 6.1(2), confirmed by [WP].
- 5, `import-best-effort-children`: confirmed by the KB article; the 6.2(x) page only says that the invalid object is skipped.
- 6, `aes-missing-credentials`: the RADIUS provider and VMM user account classes are in the list of secure properties of Fundamentals 6.2(x); the symptoms remain deduced.
- 7, compliance: rule types confirmed by [ND].

Q-dcaci-5c
- 3, `aaa-restricted-one-side`: direction confirmed by the example of the guide.
- 4, `aaa-console-local-outage`: the guide says that the default authentication applies when no domain is named and that there is no automatic fallback to local. It does not name SSH separately.
- 5: see `aaa-reachability-epg-inband` above.
- 7, node block: the range is illustrated by [REST] with `infraNodeBlk`, not with `fabricNodeBlk`.
- 1, 2, 6, 8, 9, 10: nothing to change; the update groups of `upg-apic-connected-leaves` and `upg-spine-groups-rr` were recomputed.

## Near-duplicates

The three batches cover different objectives (5a: 5.1.1, 5.2.1; 5b: 5.2.2, 5.3.1; 5c: 5.4.1, 5.5.1), so there is no duplicate across batches on one objective. The only contradiction between batches was the reachability EPG, fixed above. Close pairs kept, because the decision or the evidence differs: `aes-import-rejected` / `aes-import-compatibility`; `rollback-vs-import` / `rollback-effect-timeline`; `import-replace-new-tenant` / `import-replace-requires-atomic`; `nd-flow-telemetry-inband` / `nd-oob-telemetry-release`; `oob-profile-subnet-apic` / `oob-effective-access`; `inband-spine-same-subnet` / `inband-outside-options`; `snmp-policy-pod-group` / `snmp-polling-activation`; `syslog-tenant-scope` / `syslog-matching-sources`.

## Not confirmed / left as is

- Precedence between the APIC connectivity preference and the reachability EPG of an AAA provider: [INB] gives the rule for protocols in general, and the Security Guide does not mention it. No answer depends on it any more; to check on an APIC.
- `fabricNodeBlk` with a range: see doubt 7 above.
- `aaa-dd-predefined-roles`: the predefined roles overlap in the guide; the mapping is the best fit among the roles offered.
- Exhibits were compared with the extracts of the tech notes and guides, not with a live fabric.

## Chapter corrections to make (course task)

- `52-syslog-snmp-nexus-dashboard.en.md`, "SNMP", bullet on client groups: "With SNMPv3, the client must be listed, but its IP address is not enforced" is true on the APIC only. Leafs and spines enforce the client entries for SNMPv3 as for SNMPv2c. On the APIC, filter the sources with the management contract. Source: [SNMP].
- `54-aaa-rbac.en.md`, "Adding remote authentication", paragraph on the Reachability EPG, and the last table (row "Remote logins fail, local ones work"): add that, on the APIC, the connectivity preference takes precedence over the management EPG selected for a protocol (already said in chapter 51), so both must be checked. Source: [INB].
- `55-fabric-upgrade.en.md`, "Running a switch upgrade", step 2 "Begin Download": add the limit. The images cannot be pre-downloaded to the switches before the APICs run 6.0(2) or later; from 5.2(7) or earlier, the switch images are not even added to the APIC before its upgrade, which also affects step 3 of the table "The order of operations". Source: [UPG].
- `53-configuration-backup.en.md`, "Comparing and rolling back", row "Created": the object is kept if it **or one of its descendants** was modified after the second snapshot. Source: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/basic-configuration/cisco-apic-basic-configuration-guide-62x/management-62x/controller-configuration-backup-restore-and-rollback.html
- `51-management-access.en.md`, "Verification": the output shows metric 32 for `bond0.10`, which the table of the previous section gives for the preference `ooband`. Say so next to the output, or show both default routes. Source: [INB].
