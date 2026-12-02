"""python3 factory/gcp_fix.py <cert>  -> writes factory/tasks/FIX-<cert>-bank.md and FIX-<cert>-course.md"""
import sys
cert=sys.argv[1]; R="/home/claude/afrikha/certidrill"
common=f"""Read `factory/BRIEF.md`, `factory/BRIEF-GCP.md` (and `factory/BRIEF-EN-ONLY.md` if the blueprint is English only) and `factory/profiles/{cert}.md` (last bullet: current names, Preview and deprecated products). Verify every change on the official docs with WebFetch, and every command/flag on the reference or the local `gcloud … --help`. Fix only what the docs confirm; if a deciding fact cannot be confirmed, rewrite so nothing depends on it. Keep ids, objectives, types, difficulty, section markers and `status: draft`. No git, no sub-agents, no model identifier in any file.
"""
open(f"{R}/factory/tasks/FIX-{cert}-bank.md","w").write(f"""# Task FIX-{cert}-bank — correction pass, question bank

{common}
Scope: `content/{cert}/questions/**` and `content/{cert}/case-studies/*` only (other agents write quizzes and fix the course at the same time).
1. Read every `factory/reports/Q-{cert}-*.md` (and `K-{cert}-*.md`) and settle each doubt the docs can settle; fix the questions concerned.
2. Preview or deprecated product as a correct answer: fix, unless the objective names the product (then state the launch stage in the explanation).
3. Profile traps or facts reported as outdated by the writers: make every question consistent with the current docs.
4. Near-duplicates across batches (same objective, same decision): rewrite one; same decision with opposite answers: make sure both are right for their stems.
5. Reference titles without the full page title: correct them.
Checks: `npm run -s content:validate -- --cert {cert}` → 0 problem(s), 0 warning(s). Report `factory/reports/FIX-{cert}-bank.md` (one line per changed file + source URL; not confirmed). Final answer: ONE line.
""")
open(f"{R}/factory/tasks/FIX-{cert}-course.md","w").write(f"""# Task FIX-{cert}-course — correction pass, course chapters

{common}
Scope: `content/{cert}/course/chapters/*` only (all languages present), plus `factory/profiles/{cert}.md` if a trap there is outdated.
Read `factory/reports/C-{cert}-*.md`, the chapter remarks in `factory/reports/Q-{cert}-*.md` and `factory/reports/QZ-{cert}-*.md`, and `factory/reports/FIX-{cert}-bank.md`. Fix every chapter error they flag (and keep the French version in step if there is one); add a sentence for a gap only when a quiz or bank question relies on it or it is a classic exam point.
Checks: `npm run -s content:validate -- --cert {cert}` → 0 problem(s), 0 warning(s); `npx tsx factory/check-cert.ts {cert}` → 0; `npx tsx factory/check-quiz.ts {cert}` → 0. Report `factory/reports/FIX-{cert}-course.md`. Final answer: ONE line.
""")
print(f"FIX-{cert}-bank FIX-{cert}-course")
