# Task FIX-gcp-pde-course — correction pass, course chapters

Read `factory/BRIEF.md`, `factory/BRIEF-GCP.md` (and `factory/BRIEF-EN-ONLY.md` if the blueprint is English only) and `factory/profiles/gcp-pde.md` (last bullet: current names, Preview and deprecated products). Verify every change on the official docs with WebFetch, and every command/flag on the reference or the local `gcloud … --help`. Fix only what the docs confirm; if a deciding fact cannot be confirmed, rewrite so nothing depends on it. Keep ids, objectives, types, difficulty, section markers and `status: draft`. No git, no sub-agents, no model identifier in any file.

Scope: `content/gcp-pde/course/chapters/*` only (all languages present), plus `factory/profiles/gcp-pde.md` if a trap there is outdated.
Read `factory/reports/C-gcp-pde-*.md`, the chapter remarks in `factory/reports/Q-gcp-pde-*.md` and `factory/reports/QZ-gcp-pde-*.md`, and `factory/reports/FIX-gcp-pde-bank.md`. Fix every chapter error they flag (and keep the French version in step if there is one); add a sentence for a gap only when a quiz or bank question relies on it or it is a classic exam point.
Checks: `npm run -s content:validate -- --cert gcp-pde` → 0 problem(s), 0 warning(s); `npx tsx factory/check-cert.ts gcp-pde` → 0; `npx tsx factory/check-quiz.ts gcp-pde` → 0. Report `factory/reports/FIX-gcp-pde-course.md`. Final answer: ONE line.
