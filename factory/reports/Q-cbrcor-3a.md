# Q-cbrcor-3a: questions, CBRCOR domain `processes` (2026-12-22)

56 questions, prefix `cbrcor-3a-`: 3.1.1 = 25 (`tm-`), 3.2.1 = 31 (`ic-`). Types: single 41, multi 9, dragdrop 4, ordering 2. Difficulty: 14 easy, 28 medium, 14 hard. Exhibits in 28. Correct letters of the single questions: a 10, b 10, c 10, d 11. The correct answer is the only longest option in 7 of 41 single questions (tied in 14 more, mostly labels such as "Request 3"). Check: `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-3a-` gives 0 problem; `content:validate` gives 0 warning.

## Sources read

- Threat models: NIST SP 800-154 (draft, sections 2 to 4), OWASP Threat Modeling Cheat Sheet, and the two OWASP community pages (process, overview).
- Cases: NIST SP 800-83 Rev. 1 (4.2 to 4.4), passages of SP 800-86 and SP 800-61 Rev. 3, RFC 3227, RFC 8601, Microsoft playbooks (phishing, password spray, token theft, app consent), ATT&CK pages T1110.003, T1110.004, T1114.003, T1190, T1499, T1505.003, Apache log files, events 4624 and 4625.
- No page of www.cisco.com was needed. No site refused access.

## Choices and doubts

- SP 800-154 is a draft of 2016. The questions that rest on it name it, and the scoring scale is given in the stem as an example.
- 3.2 has no official list of cases or steps: the six cases of the chapter are used. The ordering question (`ic-insider-order`) states in the stem the rules that fix its order.
- All exhibits are invented. The logs of `ic-web-response-size` follow the Apache common format, with each request on two lines. `ic-web-lateral-logon` condenses event 4624 to three documented fields.
- `ic-acct-app-consent`: the exhibit shows that the application still reads the mail after the reset. In a given product, a revocation may also end some tokens of an application, so the question depends on the log shown, not on a general rule.
- `ic-common-first-evidence`: the first evidence per case comes from the table of chapter 32, supported by the playbooks, not by one official list.
- `ic-phish-aligned-pass`, `tm-stride-match` and `tm-data-centric-order` are close to examples of the chapters, with other facts.
- The OWASP pages `owasp.org/www-community/Threat_Modeling*` now redirect to `community.owasp.org`; the process page is titled "(Historical)". The Microsoft playbooks have moved to `/en-us/security/zero-trust/security-operations-playbook-*`, a path that `lib/vendors.ts` accepts: they can now be cited, unlike what C-cbrcor-5 says.

## Chapter to complete / correct

No contradiction found with `31-threat-models` or `32-investigating-common-cases`. Points tested and missing or incomplete:

- `31-threat-models`, section `system-components`: add "SP 800-154 asks for the authorized locations of the data: storage, transmission, execution environment, input and output (a printed copy is an output)." (https://csrc.nist.gov/pubs/sp/800/154/ipd; `tm-missing-location`, `tm-data-centric-order`)
- `31-threat-models`, section `attack-vectors`: add "A software feature misuse, such as the reuse of a stolen password, is a vulnerability even if the software has no flaw." (same source; `tm-no-flaw-vector`). The chapter only says that vectors show "weaknesses that are not software flaws".
- `31-threat-models`, section `controls-analysis`: add "A team can also eliminate a control with a rule on several criteria (for example a high cost, a high impact on usability and a low effectiveness) before it scores the others." (same source, section 4.4; `tm-elimination-rule`)
- `31-threat-models`, section `stride`: after the attack tree line, explain that a path needs all its AND steps and that one OR branch is enough. The meaning is given in the stem of `tm-tree-remaining-paths`.
- `32-investigating-common-cases`, section `compromised-account`: add "An application authorized by the attacker keeps its access after a password reset and MFA: disable it rather than delete it, because a deleted application can return with a new consent." (https://learn.microsoft.com/en-us/security/zero-trust/security-operations-playbook-app-consent; `ic-acct-app-consent`)
- `32-investigating-common-cases`, section `compromised-account`: add the difference between password spraying (few passwords, many accounts) and credential stuffing (pairs stolen from another site). (https://attack.mitre.org/techniques/T1110/004/; `ic-web-stuffing-success`)
- `32-investigating-common-cases`, section `common-method`: after "Record every action with its time", add "Say whether each time stamp is UTC or local time, and note the error of each clock." (https://www.rfc-editor.org/rfc/rfc3227.html; `ic-common-clock-offset`)
- `32-investigating-common-cases`, section `dos-insider`: add "A denial of service can also come from a few requests that crash a process: compare the request log with the restarts of the service." (https://attack.mitre.org/techniques/T1499/; `ic-dos-crash-request`) and "Don't send traffic to an apparent source address: it may be spoofed, and a response proves nothing." (https://csrc.nist.gov/pubs/sp/800/86/final; `ic-dos-probe-sources`)
