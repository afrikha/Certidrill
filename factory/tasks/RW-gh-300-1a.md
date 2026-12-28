# Rewrite task RW-gh-300-1a: make the answers invisible without the stem

Repository: `/home/user/Certidrill`. Read `factory/BRIEF.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-2027B.md` (rules 1, 2, 3, 5, 10, 13, 16 and above all **rule 19**), then `factory/profiles/gh-300.md` and your batch: every file `content/gh-300/questions/**/gh300-1a-*.yaml`.

**The defect.** A reviewer who saw only the options, without the stem, found 81 % of the answers of this batch (29 of 36 single questions). The wrong options are too visibly wrong: a caricature, an extreme, a silly reason after "because", or an action nobody serious would take. The right one is always the wise one.

**Your work: rewrite the scenario questions of the batch, single and multi.** Leave as they are the questions whose options are plain terms (names of principles, of features, of plans) when they are balanced. The facts and the keys are correct and were checked; keep the objective, the id, the file name, the difficulty (raise it if it changes) and `status: draft`.
1. For each question, name the deciding fact. If the stem has none, add one or two facts so that the best action depends on them.
2. Rewrite the three wrong options as good professional actions that would be right in another situation, and that this stem rules out. Rewrite the right option too if its tone stands out.
3. In at least a third of the batch, change the situation so that the usual "wise" sentence (review the output, ask a person, test first, a nuanced "can" statement) is a wrong option, and the right answer is a more direct action. The stem must justify it clearly.
4. Rewrite the explanations accordingly: for each wrong option, when it would be right and which fact rules it out here. Keep references that still support the point; open a public source if you change the point tested.
5. **One defensible answer.** For each question, argue for the second-best option. If a professional could defend it with this stem, sharpen the stem. Harder must not mean ambiguous.
6. Keep the four options of similar length and grammar, and the positions of the right answers balanced over the batch. Do not repeat a decision of another batch.

**Check yourself**: read your options without the stems. Any question whose answer stands out is not finished.

**Controls**: `CERT=gh-300 npx tsx factory/validate.ts --prefix gh300-1a-` gives 0 problem; `python3 factory/dups.py gh-300 0.25 40` shows no new pair of your batch with the same decision; `python3 factory/batch_stats.py gh-300 gh300-1a-` shows balanced positions and no length bias.

Write only the question files of your batch and `factory/reports/RW-gh-300-1a.md` (short: what changed, questions where a second answer remains close, doubts for the human reviewer). Temporary files in your own directory (rule 9). No git command, no other agent. Final report: 3 lines.
