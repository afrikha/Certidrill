# Task FIX-gcp-psoe-bank — correction pass, question bank

Read `factory/BRIEF.md`, `factory/BRIEF-GCP.md` (and `factory/BRIEF-EN-ONLY.md` if the blueprint is English only) and `factory/profiles/gcp-psoe.md` (last bullet: current names, Preview and deprecated products). Verify every change on the official docs with WebFetch, and every command/flag on the reference or the local `gcloud … --help`. Fix only what the docs confirm; if a deciding fact cannot be confirmed, rewrite so nothing depends on it. Keep ids, objectives, types, difficulty, section markers and `status: draft`. No git, no sub-agents, no model identifier in any file.

Scope: `content/gcp-psoe/questions/**` and `content/gcp-psoe/case-studies/*` only (other agents write quizzes and fix the course at the same time).
1. Read every `factory/reports/Q-gcp-psoe-*.md` (and `K-gcp-psoe-*.md`) and settle each doubt the docs can settle; fix the questions concerned.
2. Preview or deprecated product as a correct answer: fix, unless the objective names the product (then state the launch stage in the explanation).
3. Profile traps or facts reported as outdated by the writers: make every question consistent with the current docs.
4. Near-duplicates across batches (same objective, same decision): rewrite one; same decision with opposite answers: make sure both are right for their stems.
5. Reference titles without the full page title: correct them.
Checks: `npm run -s content:validate -- --cert gcp-psoe` → 0 problem(s), 0 warning(s). Report `factory/reports/FIX-gcp-psoe-bank.md` (one line per changed file + source URL; not confirmed). Final answer: ONE line.
