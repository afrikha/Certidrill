# Certidrill content factory — addendum for GitHub, Snowflake, ISACA and PMI certifications

Read `factory/BRIEF.md` and `factory/BRIEF-EN-ONLY.md` first. Every rule applies except the Microsoft-specific ones, replaced here. **English only.** Facts current on 2026-12-28.

1. **Everything is written by us.** Read, understand, rewrite: never copy a sentence of a source into a question, an explanation or a chapter. Never open sample questions, practice tests, dumps, book extracts or any third-party exam-preparation site, and never look for real exam questions.
2. **Sources, by vendor** (allowed hosts: `docsHosts` in `lib/vendors.ts`):
   - GitHub: `docs.github.com` first (Markdown of a page: `curl -sSL "https://docs.github.com/api/article/body?pathname=/en/<path>"`; search: `https://docs.github.com/api/search/v1?query=<words>&language=en&version=free-pro-team&client_name=docs-reader`), then the other hosts. Never use a GitHub account, the `gh` command or a repository of the user.
   - Snowflake: `docs.snowflake.com` only (index for tools: `https://docs.snowflake.com/llms.txt`; most pages exist with `.md` at the end). No other snowflake.com host.
   - ISACA (CISM, CISA): **never fetch isaca.org** (its terms forbid automated access). Never quote or paraphrase its manuals, its glossary or COBIT. Sources: NIST, the GAO audit standards and FISCAM, FFIEC handbooks, ENISA, NCSC, OWASP, MITRE, FIRST, EU law.
   - PMI (PMP): **never fetch pmi.org** (it refuses automated access). Never quote or paraphrase the PMBOK Guide, the Agile Practice Guide or the exam outline. Sources: GAO cost, schedule and agile guides, NASA handbooks, PM² of the European Commission, Praxis Framework, the Scrum and Kanban guides, the Agile Manifesto.
   - If a site refuses access, do not work around it: note it in the report and use another source.
3. **Judgement exams (CISM, CISA, PMP).** The right answer is the best action for the role described, not a definition. One answer must win for a reason that the explanation gives and that a public source supports. When two answers can be defended by a professional, rewrite the question. Do not claim that "ISACA says" or "PMI says".
4. **Names.** Full exam names, as adjectives; no wording that suggests a partnership, an approval or an official product. No logo. Do not promise that Certidrill gives training hours or credits.
5. **Companies**: neutral invented descriptions ("a regional hospital", "a team of eight developers"). No Contoso, Fabrikam...
6. **Types**: those of the blueprint. A multi says how many answers to choose.
7. **References**: 1–2 pages that you fetched, on the allowed hosts, close to the point tested.
8. Preview features are never the right answer unless the official outline names them; say "preview" in the stem then.
9. Temporary files only in your own directory under `/tmp/claude-0/s/941968283309/scratchpad/work/<task id>/`, deleted at the end.
10. **Known on 2026-12-28.** These hosts refused automated access (HTTP 403) and must not be tried again: `www.gao.gov`, `ithandbook.ffiec.gov`, `www.cisa.gov`. `eur-lex.europa.eu` answers with an empty page: write no EU article number or deadline. NIST (`csrc.nist.gov`, `nvlpubs.nist.gov`) is open: SP 800-61 Rev. 2 and SP 800-18 Rev. 1 are withdrawn, use Rev. 3 and Rev. 2. The draft NIST AI RMF 2.0 of December 2026 is not a source; version 1.0 is. NIST IR 8374 (ransomware) is withdrawn since June 2026: use Rev. 1.
11. Long documents: download the file once into your work directory, search it, delete it at the end.
12. Audit practice (CISA): the PCAOB auditing standards are open to automated reading: `https://pcaobus.org/oversight/standards/auditing-standards/details/<AS1101|AS1105|AS2315|AS2105|AS1215|AS2601>` (audit risk, evidence, sampling, materiality, documentation, service organizations). They are written for audits of financial statements: take the principle, not the accounting rule, and do not present them as rules for IS auditors. `www.nao.org.uk` is open too. The INTOSAI sites block AI tools: do not open them. When no source supports a point, do not write the question.
13. Send every request with the tool's own identity: never a browser User-Agent, never a second route after a refusal. On github.com only what is already allowed; it is refused in this session, so cite `docs.github.com` instead.
14. `github.blog` redirects to `blog.github.com`: both addresses are accepted as references.
15. Course tasks: list in your report, for each chapter, 2 to 4 pages that you opened, as `chapter id | title | full address`, one per line. They are added to `course.yaml` afterwards.
16. Question tasks: before writing, read the doubts and contradictions in `factory/reports/C-<cert>-*.md`. No question may depend on a point listed there as unverified, contradictory or left out.
17. CISA and CISM, technical facts without a NIST or OWASP page (transactions and concurrency, scheduling, deployment methods, incident and problem management, service levels, availability): `learn.microsoft.com` and `www.postgresql.org/docs/` are allowed references. Keep the stem neutral: no product name.
