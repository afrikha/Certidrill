# FIX-ssca-bank-access, part 2 — batches 4d (4.6.1, 4.6.2) and 4e (4.6.3, 4.6.4), 2026-12-22

Scope: `content/ssca/questions/access/ssca-4d-*` (37) and `ssca-4e-*` (41). All 78 questions were read again against the pages that they cite. 10 files changed; no answer key was wrong.

Checks: `CERT=ssca npx tsx factory/validate.ts --prefix ssca-4d-` and `ssca-4e-` → 0 problem(s); `content:validate -- --cert ssca` → 0 problem(s), 0 warning(s). Correct option strictly the longest: 0 of 27 `single` in 4d, 3 of 30 in 4e.

`olh/N` = `https://securitydocs.cisco.com/docs/csa/olh/N.dita`

## Changed files

- `ssca-4d-ise-user-not-found`: settled by a rule in the stem (the request contains the user name provisioned in Secure Access, ISE searches for exactly this name). The explanation no longer says that this name is always the user principal name: with Active Directory, the property can be the UPN, the email address or the SAM account name (olh/130502). Option b replaced, because its refutation was a deduction. https://www.cisco.com/c/en/us/support/docs/security/secure-access/221887-configure-secure-access-for-ra-vpnaas-wi.html
- `ssca-4d-two-tests-of-four`: the ThousandEyes page describes the sorting for more than 10 tests; the stem now says that the same rules apply whatever the limit. https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/tests-and-network-integrations/assign_tests_to_agents
- `ssca-4d-displayed-user-name`: explanation of option c. One page says that the ThousandEyes user name replaces a missing identity, another says the agent name; the text no longer chooses. olh/170374, olh/119197
- `ssca-4d-portal-resource-vpn`: explanation of option b no longer states an undocumented relation between the ISE ACL and the access rule. Reference added for the check box "VPN connections" on the posture portal, in place of olh/120592. https://www.cisco.com/c/en/us/support/docs/security/secure-access/221882-configure-secure-access-for-ra-vpnaas-po.html
- `ssca-4e-cb-quic-firewall-rule`: the two domains are confirmed on two pages, but both also list a third one, `*.tia.sse.cisco.com` (TCP and UDP 443). It is now in the exhibit and in the options, and the explanation gives the date of the list. The HTTP/2 behavior stays in the stem. olh/118990, https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/network-requirements-intro/zero-trust-network-requirements.html
- `ssca-4e-cb-dns-steering-setup`, `ssca-4e-cb-srv-resolution-path`: page olh/118828 still says that zero trust supports applications that do not rely on DNS SRV discovery, while the DNS steering pages support SRV records. The stems now say that the version of Secure Client supports DNS steering. olh/160147, olh/119016
- `ssca-4e-cb-cached-verdict`: "a recent version" replaced by 5.1.19; the explanation gives the first version (5.1.17) and the limit to desktop systems. olh/172798
- `ssca-4e-cb-network-location`: private subnets need a minimum client version, so the stem says that the laptops support them. olh/170963
- `ssca-4e-cb-udp-measurement-app`: a VPN with a narrow access rule could also limit users to one server; the stem now excludes a connection to the network. olh/119977, olh/119976

## Close pairs

