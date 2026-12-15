# FIX-scor-bank-concepts — report

Date: 2026-12-15. Scope: `content/scor/questions/concepts/**` (221 files, objectives 1.1.1-1.10.1, chapters 11-16). Inputs: `factory/reports/Q-scor-1*.md` and the Review / FIX notes of `factory/cisco4-pipeline.md` for objectives 1.x. All files keep id, objective, type, difficulty and `status: draft`.

Checks: `npm run -s content:validate -- --cert scor` → scor 1102 files, 0 problem(s), 0 warning(s); course 0 problem(s) (the 1 quiz problem, missing quiz 64, belongs to another task). `CERT=scor npx tsx factory/validate.ts --prefix scor-1` → 221 files, 0 problem(s).

## Changed files (18)

- `scor-1b-llm-sysprompt-mitigations.yaml` — rewritten: near-duplicate of `scor-1b-llm-sysprompt-credential` (both "move the credential out of the prompt + enforce checks outside the model"); new decision = LLM07 mitigations "Implement guardrails" (independent check outside the model) and "Enforce security controls independently" (separate agents, each with least privilege); new exhibit, distractors (repeat instruction, fine-tune again, encrypt prompt). https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/
- `scor-1b-llm-sysprompt-credential.yaml`, `scor-1b-llm-sysprompt-roles-filters.yaml` — reference title set to the page title "OWASP LLM07: 2025 System Prompt Leakage". https://genai.owasp.org/llmrisk/llm072025-system-prompt-leakage/
- `scor-1b-llm-improper-output.yaml`, `scor-1b-llm-dd-mitigations.yaml`, `scor-1b-llm-dd-symptoms.yaml` — reference title(s) set to "OWASP LLM05: 2025 Improper Output Handling" (and LLM07/LLM08 titles where cited). https://genai.owasp.org/llmrisk/llm052025-improper-output-handling/
- `scor-1b-llm-embedding-inversion.yaml`, `scor-1b-llm-rag-controls.yaml`, `scor-1b-llm-rag-cross-tenant.yaml`, `scor-1b-llm-rag-hidden-text.yaml` — reference title set to "OWASP LLM08: 2025 Vector and Embedding Weaknesses". https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/
- `scor-1c-vpn-partner-standards-ipsec.yaml` — explanation: static VTI for a route-based partner; multi-SA VTI (IOS XE 16.12 and later) interoperates with policy-based peers; Cisco announced end-of-life dates for static and dynamic crypto maps in IOS XE 17.6 (no longer presented as an equal choice). https://www.cisco.com/c/en/us/support/docs/security-vpn/ipsec-negotiation-ike-protocols/214728-configure-multi-sa-virtual-tunnel-interf.html
- `scor-1c-vpn-cryptomap-subnet-growth.yaml` — correct explanation adds the crypto map end-of-life announcement in IOS XE 17.6. Same TAC 214728 URL.
- `scor-1c-vpn-svti-any-any-flow.yaml` — correct explanation adds that since IOS XE 16.12 a multi-SA VTI takes selectors from a crypto ACL (`tunnel protection ipsec policy ipv4`); the exhibit shows plain static VTI behavior. Same TAC 214728 URL.
- `scor-1c-vpn-vti-benefits.yaml` — option b explanation: "plain" static VTI single SA any-any; per-subnet SAs are what a crypto map does and what the 16.12+ multi-SA VTI keeps only for policy-based peers. Same TAC 214728 URL.
- `scor-1d-safe-pin-or-domain.yaml` — PIN list written "such as branch, campus, cloud, data center, edge and WAN" (the PIN count is logged as contradictory, 6 vs 7; no answer depends on it). https://www.cisco.com/c/en/us/solutions/collateral/enterprise/design-zone-security/safe-overview-guide.html
- `scor-1b-dd-phishing-types.yaml`, `scor-1b-whaling-cfo.yaml` — baiting defined as infected media such as a malware-loaded USB stick left for a victim to plug in (Cisco "USB baiting"). https://www.cisco.com/site/us/en/learn/topics/security/what-is-social-engineering.html
- `scor-1b-awareness-practices.yaml` — option b explanation: Cisco lists spelling and grammar errors as one sign among others, but AI-written lures are fluent, so it cannot be the main test. https://www.cisco.com/site/us/en/learn/topics/security/what-is-phishing.html

