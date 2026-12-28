# RW-gh-200-1c — rewrite of 13 questions (2026-12-28)

## What changed
- 13 single questions rewritten: stem facts, options and explanations. Ids, file names, objectives and `status: draft` kept. The other 35 files of the batch are unchanged.
- Form: some "why" or "what" questions became a choice between comparable items, which says nothing without the stem: `badge-private-repository` (four badges), `mask-is-per-job` (three jobs), `matrix-artifact-names` (four names), `no-credentials-in-cache` (four paths), `retention-one-artifact` (two periods), `schema-vs-yaml-linter` (four wrong lines).
- Usual "wise" sentence as a wrong option (5): `json-secret-not-masked` (mask the value), `matrix-artifact-names` (system in the name), `matrix-job-outputs` (one output for each value), `summary-remove-sensitive` (delete the logs, mask the values), `validate-action-metadata` (VS Code extension).
- Keys whose content changed with the situation: `matrix-job-outputs` (artifacts, because the regions aren't known in advance), `summary-remove-sensitive` (save the artifact, then delete the run), `schema-vs-yaml-linter` (the line that the YAML linter does refuse), `validate-action-metadata` (web editor). The earlier check of the keys doesn't cover them.
- Difficulty: `schema-vs-yaml-linter` raised from 1 to 2. Batch: 12 / 24 / 12. Key positions of the single questions: 9 each. Key strictly longest in 11 of 36 (9 before).

## Checks
- `validate.ts`: 0 problem. `dups.py` at 0.25: the pairs that contain one of the 13 were compared; none has the same decision. Closest: `retention-one-artifact` and `gh200-5b-three-artifacts-in-a-private-repository` (same input, but one asks for the resulting periods and the other for a way to save space).
- The four lines of `schema-vs-yaml-linter` and the block of `invalid-file-fails-each-commit` were tested with a YAML parser. Nothing was run on GitHub.
- No blind review was run: only the author reread the options without the stems.

## Second answer still close
- `json-secret-not-masked`: `add-mask` on the extracted password would also work. The option masks the whole document, which doesn't. The separate secret remains the most recognizable answer of the 13.
- `validate-action-metadata`: the extension is ruled out only by "no software can be installed".
- `matrix-job-outputs`: declared outputs are ruled out only by the list of regions that changes without a change to the file.

## Doubts for the human reviewer
- `matrix-job-outputs`: that the names of job outputs must be written in the file is deduced from the syntax page, not quoted.
- `validate-action-metadata`: the web editor rests on the changelog of 2026-01-29, which is recent compared with the outline. The editor wasn't opened.
- `invalid-file-fails-each-commit`: "without any job" in the failed run is general knowledge. The page says only that each new commit gives a failed run.
- `summary-remove-sensitive`: that the summary of the first attempt stays after a rerun is deduced. The page says that uploaded summaries can't be modified and that deleting the run removes them.
