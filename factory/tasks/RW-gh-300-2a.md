# Rewrite task RW-gh-300-2a: make the answers invisible without the stem

Repository: `/home/user/Certidrill`. Read `factory/BRIEF.md`, `factory/BRIEF-EN-ONLY.md`, `factory/BRIEF-2027B.md` (rules 1, 2, 3, 5, 10, 13, 16 and above all **rule 19**), then `factory/profiles/gh-300.md`. Your batch is these 18 files of `content/gh-300/questions/features/`:

- `gh300-2a-agent-edits-excluded.yaml`
- `gh300-2a-deny-wins.yaml`
- `gh300-2a-explain-excluded-file.yaml`
- `gh300-2a-indirect-type-info.yaml`
- `gh300-2a-list-my-issues.yaml`
- `gh300-2a-lost-laptop.yaml`
- `gh300-2a-metered-connection.yaml`
- `gh300-2a-neovim-agent.yaml`
- `gh300-2a-node-version.yaml`
- `gh300-2a-old-extension-script.yaml`
- `gh300-2a-plan-before-edit.yaml`
- `gh300-2a-plan-mode-guard.yaml`
- `gh300-2a-prove-exclusion.yaml`
- `gh300-2a-seat-assigned.yaml`
- `gh300-2a-ssh-sign-in.yaml`
- `gh300-2a-steer-now.yaml`
- `gh300-2a-tab-moves-first.yaml`
- `gh300-2a-what-is-it.yaml`

Read the other `gh300-2a-*` files so as not to repeat them, and leave them unchanged.

**The defect.** A reviewer who saw only the options, without the stem, found 93 % of the answers of the batch (38 of 41 single questions), which was written before rule 19. In the 18 questions listed above, the wrong options are weak: they describe a setting without any link, an absurd behavior or a step nobody would try. The wrong options are too visibly wrong: a caricature, an extreme, a silly reason after "because", or an action nobody serious would take. The right one is always the wise one.

**Your work: rewrite these 18 questions.** Several test product facts: there, keep the fact, and replace the weak options by real commands, settings or behaviors of Copilot that would be right for a neighboring need.  Two rewritten questions with the expected level: `content/gh-300/questions/responsible/gh300-1a-filter-not-enough.yaml` and `gh300-1b-fewer-tests-than-before.yaml` (options only: 31 %). The facts and the keys are correct and were checked; keep the objective, the id, the file name, the difficulty (raise it if it changes) and `status: draft`.
1. For each question, name the deciding fact. If the stem has none, add one or two facts so that the best action depends on them.
2. Rewrite the three wrong options as good professional actions that would be right in another situation, and that this stem rules out. Rewrite the right option too if its tone stands out.
3. In at least a third of the batch, change the situation so that the usual "wise" sentence (ask for a plan first, check before you accept, sign in again, update the tool) is a wrong option, and the right answer is a more direct action. The stem must justify it clearly.
4. Rewrite the explanations accordingly: for each wrong option, when it would be right and which fact rules it out here. Keep references that still support the point; open a public source if you change the point tested.
5. **One defensible answer.** For each question, argue for the second-best option. If a professional could defend it with this stem, sharpen the stem. Harder must not mean ambiguous.
6. Keep the four options of similar length and grammar, and the positions of the right answers balanced over the batch. Do not repeat a decision of another batch.

**Check yourself**: read your options without the stems. Any question whose answer stands out is not finished.

**Controls**: `CERT=gh-300 npx tsx factory/validate.ts --prefix gh300-2a-` gives 0 problem; `python3 factory/dups.py gh-300 0.25 40` shows no new pair of your batch with the same decision; `python3 factory/batch_stats.py gh-300 gh300-2a-` shows balanced positions and no length bias.

Write only the question files of your batch and `factory/reports/RW-gh-300-2a.md` (short: what changed, questions where a second answer remains close, doubts for the human reviewer). Temporary files in your own directory (rule 9). No git command, no other agent. Final report: 3 lines.
