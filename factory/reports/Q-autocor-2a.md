# Q-autocor-2a — report

49 standalone questions (draft) in `content/autocor/questions/iac/`, prefix `autocor-2a-`.

- Objectives: 2.1.1 ×10, 2.1.2 ×10, 2.1.3 ×10, 2.1.4 ×10, 2.1.5 ×9.
- Types: single 36, multi 8, dragdrop 3, ordering 2 (all or nothing, no NOTE sentence).
- Difficulty: 12 easy, 25 medium, 12 hard.
- Exhibits: 18 questions have an exhibit, and 3 more have a short command block in the stem.
- Checks: `CERT=autocor npx tsx factory/validate.ts --prefix autocor-2a-` → 49 files, 0 problem(s); `npm run content:validate -- --cert autocor --prefix autocor-2a-` → 0 problem(s), 0 warning(s).

## Sources and verification

- References only cite git-scm.com pages that were fetched on 2026-12-22: git-merge, gitmergeconflicts, git-cherry-pick, git-reset, git-checkout, git-revert, git-branch, git-reflog, git-switch, git-stash, and the Pro Git page "Basic Branching and Merging".
- I reproduced every terminal exhibit and every behaviour that an answer or explanation depends on with Git 2.43.0. This was done in throw-away repositories in the scratch folder, never in the repository. Exhibit text is the real 2.43 output; I only replaced hashes, file names and remote URLs. I removed some hint lines and said so in the exhibit title ("hints removed", "extract") or marked the cut with `[...]`. Behaviours checked:
  - the `--ff-only` refusal;
  - squash output, the squash conflict and `MERGE_HEAD missing` on `--abort` and `--continue`;
  - `git reset --merge` after a squash conflict;
  - `--no-commit` records `MERGE_HEAD`;
  - `git commit --amend` is refused during a merge;
  - the stages shown by `ls-files -u`, and `:3:` = `MERGE_HEAD:`;
  - `checkout --theirs` leaves the path unmerged;
  - `git checkout <branch>` during an unresolved merge ("you need to resolve your current index first");
  - cherry-pick and revert conflicts, and the merge-commit errors without `-m`;
  - "local changes would be overwritten" errors for cherry-pick, revert and checkout (with staged changes too);
  - `empty commit set passed`;
  - the default mixed reset leaves a new file untracked;
  - push rejection after a reset;
  - detached HEAD message and commit line;
  - a branch named like a file (`checkout vlans.yml` switches branch, `-f` too);
  - `git checkout HEAD -- file` clears both staged and unstaged changes;
  - `git checkout -b` on an existing branch fails;
  - `git checkout <new> <start>` without `-b` is a pathspec error.
- Consistent with chapter 21 (same examples: `feature/ntp`, `release/2026`, `4dfbec4`, `5eafd29`, VLAN 30).

## Doubts and points for the FIX pass

- 2 questions (`autocor-2a-reset-hard-discard`, `autocor-2a-co-head-staged-unstaged`) rely on `git reset --hard` effects as the documentation describes them. The scratch sandbox blocked `reset --hard`, so I did not run it myself. The "HEAD is now at …" line in `autocor-2a-reset-reflog-recover` is the standard Git message, but I did not reproduce it here.
- The current git-scm.com pages describe newer Git versions than 2.43. For example, `checkout -m` and `switch -m` now use an autostash, where 2.43 does a three-way merge. No question depends on `-m` or on any other behaviour that differs between the versions.
- `autocor-2a-co-switch-keep-edits-multi` (stash or commit) and `autocor-2a-cp-staged-change-error` (diagnosis) both rest on the same clean-tree rule, but they test different decisions: a fix in one, a diagnosis in the other.
