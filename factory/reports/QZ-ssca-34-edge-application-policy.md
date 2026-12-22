# QZ-ssca-34-edge-application-policy: end-of-chapter quiz

Quiz `content/ssca/quizzes/34-edge-application-policy.yaml`: 10 questions, 4 on 3.6.1 and 6 on 3.6.2 (6 single, 2 multi, 1 dragdrop, 1 ordering). `npx tsx factory/check-quiz.ts ssca 34-edge-application-policy`: 0 problems, 0 warnings. The right answer is the longest option in 2 of the 6 single questions; positions a, b, c and d are all used.

`CSA` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`

## Sources (read 2026-12-22)

- WebFetch, one per message (extracts, not raw pages): `CSA`access-policies-intro/manage-access-policy.html, private-access-rules-intro/add_a_private_access_rule.html; Catalyst SD-WAN 26.x enterprise firewall (app-aware-firewall.html); Management Center 10.x access control rules; Secure Firewall SD-WAN deployment guide; Secure Workload 4.0 policy lifecycle page.
- curl with its own User-Agent: Meraki processing order of the Layer 3 and 7 rules, site-to-site firewall behavior, MX firewall settings, design best practices for Secure Access.

## Not repeated from the mock exam

The 26 `ssca-3b-` questions of 3.6.1 and the 22 `ssca-3c-` questions of 3.6.2 were read first. Closest pairs: question 10 and `ssca-3c-ftd-pbr-entry-order` (there, the application must leave directly; here, it must come back to the cloud policy or be blocked locally), question 6 and `ssca-3b-flows-seen-by-sse`, question 7 and `ssca-3c-mx-kiosk-allow-list`.

## Doubts

- Question 3 joins two documented facts: the first matching rule handles the traffic, and an Allow rule blocks what fails its security controls. No page read says in one sentence that the next rule isn't tried.
- Question 7: the hostname rule on a server behind AutoVPN follows the sentence "Layer 7 firewall rules ... will still apply locally to client traffic destined across both AutoVPN and IPsec VPN peers". The session uses HTTP, so that the hostname is visible.
- Question 8: the rules are written in short form. The order between the list and Photogram depends on the sentence of the stem that puts one domain in both.
- Decryption and rule order (the point named "FIRST" in the notes on Q-ssca-3b): no question of this quiz depends on it. The chapter text read on 2026-12-22 already says the same thing as the Cisco page: the dependent rule on top, a broader rule with decryption below it.

## Chapter to complete / correct

- Chapter 34, section "Catalyst SD-WAN", "a Drop between the self zone and VPN 0 can cut its control connections": add that the default action of a self zone policy has the same effect, and that BFD and the IPsec overlay are concerned too (question 9). Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/app-aware-firewall.html
- Chapter 34, section "Secure Firewall Threat Defense", "**Monitor** rules log without ending the evaluation": add that the logging is forced whatever rule decides, and that the default action doesn't handle a connection that a later rule matches (question 4). Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/access-rules.html
