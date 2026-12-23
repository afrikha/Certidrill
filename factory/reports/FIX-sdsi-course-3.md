# FIX-sdsi-course-3: SDSI course, chapters 21 to 28, and their quizzes (2026-12-23)

8 files changed: the 8 chapters. No quiz and no bank question changed. `check-cert`: 0 problems. `check-quiz`: 0 problems, 0 warnings. `content:validate -- --cert sdsi`: 0 problems; its only warning concerns the reference of `sdsi-3b-admin-reads-mail`, outside this scope. Everything stays `status: draft`.

## Changed files

- `chapters/21-application-flow-data.en.md`: traffic between two pods on one network interface isn't logged, https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html ; data hidden in DNS names through the internal resolver, https://attack.mitre.org/mitigations/M1037/ ; saturated internet link, filtering upstream (table and key point), https://attack.mitre.org/techniques/T1498/ ; cloud WAF shared with other customers, client certificate, https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-mtls-authentication.html ; remove what nobody uses, https://cheatsheetseries.owasp.org/cheatsheets/Attack_Surface_Analysis_Cheat_Sheet.html
- `chapters/22-tls-offloading-decryption.en.md`: QUIC corrected, it depends on the product: Secure Firewall 7.7 can decrypt it (experimental, disabled by default), https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/770/management-center-device-config-77/encrypted-traffic-overview.html ; return of HTTP clients to TLS over TCP, https://www.rfc-editor.org/rfc/rfc9308.txt (section 2, not linked) ; original protocol and X-Forwarded-Proto, https://docs.aws.amazon.com/elasticloadbalancing/latest/application/x-forwarded-headers.html ; fields to mask in logs, https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
- `chapters/23-dlp-endpoint.en.md`: upload and paste are two actions, https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about ; **"fingerprint" corrected**, it covered two methods: exact data match, https://learn.microsoft.com/en-us/purview/sit-learn-about-exact-data-match-based-sits , and document fingerprint, https://learn.microsoft.com/en-us/purview/sit-document-fingerprinting (the worked example now uses exact match) ; block with override, https://learn.microsoft.com/en-us/purview/dlp-learn-about-dlp ; data owner first, https://learn.microsoft.com/en-us/purview/dlp-overview-plan-for-dlp (not linked) ; connected applications, https://attack.mitre.org/techniques/T1528/ ; application control, https://csrc.nist.gov/pubs/sp/800/167/final ; fictitious test data, https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final (SA-3(2), PM-25)
- `chapters/24-cloud-native-microservices.en.md`: one identity for each service (SM-DR18), separate intermediate certificates (SM-DR12), outside resources refused by default and declared in the mesh (SM-DR8), https://csrc.nist.gov/pubs/sp/800/204/a/final ; one control plane for each cluster, https://csrc.nist.gov/pubs/sp/800/207/a/final (section 2) ; a gateway can also control east-west calls (two tables), https://csrc.nist.gov/pubs/sp/800/204/final (table 2)
- `chapters/25-container-segmentation.en.md`: a toleration without node selection, https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/ ; right to create pods, labels of a namespace, https://kubernetes.io/docs/concepts/security/rbac-good-practices/ ; egress gateway, https://docs.cilium.io/en/stable/network/egress-gateway/egress-gateway/ ; deny rules and rules for the whole cluster, https://docs.cilium.io/en/stable/security/policy/deny/ ; examples for Baseline, root refused by Restricted only, https://kubernetes.io/docs/concepts/security/pod-security-standards/
- `chapters/26-serverless.en.md`: account in the permission of a bucket, https://docs.aws.amazon.com/lambda/latest/dg/permissions-function-services.html ; public subnet without internet access, https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html ; public access beside a private endpoint, https://learn.microsoft.com/en-us/azure/app-service/overview-private-endpoint ; maximum concurrency at the event source of a queue, https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html ; the right to call a function counts as a right on the data that it returns, https://docs.aws.amazon.com/lambda/latest/dg/access-control-resource-based.html (permission only, see below)
- `chapters/27-generative-ai-machine-learning.en.md`: hidden behavior persists after fine-tuning, https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf (3.2.2) ; limits of a public benchmark, https://genai.owasp.org/llmrisk/llm032025-supply-chain/ ; contingency for third-party AI, https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf (GOVERN 6.2) ; separate agents, no password in the system prompt, https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/
- `chapters/28-quantum-computing.en.md`: current version of the crypto agility guide linked, gaps in the management tools added to step 2, https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.39-upd1.pdf (section 5) ; 256 bits of entropy, never from a password, and the two phases of the upgrade, https://www.rfc-editor.org/rfc/rfc8784.txt (sections 4 and 6)

## Quizzes reread without a change

21 to 28 (80 questions): the deciding facts named in the doubts of the QZ reports are in the stems or exhibits. The titles of the HTML reference pages were compared with the pages: no difference. The titles of the PDF and RFC text references were not compared.

## Not confirmed / left as is

- The right to call a function as a right on its data is reasoning: the AWS page documents the permission only.
- QUIC: the Cisco page was read through WebFetch, which returns extracts. It calls the function experimental (7.6.0 for the firewall, 7.7.0 for the management center); later releases were not checked. Encrypted Client Hello on Secure Firewall: not found on that page, still not stated.
- "If the service allows it" (chapter 21): CloudFront documents the client certificate toward the server; other WAF services were not checked.
- Points without a source in the C-sdsi-4 and C-sdsi-5 reports (pinned applications, behavior of a stopped mesh control plane, place of guardrails, worked examples): unchanged.
- `course.yaml` has `references: []` for these chapters. Not edited (out of scope); use CSWP 39-upd1, not the withdrawn version.
- SCOR chapter 13, "Signatures can migrate later than key exchange": other certification, not modified; already noted for SPECS-12.
- Length by `wc -w`: about 2,310, 2,170, 2,300, 2,140, 2,290, 2,280, 2,210, 2,100. Without table bars and addresses, all are below 2,130.

## Priority for the human review

1. Chapter 22: QUIC paragraph (experimental function, tied to a release).
2. Chapter 21: DNS path, and client certificate for a shared cloud WAF.
3. Chapter 26: the "third rule", and the concurrency limit of a queue.
4. Chapter 25: the two settings that reserve nodes.

## Method

One `www.cisco.com` fetch, alone in its message; never `curl` on that site. The other pages were downloaded to the scratch folder and searched for the point, not read in full. No access refused, no git command. Some AWS and Microsoft pages point to versions for AI tools: ignored.
