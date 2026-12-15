# Q-dccor-5c — DCCOR questions, domain security (5.3.1, 5.3.2, 5.3.3)

Date: 2026-12-15. 55 standalone questions in `content/dccor/questions/security/`, prefix `dccor-5c-`, English only, all `status: draft`.

- Objectives: 5.3.1 AAA and RBAC (storage) 19, 5.3.2 port security 18, 5.3.3 fabric binding 18.
- Types: single 40, multi 9, dragdrop 4, ordering 2. Difficulty: 14 easy / 27 medium / 14 hard. 17 questions with exhibits.
- Check: `CERT=dccor npx tsx factory/validate.ts --prefix dccor-5c-` → 55 files, 0 problem(s); `npm run -s content:validate -- --cert dccor --prefix dccor-5c-` → 0 problems, 0 warnings.

## Sources fetched (2026-12-15, full pages downloaded from www.cisco.com and read)

- MDS 9000 Series Security Configuration Guide, Release 9.x (updated 2026-03-05): Configuring Port Security, Configuring Fabric Binding, Configuring User Accounts and RBAC, Configuring Security Features on an External AAA Server, Security Overview.
- MDS 9000 Series Command Reference, Release 9.x: P Commands (`port-security`), C Commands (`clear port-security`, `clear role session`), F Commands (`fabric-binding ...`, deprecated `fabric-binding enable`).

5.3.1 is written for MDS (the storage devices of the topic): VSAN policy, MDS predefined roles, CLI-to-SNMP mapping, role and AAA CFS distribution, MDS AV-pair format, AAA fallback and login parameters. Chapters 51 and 54 were read; the questions agree with them.

## Exhibits

All `show` outputs follow layouts printed on the fetched MDS 9.x pages: `show role name`, `show role status`, `show role pending-diff`, `show radius distribution status` (merge error line), `show port-security database vsan`, `show port-security pending-diff vsan`, `show port-security violations`, `show fabric-binding status`, `show fabric-binding database vsan`, `show fabric-binding violations`. WWNs, VSANs, dates and counts are invented. The "Any" domain value appears only in the configuration-database view on the Cisco page, so the questions use `show fabric-binding database vsan 10` and state in the stem that the active database is identical. `show port-security status` for an active VSAN was not seen; that state is described in prose. Two exhibits combine two outputs, each in its own seen layout (`dccor-5c-rbac-role-pending-commit`, `dccor-5c-fb-ps-both-checked`).

## Doubts and Cisco contradictions (no correct answer depends on the contested side)

1. **MDS rule order**: the RBAC chapter says rule 1 is applied before rule 2, and the Nexus guide says rules are applied in descending order (C-dccor-7 doubt 10). No answer depends on rule order. In `dccor-5c-rbac-snmp-exec-set`, the stem states that the CLI change to NTP is refused.
2. **Fabric binding domain ID in Fibre Channel VSANs**: the configuration guide and the first usage paragraph of the command reference say the domain ID is optional in FC VSANs. The guide's FC VSAN procedure adds an sWWN "for all domains", and its output shows "Any". However, the same command reference entry also says "The persistent domain ID must be specified along with the sWWN", which reads as FICON wording. Five questions rely on the optional domain ID in FC VSANs: `fb-any-domain`, `fb-config-not-active`, `fb-activation-refused`, `fb-ps-both-checked` and `multi-fb-ficon` (as a distractor). Check this on review.
3. **AAA fallback wording**: the AAA chapter says in general that "if all the options fail, local is tried". The fallback section documents `no aaa authentication login default|console fallback error local`, with "WARNING!!! Disabling fallback can lock your switch", and says the switch is locked when fallback is disabled for both. `dccor-5c-aaa-fallback-console` follows the fallback section, and no option relies on the general sentence.
4. **`pwwn <wwn>` without a logging-in point**: the guide says the device can log in "through any port in the fabric", and the command reference says "any port on the local switch". Not used.
5. **`fabric-binding database copy`**: the guide says it is refused when the active database is empty, and the command reference says when the configured database is empty. The question only asks which command copies; the empty case is not used.
6. **Defaults table** of the RBAC chapter gives authentication port "1821" (1812 in the AAA chapter). No port value is used.
7. **`show fabric-binding violations`**: the reason "Database mismatch" is not explained, and the bracketed domain value is not defined. `fb-domain-mismatch` relies only on the Reason text "Domain mismatch", which the guide explains.
8. **Port security activation rejection**: the first rejection case is worded oddly ("missing or conflicting entries exist in the configuration database but not in the active database"). `ps-reactivate-rejected` rests on the clearer auto-learning case, which the guide and the command reference both document.
9. **TE port result**: `ps-te-port-vsans` states that the check passes in VSAN 10 and fails in VSAN 20. This comes from the per-VSAN TE port check and the authorization table (unconfigured device, unconfigured port, learning off: denied). What happens on the trunk afterwards is not described, so the question does not use it.
10. **Deleted role → network-operator** (`rbac-role-deleted`) and **network-operator for remote users without a role** are stated only in the AAA chapter (Authorization and VSA sections).
11. **Overlap with Q-dccor-5a (5.1.1, written in parallel)**: fallback to local, the default user role and TACACS+ versus RADIUS role retrieval may also appear there in their Nexus form. The 5c questions test the MDS-specific decisions: console-only fallback, the error-enable message, role deletion, the AV-pair delimiter and the second TACACS+ request. FIX-dccor should check that no two questions test the same decision with the same answer.
12. The licensing of the VSAN policy (ENTERPRISE_PKG in the RBAC chapter) is not used. `fb-license` uses the fabric binding licensing text: the Advantage or Premier tier for open systems VSANs, and no license for FICON VSANs from 9.4(1a).
