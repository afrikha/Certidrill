# Report Q-encc-5a

40 questions in `content/encc/questions/operation/encc-5a-*.yaml`: 5.1.1 = 11, 5.1.2 = 10, 5.1.3 = 9, 5.1.4 = 10. Types: single 29, multi 7, dragdrop 3, ordering 1. Difficulty: 10 easy, 20 medium, 10 hard.
`CERT=encc npx tsx factory/validate.ts --prefix encc-5a-`: 40 files, 0 problem(s). Correct answer is the longest option in 7 of 29 `single`; positions a7 b7 c8 d7.

## Sources
- AWS Site-to-Site VPN user guide, Azure VPN Gateway pages on Microsoft Learn, Cloud VPN pages on docs.cloud.google.com, Secure Access pages on securitydocs.cisco.com (read with curl), RFC 7296.
- www.cisco.com, one WebFetch per message: 222485 (Secure Access, BGP and ECMP), 115934 (IKEv2 debugs), 217418, 5409, 223291, the 17.x IKEv2 and VTI guides, IKEv2 fragmentation and IKE responder-only (15M&T).

## Doubts
- `encc-5a-azure-nat-responder-only`: the page found for `responder-only` is the 15M&T guide, written with IKEv1 terms (main, aggressive and quick modes). No 17.x page read describes the command with IKEv2. The stem therefore states that the router sends no IKE message.
- `encc-5a-gcp-missing-pfs`: Google documents the log string as a DH group mismatch and PFS as required in phase 2. That the failure shows at the rekey is stated in the stem.
- `encc-5a-sse-pfs-rekey`: Cisco's sentence is "set the child rekey timer lower than the head end and/or allow both PFS and non-PFS". The question uses the first half, because the company policy requires PFS. The lifetime of 2,700 seconds is only an example.
- `encc-5a-aws-one-sa-pair`: AWS says "one unique SA pair per tunnel" and "consolidate your rules and then filter". The symptom (flows that replace each other) is given in the stem.
- `encc-5a-sse-duplicate-identity`: the effect of two identical local identities comes from note 222485. The tunnel IDs in the exhibits use `example.com`, not the real Secure Access domain.
- Log and output excerpts are shortened; the strings are those of the vendor pages.

## Not used
Points listed as unsettled: AWS DPD default, AWS MTU without the value in the exhibit, default DH groups of IOS XE, time at which an Azure PFS mismatch appears, `IN-NEG` and `UP-IDLE` as the deciding fact, multihop toward Secure Access.

## Access
- No site refused access. Not found (404): Azure `vpn-gateway-howto-bgp-ps`, Google `viewing-logs` and `viewing-metrics`, Secure Access 120420, 120436, 120437, and a guessed address for Cisco note 221221. A search didn't return note 221221, so nothing relies on it.
- Microsoft Learn pages contain a pointer to a documentation index for AI tools (`llms.txt`). It was ignored.

## Chapter to complete / correct
- Chapter 52 (`52-diagnose-ipsec-azure-google-cloud.en.md`), "A PFS disagreement therefore appears only at the **rekey**." The Azure FAQ gives another result for a policy that doesn't match (the connection can't be established). State the difference or limit the sentence to the IKEv2 mechanism. Source: https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq
- Chapter 52, table rows "Authorization error | The handshake failed | Shared secret" and "Negotiation failure | The configuration was rejected | Ciphers". Google gives only "Handshake failed" and "The tunnel configuration was rejected", which it links to a denylist. The third column is an interpretation. Source: https://docs.cloud.google.com/network-connectivity/docs/vpn/support/troubleshooting
- Chapter 53 (`53-diagnose-secure-internet-gateway.en.md`): check that it gives Cisco's rekey condition in full (child rekey timer lower than that of Secure Access, or both PFS and non-PFS allowed). Source: https://securitydocs.cisco.com/docs/csa/olh/120435.dita