- 4c and 4d, `ssca-4c-system-pool-return-route` and `ssca-4d-unknown-radius-client`: kept. Same background fact (RADIUS comes from the system IP pool), but another symptom and another correction: answers lost for lack of a route, against a source that ISE does not know. `ssca-qz-47-07` combines both for a second region.
- 3b and 4e, `ssca-3b-most-specific-resource` and `ssca-4e-cb-mode-multi-app`: opposite results on purpose; each stem names the enforcement mode. Both are right (olh/122247, olh/122250, olh/122256).
- `ssca-3b-two-faults-private-rule` and `ssca-4d-portal-resource-vpn`: opposite connection methods (zero trust missing, VPN missing). Kept.
- `ssca-3b-dependent-application`: no counterpart in 4e. `ssca-3b-ios-auth-interval` and `ssca-4e-cb-ios-implicit-wildcard`: different iOS limits.
- `ssca-4e-bb-two-locations`: the 4c question on one name in two sites, named in Q-ssca-4e, does not exist in the bank. No conflict.
- `ssca-4a-trusted-server-hash` and `ssca-4e-cb-trusted-criteria`: web backoff of the roaming module, against trusted networks of zero trust access. Different decisions.
- Quizzes 46 to 49: the pairs named in the four reports were read. Each quiz question has another decision or combines several facts. Nearest pairs: `ssca-qz-47-10` with `ssca-4d-saml-login-ise-posture` and `ssca-4d-flows-around-ise`; `ssca-qz-48-10` with `ssca-4d-measurement-need-match`; `ssca-qz-49-04` with `ssca-4e-bb-portal-two-gaps`; `ssca-qz-49-05` with `ssca-4e-cb-connection-used-match`; `ssca-qz-49-09` with `ssca-4e-bb-rdp-session-limit`. Quiz 46 has no pair with 4d or 4e.

## Titles

All the reference titles on securitydocs.cisco.com, docs.thousandeyes.com and rfc-editor.org were compared with the pages: correct (the ThousandEyes titles leave out the site name).

## Not confirmed / left as is

- HTTP/2 when QUIC is blocked: still on no accepted page. The stem gives it.
- Tech notes 221882 and 221887 (April 2024) say "Management Interface" or "Management IP Pool" for the address range that the help calls "System IP pool". The questions use the current name; olh/121108 confirms that RADIUS comes from the system IP pool.
- `ssca-4e-cb-uztna-enforcement`: the page describes the first option in two ways (policy enforced for on-premises users only; resources accessible only on-premises). The stem speaks of enforcement only.
- `ssca-4d-loss-starts-at-gateway`: that the first loss is seen again in the next segments is network reasoning, supported by the exhibit and by the colleagues without a problem.
- The two tech notes and the requirements page were read with WebFetch (extracts, not the raw text), one per message. The other pages were read as full text with curl and its own User-Agent. No access refused. No instruction addressed to an AI, apart from the pointer to `llms.txt` on the ThousandEyes pages.

## Priority for the human review

- `ssca-4d-posture-check-cancelled`, `ssca-4d-redirect-acl-name`, `ssca-4d-mac-users-no-agent`, `ssca-4d-limited-acl-missing-line`, `ssca-4d-posture-session-sequence`: they rest only on the tech notes of April 2024; no page of the current help describes these ISE settings.
- `ssca-4d-ise-user-not-found`: the answer now follows from the stem, but the tech notes announce a change of the authentication based on the UPN.
- `ssca-4e-cb-dns-steering-setup`, `ssca-4e-cb-srv-resolution-path`: two Cisco pages disagree on SRV discovery (see above).
- `ssca-4e-cb-quic-firewall-rule`: domain names can change; read olh/118990 again before publication.

## Chapter to complete / correct

- Chapter 49, "| Client-based ZTA | **UDP 443** (QUIC) and TCP 443 |": the domains that need UDP are `*.zpc.sse.cisco.com` and `*.tia.sse.cisco.com`; `*.ztna.sse.cisco.com` needs TCP only. https://securitydocs.cisco.com/docs/csa/olh/118990.dita
- Chapter 49, "**Traffic steering** and **DNS steering**. The second sends queries for chosen domains to internal DNS servers, including the SRV records that directory services need.": add that Secure Client 5.1.16 or later is required. https://securitydocs.cisco.com/docs/csa/olh/160147.dita
- Chapter 47, "ISE must find the same user name as the one sent after the SAML sign-in.": add that, with an Active Directory integration, the authentication property of Secure Access can be the UPN, the email address or the SAM account name. https://securitydocs.cisco.com/docs/csa/olh/130502.dita
- The other additions are in `factory/reports/Q-ssca-4d.md` and `factory/reports/Q-ssca-4e.md`.
