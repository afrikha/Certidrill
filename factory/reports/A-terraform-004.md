# A-terraform-004 — architect report (2026-12-28)

## Sources
- Read through WebFetch (summaries, not raw text): the certification page, the 004 content list, the 004 study guide, about 15 v1.12.x and HCP Terraform pages. No site refused access. The sample questions page was not opened.
- Published: 1 hour, multiple choice, online proctored, English, US$70.50, valid 2 years, Terraform 1.12. Not published: number of questions, passing score, weights.

## Output
- `content/terraform-004/objectives.yaml`: 8 domains, 38 objectives, our wording; the official number (1a, 1b...) is in a comment after each code.
- `content/terraform-004/blueprint.yaml`: weights iac 6, fundamentals 12, workflow 18, configuration 22, modules 12, state 12, maintenance 7, hcp 11 % (ours). `maxPerObjective: 3`.
- `content/terraform-004/course/course.yaml`, `factory/plans/terraform-004.json`: 12 chapters (00 + 11), 270 minutes; 00 and 11 free.
- `factory/profiles/terraform-004.md`: 338 words.
- `check-cert.ts`: `referential OK: terraform-004 v004, 8 domains, 38 objectives`; 50 course problems = 12 missing chapters + 38 uncovered objectives (expected).

## Deviations
- The official list has 37 sub-objectives. 4h is split in two (protecting values / Vault) so that chapter 43 has 3 objectives, as the 3-to-6 rule asks.
- The course checker rejects `hcl` (`COURSE_CODE_LANGUAGES` in `lib/content/course.ts`): HCL goes in `text` fences.

## Not verified, or to watch
- Licence facts (Business Source License 1.1 since 1.6, MPL 2.0 before) come from memory: the two allowed pages checked (intro, editions) say nothing about it. Verify before a chapter states them.
- "HCP Terraform, formerly Terraform Cloud", and these traps in the profile, are also from memory: `validate` contacts no remote API, `version` only for registry modules, `state rm` does not destroy. Writers must confirm them on the v1.12.x pages.
- What 004 adds compared with 003 comes from the task; the study guide has no comparison.
- Short-circuit evaluation of `&&` and `||` in 1.12: the v1.12.x operators page does not mention it. Left out of the profile; do not test it.
- The HCP Terraform documentation contradicts itself on edition limits (audit logging on Standard, policy sets on Free): do not ask about them.
- The cloud-docs pages are not versioned and describe features newer than 1.12 (the "Terraform policy" framework needs 1.17): out of scope.
- 61-state-backends (6a-6d) and 81-hcp-terraform (8a-8d) are the densest chapters; watch the 2,200-word limit.