## Checked and confirmed (no change)

- IKE NAT-T / UDP 4500: `scor-1b-natt-udp4500-blocked`, `scor-1c-vpn-order-ikev2-nat`, `scor-1b-ikev1-natt-detection` and related already state that IKE moves to UDP 4500 during IKE_AUTH (IKEv2) / main mode message 5 (IKEv1), so phase 1 fails when 4500 is blocked (RFC 7296, RFC 3947, RFC 3948).
- NIST IR 8547 (final): deprecated after 2030, disallowed after 2035, HNDL, signatures not exposed to HNDL — `scor-1a-pqc-vulnerable-algorithms`, `scor-1a-hndl-forward-secrecy` correct. https://csrc.nist.gov/pubs/ir/8547/final
- Cisco NGE table (Avoid/Legacy/Acceptable/NGE, IKE groups 1/2/5 avoid, 19/20 NGE): `scor-1a-nge-avoid-algorithms`, `scor-1b-ikev2-proposal-avoid`, `scor-1b-dd-crypto-goals` correct. https://sec.cloudapps.cisco.com/security/center/resources/next_generation_cryptography
- Cisco Security Vulnerability Policy (SIR, Low → release note enclosure, CVE after confirmation, PSIRT phases): `scor-1a-cisco-sir-low-rne`, `scor-1a-psirt-process-order`, `scor-1a-cve-vs-cvss` correct. https://sec.cloudapps.cisco.com/security/center/resources/security_vulnerability_policy.html
- FMC 7.6 REST API (429 Too Many Writes, 10 concurrent connections, 30-min token, 3 refreshes, paging 25/1000) and FTD device manager API (limit 10 / max 1000, 5 sessions, 204 on DELETE, deploy state): all 1d API questions correct.
- Secure Endpoint regional hosts and isolation PUT/DELETE (TAC 222226), FMC GUI/API shared session (TAC 215918): correct.
- Cisco SAFE overview guide facts (attack surface, PINs/domains, capability groups, layers, phases, business flows): `scor-1d-safe-*` correct.
- FMC 7.6 Security Intelligence and Threat Intelligence Director (TAXII sources Monitor only, STIX 1.x, TTL, Do Not Block vs trust, prefilter fastpath bypasses SI): `scor-1c-ti-*` correct. Talos "About" and Talos blog statements correct.
- NIST SP 800-207 zero trust questions and OWASP Top 10 questions: correct.

## Not confirmed / left as is

- FIX-note values not used by any question in this domain (grep): ISE ERS port 443 vs 9060, FMC 120 vs 300 requests/min, Secure Endpoint v1 rate-limit headers and response envelope, bulk insert (access rules only), ML-KEM CLI keywords and release, quishing, pretexting, tailgating. Nothing to change.
- SAFE PIN count (6 in the overview guide vs 7 elsewhere): contradictory, so the only question naming PINs no longer gives a closed list.
- Reference titles that differ from the served page title only by a site suffix (" - Cisco", " | CSRC", " | MITRE ATT&CK®", " | Microsoft Learn", " | Cisco Duo"): left, the scor bank mixes both conventions. FIPS PDF references keep the cover title.
- CISA reference titles: cisa.gov answers 403 to scripted requests, not verified. DevNet reference titles: pages served compressed/rendered by script, not verified.
- PSIRT phase names come from the image alternative text of the Cisco policy page (no text list on the page).
- Near-duplicates left on purpose: `scor-1d-dind-true-statements` vs `scor-1d-dind-nist-definition` (multi vs single, partial overlap); `scor-1c-vpn-flexvpn-unified` vs `scor-1c-vpn-flexvpn-vs-dmvpn` (different decisions); `scor-1d-api-secret-in-script` (1.10.1) vs `scor-1a-hardcoded-api-key` (1.2.1) (different objectives).
- For FIX-course (not in this scope): chapter wording saying Cisco has no zero trust architecture guide may be outdated (noted in the Q-scor-1c report).
