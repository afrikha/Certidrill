# C-sdsi-7 — report (2026-12-22)

Chapters `35-rmf-safe`, `36-compliance-documents`, `41-ai-network-security`, `42-api-iac-container-scanning`, English only, each at most 2,200 words.

## Pages read
- 35: SP 800-37 Rev. 2 (PDF: sections 2.2 and 2.5, tasks P-5, P-11, C-2, S-1, S-2, I-2, A-1, A-5, A-6, R-3, R-4, M-1, M-6; Appendix F searched only); SAFE overview guide (WebFetch, extracts).
- 36: NIS2 page and FAQ of the Commission, EIOPA (DORA), PCI SSC standards page and scoping guidance, AICPA SOC suite page, ISA 62443 series page, SP 800-66 Rev. 2 (HIPAA), SP 800-171 Rev. 3, fedramp.gov, Microsoft Learn compliance pages (GDPR, SOC 2, ISO/IEC 27001, FedRAMP).
- 41: SP 800-94, AI 100-2 E2025, AI 100-1, and four Cisco pages (Encrypted Visibility Engine, Secure Network Analytics data sheet, AI Endpoint Analytics, AI Assistant), by WebFetch, extracts only.
- 42: SP 800-190, SP 800-204D, RFC 9110, OWASP API9:2023, OWASP REST cheat sheet, GitLab (container, IaC, API, continuous scanning), Terraform (policy, drift, sensitive data), Trivy, Tetragon, Kubernetes admission controllers.

## Doubts
- **RMF order.** NIST allows a nonsequential order after Prepare. An `ordering` item must say "first use of the RMF for this system" or "in the order in which SP 800-37 lists them".
- **RMF and SAFE side by side** (table of chapter 35): our reading, said in the chapter. No question on it. No question on the number of places in the network either.
- **SAFE capability groups**: the definitions of the three groups were read in the guide (extracts); the examples firewall, IPS, flow analytics, identity and posture come from the SCOR chapter 15 of this repository, not reread on the page. Do not ask in which group a rare capability falls.
- **"A mature monitoring program" / reauthorization**: a significant change *can* lead to reauthorization; it is not automatic in the text.
- **HIPAA**: scope from SP 800-66 Rev. 2, because `www.hhs.gov` refuses access. **CMMC**: no page readable (`dodcio.defense.gov` 403); one row, scope only, no question whose answer rests on its details. **GDPR**: `eur-lex.europa.eu` still empty; scope and roles from Microsoft Learn; "data about their behavior" (monitoring) comes from general knowledge of the regulation, Microsoft writes "collect and analyze data for EU residents".
- **NIS2 and DORA**: the Commission's FAQ says that DORA applies to the financial entities named in NIS2 for risk management and reporting. A stem on an EU bank should mention ICT resilience or ICT suppliers to point to DORA. NIS2 is a directive with national laws: always give the sector, the size (medium or large) and the EU.
- **PCI DSS scoping guidance** dates from May 2017 and quotes version 3.2. The principles used (flat network, connected systems, segmentation not required) were not reread in version 4.0.1.
- **SOC 2 Type 1**: definition from Microsoft Learn's description of a Type 2 report and from known AICPA usage.
- **IEC 62443 and "controllers developed securely"**: part 4-1 (secure development lifecycle), title and summary on the ISA page only. Ask for the series, not the part.
- **Regulatory or industry**: the grouping is ours. No question on the group of FedRAMP or CMMC.
- **API tooling**: the topic does not define it. The chapter gives two readings (drive controls by API; inventory and test APIs) and says so. A stem must make clear which one is meant.
- **Container scan and application libraries**: depends on the tool and its settings (GitLab disables language packages by default, Trivy supports them). No question that opposes container scan and dependency scan on a library without saying what the scan covers.
- **Cisco AI functions**: AI Endpoint Analytics was read for release 2.3.7 of Catalyst Center, not the newest; the "rule disabled until enabled" behavior of the AI Assistant was read in the cloud-delivered guide. Use them as examples, not as deciding facts.
- **Detector figures** (chapter 41) are invented and coherent: 19 real alerts and 1,000 false ones, 1.9 %.
- Levels "suggest, act after approval, act alone" are a teaching simplification; NIST only says "from fully autonomous to fully manual".

## Access notes
- Each `www.cisco.com` WebFetch was alone in its message, never `curl`. Two web searches limited to cisco.com ran together in one message (search results only, no page fetch).
- Refused: `www.hhs.gov`, `dodcio.defense.gov` (403); not worked around. Not found: a guessed Microsoft Learn CMMC page and an AICPA SOC 3 page.
- Microsoft Learn pages carry a pointer to an index for language models (`llms.txt`): not used. No other text addressed to an AI was noticed in the parts read.

## Check
`npx tsx factory/check-cert.ts sdsi 35-rmf-safe 36-compliance-documents 41-ai-network-security 42-api-iac-container-scanning`: 0 problem.
