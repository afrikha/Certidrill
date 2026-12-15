# QZ-scor-12-vulnerabilities-owasp-ai — report

Quiz `content/scor/quizzes/12-vulnerabilities-owasp-ai.yaml`: 10 questions (1.2.1 ×7, 1.3.1 ×3; 6 single, 2 multi, 1 ordering, 1 dragdrop). Check: `npx tsx factory/check-quiz.ts scor 12-vulnerabilities-owasp-ai` → 0 problem(s), 0 warning(s).

## Decisions tested (kept apart from the 44 bank questions on 1.2.1 / 1.3.1)

1. CVSS rating band of 7.0 (bank tests Cisco SIR for 3.7, not the rating bands).
2. LLM07: a leaked prompt holding no secret or control is not the real risk (bank tests secrets and roles in the prompt).
3. Reflected XSS and its A05:2025 category (bank: stored XSS plus defense).
4. LLM01 "define and validate expected output formats" with deterministic code (not in the bank).
5. Environmental score computed by the customer (Modified Attack Vector), per Cisco's Security Vulnerability Policy.
6. Ordering: CSRF event sequence, with XSS cookie theft and replay as distractors.
7. SQL injection through ORDER BY: bound parameters cannot name a column, so allow-list mapping is the defense (the bank's SQLi question has parameterization as the answer).
8. Multi-tenant RAG: indirect prompt injection combined with LLM08 cross-tenant retrieval and poisoning.
9. Dragdrop: CVSS v3.1 to v4.0 (Temporal → Threat, Scope → VC/VI/VA + SC/SI/SA, UI:R → P/A, AC:H race condition → AT).
10. CVSS v4.0 stored-XSS vector: PR:L, UI:P, browsers as subsequent systems, score not 0.0.

## Sources (all fetched 2026-12-15)

FIRST CVSS v4.0 specification, user guide and examples; CVSS v3.1 specification; Cisco Security Vulnerability Policy (sec.cloudapps.cisco.com); OWASP LLM01, LLM07, LLM08 (genai.owasp.org); OWASP Top 10:2025 A05; OWASP Types of XSS; OWASP SQL Injection Prevention and CSRF Prevention cheat sheets.

## Doubts and notes

- Q10 uses the same vector as FIRST's stored-XSS example (CVE-2020-0926, scored 5.1 Medium). The explanation cites that score. No option states the number.
- Q9 relies on the v4.0 User Guide statements (Temporal renamed Threat, Scope replaced, AC definition split into AC and AT, UI more granular) and on the v3.1 AC:High example "repeated exploitation to win a race condition". The chapter does not say outright that Temporal became Threat. Candidates infer it from the chapter's lists of v3.1 and v4.0 groups. The chapter does not mention that Remediation Level and Report Confidence were retired, so they are left out.
- Q8: OWASP LLM08 calls the hidden-text résumé scenario "data poisoning" and never calls it prompt injection. The answer that the instructions arrive by indirect prompt injection rests on LLM01's definition ("input from external sources, such as websites or files").
- Q7: the explanation says only what OWASP states ("parameter markers represent data values, not table names, column names…"). It does not describe how a database behaves with a bound ORDER BY value.
- I found no error in the chapter for these points. The OWASP genai page titles differ in style: LLM07 and LLM08 use "OWASP LLM0x: 2025 …", while LLM01 uses "LLM01:2025 … - OWASP Gen AI Security Project". The quiz uses the HTML titles as served. The bank uses the second style for LLM07 and LLM08 too.
- No question depends on the contradictory or retired Cisco facts in factory/cisco4-pipeline.md.
