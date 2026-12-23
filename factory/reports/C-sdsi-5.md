# C-sdsi-5 — COURSE, SDSI (300-745 v1.0), English only

| File (`content/sdsi/course/chapters/`) | Objectives | Words (`wc -w`) |
| --- | --- | --- |
| `25-container-segmentation.en.md` | 2.2.2 | 2165 |
| `26-serverless.en.md` | 2.2.3 | 2156 |
| `27-generative-ai-machine-learning.en.md` | 2.3.1 | 2143 |
| `28-quantum-computing.en.md` | 2.3.2 | 2055 |

`check-cert.ts` on the four chapters: 0 problems. `course.yaml` not edited: the references below are for the orchestrator to copy.

## Sources (2026-12-22)

Pages outside `www.cisco.com` were downloaded with `curl` and searched for the point, not all read in full. The `www.cisco.com` pages were read with WebFetch, which returns extracts: reread before quoting.

**25**
- https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf (3.3.3 to 3.4.3, 4.3.3, 4.3.4, 4.4.2, 4.5.2)
- https://kubernetes.io/docs/concepts/security/multi-tenancy/ ; https://kubernetes.io/docs/concepts/services-networking/network-policies/ ; https://kubernetes.io/docs/concepts/containers/runtime-class/ ; https://kubernetes.io/docs/concepts/security/pod-security-standards/
- https://docs.cilium.io/en/stable/overview/intro/ ; https://docs.cilium.io/en/stable/security/network/identity/ ; https://tetragon.io/docs/overview/
- https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/tetration-analytics/cisco-secure-workload-dsv3a.html

**26**
- https://docs.aws.amazon.com/lambda/latest/dg/ : `lambda-permissions.html`, `lambda-intro-execution-role.html`, `access-control-resource-based.html`, `configuration-vpc.html`, `configuration-vpc-internet.html`, `configuration-vpc-endpoints.html`, `configuration-concurrency.html`, `configuration-envvars.html`, `lambda-runtime-environment.html`, `invocation-async-error-handling.html`
- https://learn.microsoft.com/en-us/azure/azure-functions/security-concepts ; https://learn.microsoft.com/en-us/azure/azure-functions/functions-networking-options
- https://docs.cloud.google.com/run/docs/securing/security

**27**
- https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf (AI RMF 1.0, part 5) ; https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-2e2025.pdf (taxonomy, 3.4)
- https://genai.owasp.org/llmrisk/ : `llm01-prompt-injection/`, `llm022025-sensitive-information-disclosure/`, `llm032025-supply-chain/`, `llm042025-data-and-model-poisoning/`, `llm052025-improper-output-handling/`, `llm062025-excessive-agency/`, `llm072025-system-prompt-leakage/`, `llm082025-vector-and-embedding-weaknesses/`, `llm102025-unbounded-consumption/`
- https://www.cisco.com/c/en/us/products/collateral/security/ai-defense/ai-defense-ds.html

**28**
- https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf (sections 1 to 4) ; https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.39.pdf (4.6, 5)
- https://csrc.nist.gov/pubs/fips/203/final ; `204/final` ; `205/final` ; https://csrc.nist.gov/projects/post-quantum-cryptography/faqs
- https://www.rfc-editor.org/rfc/rfc8784.txt ; `rfc9370.txt` ; `rfc10024.txt` (abstract)
- https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/security-vpn/security-vpn/m-pqc-ikev2.html

## Doubts (no question should depend on them)

1. **Host network pods (25).** Kubernetes calls the behavior of network policies on these pods undefined; ignoring them is "the most common implementation", not a rule.
2. **Open connections (25).** Whether a new policy cuts them depends on the plugin. No question.
3. **Cluster-wide default (25).** True of the standard NetworkPolicy API only. Other APIs and Cilium offer cluster-wide policies: a stem must say "standard Kubernetes network policy".
4. **Secure Workload (25).** The data sheet says that it covers containers and enforces with or without agents. It doesn't mention serverless: don't offer it as an answer for functions, nor state that it can't do it.
5. **"The network connection doesn't decide who calls the function" (26).** Azure says it in words. For Lambda it is a reading of two pages (network configuration, permissions). Use Azure as the reference, or give the fact in the stem.
6. **Azure plans (26).** The Consumption plan has neither outgoing network integration nor private endpoints. The chapter doesn't go into plans; no question on them.
7. **Execution environments (26).** Lambda has variants (managed instances, durable functions) with other rules for concurrency and duration. No question on limits, durations or sharing of an environment.
8. **A web application firewall doesn't see storage or queue events (26)** and **a network firewall doesn't stop prompt injection (27)**: deductions. Put the path of the event, or the allowed request, in the stem.
9. **Prompt injection (27).** OWASP writes that it is "unclear if there are fool-proof methods of prevention". Never "impossible to prevent" as a quote, never a filter as a guarantee.
10. **Evasion (27).** NIST classes it under predictive AI. "Mostly predictive" is our wording: a stem describes the altered input.
11. **AI RMF (27).** 1.0 is the final version; a draft 2.0 exists since December 2026 (R-cisco-25). Which function a given activity belongs to is partly our reading: ask only clear cases.
12. **Signatures (28).** The deciding fact must be in the stem: life of the data, or device that can't update its verification code. IR 8547 calls the migration of signatures urgent too.
13. **Mosca's theorem (28).** Z is unknown: a question must give it as an assumption.
14. **Post-quantum support of products (28).** IOS XE 26.1 documents ML-KEM on the Cisco 8000 Series Secure Routers, IKEv2 only, not GETVPN. Nothing is known about Secure Firewall. No question on product support.
15. **Editorial, without a source:** decision tables, worked examples and their figures, the data class table, "low / unused capacity / overhead" prices, behavior of a guardrail on failure.

## Deviations

- **Rule slip:** one `www.cisco.com` WebFetch (a Secure Workload address that answered 404) was sent in the same message as a local shell command that only read repository files. The other three were alone. Never `curl` on that host.
- NIST dates (deprecated, disallowed) are left out on purpose: the task asks for no compliance date. SCOR chapters 11 and 13 give them.
- `learn.microsoft.com` carries a pointer to an index for language models (`llms.txt`), not used. No other instruction to an AI was seen in the parts read.
- No question exists yet in `content/sdsi/questions/`: nothing to compare.
- Left out for lack of space: quantum key distribution, HQC, stateful hash-based signatures, OWASP list for agentic applications, MITRE ATLAS, virtual control planes.

## Chapter to complete / correct

- SCOR `13-cryptography`, sentence "Signatures can migrate later than key exchange, because a signature only has to resist the attacker at the moment it is verified." To qualify: https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf (section 3) says that moving to post-quantum signatures "is also urgent". Not edited here (other certification).
