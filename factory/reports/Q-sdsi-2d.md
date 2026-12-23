# Q-sdsi-2d — QUESTIONS, SDSI (300-745 v1.0), domain `applications`

40 questions, prefix `sdsi-2d-`: 2.3.1 = 23, 2.3.2 = 17. Types: single 29, multi 7, dragdrop 3, ordering 1. Difficulty: 10 / 20 / 10. 16 questions have an exhibit. Correct answer longest in 5 of 29 singles; positions a 7, b 7, c 7, d 8.
Check: `CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-2d-` = 0 problems.

## Sources (2026-12-22)

- Downloaded with `curl` and searched for the point, not read in full: NIST AI 100-1, AI 100-2e2025, IR 8547, CSWP 39-upd1, the CSRC post-quantum FAQ, RFC 8784, 9370, 10024, OWASP LLM01 to LLM08 and LLM10 (2025).
- `www.cisco.com`, WebFetch, one per message, extracts only (the two Secure Access pages were cut at 100,000 characters): AI Defense data sheet, "Add an AI Guardrails Rule to the Data Loss Prevention Policy", "App Discovery Report".
- No instruction addressed to an AI was seen in the parts read.

## Doubts

1. `sdsi-2d-rmf-functions-match`: the inventory (GOVERN 1.6) and deactivation (MANAGE 2.4) follow AI RMF 1.0. The generative AI profile (AI 600-1) also has a GOVERN action on deactivation; the target names treatment of high-priority risks too, so that Manage stays the only answer.
2. `sdsi-2d-guardrail-hospital-placement`, `sdsi-2d-guardrail-direct-path`: what each placement can see is a design reading; the deciding facts (only path, copy, call by the application) are in the stem, exhibit or options. No product behavior is claimed.
3. `sdsi-2d-invoice-bank-details`, `sdsi-2d-agent-purchase-approval`: application of OWASP LLM06 (authorization in the downstream system, user's context) to invented systems.
4. `sdsi-2d-gateway-both-ends`: CSWP 39 describes the gateway but not its placement on both sides; that follows from the path in the exhibit.
5. `sdsi-2d-ike-larger-messages`: RFC 9370 is the base (additional exchanges are encrypted and can use IKE fragmentation, IKE_SA_INIT can't). That the firewall drops IP fragments is given in the stem.
6. `sdsi-2d-tls-two-sessions`: the load balancer's second session is given in the stem.

Priority for the review: `invoice-bank-details`, `guardrail-hospital-placement`, `mosca-shorten-migration`, `ike-larger-messages`.

## Chapter to complete / correct

- `28-quantum-computing`, source only: the C-sdsi-5 report cites https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.39.pdf, which NIST withdrew on 2026-06-29 and replaced with https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.39-upd1.pdf. Appendix C of the new version lists one changed paragraph (section 2.3), which the chapter doesn't use. Use the new address in `course.yaml`.
- `28-quantum-computing`, sentence "NIST describes a repeated cycle in its guide on crypto agility. For a design, keep five steps": CSWP 39-upd1, section 5, also lists, between the inventory and the ranking, the identification of gaps in the management tools. `sdsi-2d-agility-plan-order` asks for it: add it to step 2.
- `28-quantum-computing`, section "Options to protect traffic", row on RFC 8784: add that the key must be random, with at least 256 bits of entropy, and not made from a password (https://www.rfc-editor.org/rfc/rfc8784.txt, section 6).
- `27-generative-ai-machine-learning`, section "Threats along the life of a model": add that hidden behavior in a model can persist after fine-tuning (NIST AI 100-2e2025, section 3.2.2), and that a public benchmark alone doesn't prove a model safe (OWASP LLM03).
- `27-generative-ai-machine-learning`, section "Governance": add contingency processes for failures of third-party AI systems (AI RMF 1.0, GOVERN 6.2).
- `27-generative-ai-machine-learning`, section "Prompt injection": add separate agents when tasks need different levels of access (https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/).
