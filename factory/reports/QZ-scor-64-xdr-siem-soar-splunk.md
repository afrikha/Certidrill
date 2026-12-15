# QZ-scor-64-xdr-siem-soar-splunk — end-of-chapter quiz (2026-12-15)

## Result

`content/scor/quizzes/64-xdr-siem-soar-splunk.yaml`: 10 questions, English only, `status: draft`.

| # | Objective | Type | Difficulty | Decision tested |
|---|---|---|---|---|
| 1 | 6.6.1 | single | 1 | XDR Investigate (indicators → dispositions, relations graph, timeline) |
| 2 | 6.8.1 | single | 1 | CIM normalization (Network Resolution data model) for one detection across vendors |
| 3 | 6.6.1 | single | 1 | Identity telemetry (Duo authentication logs) for user, factor and result |
| 4 | 6.8.1 | single | 2 | Risk factor (user_category, ×1.5) instead of editing detections |
| 5 | 6.8.1 | single | 2 | Triage agent never overwrites an analyst's disposition |
| 6 | 6.6.1 | dragdrop | 3 | XDR pivot-menu response actions → required integration or workflow |
| 7 | 6.8.1 | ordering | 3 | SOAR flow: container, playbook start, enrichment, owner approval, action on asset |
| 8 | 6.6.1 | multi (2 of 5) | 3 | Native AI/ML: XDR agentic grouping, AITK replaces Extreme Search; traps on asset classes and UEBA |
| 9 | 6.8.1 | dragdrop | 3 | RBA design: intermediate vs finding output, sum threshold vs ATT&CK tactics, risk factor |
| 10 | 6.6.1 | multi (3 of 6) | 3 | DNS tunneling response: EDR process context, Block this domain (Umbrella), Start Isolation; traps NetFlow payload, firewall rule to the authoritative server, intermediate findings |

Formats: 5 single, 2 multi, 2 dragdrop, 1 ordering. Objectives 6.6.1 ×5, 6.8.1 ×5.

Check: `npx tsx factory/check-quiz.ts scor 64-xdr-siem-soar-splunk` → 0 problem(s), 0 warning(s) (run before and after the candidate reread); `npm run content:validate -- --cert scor` → 0 problem(s).

## Sources fetched (2026-12-15)

docs.xdr.security.cisco.com: Getting Started, Incidents, Incident Detail with AI Analysis, Detection (incident-ai-analysis-detection), Investigate, Pivot Menu, About Automation, Rules. help.splunk.com: ES 8 detections (8.5), risk scoring (8.6), RBA user guide (8.2), risk factors (8.9), agentic AI offerings (8.9), Triage and Response agents setup (8.9), AI Toolkit overview (8.9), behavioral analytics service (8.9), automate investigation response with actions and playbooks (8.5), CIM overview (6.0), Network Resolution (DNS) (6.1); SOAR (Cloud): About, Understanding apps and assets, playbook list. duo.com/docs/adminapi (authentication log fields, read from the downloaded page). www.cisco.com: What Is SIEM?, What Is XDR?.

## Overlap with the mock exam

The 20 + 20 mock questions on 6.6.1 (scor-6b-vis-*) and 6.8.1 (scor-6c-spl-*) cover most single decisions of the chapter. The quiz avoids their decisions as answers, except inside combinations:
- Q6 (t1) and Q10 (e) reuse the "Start Isolation needs Secure Endpoint" fact of scor-6b-vis-xdr-start-isolation, as one element among several.
- Q7 includes the Operates on / Active start of a playbook (scor-6c-spl-soar-auto-run-label) and the asset-owner approval (scor-6c-spl-soar-asset-approval) as steps of a sequence.
- Q9 and Q10 reuse the trap "intermediate findings never reach the analyst queue" (scor-6c-spl-queue-empty-intermediate, scor-6c-spl-findings-vs-intermediate) in a new combination.
- Q4: the mock bank uses "risk factor" only as a wrong option; here it is the answer to a different requirement.
For human review: these overlaps are by combination, not by scenario or wording.

## Doubts and facts kept out

- **ES 8 detection outputs** (pipeline note): the detections page says both that one detection cannot create both outputs and that 8.1+ event-based detections can. No answer depends on it; Q9 and Q10 only use "output set to X".
- **Risk modifiers vs risk factors**: the chapter says RBA uses "risk modifiers (for example multiplying the score for a privileged administrator)". The RBA user guide gives the ×1.5 privileged example under **risk factors**, and the risk factor page (8.9) has the field condition (user_category) and the Addition/Multiplication choice (addition applied before multiplication). Q4 and Q9 use "risk factor". FIX-course: the chapter should name risk factors for the multiplication and keep risk modifiers for the per-detection risk settings.
- **RBA examples**: "Score threshold 100 exceeded over 24 hours" and "Multiple MITRE ATT&CK tactics observed over 7 days" come from the RBA user guide (8.2) as examples, not as named default detections; Q9 describes the logic, not a detection name. The detections page says finding-based detections create groups from "7 types of outputs" without listing them: no question names a group type.
- **Triage agent**: requirements differ by version (8.5 notes: alpha and Cloud only; 8.6: Premier and SOAR pairing; 8.9: Essentials or Premier, Cloud or Cloud Connected, paired SOAR, detection enabled for AI triage, daily analysis caps). Q5 states a configuration that meets all of them. The 8.9 overview describes the Triage agent's workflow as running "through investigation and response", so no option says the Triage agent cannot respond; the wrong option b names the Autonomous Response agent's documented role instead.
- **UEBA** (Q8 d, e): the behavioral analytics page says the service works with risk-based alerting and reduces alert fatigue, but does not describe baselining. The per-entity baseline in option d's explanation comes from the chapter; option e's explanation relies on the RBA integration stated on the page.
- **Q3**: the Duo Admin API page documents the fields (user, access_device with ip, auth_device, factor, result). The page is about 590,000 characters long; WebFetch truncated it, so it was downloaded and the authentication log section read locally.
- **Q6**: the pivot-menu page says "Add to custom detections list" requires "Secure Client" (probably Secure Endpoint, as C-scor-7 noted); that action was left out. Secure Access was not offered as a distractor for "Block this domain", because the page names only the Umbrella Enforcement API and does not say whether a Secure Access integration offers the same action.
- **Q10 distractor d**: it relies on chapter 63 (the resolver forwards each tunneling query to the attacker's authoritative server), not on chapter 64.
- **XDR incident merging** (system-driven, Closed: Merged) and the verdict order (Clean ranks first) are on the Incidents and Pivot Menu pages but not in the chapter; not tested. Possible chapter addition.

## Chapter remarks (for FIX-scor-course part 3)

- "risk modifiers" vs "risk factors": see above.
- The chapter does not say that the Triage agent never overwrites an analyst's disposition, or that it works only on event-based detections enabled for AI triage; Q5 tests the first point. Add one sentence.
- Possible additions: XDR merges related incidents (newer into existing, Closed: Merged); Run Workflows requires a validated workflow and a target in the Automation target group; the AI analysis view is not produced for incidents created through the XDR API (already tested by the mock bank).
