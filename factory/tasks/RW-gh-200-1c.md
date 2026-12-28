# Rewrite task RW-gh-200-1c: make the answers invisible without the stem

Repository: `/home/user/Certidrill`. Read `factory/BRIEF.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-2027B.md` (rules 1, 2, 3, 5, 10, 13, 16 and above all **rule 19**), then `factory/profiles/gh-200.md`. Your batch is these 13 files of `content/gh-200/questions/workflows/`:

- `gh200-1c-badge-private-repository.yaml`
- `gh200-1c-environment-name-typo.yaml`
- `gh200-1c-invalid-file-fails-each-commit.yaml`
- `gh200-1c-json-secret-not-masked.yaml`
- `gh200-1c-mask-is-per-job.yaml`
- `gh200-1c-matrix-artifact-names.yaml`
- `gh200-1c-matrix-job-outputs.yaml`
- `gh200-1c-no-credentials-in-cache.yaml`
- `gh200-1c-retention-one-artifact.yaml`
- `gh200-1c-schema-vs-yaml-linter.yaml`
- `gh200-1c-summary-remove-sensitive.yaml`
- `gh200-1c-summary-twenty-steps.yaml`
- `gh200-1c-validate-action-metadata.yaml`

Read the other `gh200-1c-*` files so as not to repeat them, and leave them unchanged.

**The defect.** A reviewer who saw only the options, without the stem, found 92 % of the answers of the batch (33 of 36 single questions), which was written before rule 19. In the 13 questions listed above, the wrong options are weak: they describe a setting without any link, an absurd behavior or a step nobody would try. The wrong options are too visibly wrong: a caricature, an extreme, a silly reason after "because", or an action nobody serious would take. The right one is always the wise one.

**Your work: rewrite these 13 questions.** Several test product facts: there, keep the fact, and replace the weak options by real commands, settings or behaviors of GitHub Actions that would be right for a neighboring need.  Two rewritten questions with the expected level: `content/gh-300/questions/responsible/gh300-1a-filter-not-enough.yaml` and `gh300-1b-fewer-tests-than-before.yaml` (options only: 31 %). The facts and the keys are correct and were checked; keep the objective, the id, the file name, the difficulty (raise it if it changes) and `status: draft`.
1. For each question, name the deciding fact. If the stem has none, add one or two facts so that the best action depends on them.
2. Rewrite the three wrong options as good professional actions that would be right in another situation, and that this stem rules out. Rewrite the right option too if its tone stands out.
3. In at least a third of the batch, change the situation so that the usual "wise" sentence (store it as a secret, mask the value, turn on debug logging, give each job its own name) is a wrong option, and the right answer is a more direct action. The stem must justify it clearly.
4. Rewrite the explanations accordingly: for each wrong option, when it would be right and which fact rules it out here. Keep references that still support the point; open a public source if you change the point tested.
5. **One defensible answer.** For each question, argue for the second-best option. If a professional could defend it with this stem, sharpen the stem. Harder must not mean ambiguous.
6. Keep the four options of similar length and grammar, and the positions of the right answers balanced over the batch. Do not repeat a decision of another batch.

**Check yourself**: read your options without the stems. Any question whose answer stands out is not finished.

**Controls**: `CERT=gh-200 npx tsx factory/validate.ts --prefix gh200-1c-` gives 0 problem; `python3 factory/dups.py gh-200 0.25 40` shows no new pair of your batch with the same decision; `python3 factory/batch_stats.py gh-200 gh200-1c-` shows balanced positions and no length bias.

Write only the question files of your batch and `factory/reports/RW-gh-200-1c.md` (short: what changed, questions where a second answer remains close, doubts for the human reviewer). Temporary files in your own directory (rule 9). No git command, no other agent. Final report: 3 lines.
