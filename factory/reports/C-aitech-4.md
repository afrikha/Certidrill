# C-aitech-4 — chapters 31 to 34 (2026-12-23)

## Files
- `content/aitech/course/chapters/31-responsible-ai.en.md`: 2166 words.
- `content/aitech/course/chapters/32-protecting-corporate-data.en.md`: 2145 words.
- `content/aitech/course/chapters/33-ai-threats-misinformation.en.md`: 2154 words.
- `content/aitech/course/chapters/34-ai-governance.en.md`: 2156 words.

`npx tsx factory/check-cert.ts aitech 31-responsible-ai 32-protecting-corporate-data 33-ai-threats-misinformation 34-ai-governance`: referential OK, 0 problem for the four chapters.

## Sources opened
- Cisco (WebFetch, each alone in its message): Responsible AI principles (PDF, full text, 2026) and Responsible AI framework (PDF, full text, 2026), paths in `R-cisco-34.md` §3.1; `https://www.cisco.com/site/us/en/learn/topics/artificial-intelligence/ai-application-security.html` (extracts only).
- NIST: AI 100-1 (AI RMF 1.0), AI 600-1, AI 100-2 E2025, SP 800-122 and `https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1270.pdf` (bias: three families, proxies). PDF read by passages. `https://www.nist.gov/itl/ai-risk-management-framework` (voluntary; 1.0 is the published version).
- OWASP 2026: pages LLM02, 03, 04, 05, 06, 07 and 09 (read), 01, 08 and 10 (first paragraphs only).
- EU: `https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai`; articles 2, 3, 4, 14, 26 and 50 on `https://ai-act-service-desk.ec.europa.eu/en/ai-act/`.

## Checked for the question writers
- Chapter 31, fairness table: 105/150 = 70 %, 10/40 = 25 %, 115/190 = 60.5 %; correct decisions (105 + 235)/400 = 85 %, (10 + 58)/100 = 68 %, 408/500 = 81.6 %.
- Chapter 34, scores: 4 x 1 = 4, 3 x 4 = 12, 3 x 5 = 15. The scale and the limits belong to the fictional insurer: a question must give its own scale in the stem.
- The policy extracts of chapters 32 and 34 are invented rules. A question that uses such a rule must show it.

## Written from reasoning, not from a page
Use these only if the stem gives the deciding fact.
- 31: "adding more files from the same source keeps the imbalance"; keeping the sensitive column apart to compare groups; the 200 files an hour.
- 32: a ban on every tool pushes people to personal accounts; the order of the five steps after a leak; the list of questions to a provider (partly OWASP: terms, training, retention).
- 33: calling back on a known number against a cloned voice; detectors of generated content make mistakes in both directions; provenance data or a watermark can be lost.
- 34: a pilot doesn't validate a larger deployment; a supplier's certificate alone doesn't prove the compliance of the use; the split of roles in the table.

## Doubts (no question may depend on them)
1. **AI RMF, activities found in several functions.** Risk tolerance is in GOVERN 1.3 and MAP 1.5; third parties are in GOVERN 6 and MANAGE 3; the responsibility to deactivate a system is assigned in MANAGE 2.4, while roles in general are in GOVERN 2.1. Ask only the clear cases: context and people affected = MAP, tests and metrics = MEASURE, treatment and go or stop decision = MANAGE, policy and culture = GOVERN.
2. **Order of the functions.** NIST says that they may be performed in any order once governance is in place, and that most users start with MAP. No `ordering` question on the four functions.
3. **False document in a RAG knowledge base.** OWASP treats it under poisoning (lasting data) and also under vector weaknesses; instructions in a retrieved document are injection. The stem must quote the text of the document.
4. **Prohibited practices of the AI Act.** The Commission page lists emotion recognition in workplaces without exception. Article 5 was not read (see Access), so whether the text has exceptions is not verified here: no question on an exception.
5. **AI Act, credit and CV examples** come from the Commission page. Insurance claims are not in its list: never ask for the level of the insurer's claims assistant.
6. **Dates of the AI Act**: the Commission page gives several, changed in 2026. None in the chapters.
7. **"Minimal or no risk"**: the Commission says that no rules are introduced for this level, but Article 4 (AI literacy) addresses providers and deployers in general. The chapter says "No rule specific to this level".
8. **Misinformation**: with or without intent, sources differ (chapter 33 says so). Give the intent in the stem.
9. **ISO/IEC 42001**: page not read (refused to R-cisco-34). Named only, as a voluntary management system standard.
10. **"Anonymous"**: describe the data, as in chapter 32.

## Access and rules
- `https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-5` answered 429 to `curl`: not tried again; the Commission page was used instead.
- The two Cisco PDF files were unreadable for the WebFetch extract; the text was taken from the copies that WebFetch itself had saved, with no other request.
- No instruction addressed to an AI was noticed in the passages read. Downloads and helper scripts are in the private scratch folder.
- No git command, no sub-agent, no edit of `course.yaml`.

## Chapter to complete / correct
None.
