# C-dcit-8: course chapters 54, 55, 56 (2026-12-23)

English only. Check: `npx tsx factory/check-cert.ts dcit 54-first-hop-security-macsec 55-compute-security 56-storage-security-fabric-binding` → 0 problem for these chapters.

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| 54-first-hop-security-macsec | 5.3.3, 5.3.4 | 2,157 |
| 55-compute-security | 5.5.1, 5.5.2 | 2,159 |
| 56-storage-security-fabric-binding | 5.3.1, 5.6.1, 5.6.2, 5.6.3 | 2,048 |

## Rule not respected

Two www.cisco.com pages (DHCP chapter, second part, and port security chapter) were fetched in the same message. Seen at once; every later www.cisco.com fetch was alone in its message. No effect on the facts. No git command, no sub-agent, no refused page, no instruction addressed to an AI seen.

## Sources read today

WebFetch returns extracts, not the full page: check the wording before quoting.

- `N9K-SEC` (Nexus 9000 security guide 10.6(x)): m-configuring-dai.html, m-configuring-dhcp.html, m-configuring-port-security.html, m-configuring-macsec.html (to the end this time).
- Nexus 9000 interfaces guide 9.3(x), basic interface parameters: `errdisable recovery cause psecure-violation`, 300 seconds, off by default. The 10.6(x) edition was not opened.
- UCS Manager 6.0: administration guide, m-role-based-access-configuration.html and m-remote-authentication.html; storage guide, `Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-sed-security-policies.html` (A-dcit had only the 4.3 edition).
- UCSM LDAP troubleshooting guide (note 200092, 2024-06-20); UCS Manager 4.0 CLI guide, chapter 0110 (key rings; no 6.0 edition looked for beyond one search).
- Intersight: note 222719 (organizations and resource groups); help pages resources/RBAC, resources/server_policies (Drive Security), resources/Secure_Self_Encrypting_Drives, opened with Playwright (the last one read in full, the others in part).
- Note 216517 (KMIP on standalone rack servers, 2020, CIMC 4.1(1h)): source of the `scope kmip` output.
- `MDS-SEC` 9.x: configuring_users_and_common_roles.html, configuring_security_features_on_external_aaa_server.html, configuring_port_security.html, configuring_fabric_binding.html. `MDS-IF` configuring_interfaces.html, first 100,000 characters.
- Taken from DCCOR chapters 53 and 54, not reread: `ip source binding` syntax, the pending/fallback pair of sessions, port security merge conditions.

## Doubts (no question should depend on these)

1. **DAI log message**: the guide prints `%SW_DAI-4-DHCP_SNOOPING_DENY` in its examples and also says that NX-OS generates no system message for logged DAI packets. Chapter 54 says so and relies on the counters.
2. **Port security `protect`**: the guide names the action without describing it. Not taught. Which of the two interfaces is err-disabled after a MAC move is not explicit in the extract.
3. **MACsec, wrong CAK with the same CKN**: the guide says that a "key/key name (CKN) mismatch" makes the session fail, and prints `Peer CAK : Match`. It shows no output for the opposite value. No symptom is described for a confidentiality offset mismatch. The `Session Status` text of a pending session in the detailed output is not printed either.
4. **MACsec detail command**: the guide uses both `detail` and `details`. The chapter uses the form of the printed example, `details`.
5. **UCS Manager, all remote servers unreachable**: the 6.0 guide says that it falls back to local authentication; note 200092 describes a lockout with a recovery from the console. The chapter gives only the recovery.
6. **UCS Manager remote user name**: 27 characters for domain and user name (6.0 guide), 32 with the `ucs-` prefix (note 200092). No number in the chapter.
7. **KMIP client certificate policy in UCS Manager**: the 6.0 page says KMIP server serial number in one place, server serial number in another. Left out.
8. **UCS Manager with an unreachable KMIP server**: the page doesn't describe the behaviour, nor when the secondary server is used. Left out.
9. **IMM state after an unlock**: the flag list says `Foreign`, the unlock procedure says `Foreign Secured`. The chapter uses the second, after an unlock. The page says that data "might be permanently lost" without the manual key; the UCS Manager page says "the data is lost".
10. **Remote key change between methods in IMM**: some storage controllers refuse it while security is enabled, without a list. Left out.
11. **Fabric binding, reason `Database mismatch`**: printed in the guide without an explanation. Left out.
12. **Fabric binding domain ID in Fibre Channel VSANs**: optional in the configuration guide, required according to the command reference (DCCOR chapter 54). The chapter says "optional" and always lists it in the example.
13. **MDS interface text after a denied login or a fabric binding isolation**: no page read prints it (the interface reason codes read have no such entry). The cases describe it in prose; a question must do the same.
14. **`show role pending`**: the only page output that prints `Permitted vsans`; the layout of `show role` for a restricted role isn't printed. The case uses the first.

## For the question writers

- `DHCP Drops` = ARP packets without a binding is read from the guide's example (a request absent from the bindings increments this counter), not from a definition.
- State UCS Manager or IMM in every question of 5.5.
- In an ISL question, give the violation line: it is the only documented evidence that separates fabric binding from port security.
- Invented values: addresses, WWNs, dates, counters, group names. Counters add up (18 + 6 = 24 permits; 42 drops).

## Room left

About 40 words in 54 and 55, 150 in 56.
