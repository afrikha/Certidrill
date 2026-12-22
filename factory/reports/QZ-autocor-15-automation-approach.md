# QZ-autocor-15-automation-approach — report

Date: 2026-12-22. `content/autocor/quizzes/15-automation-approach.yaml`: 10 questions, objective 1.5.1, English only, all `status: draft`.

- Types: single 6, multi 2, dragdrop 1, ordering 1 (positions 6–10: dragdrop, ordering, single, multi, single). Difficulty 1, 1, 2, 2, 2, then 3.
- Check: `npx tsx factory/check-quiz.ts autocor 15-automation-approach` → 0 problem(s), 0 warning(s).

## Decisions tested (none repeats a 1.5.1 mock-exam question)

1 agentless Ansible and a no-agent policy; 2 how Cisco Agentic Workflows is delivered; 3 replacing a custom program its team can no longer maintain; 4 which requests stay on a low-code platform; 5 IaC aimed at the controller, not at each switch; 6 the finding that rejects each proposal; 7 order of a combined workflow and playbook; 8 two tools writing the same setting; 9 correcting an AI-drafted design; 10 a form without low code or custom code.

Closest mock-exam questions, for the reviewer: `1e-form-triggers-ansible` (positions 7 and 10), `1e-ordered-upgrade-imperative` (one row of position 6), `1e-assistant-recommendation` (position 9).

## Doubts and unverified facts

- Position 8: not run on a device, and Ansible is not installed here. The behaviour of `replaced` and `merged` comes from the Ansible documentation; the event list is an invented timeline, not a command output.
- Position 10: the prefilled variables of the GitLab New pipeline page are not taught in chapter 15 (nor found in chapters 21 to 23). They are documented, and the three other options each break one stated requirement, so the answer can be reached without knowing the feature. The question does not claim that GitLab CE restricts who starts the manual job: on a protected branch, that follows the merge permission, and a named list of users needs Premium or Ultimate.
- Position 10, option a: the Automation Remote page says that the appliance relays calls from the cloud and needs outbound connectivity. It does not describe the behaviour during an outage; the explanation relies on the service being cloud-hosted.
- Positions 4 and 9: that a low-code workflow is hard to unit test, and that a full configuration fleet is not its purpose, are chapter 15 judgements without an official page.
- `www.cisco.com` and GitHub pages were read through WebFetch only, as extracts.

## Chapter and mock exam

- Chapter 15: no new error found. No answer depends on required merge request approvals in GitLab CE (point already logged in FIX-autocor-bank-automation-1).
- Suggestion for FIX-autocor-course: chapter 15 could warn that two approaches must not write the same setting (position 8), and that a cloud-hosted platform is ruled out for an isolated network (positions 6 and 10).
