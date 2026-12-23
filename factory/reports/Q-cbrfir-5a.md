# Q-cbrfir-5a — questions 5.1.1 and 5.2.1 (2026-12-22)

42 files in `content/cbrfir/questions/playbook/` (prefix `cbrfir-5a-`): 21 on 5.1.1 (`g-`), 21 on 5.2.1 (`p-`).
Types: 31 single, 7 multi, 3 dragdrop, 1 ordering. Difficulty: 11 easy, 21 medium, 10 hard. 16 with an exhibit.
Check: `CERT=cbrfir npx tsx factory/validate.ts --prefix cbrfir-5a-` → 0 problem(s); `content:validate` → 0 problem, 0 warning.
The correct answer is the longest option in 3 of 31 `single`; its position is spread (a 8, b 6, c 9, d 8).

## Sources read
- NIST SP 800-61 Rev. 2, Rev. 3 and SP 800-84 (PDF text), CACAO Security Playbooks 2.0 (OASIS). Read from files downloaded with curl from nvlpubs.nist.gov and docs.oasis-open.org, not with WebFetch.
- AWS Well-Architected, with WebFetch: SEC10-BP02, SEC10-BP04, SEC10-BP07, OPS07-BP04.
- Secure Endpoint User Guide, "Endpoint Isolation Automated Action": text extracted earlier by C-cbrfir-7, not downloaded again.
- No page of www.cisco.com was needed. The CISA playbooks (403 for earlier agents) were not tried and are not cited.

## Doubts
- **AWS pages (main doubt).** The four pages answer, but carry the banner "This whitepaper is for historical reference only and will be deprecated in the future", which points to the Well-Architected Framework. The two addresses guessed for the Framework version answered 404. Three pages are cited (SEC10-BP02, SEC10-BP04, OPS07-BP04). Only `p-missing-items` rests on AWS alone.
- **`p-rate-limit`.** The guide says that isolations stop when their number "is greater than" the rate limit. The exhibit therefore states that the limit "blocks further isolations", so that the answer does not depend on the exact count. The layout of the exhibit is an arrangement, not a copy of a screen.
- **`p-cacao-parallel`.** CACAO lets a platform run the branches one after the other if it cannot run them in parallel. The exhibit says that this platform runs them at the same time.
- **`g-damage-after-isolation`** only asks to interpret a timeline (the case described in Rev. 2). It does not ask whether to isolate or power off, which is unsettled.
- **Judgment, not quotes**: `p-automate-without-approval`, `p-unknown-verdict`, `p-exit-criteria`, `p-phishing-order`. The stem gives the rule or the dependency that decides.
- Playbook exhibits, logs and figures are invented.

## Chapter to complete / correct
Chapter `51-incident-response-playbooks`. No error found; four additions would support the questions:
- After "Neither NIST revision prints a mandatory list of playbook elements.": AWS publishes a list (overview, prerequisites, communication and escalation, response steps, expected outcomes). https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/sec_incident_response_playbooks.html
- After "Exercises (tabletop discussions, simulations) check people and decisions; a technical test checks that each command, account and integration works.": a tabletop exercise is discussion only, a functional exercise performs the duties in a simulated environment. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-84.pdf
- In the row "Escalation | At which threshold, to whom, how fast?": add how long to wait without an answer, and whom to call next (Rev. 2, §3.2.6). The same section has the functional impact, information impact and recoverability categories used in `g-prioritize-queue`, `g-not-recoverable` and `g-functional-category`. https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf
- After "`impact` rates what **running the playbook** may do to the organization, not the incident": `severity` rates the conditions the playbook addresses, and `priority` is inverted (1 is the highest); a `parallel` step waits for all its branches. https://docs.oasis-open.org/cacao/security-playbooks/v2.0/security-playbooks-v2.0.html
