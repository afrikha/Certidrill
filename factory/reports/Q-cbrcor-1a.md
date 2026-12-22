# Q-cbrcor-1a — questions for 1.1.1 and 1.2.1 (2026-12-22)

44 questions in `content/cbrcor/questions/fundamentals/` (`cbrcor-1a-pb-*`: 1.1.1, 22; `cbrcor-1a-tl-*`: 1.2.1, 22).

- Types: single 32, multi 7, dragdrop 3, ordering 2. Difficulty: easy 11, medium 22, hard 11. Exhibits: 20.
- Correct positions of the single questions: a 7, b 8, c 8, d 9. The correct answer is the longest option in 7 of 32 (plus one question whose four options have equal length).
- `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-1a-`: 0 problem(s). `content:validate`: 0 problem, 0 warning.

## Sources

- Read: CACAO 2.0, NIST SP 800-61 Rev. 3, SP 800-86, SP 800-94, CISA response playbooks (2021) and DDoS guide (2024), CISA #StopRansomware Guide, RFC 9110 (401, 403), RFC 7011, ATT&CK T1498, Splunk SOAR, Splunk ES (response plans, UEBA) pages, Cisco pages (EDR, ISE 3.4 ANC, Secure Email Gateway 16.0.2 remediation, Secure Malware Analytics), AWS CloudTrail, Microsoft Entra "Revoke user access".
- The AWS Security Incident Response page on playbooks returned only its title to WebFetch: not cited. No Well-Architected page is cited.
- NIST SP 800-61 Rev. 3, SP 800-86 and SP 800-94 are cited by their csrc.nist.gov landing page; the facts were read in the PDF.

## Doubts

- "Runbook": no NIST or Cisco definition. The questions describe the document ("procedure for a single task") and don't depend on the word.
- Conservative choices: no question on what CACAO does when a step with `on_completion` fails (see below), none on what Splunk SOAR does after an internal prompt expires (not described on the page read).
- 1b tests evidence before reinstalling (`cbrcor-1b-pe-image-before-rebuild`). `cbrcor-1a-pb-evidence-restart` is close, but the decision is different (a restart placed before the capture in an existing playbook).

## Chapter to complete / correct

Chapter `11-playbooks`, section `playbook-logic`:

- Sentence: "`on_success`, `on_failure`, `on_completion` | The next step when this one succeeds, fails, or finishes whatever the result". The specification says that `on_completion` is the next step "upon completion of the defined commands" and that `on_success` and `on_failure` must not be defined with it. It also says that a failure without `on_failure` goes to the `workflow_exception` step. "Whatever the result" is therefore not stated. Suggested: "`on_completion`: the next step once the commands are completed; it can't be combined with the other two". Source: https://docs.oasis-open.org/cacao/security-playbooks/v2.0/security-playbooks-v2.0.html
- To add (tested by the batch, same source): a `parallel` step waits until all its branches are complete; a mitigation playbook applies when remediation isn't initially possible.

Section `tools-for-scenario`, to add in a few words (tested by the batch):

- Network access control (quarantine by MAC or IP address) for devices that accept no agent. Source: https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_maintain_monitor.html
- DHCP logs and address translation logs, to link an address and a time to a device. Source: https://csrc.nist.gov/pubs/sp/800/86/final
- The cloud provider's audit log, for "who did what, when" in a cloud account. Source: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html
- Don't submit a targeted sample to a public analysis service. Source: CISA playbooks, "Operational Security": https://www.cisa.gov/sites/default/files/2024-08/Federal_Government_Cybersecurity_Incident_and_Vulnerability_Response_Playbooks_508C.pdf
