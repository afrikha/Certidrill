# Q-cbrcor-1d: 51 questions, objectives 1.7.1 (29) and 1.8.1 (22), 2026-12-22

- Types: single 36, multi 9, dragdrop 4, ordering 2. Difficulty: easy 14, medium 25, hard 12.
- Correct answer is the longest option in 11 of 36 `single` questions.
- 29 questions have an exhibit, more than the usual third: metrics are read from tables and timelines.
- Check: `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-1d-` gives 0 problem; `content:validate` gives 0 problem and 0 warning.

## Sources read

- NIST SP 800-61 Rev. 2 (3.2 to 3.4) and Rev. 3 (2.1, 2.2, tables for DE.AE, RS, RC and ID.IM), SP 800-83 Rev. 1 (4.3, 4.4), SP 800-184 (2.3, 4), SP 800-55 Vol. 1 (3.3, 4.4).
- CISA Federal Incident and Vulnerability Response Playbooks (November 2021), containment to post-incident activities.
- Splunk Enterprise Security 8.3, SOC operations dashboard.
- PDF files were downloaded by WebFetch, then read as text on the machine.
- The metric definitions of the AWS Security Incident Response Guide were read in its PDF. The pages `/security-ir/latest/userguide/` for metrics return no text, and the PDF address is not accepted by `lib/vendors.ts`, so no question cites them. Every stem or exhibit gives the start and the end of the metric.

## Doubts

- Rev. 2 is withdrawn. It is cited for the points that Rev. 3 does not repeat (recoverability categories, chain of custody, incident metrics). Questions that depend on its vocabulary name the revision.
- `met-resolution-end-status`: the Splunk 8.3 page says "notable"; the question says "finding", as newer releases do. The settings and the incident in the exhibit are an invented, condensed layout.
- `wf-piecemeal-containment`: one coordinated containment is preferred only because the stem says that no data is leaving. The CISA text also warns about the risk of waiting.
- Inference, not quoted from a standard: the effect of hunting on the mean time to detect, the mix of severities behind a mean, the change of behavior caused by a closing time target, the change of clock start. The exhibit gives the data that decides.
- Close to other batches: `wf-authority-matrix` and `cbrcor-1a-pb-approval-deputy` both end with a deputy or delegate, but mine also asks what can be done without approval. Three first drafts (session revocation, upstream DDoS filtering, evidence before reimaging) were replaced because batches 1a and 1b already test them.

## Chapter to complete / correct

Chapter `14-incident-response-metrics`: no error found. Four points are tested here and missing from the chapter:

1. Section `apply-workflow`, after the step table. Add: "Rebuild a host instead of cleaning it when an attacker had administrator access, system files were replaced, the host is unstable after cleaning, or the extent of the infection is in doubt." Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-83r1.pdf (4.4)
2. Section `apply-workflow`. Add: "Before recovery starts in earnest, the investigation needs a basic understanding of the adversary's objective and high confidence in how access is kept; the final root cause can come later." Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-184.pdf (2.3.4)
3. Section `contain-decisions`. Add: "Give each measure a duration: emergency, temporary or permanent." and "Against a skilled attacker, isolated actions can reveal the response: map the known accesses and cut them together, unless waiting costs more." Sources: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (RS.MI) and https://www.cisa.gov/sites/default/files/2024-08/Federal_Government_Cybersecurity_Incident_and_Vulnerability_Response_Playbooks_508C.pdf (Containment)
4. Section `apply-workflow`, sentence "Two tasks run through every step". Add the four communication types of Rev. 3: coordination, notification, public communication, information sharing. Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (RS.CO)
