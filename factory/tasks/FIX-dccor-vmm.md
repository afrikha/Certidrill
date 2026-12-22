# Task FIX-dccor-vmm — retired VMM platforms in the DCCOR content

Read `factory/BRIEF.md`, `factory/BRIEF-CISCO.md`, `factory/BRIEF-EN-ONLY.md`, `factory/profiles/dcaci.md` (names checked) and section 3 of `factory/reports/R-cisco-14.md`. Verify every change on the Cisco documentation (ACI Virtualization Guide 6.2(x), APIC release notes 6.1(2) and 6.2, ACI Virtualization Compatibility pages). If a deciding fact cannot be confirmed, rewrite so nothing depends on it. No git, no sub-agents, no model identifier in any file. Do not create or delete content files.

Problem: the DCCOR content presents Microsoft SCVMM and Cisco ACI vPod as supported with APIC 6.2. According to R-cisco-14, SCVMM is no longer supported from 6.1(2) and ACI Virtual Edge / vPod ended with ACI 6.0. The 6.2(x) guide may still contain old text about them: compare with the release notes.

Scope, only these files:
- `content/dccor/course/chapters/17-aci-vmm-cloud-models.en.md` (line on a single vendor, list of the supported VMMs; check each platform of the list);
- `content/dccor/quizzes/17-aci-vmm-cloud-models.yaml`, question `dccor-qz-17-10` (fabric on 6.2 with an SCVMM domain);
- `content/dccor/questions/network/dccor-1b-vmm-domain-scope.yaml` (SCVMM instance).
Search `content/dccor` for other questions that depend on a platform that is no longer supported, and list them in the report; fix them only if the answer is wrong.

Keep ids, objectives, types, difficulty, section markers, answer letters where possible and `status: draft`.
Checks: `npm run -s content:validate -- --cert dccor` → 0 problem(s), 0 warning(s); `npx tsx factory/check-cert.ts dccor` → 0; `npx tsx factory/check-quiz.ts dccor` → 0. Report `factory/reports/FIX-dccor-vmm.md` (one line per changed file + source URL; then "Not confirmed / left as is"). Final answer: ONE line.
