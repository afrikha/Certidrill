# QZ-encc-15-saas-cloud-security-dedicated

10 questions, `content/encc/quizzes/15-saas-cloud-security-dedicated.yaml`. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Objectives: 1.3.2 = 5, 1.3.4 = 5. The right answer is never the longest option of a single. `check-quiz`: 0 problem, 0 warning.

## Sources

- www.cisco.com, one WebFetch alone per message: Secure Access NAT as a Service (read in full, in two parts), Network Tunnel Groups (first 100,000 characters of 149,553), Secure Access data sheet.
- With curl, no refusal: Webex Edge Connect (help.webex.com), Azure ExpressRoute for Microsoft 365 and connectivity principles (Microsoft Learn), AWS PrivateLink concepts and SaaS access.
- WebFetch answers come from a summary of the page, with quotations. The Cisco facts used here rest on these quotations.

## Doubts

- 15-03: the page asks for the three shared IPv4 ranges in an allow list. It says that Cisco can use these ranges in any region, not how an address is chosen. The mix of accepted and rejected connections is given as an observation in the stem.
- 15-06 and 15-10: the models are compared from the requirements given. No page has this comparison.
- 15-07: the order is that of the ordering section of the Webex article. The step "Webex configures its routers" comes before the service key there.
- 15-08, line 2: a reserved address or an exit with the company's own address both correct the plan. The question only asks which lines are wrong.
- 15-09: documentation prefixes stand for public ones, and the stem says so.
- Not used, still unsettled: GRE to Secure Access, IPS inspection of Microsoft 365 (note of October 2024), maximum number of tunnel pairs, traffic when all tunnels are down.

## Chapter to complete / correct

- Chapter 15, sentence "Read the scope of the second line: non-web traffic doesn't use the reserved address.": add IPv6 (shared IPv6 ranges are used), web sites loaded over QUIC, and Remote Browser Isolation, which the page also excludes. https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/manage-network-infrastructure-intro/secure_access_nat_as_a_service.html
- Chapter 15, table row "Shared pool | Yes | Weak: …": add that an allow list based on the shared pool must contain the three documented IPv4 ranges. Used in 15-03. Same URL.
- Chapter 15, table of Webex Edge Connect: add the longest accepted prefix (/29), the 500 routes to allow from Webex, and that AS-path prepending has no effect with a private ASN (link priority communities replace it). The /29 is used in 15-09, with the value in the stem. https://help.webex.com/en-us/article/13d11e/Webex-Edge-Connect
- Chapter 15, "Private peering: Webex Edge Connect": the ordering steps are not described. Used in 15-07. Same URL.
- Chapter 15, "The Microsoft 365 exception": add that the circuit needs the ExpressRoute Premium subscription. https://learn.microsoft.com/en-us/microsoft-365/networking/azure-expressroute
- Chapter 15, sentence on tenant restrictions, "therefore a proxy that decrypts": correct, but decryption has to be enabled in the security profile (already in Q-encc-1b).

## Access notes

- No refusal. `learn.microsoft.com/en-us/azure/private-link/` is not accepted by `lib/vendors.ts` for this exam: 15-02 therefore uses AWS PrivateLink.
