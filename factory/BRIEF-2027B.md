# Certidrill content factory — addendum for GitHub, Snowflake, ISACA and PMI certifications

Read `factory/BRIEF.md` and `factory/BRIEF-EN-ONLY.md` first. Every rule applies except the Microsoft-specific ones, replaced here. **English only.** Facts current on 2026-12-28.

1. **Everything is written by us.** Read, understand, rewrite: never copy a sentence of a source into a question, an explanation or a chapter. Never open sample questions, practice tests, dumps, book extracts or any third-party exam-preparation site, and never look for real exam questions.
2. **Sources, by vendor** (allowed hosts: `docsHosts` in `lib/vendors.ts`):
   - GitHub: `docs.github.com` first (Markdown of a page: `curl -sSL "https://docs.github.com/api/article/body?pathname=/en/<path>"`; search: `https://docs.github.com/api/search/v1?query=<words>&language=en&version=free-pro-team@latest`), then the other hosts. Never use a GitHub account, the `gh` command or a repository of the user.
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
