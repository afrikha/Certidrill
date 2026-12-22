# QZ-autocor-41-ai-assisted-development — quiz report

Date: 2026-12-22. 10 questions, all objective 4.1.1, all `status: draft`. Types: 5 single, 2 multi, 2 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem(s), 0 warning(s).

| Position | Type | Decision tested |
| --- | --- | --- |
| 01 | single | Evidence that an AI refactoring kept the behavior |
| 02 | single | Mechanism of package hallucination (LLM09) |
| 03 | single | Redaction filter that removes too much |
| 04 | dragdrop | The three IP questions |
| 05 | single | Valid, idempotent playbook with the wrong value |
| 06 | ordering | Preparing a prompt from production data |
| 07 | multi | Code that looks careful: wrong scope, hidden failures |
| 08 | dragdrop | Decision for five merge requests under a policy |
| 09 | multi | Three measures for the gaps of an audit |
| 10 | single | Code and test built on the same invented key |

## Checked

- Pages read: OWASP LLM02, LLM03, LLM09, OWASP Secure Coding with AI Cheat Sheet, NIST AI 600-1, RFC 8040 (4.6.1), RFC 7951 (4), RFC 8343 (`enabled`), Ansible check mode, `terraform validate`, Requests advanced usage.
- Exhibit 10 run locally: the test passes, and the function returns `[]` on a reply with the `ietf-interfaces:interfaces` key.
- Exhibit 07 run locally over HTTP (not HTTPS) with one server answering 409 and one closed port: it prints "2 routers updated".

## Doubts

- 06, 08 and 09 rest on the policy or audit written in the stem, not on a published procedure.
- The reply of R1 in 10 follows RFC 7951; it was not captured on an IOS XE device.
- The cheat sheet does not mention refactoring by name (01): the answer rests on the chapter and on the cheat sheet's rule about reviewing test changes.

## Chapter and mock exam

- Chapter 41, defects table, row "Broken idempotence": the second run with `--check --diff` proves nothing for a task whose module does not support check mode, because the task is skipped. Suggested addition: "for modules that support check mode; otherwise run the playbook twice in the lab". Source: https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_checkmode.html
- No mock-exam question of 4.1.1 found wrong in this reading.
