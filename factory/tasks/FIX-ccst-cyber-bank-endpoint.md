# Task FIX-ccst-cyber-bank-endpoint — correction pass, question bank, domain `endpoint`

Read `factory/BRIEF.md`, `factory/BRIEF-CISCO.md` and `factory/profiles/ccst-cyber.md` (last bullet: current names, retired products). Verify every change on the Cisco documentation and the standards named in factory/BRIEF-CISCO.md rule 2 (www.cisco.com, developer.cisco.com, documentation.meraki.com, RFCs, IEEE, docs.ansible.com) and the additional sources of its section "Other Cisco certifications" (hosts accepted by `lib/vendors.ts`, cisco entry) with WebFetch, and every IOS XE command and keyword on the Cisco command reference. Fix only what the docs confirm; if a deciding fact cannot be confirmed, rewrite so nothing depends on it. Keep ids, objectives, types, difficulty, section markers and `status: draft`. Do not create or delete files. No git, no sub-agents, no model identifier in any file. Also read the Decisions section and the `ccst-cyber` rows of the Runs and Review / FIX notes sections of `factory/cisco2-pipeline.md` (orchestrator notes, settled facts). Every fix to an English text (chapter, question, quiz) is made in the French text too, so both say the same thing.

Scope: `content/ccst-cyber/questions/endpoint/**` only (other agents fix the other domains, the quizzes and the course at the same time).
1. Read every `factory/reports/Q-ccst-cyber-3*.md` and settle each doubt the docs can settle; fix the questions concerned.
2. Retired or renamed product as a correct answer, or a command/keyword/default value contradicted by the docs: fix.
3. Exhibits: the configuration, the `show` output and the answer must agree; recompute every subnet, wildcard mask and routing decision.
4. Near-duplicates across batches of this domain (same objective, same decision): rewrite one; same decision with opposite answers: make sure both are right for their stems.
5. Reference titles without the full page title: correct them.
Checks: `npm run -s content:validate -- --cert ccst-cyber` → 0 problem(s), 0 warning(s) for your files. Report `factory/reports/FIX-ccst-cyber-bank-endpoint.md` (one line per changed file + source URL; then "Not confirmed / left as is"). Final answer: ONE line.
