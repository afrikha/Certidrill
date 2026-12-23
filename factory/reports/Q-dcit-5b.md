# Q-dcit-5b — QUESTIONS, DCIT (300-615 v1.2), domain operations, English only (2026-12-23)

48 questions in `content/dcit/questions/operations/`, prefix `dcit-5b-`. `CERT=dcit npx tsx factory/validate.ts --prefix dcit-5b-`: 0 problem.

| | Count |
|---|---|
| Objectives | 5.3.2: 12; 5.3.3: 13; 5.3.4: 10; 5.4.1: 13 |
| Types | single 35, multi 8, dragdrop 3, ordering 2 |
| Difficulty | easy 12, medium 24, hard 12 |
| Questions with an exhibit | 25 |
| Correct answer = longest option (single, ties included) | 7 of 35 |
| Position of the correct answer (single) | a 9, b 8, c 9, d 9 |

## Rules not respected

1. The second fetch of the DHCP chapter (www.cisco.com) was sent with a local command (`true`) in the same message.
2. The fetch of the ACI page "Use case example of configuring an RBAC node rule" (www.cisco.com) was sent with a useless fetch of docs.ansible.com in the same message.

No effect on the facts. The other www.cisco.com fetches were alone in their message. No git command, no sub-agent, no refused page, no instruction addressed to an AI seen.

## Pages read (WebFetch, extracts and not full pages)

- NX-OS 10.6(x) Security Configuration Guide: AAA, TACACS+, user accounts and RBAC, DAI, DHCP (both parts), port security, IP Source Guard, MACsec (both parts), IP ACLs (first 100,000 characters: save and reload after TCAM carving).
- APIC 6.2(x) Security Configuration Guide: user access; access rights workflow dependencies; restricting access by domains; guidelines for security domains and node rules; use case of a node rule; AV pairs; remote users; login domains; LDAP.
- Tech note 225717, remote access problems in an ACI fabric.

Page titles in the references: form already used in the DCCOR and DCACI banks for the same pages. For the guidelines page and the tech note, the title comes from the page heading, with the usual suffix.

## Doubts, to look at in the correction pass

1. **`aaa-server-dead-alive`**: the guide asks for a server that always answers the test request, to avoid periodic DEAD and ALIVE states. That silence is the cause of the transitions is the reading of this sentence.
2. **`aaa-quiet-mode-acl`**: the guide prints the output under the name `show login` in its examples and `show system login` in its procedure. The exhibit uses the second.
3. **`macsec-no-mkpdu-received`**: the exhibit is an extract. The question asks only what the counters show. No page says how a frame with a wrong key ID is counted.
4. **`macsec-lldp-must-secure`**: the guide gives the command `no protocol lldp encrypted` and its platforms. The configuration mode isn't in the extract, so the question doesn't name it.
5. **`macsec-lifetime-utc`**: the extracts disagree on the way to enter a local time (one says "local or UTC", the other shows no `local` keyword). The question uses only the UTC default.
6. **`ps-mac-move`**: the pages don't say which of the two interfaces is err-disabled. The answer names "two ports of VLAN 100".
7. **`radius-silent-timeout`**: the silent drop comes from the tech note. The refusal sent for an unknown user is general RADIUS behavior.
8. **`switch-ssh-not-admin`**: the AV pair page also gives `shell:domains=all//admin` for read-only access to switches. The question says "role admin in the domain all", true in both cases.
9. **`ldap-map-no-match`**: the note prints no sequence for a user without a matching rule; it describes it in a sentence. The stem quotes the two lines in prose.
10. **`rbac-rule-cli-navigation`**: rests on one sentence of the 6.2(x) guide, which describes a find command by DN. No command name is given.
11. **Exhibits**: tables of settings, attributes and directory entries are built for the questions. The layouts of `show port-security`, `show macsec mka session`, the DAI statistics, the login protection and the APIC log lines come from the pages or from chapter 54, with changed values.

Avoided: HTTP code of a refused write on the APIC, AV pair with a security domain that doesn't exist, DAI log message, `protect`, output of `test aaa group`, range of the dead time, wrong octet string with the same key ID as a symptom, F0467.

