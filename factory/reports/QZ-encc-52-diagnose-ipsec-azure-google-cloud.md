# QZ-encc-52-diagnose-ipsec-azure-google-cloud

10 questions, `content/encc/quizzes/52-diagnose-ipsec-azure-google-cloud.yaml`. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Objectives: 5.1.2 = 5 (01, 03, 05, 07, 09), 5.1.3 = 5 (02, 04, 06, 08, 10). The right answer is the longest option in 1 of 7 singles. `check-quiz`: 0 problem, 0 warning.

## Sources

Microsoft Learn, docs.cloud.google.com and RFC 7296 read with curl on 2026-12-22. On www.cisco.com, one WebFetch: note 13730 (source address of a ping). One slip against the access rule: it was sent in the same message as a local Bash call.

## Doubts

- 52-07: Microsoft describes the patterns as probable causes. The stem therefore asks on whose side the cause is "more likely".
- 52-08: the exact format of the ping output is the usual IOS layout; Google states only that a ping from the gateway needs the appropriate source interface.
- 52-09: Microsoft gives the order TunnelDiagnosticLog, then IKEDiagnosticLog, and the comparison with GatewayDiagnosticLog without a rank. The stem imposes the order of the steps.
- 52-10: the moment of the failure (renewal of the IPsec SA) is given in the stem, and so is the PFS group expected by the tunnel. No question asks when an Azure PFS mismatch shows.
- Microsoft Learn pages contain a pointer to a documentation index for AI tools (`llms.txt`): ignored.

## Chapter to complete / correct

- Chapter 52, "A PFS disagreement therefore appears only at the **rekey**.": the Azure FAQ says that the connection can't establish if the PFS group doesn't match. Limit the sentence to the IKEv2 mechanism (same remark in Q-encc-5a.md). https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq
- Chapter 52, table of Google Cloud statuses: "Authorization error" and "Negotiation failure" are on the troubleshooting page, not on the linked status page, and Google gives only "Handshake failed" and "The tunnel configuration was rejected; can be due to being added to a denylist". The column "Where to act" is an interpretation. https://docs.cloud.google.com/network-connectivity/docs/vpn/support/troubleshooting
- Chapter 52, section "Tunnel up, application down": add that a ping from the router uses the tunnel address as its source, so it can fail when users succeed (used in 52-08, taught only in chapter 54). https://docs.cloud.google.com/network-connectivity/docs/vpn/support/troubleshooting
