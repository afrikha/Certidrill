# C-sdsi-6 — report (2026-12-22)

Four chapters, English only: `31-soc-incident-tools` (3.1.1, 3.1.2), `32-design-changes-risk` (3.2.1), `33-design-changes-incident` (3.3.1), `34-mitre-capec` (3.4.1). Each has at most 2,200 words, a decision table and a worked example.

## Sources read

Downloaded with `curl` and searched for the points used (not read in full), except the last line.

| Subject | Source |
|---|---|
| CSF functions, triage by risk, automatic and manual containment, duration of a measure, root cause, checks before and after a restore, lessons shared early | NIST SP 800-61 Rev. 3, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (tables 2 and 3: DE.AE, RS.MA, RS.AN, RS.MI, RC.RP, ID.IM) |
| Two objectives before the recovery, access kept through the directory | NIST SP 800-184, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-184.pdf (2.2, 2.3.4) |
| Volatile data before power-off; disconnecting can lose data | NIST SP 800-86, https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf (5.2.1) |
| Risk factors, predisposing condition, scale of table I-2 | NIST SP 800-30 Rev. 1, https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf |
| Accept, avoid, mitigate, share or transfer; a transfer lowers neither likelihood nor harm | NIST SP 800-39, https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-39.pdf (task 3-1) |
| Compensating control, event-driven triggers | NIST SP 800-37 Rev. 2 (glossary, appendix F) |
| Definition, benefits by stage, levels, views, "no entry for DoS" | https://capec.mitre.org/about/index.html, /about/glossary.html, /about/new_to_capec.html, /about/use_cases.html, /data/definitions/1000.html and 3000.html |
| CAPEC against ATT&CK | https://capec.mitre.org/about/attack_comparison.html |
| Entries used | CAPEC-1, 7, 22, 66, 94, 248, 560, 600 (`/data/definitions/<n>.html`): names, levels, prerequisites, mitigations, CWE and ATT&CK links |
| CWE, ATT&CK T1078 | https://cwe.mitre.org/about/new_to_cwe.html, https://attack.mitre.org/techniques/T1078/ |
| Cisco XDR incidents, common indicators, priority score | https://docs.xdr.security.cisco.com/Content/Incidents/incidents.htm |
| Splunk SOAR definition and approvals | https://help.splunk.com/en/splunk-soar/soar-cloud/use-soar-cloud/introduction/about-splunk-soar-cloud and `.../get-started-using-splunk-soar-cloud/approve-actions-before-they-run-in-splunk-soar-cloud` |
| Quarantine through ISE (one WebFetch, alone in its message, partial extract) | https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_threat_containment.html |

## Doubts (no question may depend on these)

- **Handling against response tools**: the split of chapter 31 is ours, and the chapter says so. No question on which group a tool belongs to.
- **SIEM, SOAR, XDR**: products overlap (an XDR automates, a SIEM can include SOAR). The stem must state the deciding fact, for example "the XDR has no integration for this application". SP 800-61 Rev. 3 itself names SOAR among the tools that monitor and correlate events: never make "SOAR can't correlate" the reason of an answer.
- **Unanswered approval**: "expires and doesn't run" is the behavior of Splunk SOAR for an asset with approvers. State the behavior in the stem for another product or a generic SOAR.
- **Isolation and memory**: SP 800-86 says that disconnecting from the network can also lose information. Don't write that isolation preserves all evidence; only that power-off loses volatile data.
- **Which risk response is cloud or outsourcing**: NIST separates sharing (a part) from transfer (all). Use insurance for transfer; don't ask to choose between the two words for a cloud provider.
- **Risk level**: other matrices exist. Show the scale, or the resulting level, in the exhibit.
- **CAPEC**: likelihood and severity are typical values of the entry. Not every entry has an ATT&CK link. The Domains and Mechanisms descriptions are swapped in the text of the "New to CAPEC" page; the chapter follows the objective of each view's own page. Don't ask for the number of patterns, the release or an identifier alone.
- **Design judgments of ours**, not quotes: the order of the changes at the end of chapter 33, the three questions "automate or ask", the "failed assumption" table, the four attacks out of five that pass a firewall allowing only HTTPS. Questions on them need the deciding fact in the stem.

## Notes

- No instruction addressed to an AI was seen in the parts read.
- Two guessed addresses (XDR "about", a Splunk page) answered 404 and were not used.
- Chapters 35, 42, 43 and 110 are referred to by number, not repeated.
