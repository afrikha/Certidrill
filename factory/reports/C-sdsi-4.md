# C-sdsi-4 — COURSE, SDSI (300-745 v1.0), English only

Files: `content/sdsi/course/chapters/21-application-flow-data.en.md` (2.1.1), `22-tls-offloading-decryption.en.md` (2.1.2), `23-dlp-endpoint.en.md` (2.1.3), `24-cloud-native-microservices.en.md` (2.2.1). 2141, 2106, 2117 and 2045 words (`wc -w`). `check-cert`: 0 problem in these chapters.

## Sources (read 2026-12-22)

`course.yaml` was not edited: the references are for the orchestrator to copy. NIST texts were read in the PDF on `nvlpubs.nist.gov`; long documents were searched by keyword, not read in full. `www.cisco.com` pages were read with WebFetch, which returns extracts.

**21**
- https://csrc.nist.gov/pubs/sp/800/41/r1/final (2.1.3, 2.1.9, 2.2.1, 2.3, 3.3) ; https://csrc.nist.gov/pubs/sp/800/94/final (6.1, flow data; passive and inline sensors) ; https://csrc.nist.gov/pubs/sp/800/207/a/final (4.6.2, observe and lock down)
- https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html ; https://docs.aws.amazon.com/waf/latest/developerguide/waf-oversize-request-components.html ; https://www.rfc-editor.org/rfc/rfc7011 (sampling) ; https://www.rfc-editor.org/rfc/rfc5103 (one or two records per communication)
- https://www.cisco.com/c/en/us/products/collateral/security/stealthwatch/datasheet-c78-739398.html

**22**
- https://www.rfc-editor.org/rfc/rfc9846 (1.2 and 9.3) ; https://www.rfc-editor.org/rfc/rfc8404 (2.2.1, 3.2, 4.1) ; https://www.rfc-editor.org/rfc/rfc7239 (8.1) ; https://www.rfc-editor.org/rfc/rfc9849 ; https://csrc.nist.gov/pubs/sp/800/52/r2/final (appendix D)
- https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html ; `…/load-balancer-target-groups.html` ; `…/mutual-authentication.html` ; https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection-considerations.html ; https://learn.microsoft.com/en-us/azure/firewall/premium-features
- https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/traffic-decryption-intro/manage_traffic_decryption.html

**23**
- https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final (MP-7, SC-7(10), AC-23) ; https://attack.mitre.org/mitigations/M1057/ ; https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html ; https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about
- `CSA` = https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/ : `CSA`data-loss-prevention-intro/manage-data-protection-policies.html ; `CSA`edlp-secure-client-intro/c_Manage_EDLP_Using_Cisco_Secure_Client__1.html
- https://www.cisco.com/site/us/en/products/security/endpoint-security/secure-endpoint/index.html (isolation, USB device rules)

**24**
- https://csrc.nist.gov/pubs/sp/800/204/final (2.7, MS-SS-1 to 5) ; https://csrc.nist.gov/pubs/sp/800/204/a/final (SM-DR8, 10, 12, 13; control plane) ; https://csrc.nist.gov/pubs/sp/800/207/a/final ; https://csrc.nist.gov/pubs/sp/800/233/final (tables 1 to 3, section 6)
- https://cheatsheetseries.owasp.org/cheatsheets/Microservices_Security_Cheat_Sheet.html ; https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Patterns_Cheat_Sheet.html ; https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/ ; https://kubernetes.io/docs/concepts/services-networking/network-policies/

## Doubts (no question may depend on them)

1. **"End-to-end encryption"** is used for passthrough and, by some vendors (Azure Application Gateway for example), for re-encryption. A stem must say who may read the data.
2. **Certificate check behind a load balancer** depends on the product: RFC 9846 requires it from a device that terminates TLS, AWS documents that its Application Load Balancer doesn't do it. Give the behavior in the stem.
3. **QUIC and Encrypted Client Hello**: the lack of decryption is documented for AWS Network Firewall only. Not checked for Secure Firewall or Secure Access.
4. **Endpoint DLP of Secure Access offline**: the page says that protection continues offline, but also that the module connects to the cloud to scan content, with a fail-open or fail-close setting. The chapter says only that the setting exists. Don't ask what happens to a file copied without a connection.
5. **Flow analytics doesn't block**: the Secure Network Analytics data sheet read describes detection and investigation and names no blocking; that it can start a response through ISE was not checked. The stem should say "alert only".
6. **WAF and oversized requests**: the behavior is configurable; the chapter says "may pass".
7. **SaaS DLP "after the event"**: Cisco writes "near-time". Don't ask for a delay.
8. **Mesh model by risk level** is NIST's advice (SP 800-233), not a product rule. A stem gives the deciding fact: blast radius of a shared proxy, or L4 only.
9. **Mutual authentication in Cilium**: the documented feature is a beta, deprecated and to be removed in the next version. The chapter doesn't present Cilium as the answer for mutual TLS; don't write a question on it.
10. **Deductions, not quoted from a page**: a pinned application refuses the certificate of an inspection device; a device in the path can't answer a client certificate request for the client; a stopped mesh control plane prevents renewal and changes (NIST says only that it must be highly available); EDR sees an ordinary upload as normal behavior; screenshots and photos escape DLP.
11. All flow tables, volumes and company cases are invented; the daily figure of line 6 in chapter 21 (75 GB in 30 days, 2.5 GB a day) was recomputed.

## Access notes

- No access refused. **Rule not respected once:** the fetch of the Secure Endpoint product page (`www.cisco.com`) was in the same message as two shell commands, which downloaded pages from other sites. Every other `www.cisco.com` fetch was alone in its message. Never `curl` on that site.
- The pages of `learn.microsoft.com` carry a pointer meant for AI tools (`llms.txt`). Ignored.
