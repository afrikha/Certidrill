# QZ-scor-31-cloud-models-frameworks — end-of-chapter quiz, SCOR chapter 31 (2026-12-15)

## Result

- `content/scor/quizzes/31-cloud-models-frameworks.yaml`: 10 questions, `scor-qz-31-01` to `-10`, English only.
- Objectives: 3.1.1 x2 (Q6, Q7), 3.2.1 x3 (Q2, Q5, Q10), 3.3.1 x5 (Q1, Q3, Q4, Q8, Q9).
- Types: 8 single, 1 multi (Choose three, Q10), 1 dragdrop (Q6). Positions 6-10 use dragdrop and multi. Difficulty: 1, 1, 2, 2, 2, then 3 x5.
- `npx tsx factory/check-quiz.ts scor 31-cloud-models-frameworks`: 0 problem(s), 0 warning(s). I ran it before and after the candidate reread.

## Not repeating the mock exam

I read the 72 mock-exam questions on 3.1.1, 3.2.1 and 3.3.1 (`scor-3a-*` and `scor-3b-*`). The quiz tests decisions those questions do not test:

- the broad network access characteristic (the bank tests only resource pooling);
- CAIQ combined into CCM v4.1;
- a STAR Level 1 entry is not independent evidence (seen from the customer's side);
- two clouds with nothing binding them are not a hybrid cloud;
- blocking unapproved generative AI apps, with tenant restrictions as the trap;
- the first service model in which each layer moves to the provider;
- in PaaS, a bundled library and an exposed hosting setting stay with the customer;
- a purchased application on a managed runtime is PaaS, and API-only use is still SaaS;
- inline discovery misses traffic that bypasses it;
- the deployment model of each control when there is no access to the PaaS operating system.

## Sources fetched (2026-12-15)

- NIST SP 800-145 PDF on nvlpubs.nist.gov (text extracted, footnote 3 included). The CSRC page `csrc.nist.gov/pubs/sp/800/145/final` returned 503 (WebFetch and curl), so the references use the nvlpubs PDF. Its title comes from the PDF metadata.
- Cisco: "What Is cloud security?", "What Is CSPM?", "What is cloud workload protection?", "What Is a CASB?", Secure Access Data Sheet, Multicloud Defense White Paper, Secure Workload Platform Datasheet and Quick Start Guide 3.7 (read for context, not cited).
- CSA "Cloud Controls Matrix | CSA" (CCM and CAIQ combined in v4.1, 207/17, STAR Level 1 self-assessment, higher certifications or attestations); CIS Benchmarks list (read, not cited).

## Doubts and unverified points

- Secure Access help pages (Cloud Malware, App Discovery) returned 503 through securitydocs.cisco.com, as they did for C-scor-4 and Q-scor-3b. Q3, Q9 and Q10 therefore rest on the data sheet and the chapter. Two points in their explanations come from the chapters and are not on a page I fetched: discovery is inline and sees only traffic that passes through Secure Access (ch31), and tenant restrictions act on traffic that goes through the proxy (ch43 calls them tenant controls).
- Q3 (objective 3.3.1) uses a decision that chapter 43 (4.4) also teaches: allow only approved GenAI apps and block the others with an access rule. No mock-exam question uses it (`scor-4b-ai-control-match` is about guardrails). Tenant restrictions, the distractor in Q3 and Q9, are not named in chapter 31; they are taught in chapter 43.
- Q7 and Q6: no question depends on Microsoft's "Shared" cells (PaaS network controls, SaaS client devices), which the chapter shows but which no accepted page confirms (see Q-scor-3a). Q7 states that the console exposes the HTTP setting, because NIST says only "possibly" for hosting-environment settings.
- Q10 says decryption is enabled for real-time DLP. Chapter 43 gives decryption as the usual prerequisite. The data sheet does not state it.
- Chapter 31: App Discovery's "risk score per app" is not worded that way on the data sheet ("risk information such as web reputation score"). It is close enough, and no question uses it. Everything else the quiz uses from the chapter matched the sources. None of the facts logged as contradictory or retired in cisco4-pipeline.md is used.
