# Task FIX-gcp-cdl-course — correction pass, course chapters

Read `factory/BRIEF.md`, `factory/BRIEF-GCP.md` (and `factory/BRIEF-EN-ONLY.md` if the blueprint is English only) and `factory/profiles/gcp-cdl.md` (last bullet: current names, Preview and deprecated products). Verify every change on the official docs with WebFetch, and every command/flag on the reference or the local `gcloud … --help`. Fix only what the docs confirm; if a deciding fact cannot be confirmed, rewrite so nothing depends on it. Keep ids, objectives, types, difficulty, section markers and `status: draft`. No git, no sub-agents, no model identifier in any file.

Scope: `content/gcp-cdl/course/chapters/*` only (all languages present), plus `factory/profiles/gcp-cdl.md` if a trap there is outdated.
Read `factory/reports/C-gcp-cdl-*.md`, the chapter remarks in `factory/reports/Q-gcp-cdl-*.md` and `factory/reports/QZ-gcp-cdl-*.md`, and `factory/reports/FIX-gcp-cdl-bank.md`. Fix every chapter error they flag (and keep the French version in step if there is one); add a sentence for a gap only when a quiz or bank question relies on it or it is a classic exam point.
Checks: `npm run -s content:validate -- --cert gcp-cdl` → 0 problem(s), 0 warning(s); `npx tsx factory/check-cert.ts gcp-cdl` → 0; `npx tsx factory/check-quiz.ts gcp-cdl` → 0. Report `factory/reports/FIX-gcp-cdl-course.md`. Final answer: ONE line.
