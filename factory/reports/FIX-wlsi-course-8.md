# FIX-wlsi-course-8 — correction pass, WLSI chapters 81, 82, 83 and their quizzes (2026-12-23)

Checks: `check-cert.ts wlsi` → 0 problem; `check-quiz.ts wlsi` → 0 problem, 0 warning; `content:validate -- --cert wlsi` → 0 problem, 0 warning. Words (`wc -w`): 81 = 2,116, 82 = 2,324, 83 = 2,205. No quiz answer changed.

`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `W/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `BP` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html`

## Changed files

- `course/chapters/81-device-access-radius-tacacs.en.md`
  - **error corrected** (entry point table, bullet, symptom table, key point): NETCONF uses the default lists unless others are named, since IOS XE 17.9.1; level 15 required. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1717/b_1717_programmability_cg/netconf-protocol.html
  - lines without a named list use `default`; `aaa authorization console`; the `no` form of `authorization config-commands`. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-authorizatn-0.html
  - VTY lines (15 by default, 50 recommended), TACACS+ timeout with one-time passwords, `send-ma` / `validate-ma` and requests without EAP. BP
  - `local group`: server asked only if the user isn't found locally. W/215552-9800-wlc-lobby-ambassador-with-radius-an.html
  - accounting per level, named list to apply. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/sec/b_1712_sec_9300_cg/configuring_accounting.html
  - `test aaa group`: PASS, FAIL, ERROR. https://www.cisco.com/c/en/us/support/docs/security-vpn/terminal-access-controller-access-control-system-tacacs-/200467-Troubleshoot-TACACS-Authentication-Issue.html
- `course/chapters/82-ap-authentication-dot1x.en.md`
  - ISE object for the authorization list (MAC-Filtering MAC or None). W/213916-catalyst-9800-wireless-controllers-ap-au.html
  - new authentication after PAC provisioning (Wave 2); three addresses of a model with two Ethernet ports. CG/m_data_dtls.html
  - LSC fallback state and its two commands; renewal 30 days before by default; `trustpoint` option on the virtual controller; restart after LSC provisioning is removed. CG/m_locally_significant_certificates.html
- `course/chapters/83-control-plane-protection.en.md`
  - **error corrected** (text and key point): the VTY list can be numbered or named. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/application-services/b-application-services/m-bba-vrf-aware-access-class-line.html
  - TCP 25103 removed from the inbound port table: the controller opens this connection (as in WLCOR chapter 65); the disagreement of the two pages is stated. https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/3-1-x/install_guide/3rdgen/b_cisco_catalyst_center_31x_3rdgen_install_guide/g_plan_deployment_2_x_x_3rdgen/r_communication_ports.html against https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/release-notes/rn-17-18-9800.html
  - ACL pushed to access points: since 17.18.1, two verification commands. CG/m-acl-and-traffic-filtering-on-ap.html
  - call admission control stops when the load decreases. W/221965-troubleshoot-wireless-lan-controller-cpu.html
  - default number of VTY lines. BP
- `quizzes/81-device-access-radius-tacacs.yaml`: one reference title completed.
- `quizzes/82-ap-authentication-dot1x.yaml`: question 8, the stem excludes MAB and the guest VLAN and says that a new PAC is needed (CG/m_data_dtls.html); reference titles completed.
- `quizzes/83-control-plane-protection.yaml`: question 4, the stem gives the VTY line of the second session, the explanation follows it (BP); question 9, the stem says that a connection must pass every filter that concerns it (CG/m_dns_based_acls.html, not reread); reference titles completed.

Reference titles are those of the bank questions with the same URL. No bank question changed: none is made wrong by a correction.

## Not confirmed / left as is

- UDP 16670 (asked by `QZ-wlsi-83`): the port matrix gives it between access points, not between controllers. Not added to the chapter.
- `vrf-also` on the 9800: still documented by a router note only (200718, not reread). The VRF-aware page names the keyword without describing it, and calls it "mutually exclusive" with the access-class line command, which is unclear.
- Removal of LSC provisioning: "delete" and "reboot and join at non-LSC mode" are in two different chapters of the guide.
- TACACS+ timeout: the guide says to raise it, and also that 1 second is usually recommended. The chapter gives no value.
- The RADIUS form of the lobby ambassador, a wrong TACACS+ secret, an ACL on the management SVI, NMSP transport: still not taught.
- Other quiz questions listed under "Doubts" in the QZ reports: the symptom or the rule is already in the stem, or the chapter now teaches it (default list, `config-commands`).
- `course.yaml` has `references: []` for 82 and 83 according to `C-wlsi-9`: out of scope, not checked.

## Priority for the human review

- Chapter 81, NETCONF line and bullet (named lists since 17.9.1).
- Chapter 83, sentence on TCP 25103 (two Cisco pages disagree on the direction), and the VTY lists.
- Chapter 82, paragraph "Joined, but no SSID".

## Access and rules

- **Rule slip, twice**: the reads of the accounting page and of note 221965 each went in the same message as a local shell command. Every other www.cisco.com WebFetch was alone. No `curl`.
- WebFetch returns extracts, not whole pages. No refusal, no instruction addressed to an AI, no git, no sub-agent.
