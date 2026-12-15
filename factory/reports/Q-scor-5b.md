# Q-scor-5b — questions report (2026-12-15)

48 standalone questions in `content/scor/questions/endpoint/`, prefix `scor-5b-`, English only, all `status: draft`.

| Objective | Count | single | multi | dragdrop | ordering | easy / medium / hard |
| --- | --- | --- | --- | --- | --- | --- |
| 5.3.1 | 24 | 18 | 3 | 2 | 1 | 6 / 12 / 6 |
| 5.4.1 | 24 | 17 | 5 | 1 | 1 | 6 / 12 / 6 |

16 questions carry an exhibit: an ISE authorization rule table, a posture policy rule, a pre-posture downloadable ACL (layout from the redirectionless posture tech note), and summaries of a DAP record, a script condition, posture settings, inventories, deployment notes and Secure Malware Analytics report contents. No command output is shown: report contents are given as prose bullets, because no fetched page shows their text layout.

Checks: `CERT=scor npx tsx factory/validate.ts --prefix scor-5b-` gives 48 files, 0 problem(s). `npm run -s content:validate -- --cert scor --prefix scor-5b-` gives 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-15)

- Cisco ISE 3.3 Administrator Guide, Compliance chapter. Used for posture types, agentless prerequisites and limits, the temporal agent, requirement types, timers, posture lease, grace period, PRA, Default Posture Status, compliance module versions, condition types, script conditions and AMP Enabler.
- Tech note 220394, Implement ISE Redirectionless Posture. Used for the Call Home List, connectiondata.xml, the pre-posture DACL, `Session PostureStatus` and the role of CoA.
- Secure Client 5.1 admin guide:
  - Deploy: modules, deployment methods, admin rights, Endpoint DLP predeploy only, install and uninstall order.
  - Configure Posture: client-side vs server-side evaluation, Stealth mode, continuous reassessment, Secure Firewall Posture.
  - Umbrella Roaming Security.
  - Configure Network Access Manager.
  - Configure AnyConnect VPN: SBL and TND.
- NVM Collector guide 5.1.x.
- Threat Defense use case "Assess Endpoint Compliance Using Cisco Secure Client ISE Posture Module and Cisco Secure Firewall Management Center".
- FMC 7.6 Dynamic Access Policies.
- Secure Endpoint User Guide (PDF, 2026). Used for File Analysis limits, quotas, the report sections, Magic Type, threat score, indicator colors and Automatic Analysis.
- Secure Malware Analytics product page and integrations page. The Threat Grid Cloud data sheet was read but not cited.

## Doubts and choices

- **Overlap with other batches.**
  - `scor-2e-dap-behavior` already tests DAP priority, precedence, the posture package and its minimum version. The DAP questions here test endpoint criteria AND/Lua logic and the choice of solution when there is no ISE.
  - `scor-5a-usb-device-control` uses Secure Endpoint device control, so no USB posture question was written (replaced by `stealth-tradeoff`).
  - `scor-5c-ev-prevalence-analyze-order` covers the Analyze prerequisites (File Repository, administrator), so `auto-analysis-statements` tests the 4-hour cycle and the 80 % quota share instead.
- **Grace period:** ISE grants it to a previously compliant device "with an unexpired cache" (of the last known compliant status). The stem says the laptops were compliant at their last assessment but does not state the cache setting. A reviewer may want that detail added.
- **`Session PostureStatus` with values Compliant, NonCompliant and Unknown:** only `NOT_EQUALS Compliant` appears verbatim, in tech note 220394. The three statuses come from the FTD use-case page. The authorization table exhibit follows that form; the exact dictionary attribute name was not confirmed (as noted in C-scor-6).
- **Uninstalling the AnyConnect VPN module:** this comes from one sentence of the Deploy page: it "removes all modules except Duo Desktop and ThousandEyes". DART is left out of that question because it is uninstalled separately, last.
- **Secure Client "Cisco Secure Endpoint" module as a deployment method:** the support is the Deploy page (the module needs a client profile in `%ProgramData%\Cisco\AMP`), the chapter, and the product page ("Cisco Secure Endpoint module"). No page describes the install sequence. AMP Enabler comes from the ISE 3.3 guide.
- **Endpoint DLP:** "predeploy only" comes from the Deploy page. Cloud management is deliberately not offered as an option.
- **Continuous reassessment "Full Agent only":** this is the Secure Client guide's wording. Whether Agent Stealth counts as the full agent is not stated, so stealth is not used in that question.
- **Secure Malware Analytics:**
  - The threat score scale and the indicator count are left out, because Cisco pages contradict each other (450 vs 1000+).
  - The feed formats come only from the older Threat Grid data sheet and are not tested.
  - Glovebox is listed in the cloud Premium subscription, but the appliance guide also mentions Glovebox, so no question ties Glovebox to a subscription tier.
- **No answer depends on any contradictory fact logged in cisco4-pipeline.md:** RADIUS ports, DLP classifications, Investigate scores, Trust Monitor, zero-trust product mapping, or the ETD Read mode.
