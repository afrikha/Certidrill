# Q-sdsi-3a — report (2026-12-22)

44 questions in `content/sdsi/questions/risk/`, prefix `sdsi-3a-`: 3.1.1 = 21, 3.1.2 = 23. Types: 32 single, 7 multi, 3 dragdrop, 2 ordering. Difficulty: 11 easy, 22 medium, 11 hard. 21 have an exhibit.

Check: `CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-3a-` → `44 files, 0 problem(s)`. The correct answer is the longest option (ties included) in 10 of 32 `single` questions. Positions: a 8, b 6, c 10, d 8.

## Sources read

- With `curl`, searched for the points used, not read in full: NIST SP 800-61 Rev. 3 (DE, RS and RC tables read), 800-86, 800-92, 800-150, 800-184; Cisco XDR (Incidents, Response, About Automation); Secure Endpoint User Guide (isolation, IP isolation allow lists); Splunk (About SOAR, approvals, cases, risk-based alerting); Microsoft (Revoke user access, response actions on a device, emergency access accounts); MITRE ATT&CK T1114.003, T1498.001, T1550.004; STIX 2.1 (`valid_until`).
- `www.cisco.com` with WebFetch, each call alone in its message: ISE 3.4 Threat Containment (two parts; no description of adaptive network control in the extracts, not cited), ISE 3.2 Maintain and Monitor (first 100,000 characters: quarantine, wired and wireless, shutdown for wired only; cited). One web search limited to `www.cisco.com` ran beside a local command.
- The Microsoft Learn pages contain a pointer to an `llms.txt` file. Not followed.

## Rules applied

- No question asks whether a tool belongs to incident handling or incident response.
- SIEM, SOAR or XDR: the stem gives the deciding fact (missing integration, no one to write rules, connectors for all tools).
- The behavior of an unanswered approval, the ranking rule, the declaration criteria and the conditions for automation are in the exhibits.

## Doubts (priority for the review)

- `sdsi-3a-app-own-session`: the behavior of the application is in the exhibit; the general rule comes from Microsoft's page on Entra ID.
- `sdsi-3a-quarantine-by-nac`: source for ISE 3.2; the same section wasn't found in the 3.4 guide.
- `sdsi-3a-handling-decisions`: NIST says that escalation "generally" and elevation "usually" have these meanings; the stem says that the SOC uses the words as NIST does.
- `sdsi-3a-order-database-online`: the attack through the allowed database flow stays open; the explanation says so.
- `sdsi-3a-connector-rights`, `sdsi-3a-mass-isolation-limit`, `sdsi-3a-playbook-safeguards`: design judgments; the deciding facts are in the stem, and NIST supports only the principle (least privilege, manual action beside automation).

## Chapter to complete / correct

Chapter `31-soc-incident-tools`, nothing wrong found. To complete:

- Section "Response tools", after "The stolen password still works elsewhere" (row "A laptop with an agent"): add that a password change doesn't end an open session, and that an application's own session must be ended in the application. Source: https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access
- Section "Handling tools", row "Old indicators cause false alerts": add the end of validity of an indicator (`valid_until`). Source: https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html
- Section "Handling tools", row "Case management": add the information that NIST asks to track (summary, indicators, state and time frame of each action, next steps) and the difference between escalation and elevation. Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (RS.MA, RS.MA-04)
- Section "Response tools": add that observing an attacker in a sandbox delays the containment and is first discussed with the legal department. Same source (RS.MI).