## Overlaps to know

- DCCOR and DCACI already ask the default effects (DAI drops, `validate` replacement, relay with snooping, fallback session, `must-secure`, two slashes, node rule roles, restricted domains). This batch starts from evidence and takes other decisions. Closest pairs: `macsec-restore-traffic` and `dccor-5a-macsec-security-policy` (opposite answer); `aaa-cmd-authz-outage` and `dccor-5a-tacacs-cmd-authz`; `ldap-map-no-match` and `dcaci-5c-aaa-ldap-group-map`.
- `dcit-5a-` and `dcit-5c-` arrived during the work: other objectives. To compare: `aaa-test-authz-console` with `dcit-5c-mds-test-authorization` (same command family, other platform and other decision).

## Chapter to complete / correct

- `53-aaa-rbac-aci-security-domains`, section `nxos-aaa-symptoms`. Row "The server logs a request it can't read, or an unknown client". Add: a key on the `tacacs-server host` line is used instead of the global key, so a rotation of the global key misses this server. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m-configuring-tacacs.html
- Same section, row "One dead server slows each login". Add the monitoring case: the server must answer the test user with an accept or a reject, or it goes dead and alive periodically. Same source.
- Same section. Sentence: "**Test the authorization** without the user: … It uses the default method, never the console method." Confirmed by the same page.
- Same chapter, section `aaa-evidence`. Not in the chapter: quiet mode (`system login block-for`, `system login quiet-mode access-class`) and the block of one user (`aaa authentication rejected`, `clear aaa local user blocked`). A correct password is refused in both cases. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m-configuring-aaa.html
- Same chapter, section `apic-authentication`. Not in the chapter: remote logins can fail on an APIC in minority, local ones work. Source: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-62x/tacacs-radius-ldap-62x/configure-a-remote-user.html
- Same chapter, section `apic-rbac-symptoms`. Row "Must configure the ports of one leaf only". Add the limits: no spine, one security domain per node, policies only. Source: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-62x/restricting-access-using-security-domains-and-node-rules-62x/guidelines-and-limitations-for-security-domains-and-node-rules.html
- Same section, row "Two teams with the same roles can't see each other's objects". Add: the default interface policies stay visible but can't be changed. Source: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-62x/restricting-access-using-security-domains-and-node-rules-62x/use-case-example-of-configuring-an-rbac-node-rule.html
- Same section, row "Must reach **one** object in another tenant". Add: with an RBAC rule, the CLI can't reach the object by walking down the tree. Also missing: the role `ops` can't create monitoring or troubleshooting policies. Source: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/security-configuration/cisco-apic-security-configuration-guide-62x/access-authentication-and-accounting-62x/access-rights-workflow-dependencies.html
- `54-first-hop-security-macsec`, section `fhs-symptoms`. Row "No client gets an address after snooping was enabled". Add two other causes: a VLAN access map that doesn't permit DHCP, and MAC address verification (on by default) when the frame and the client hardware address differ. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m-configuring-dhcp.html
- Same section, row "Hosts behind a second switch fail when DAI starts". Add: the trust of a port channel decides for its members, so a trusted port that joins an untrusted port channel becomes untrusted. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m-configuring-dai.html
- Same chapter, section `port-security`. Row "Err-disabled, count **below** the maximum … MAC move violation". The maximum of one VLAN on a trunk also causes a violation with a count below the interface maximum: add it. Row "A static address has no effect on a vPC": add that the primary also sets the maximum and the action. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m-configuring-port-security.html
- Same chapter, section `fhs-evidence`: IP Source Guard isn't in the table. `dd-fhs-traces` uses it: add one row. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m-configuring-ipsg.html
- Same chapter, section `macsec-symptoms`. Not in the chapter: with `must-secure`, LLDP is dropped while the session isn't secured, except with `no protocol lldp encrypted` (from 10.5(3)F, some platforms); and the counter `MKPDUs Rx Success` at 0. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m-configuring-macsec.html
