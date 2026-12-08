# C-ccst-cyber-5 — course chapter 53-incident-response (EN + FR)

Files: `content/ccst-cyber/course/chapters/53-incident-response.en.md`, `.fr.md`.
Check: `npx tsx factory/check-cert.ts ccst-cyber 53-incident-response` → 0 problems; `npm run content:validate -- --cert ccst-cyber --course --chapters 53-incident-response` → 0 problem(s).

Sections: compliance-frameworks (5.3.1), reporting-notification (5.3.2), policy-plan-procedures (5.4.1), nist-lifecycle (5.4.2), lifecycle-phases (5.4.2), key-points. 5 callouts, no code block.

## Sources checked (2026-12-08)

- NIST SP 800-61 Rev. 2 PDF (nvlpubs.nist.gov copy already downloaded by another agent in the shared scratchpad, re-extracted with pdftotext): sections 2.1 (event / incident definitions), 2.3.1–2.3.4 (policy, plan, procedure elements; media, law enforcement, reporting organizations), 3.1–3.4 (jump kit, attack vectors, precursors vs indicators, documentation, prioritization factors, notification list, containment criteria, evidence log and chain of custody, eradication/recovery, lessons learned "within several days", evidence retention). Withdrawal notice: withdrawn 2025-04-03, superseded by SP 800-61r3.
- NIST SP 800-61 Rev. 3 (April 2025): CSF 2.0 six functions model. Mentioned as context only, as settled in factory/cisco2-pipeline.md.
- GDPR Art. 33(1)(2) and 34(1)(3): text quoted from gdpr-info.eu (eur-lex.europa.eu returned an empty body to curl). French wording follows the official French text of the regulation (« dans les meilleurs délais et, si possible, 72 heures au plus tard après en avoir pris connaissance ») from memory of the official text, not fetched.
- HIPAA: 45 CFR 164.404(a)(2), 164.404(b), 164.406, 164.408 via law.cornell.edu (www.hhs.gov and www.ecfr.gov refused automated access: Akamai 403 / unblock redirect).
- FISMA: www.cisa.gov/federal-incident-notification-guidelines (FISMA 2014, agencies notify CISA within one hour of identification by the top-level CSIRT/SOC/IT department).
- FERPA: studentprivacy.ed.gov/ferpa (34 CFR Part 99: education records, funds from the Department of Education, eligible student at 18 or postsecondary; no breach-notification provision on the page).
- PCI DSS: www.pcisecuritystandards.org/standards/pci-dss/ (baseline of technical and operational requirements; entities that store, process or transmit CHD/SAD; compliance required "at the discretion of organizations that manage compliance programs, such as a payment brand, acquirer").

## Doubts / left out

- PCI DSS Requirement 12.10 (incident response plan, notification of payment brands and acquirers): the standard PDF is behind the PCI document library agreement (HTML returned), so the requirement number and its contents are **not** in the chapter; the chapter only says notification follows the brands' and acquirer's compliance programs.
- HIPAA business-associate deadline (164.410) not fetched: the chapter only says covered entities and business associates are in scope, no BA deadline.
- HIPAA covered-entity list simplified to "health plans, healthcare providers, clearinghouses" (the rule covers providers that conduct certain transactions electronically).
- GDPR territorial scope written loosely ("including some based outside the EU"); Art. 3 not fetched.
- "US-CERT (today CISA)": the 2012 guide names US-CERT; the CISA page confirms agencies now report to CISA.
- Length: EN about 1,900 words, above the BRIEF's fundamentals range (600–1,200) but inside 1,300–2,200; peer CCST Cybersecurity chapters are 1,500–2,500 words (the architect planned with a 2,200 ceiling). Trim in FIX if the fundamentals range must apply.
- French: no ccst-cyber glossary yet. Choices: « confinement, éradication et récupération », « activité post-incident », « retour d'expérience (lessons learned) », « kit d'intervention (jump kit) », « précurseur / indicateur », « chaîne de possession » (as in objectives.yaml 5.2.4), « autorité de contrôle », « personnes concernées », « responsable du traitement », « sous-traitant ». English phase names kept in parentheses at first mention. The FR table adds « la CNIL en France » to the supervisory-authority cell (not in EN).
- Hosts used for verification but not in `lib/vendors.ts`: gdpr-info.eu, www.law.cornell.edu (no reference links were put in the chapter, so nothing to add unless a FIX wants links).
