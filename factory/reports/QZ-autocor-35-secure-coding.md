# QZ-autocor-35-secure-coding: report

Date: 2026-12-22. File: `content/autocor/quizzes/35-secure-coding.yaml`, 10 questions, all `status: draft`, objective 3.6.1. Types: single 5, multi 3, ordering 1, dragdrop 1. `npx tsx factory/check-quiz.ts autocor 35-secure-coding` → 0 problem(s), 0 warning(s).

## What was run or read

- 03: run with ansible-core 2.22.1. `-e vlan_id=150` gives the error of the exhibit (joined from one long line into two); with `| int`, 150 passes, 950 and `abc` are refused; with quoted limits, 1500 passes.
- 04: `KeyError('DEVICE_PASSWORD')` and `None` from `os.getenv()` run with Python 3. The `os` page does not spell out the `KeyError`.
- 06: the overlap method is in the OWASP Secrets Management page (Dual-Credential Phased Rotation); the limit of two valid keys is on the Meraki authorization page. Not tested on a Meraki organization.
- 07: the five values were run through the function of the exhibit.
- 08: GitLab CI/CD variables page (modified values are not masked), Ansible Vault page (data at rest only) and logging page, Terraform sensitive data page and Ansible configuration page (`ANSIBLE_DEBUG`) were read. Only two are cited, to stay within the limit of two references.
- 09: the four options were run with ElementTree as the parser, not against a device. The result of storing the text on IOS XE follows from the XML rules.
- 10: with Requests 2.34.2, printing the headers of the prepared request shows `Authorization: Basic ...` in clear Base64. No Catalyst Center was contacted.

## Doubts

- 02 rests on RFC 7950 section 8.3.1, which binds every server that implements the model; it was not tested on an IOS XE device.
- 05 is close to `autocor-3f-au-service-account` in topic. The decision differs: one account shared by five tools, plus a read-only role.
- 08 and `autocor-3f-dd-tool-store` use similar mechanisms. The mock-exam question asks where to store a secret; this one asks what each control leaves exposed.
- 08: ansible-core 2.22 also masks known secrets in the output, so the Vault finding is about a file written by a task, not about the screen output.

## For FIX-autocor-course (chapter 35)

- `validate_access_port()` accepts a gateway without a prefix length (`10.20.5.1` becomes /32) and the network address of a subnet (`10.20.5.0/24`). Question 07 tests this. Add a check of the prefix length and of the network and broadcast addresses, or say that these checks are missing.
- The function also lets the `ValueError` of `ip_interface()` for a missing gateway show the received value; harmless, no question depends on it.
- The chapter says that validation does not replace injection-specific controls, but gives no example for XML payloads. Question 09 tests it: add one sentence on `xml.sax.saxutils.escape()` or an XML library.
- Secret rotation without a leak (new credential, overlap, revoke the old one) is only named under "rotation". Question 06 tests it: add one sentence. https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- The `| int` filter is shown but not explained: say that `-e key=value` passes strings. https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_variables.html
- The points already logged in FIX-autocor-bank-operations-2 (`match` with `$`, privilege level 15 and NACM, argument injection) were avoided; no answer depends on them.

## Mock exam

- No error found in the 3.6.1 questions while reading their stems and options for overlap. This was not a full review.
