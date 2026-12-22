# QZ-encc-53-diagnose-secure-internet-gateway

10 questions, `content/encc/quizzes/53-diagnose-secure-internet-gateway.yaml`. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Objectives: 5.1.4 = 4 (02, 03, 07, 09), 5.3.2 = 6 (01, 04, 05, 06, 08, 10). The right answer is the longest option in 0 of 7 singles. `check-quiz`: 0 problem, 0 warning.

## Sources

- securitydocs.cisco.com (120419, 120435, 120440, 161358 cited; 121340, 160646 read) downloaded with curl on 2026-12-22, HTTP 200. The text was read in the extraction made by C-encc-7 on the same day (files of the same size), because the pages keep their content in a script.
- www.cisco.com with WebFetch, one page per message: secure internet gateway guide 26.x (both parts), Secure Access integration 17.x, policy-based routing 17.x. One WebSearch limited to www.cisco.com. WebFetch returns extracts, not the full pages.

## Doubts

- 53-03 and 53-06: the link between the scope of a symptom and the access rules is a method of the chapter, not a sentence of a product page.
- 53-04: Cisco asks for a group that is associated and deployed. That a missing deployment leaves no error in the audit logs is a deduction from the workflow (nothing is requested from the provider); the stem asks for the most likely cause.
- Self-zone inspection and the group that stays in Secure Access after a deletion are already in quiz 42 (07 and 09): not used again here.
- 53-08: the order (tunnel, probe, route, rule) is imposed by the stem.
- 53-09: Cisco recommends "Perfect Forward Secrecy: Set to NONE" for the SD-WAN tunnels and says that the hub prefers non-PFS. The alternative (shorter child rekey timer) isn't among the options.
- 53-10: the table is a summary, not a screen. No `Down` line of `show endpoint-tracker` is used.

## Chapter to complete / correct

- Chapter 53, "SD-WAN Manager shows the tunnel as **Degraded**.": correct. The 26.x guide adds the reading of a failed probe, a last RTT of 4294967295 ms, which means "unreachable". Worth a line in the tracker table. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/secure-internet-gateway.html
- Chapter 53, "check that a tracker is attached to the tunnel: the tracker is what withdraws the routes of a tunnel that is still up.": add that the default tracker is attached to automatic tunnels only; for manual tunnels, it must be created and attached. Used in 53-10. Same page.
- Chapter 53, section "IOS XE: tunnel up, no internet": add that the access list of the route map must leave out the private destinations, with a deny entry before the permit entry. Used in 53-07. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-pbr.html
- Chapter 53, bullet "a firewall policy on the router inspects DNS and HTTPS from the **self zone**": Cisco gives this condition for the provisioning workflow as well, so it also belongs in the table "The automatic tunnel isn't created". https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/security/ios-xe-17/security-book-xe/m-cisco-secure-access-integration.html
- Chapter 53, "Provisioning error in **Monitor > Logs > Audit Logs** (search "sse")": the audit logs are on the integration page; the search word wasn't found in the extract that I read.
