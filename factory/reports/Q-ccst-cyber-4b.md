# Q-ccst-cyber-4b — report

**Output:** 45 standalone questions in `content/ccst-cyber/questions/risk/`, prefix `ccstcyber-4b-`, all `status: draft`, English and French.

- Five per objective: 4.2.3, 4.2.4, 4.2.5, 4.2.6, 4.3.1, 4.3.2, 4.3.3, 4.3.4, 4.3.5.
- Types: single 32, multi 8, dragdrop 3, ordering 2. The task's mix adds up to 46, so I wrote one fewer single to reach 45.
- Difficulty: 16 easy, 22 medium, 7 hard (35.5 / 49 / 15.5 %).
- 15 questions have a `text` exhibit: tickets, logs, a news excerpt, a TLP header, scan extracts, risk registers and the risk matrix.
- The correct answers are spread across positions: a 7, b 8, c 9, d 8 for singles. Four singles keep a fixed option order because their options are times, IDs or levels in ascending order.
- No answer relies on a scoring NOTE.
- Check: `CERT=ccst-cyber npx tsx factory/validate.ts --prefix ccstcyber-4b-` reports 45 files, 0 problem(s). `npm run content:validate -- --cert ccst-cyber --prefix ccstcyber-4b-` reports 0 problem(s) and 0 warning(s).

## Sources fetched (2026-12-08)

- NIST SP 800-30 Rev. 1 (PDF and CSRC page). Used for: assessment approaches, analysis approaches, frame/assess/respond/monitor, and Table I-2.
- NIST SP 800-39 (PDF). Used for: the definitions of risk acceptance, avoidance, mitigation, and sharing or transfer, including "risk transfer reduces neither the likelihood… nor the consequences".
- NIST SP 800-150 (PDF). Used for: security alert sources, ISACs and sharing communities, manual versus automated handling, and indicator quality.
- NIST SP 800-61 Rev. 2 (PDF). Used for: contact lists, out-of-band communication, logging only facts, status updates, the single media point of contact, protecting incident data, and lessons learned.
- FIRST TLP 2.0 page.
- CVSS v3.1 Specification Document and User Guide (section 2.1, "CVSS Measures Severity, not Risk").
- CISA KEV catalog page and CISA AIS page.
- Cisco Security Vulnerability Policy, on `sec.cloudapps.cisco.com`.
- The Cisco Firepower Management Center 6.2.3 Threat Intelligence Director chapter.
- CSRC glossary entries: risk, vulnerability, residual risk, risk tolerance, risk mitigation, threat intelligence.

## Doubts and deviations

1. **SP 800-61 Rev. 2 PDF.** The nvlpubs PDF now starts with a "Withdrawn … superseded by Rev. 3" cover page. I still used it as the reference, as the settled decision requires. No answer depends on a difference between Rev. 2 and Rev. 3.
2. **"Extremely high" level (4.3.5).** NIST SP 800-30 uses five levels, from very low to very high. I found no source on an accepted host for the four-level scale low / medium / high / extremely high.
   - Every 4.3.5 question, and the ranking question in 4.3.2, therefore gives the organization's matrix in an exhibit. It is the same matrix as course chapter 42, so no answer depends on an outside definition of the levels.
   - The handling of each level is likewise stated in the exhibit (`extremely-high-policy`).
3. **SLE / ARO / ALE are not tested.** I could not verify the formulas on an accepted host. The CSRC glossary lists only the acronym ALE, and NIST IR 8286A is withdrawn and gives no formula. Course chapter 42 teaches SLE × ARO without a fetched source: the course author should check it.
4. **STIX / TAXII (`stix-taxii-sharing`).**
   - The CISA AIS page only says "Acquire a STIX/TAXII capability… TAXII 2.1 client". It does not say which standard is the format and which is the transport.
   - The roles come from the Cisco TID guide: STIX is a format, and TID "ingests STIX feeds from a TAXII server".
   - OASIS, which publishes both standards, is not an accepted host. If wanted, the orchestrator could add `docs.oasis-open.org` or `oasis-open.github.io`.
5. **Hosts that could not be used.**
   - `www.cisco.com/.../security-vulnerability-policy.html` redirects to `tools.cisco.com`, which is not accepted. I used the `sec.cloudapps.cisco.com` URL of the same page instead.
   - `www.cve.org` is rendered by JavaScript and returned no content, so the CVE and CNA facts come from the Cisco policy page.
   - `talosintelligence.com` was blocked by Cloudflare and is not used.
6. **Possible overlap with batch 4a**, which was written at the same time.
   - **`same-vuln-two-servers` (4.3.1) and `m-rank-add-context` (4.3.2) vs `ccstcyber-4a-vm-prioritize-exposed` (4.1.1).** All three rest on the idea that exposure and exploitation weigh more than the score. Mine test vulnerability versus risk and which data to add before ranking; 4a tests which finding to fix first.
   - **My own segmentation question.** It duplicated `ccstcyber-4a-vm-unpatchable-isolate`, so I replaced it with a phishing mitigation question (`m-mitigate-phishing`).
   - **`workaround-vuln-remains` vs `ccstcyber-4a-m-interim-mitigation`.** Mine asks whether the vulnerability and the risk remain after a workaround; 4a asks which interim actions to take. These are different decisions, but a reviewer may want to check the pair.
7. **Overlap with batch 1a.** `ccstcyber-1a-dd-vuln-threat-exploit-risk` and `ccstcyber-1a-risk-reduce-impact` already cover the definitions of vulnerability, threat and risk, and likelihood versus impact. My 4.3.1 questions avoid repeating those decisions.
8. **TLP version.** The questions use TLP 2.0 (TLP:CLEAR, TLP:AMBER+STRICT), from the FIRST page. NIST SP 800-150 still prints TLP 1.0 (WHITE), so it is not cited for TLP.
9. **French terms.** I used the course's terms: « renseignement sur les menaces », « intelligence collective », « tolérance au risque », « canaux hors bande », « cadrer / évaluer / répondre / surveiller », and « pièce » for the exhibit. No `undecided` glossary term is involved. One exhibit uses « DSI » for « IT director ».
10. **Placeholders.** The phone numbers are fictional (+1 555 01xx), and the domains use `example.com`. I removed the CVE IDs I had invented for one exhibit, because they could collide with real records.
