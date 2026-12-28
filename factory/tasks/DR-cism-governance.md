# Review task DR-cism-governance: duplicates by meaning and references, domain `governance`

Repository: `/home/user/Certidrill`. The CISM bank was rewritten batch by batch by different authors. Read `factory/BRIEF-2027B.md` (rules 3, 10, 13, 16, 17, 19), `factory/profiles/cism.md`, then every file of `content/cism/questions/governance/` (108 questions). Never open isaca.org; if a site refuses access, do not work around it.

**1. Duplicates by meaning.** The word-based tool finds none above 0.45. Look for pairs of questions that test the same decision for the same reason, even with another company and other words, inside an objective and between objectives of the domain. Also list the decisions used too often ("apply the rule already decided" is right in a few questions, not in fifteen).
- Real duplicate: rewrite ONE of the two (the weaker one) so that it tests another point of the same objective. Keep its id, file name, objective, type, difficulty level and `status: draft`. Respect rule 19: the wrong options are good actions in another situation, the stem decides, one defensible answer.
- Same subject but another decision: leave both.
- Rewrite at most 12 questions. If you find more, list them in the report.

**2. References.** For each question, does the reference support the point tested? Judge from the title and address first. Open the public source only for the doubtful ones, and replace a reference that does not support the point. Remove useless suffixes from titles (name of the site after " | "), and use one identical title for one address. Do not change a key: if a source contradicts a key, write it in the report.

**3. Controls.** `CERT=cism npx tsx factory/validate.ts --prefix cism-` gives 0 problem; `python3 factory/dups.py cism 0.45 40` gives no pair.

Write only question files of your domain and `factory/reports/DR-cism-governance.md` (duplicates found and what you did, ids of the rewritten questions, references changed, contradictions). Temporary files in your own directory (rule 9). No git command, no other agent. Final report: 3 lines, with the number of rewritten questions.
