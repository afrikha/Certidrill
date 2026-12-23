# Q-ssca-4d — 37 questions, objectives 4.6.1 (23) and 4.6.2 (14), English only

Check: `CERT=ssca npx tsx factory/validate.ts --prefix ssca-4d-` → 37 files, 0 problem(s).

- Types: single 27, multi 6, dragdrop 3, ordering 1. Difficulty: 10 easy, 18 medium, 9 hard. Exhibits: 17.
- Correct option strictly the longest in none of the 27 `single` (two questions have four options of the same length); positions a 6, b 6, c 8, d 7. `shuffle: false` on `which-endpoint-test-succeeds` (PC-1 to PC-4).

## Sources (read 2026-12-22)

- Secure Access help, full text read with `curl` on `securitydocs.cisco.com/docs/csa/olh/<number>.dita`: 121107, 121078, 172363 (RADIUS); 121108, 121080, 121077 (regions and pools); 121081, 121129, 121126, 121089, 121137, 121138, 121141 (VPN profile); 121110, 121128, 171118, 171120 (VPN settings, IP blocking); 119375, 122104, 122350 (remote access log); 120564, 120592 (private rules, VPN connections); 119148, 119153, 119169, 169348, 169360, 119196, 119197, 119199, 169710, 119195, 119198, 170374, 119159, 121849, 121850, 121846, 121853 (Experience Insights).
- Tech notes 221887 and 221882 on `www.cisco.com`, by WebFetch, one per message (extracts, not raw text).
- `docs.thousandeyes.com`: Getting Started with ThousandEyes and Cisco Secure Access, Assigning tests to an Endpoint Agent, Endpoint Agent Dynamic Tests View, metrics page, configuration options (not used).
- No access refused. No instruction addressed to an AI that asks for an action; the ThousandEyes Markdown pages only start with a pointer to their index (`llms.txt`).

## Doubts

1. `ise-user-not-found`: the tech notes of 2024 say that the ISE user must match the UPN of Secure Access, and that this may change in a later version. The exhibit shows the name in the RADIUS request.
2. `unknown-radius-client`: the help says that RADIUS comes from the **System IP pool**; the tech notes call the same address range "Management Interface". The question uses the current name.
3. `two-tests-of-four`: the sorting rules are written on the ThousandEyes page for an agent with more than 10 tests; the Secure Access help refers to the same page for any exceeded number. The stem gives the limit of two, and says that no test has run yet (third criterion of the page).
4. `saas-wait-time`: the definition of the wait time comes from the metrics page of Cloud and Enterprise Agents. The help of Secure Access names the four phases without defining them.
5. `loss-starts-at-gateway`: the segments and thresholds are documented; "the later segments suffer from the first loss" is general network reasoning, supported in the stem by the colleagues who have no problem.
6. `wrong-position-on-map`: the help says that location services ensure the correct position, SSID and BSSID. It does not describe each symptom without them.
7. `regional-failover-pool`: the help also advises a reserve for the loss of one data center of the surviving region (400 addresses for 200 users). The stem excludes this reserve.
8. The help says that the ThousandEyes agent is included with Secure Client, ThousandEyes says that it is not installed by default: `workshop-computers-registration` states that it is installed.
9. Sentences on default tests and account groups differ between the two sites (default group only, or all groups): no question depends on it.
10. Not tested: the "Split DNS" mode (its description on the help page is the opposite of the usual meaning; it appears only as a wrong option), the choice of addresses for pools (the help advises against RFC 1918 ranges in one sentence), reconnection after a compliant result, type of CoA.

## Compare with other batches

- 4c: `system-pool-return-route` (missing route, 4.5.1) and `unknown-radius-client` here (ISE entry) both rest on the system IP pool, with different decisions. The advertisement of the user pool by BGP is left to 4c.
- 2c: `vpn-with-duo-sso` and `same-idp-two-profiles` here: different decisions. 2b: `vpn-posture-no-rule-log` covers connect time posture, so it is only a wrong option here.
- 4a, 4b: not written yet when this batch was compared.

## Chapter to complete / correct

- Chapter 47, "The RADIUS group", sentence "By default, Secure Access tries the next server of the group after 3 failed attempts.": add the reactivation modes (Depletion: only after all the servers are inactive; Timed: after 30 seconds). https://securitydocs.cisco.com/docs/csa/olh/121078.dita
- Chapter 47, same section, sentence "Secure Access also has a RADIUS **connection test**, by server and by region.": add its prerequisites (tunnel connected, provisioned test user, group and deployed VPN profile in the region). https://securitydocs.cisco.com/docs/csa/olh/172363.dita
- Chapter 47, "Regions and address pools", sentence "With 150 users per region, plan at least 300 addresses in total for each.": add that Cisco also advises a reserve for the loss of one data center of the surviving region. https://securitydocs.cisco.com/docs/csa/olh/121108.dita
- Chapter 47, "The VPN profile", step 2: add that one identity provider used in several VPN profiles must have identical metadata, certificate and re-authentication settings. https://securitydocs.cisco.com/docs/csa/olh/121129.dita
- Chapter 47, "The VPN profile", steps 3 and 4: add Local LAN Access with the exception 0.0.0.0/32, and the setting **Allow manual host entries**. https://securitydocs.cisco.com/docs/csa/olh/121137.dita , https://securitydocs.cisco.com/docs/csa/olh/121128.dita
- Chapter 47: add automatic threat detection (temporary block, fixed threshold) and manual IP blocking (permanent). https://securitydocs.cisco.com/docs/csa/olh/171118.dita , https://securitydocs.cisco.com/docs/csa/olh/171120.dita
- Chapter 47, "Troubleshooting": add the failed reasons of the log (AUTHORIZATION-CHECK, CERT-AUTH-CHECK). https://securitydocs.cisco.com/docs/csa/olh/122350.dita
- Chapter 47, "Posture with change of authorization": add one agent configuration and one client provisioning rule per operating system, and that a cancelled check makes the computer noncompliant. https://www.cisco.com/c/en/us/support/docs/security/secure-access/221882-configure-secure-access-for-ra-vpnaas-po.html
- Chapter 48, "Choosing and configuring tests", remedy "lengthen the interval": add that the peak can stay the same, because all the agents can run their test at the same moment. https://securitydocs.cisco.com/docs/csa/olh/121853.dita
- Chapter 48, "Reading the experience score", row "**Undetermined** | None | No data: endpoint offline, agent disabled, test error": add the Npcap error on Windows. https://securitydocs.cisco.com/docs/csa/olh/169710.dita
- Chapter 48, "Which view for which question": add the order of the displayed identity (zero trust access, other device records, signed-in user) and the location services needed for position, SSID and BSSID. https://securitydocs.cisco.com/docs/csa/olh/170374.dita , https://securitydocs.cisco.com/docs/csa/olh/119196.dita
- Chapter 48, "Onboarding", row "2. Account groups": add the effect of a return to the default group (tests of the other groups disabled, still editable in ThousandEyes). https://securitydocs.cisco.com/docs/csa/olh/119153.dita
- Chapter 48, "Diagnosing with segments", row "Some configured tests do not run": add the sorting rules (priority option, then direct target, tag, all agents). https://docs.thousandeyes.com/product-documentation/global-vantage-points/endpoint-agents/tests-and-network-integrations/assign_tests_to_agents
