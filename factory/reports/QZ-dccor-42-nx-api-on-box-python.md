# QZ-dccor-42-nx-api-on-box-python — end-of-chapter quiz, DCCOR chapter 42

File: `content/dccor/quizzes/42-nx-api-on-box-python.yaml`, 10 questions `dccor-qz-42-01` to `-10`, English only, all `draft`.
Check: `npx tsx factory/check-quiz.ts dccor 42-nx-api-on-box-python` → 1 quiz file, 0 problem(s), 0 warning(s), before and after the candidate reread.

- Objectives: 4.1.4 ×7 (Q1, 3, 4, 6, 7, 9, 10), 4.1.5 ×3 (Q2, 5, 8).
- Types: single 6, multi 2 (Q8 "Choose three.", 6 options; Q10 "Choose two.", 5 options), ordering 1 (Q7), dragdrop 1 (Q9). Positions 6–10: single, ordering, multi, dragdrop, multi.
- Difficulty: 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Single answers: c, b, d, a, c, b.

## Sources (fetched 2026-12-15, curl and WebFetch)

Nexus 9000 NX-OS Programmability Guide 10.6(x): NX-API CLI, NX-API REST, NX-API Developer Sandbox, Python API (titles copied from the pages). developer.cisco.com was not used.

## Overlap with the mock exam

I read the 22 bank questions for 4.1.4/4.1.5 (`dccor-4a-*`) and the 4b NX-API questions. The quiz avoids their decisions: HTTP port, cookie, rollback-on-error, pipe/ASCII, conf/show mix, dont-ask, message types, PUT/POST, Convert (for Replace), JSON-RPC semicolons, 1 MB JSON, clid exception, set_global_vrf as the answer to a single question, script location/arguments, source, auto-run, help(cisco), dev-ops role, separate cli() calls. Facts from the bank appear only as distractors or as one part of a combination (Q8 combines `from cli import *`, `json.loads(clid())` and `set_global_vrf`; Q10 uses the JSON-RPC semicolon rule only as a distractor).

## Contradictory or unverified points (no correct answer depends on them)

- NX-API enabled by default (logged contradiction): not used. Q3 states that `feature nxapi` is configured.
- Command timeout: the guide says both "fixed at 300s and cannot be changed" and that `system server session cmd-timeout` raises it (10.2(1)F / 10.2(3)F). Q6 asks only for the cause (the 5-minute VSH limit and "Back-end processing error.", which both passages agree on). Its stem says the only NX-API settings are `feature nxapi` and `nxapi use-vrf management`, and the explanation does not say whether the limit can be changed.
- Chunking: the guide gives 10 MB chunks, a 200 MB maximum before 10.3(1)F and "only XML" vs "JSON chunks concatenated". Q9 uses only `sid` clear and the limit of two concurrent chunk sessions.
- Q3 relies on "NGINX listens on only one VRF", a note that names 7.0(3)I2(1). The 10.6 page keeps it with no later change.
- Q7: the guide does not fix the order between `httpscrt` and `httpskey`, so the ordering keeps them in one action. The SUDI and trustpoint distractors follow the "mutually exclusive / overwrites" notes. Cisco does not say whether `copy running-config startup-config` is needed for these commands (they are absent from the running configuration), so that step was not used as an action.
- Q10 infers that the ins_api JSON format does not run `configure terminal` first. The guide states the requirement only "when JSON-RPC is the input request format", and chapter 42 teaches it the same way. The content-type application/json for ins_api JSON comes from the guide's curl example.
- Q6 distractor a: "without a valid cookie the switch authenticates again" paraphrases the guide's cookie paragraph.
- Q2 distractor d assumes `terminal dont-ask` can be sent through `cli()`. The explanation says only that it does not change the raw string.
- Q5 exhibit: copied from the guide's nonprivileged-user example (Python 3 banner left out; date, time and VRF name changed). Q10 exhibit: the guide's JSON-RPC request layout with other show commands.

## Chapter 42 remarks

- The chapter's `/api/aaaLogin.json`, `/api/class/…`, `.xml` suffix and `sys/intf/phys-[eth1/1]` DN come from developer.cisco.com or the Terraform provider; no fetched cisco.com page shows them, so the quiz does not test them. Q1 uses the Sandbox page's `/api/mo/sys.json` + `topSystem` example instead.
- The chapter says JSON output over 1 MB comes back in XML "(or use chunking)". The guide says chunked output supports only XML in one place and concatenated JSON chunks in another. The chapter wording is acceptable but could name this contradiction.
- The chapter does not mention Sandbox "Convert (with DN)" or the model-to-CLI input type; the quiz does not use them.
