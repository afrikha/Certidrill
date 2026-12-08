# Q-ccst-cyber-5b — questions CCST Cybersecurity, domain `incident` (5.3.1, 5.3.2, 5.4.1, 5.4.2)

40 standalone questions, EN + FR, all `status: draft`, in `content/ccst-cyber/questions/incident/`, prefix `ccstcyber-5b-`.

- Per objective: 5.3.1 = 10, 5.3.2 = 10, 5.4.1 = 10, 5.4.2 = 10.
- Types: single 29, multi 7 (all "Choose two.", 5 options), dragdrop 3, ordering 1. No NOTE sentence (all or nothing).
- Difficulty: 14 easy / 20 medium / 6 hard (35 / 50 / 15 %).
- Correct positions of the singles: a 7, b 8, c 7, d 7. One fixed-order item (`gdpr-72h-timeline`, chronological times, `shuffle: false`).
- Exhibits (`text` blocks in the stem) in 12 questions: two tickets (registrar, ransomware), stolen-laptop file list, timeline, asset record, HIPAA breach summary, SOC ticket, SOP excerpt, SIEM alert, two-ticket queue, trainee notes, firewall log line. All logs and alerts are generic fictional formats, not a named product's output.
- Checks: `CERT=ccst-cyber npx tsx factory/validate.ts --prefix ccstcyber-5b-` → 40 files, 0 problem(s); `npm run -s content:validate -- --cert ccst-cyber --prefix ccstcyber-5b-` → 0 problem(s), 0 warning(s).

## Overlap avoided with existing questions

Grepped `content/ccst-cyber/questions/`. Already tested elsewhere, so not repeated: PCI DSS for an online store's card data, GDPR scope for a US store selling to the EU, HIPAA ePHI on clinic laptops, data-type → regulation matching (3b); media referral and status updates, playbook version control, contact list currency, incident log entries, post-incident documentation order (4b). My 5.3.1 items test FERPA, FISMA, the nature and governance of PCI DSS, business associates, employee data under GDPR, the GDPR breach definition (loss, not only disclosure), and FERPA eligible students.

## Sources (fetched or read on 2026-12-08)

- NIST SP 800-61 Rev. 2 PDF (nvlpubs): a copy already downloaded today by another agent in the shared scratchpad, re-read: sections 2.1, 2.3.1–2.3.4 (policy, plan, procedure elements; media, law enforcement, ISACs), 3.1–3.4 (jump kit, precursors and indicators, prioritization, notification list, containment criteria, attacker identification, eradication, recovery, lessons learned "within several days", follow-up report on "cause and cost"), and the FISMA statements in the front matter.
- NIST SP 800-66 Rev. 2 PDF (nvlpubs, downloaded with curl): covered entities and business associates must comply with the Security Rule; business associates report security incidents and breaches of unsecured PHI to the covered entity.
- CISA, Federal Incident Notification Guidelines (WebFetch): one hour from identification by the top-level CSIRT, SOC or IT department; FISMA requires federal executive branch civilian agencies to notify CISA; best estimate if information is incomplete, then updates.
- studentprivacy.ed.gov/ferpa (WebFetch): funds condition, education records, eligible student (18 or postsecondary).
- PCI SSC PCI DSS page: copy downloaded today by another agent (C-ccst-cyber-5), read: entities that store, process or transmit CHD/SAD; compliance "at the discretion of organizations that manage compliance programs, such as a payment brand, acquirer". Title used: the page's H1 / og:title "PCI Data Security Standard (PCI DSS)", as in the existing bank (the HTML `<title>` is the generic site title).
- GDPR Articles 4(1), 4(7), 4(8), 4(12), 33 and 34: text checked on gdpr-info.eu (WebFetch).
- HIPAA 45 CFR 164.404(a)(2) and (b), 164.406, 164.408: text checked on www.law.cornell.edu (WebFetch).

## Doubts and points for the orchestrator

1. **References not fetched / hosts not accepted.**
   - GDPR: `eur-lex.europa.eu` serves an AWS WAF JavaScript challenge to WebFetch and curl (empty body / HTTP 202). The 7 GDPR questions cite `https://eur-lex.europa.eu/eli/reg/2016/679/oj` with the title already used in the bank ("Regulation (EU) 2016/679 (General Data Protection Regulation)"), but **I could not fetch that page**; the article text was checked on gdpr-info.eu, which is not an accepted host.
   - HIPAA deadlines: `www.hhs.gov` returns 403 (Akamai) to WebFetch. The deadlines (60 calendar days; media for more than 500 residents of a state; Secretary at the same time for 500 or more, annual log for fewer than 500) were checked on www.law.cornell.edu, which is not an accepted host. The three HIPAA notification questions (`hipaa-individual-notice`, `m-hipaa-media-secretary`, and the HIPAA target of `dd-notification-rules`) therefore cite NIST SP 800-66 Rev. 2 (accepted, fetched), which covers HIPAA's rules and business associates but **does not state the deadlines**. Suggest adding `www.law.cornell.edu` (or `www.ecfr.gov`) to `lib/vendors.ts`, or replacing the reference by the HHS Breach Notification Rule page once someone can fetch it.
2. **FISMA name.** SP 800-61 Rev. 2 names the Federal Information Security *Management* Act of 2002; the course and the questions use "FISMA" and, once, the 2014 *Modernization* Act name (`fisma-federal-agency`), as the course chapter does. No answer depends on the year or the expansion.
3. **US-CERT / CISA.** Rev. 2 says agencies report to US-CERT; the questions say CISA (current CISA page) and mention US-CERT once as history.
4. **Rev. 2 vs Rev. 3.** Every lifecycle question names Rev. 2 or "the NIST life cycle" with the four Rev. 2 phases; no answer depends on a difference between Rev. 2 and Rev. 3.
5. **PCI DSS "not a law".** `m-pci-dss-nature` and `pci-compliance-program` say PCI DSS is an industry standard, not a government law (PCI SSC page: "industry-driven"; compliance decided by payment brands or acquirers). Some US states reference PCI DSS in their own laws; the questions do not claim otherwise.
6. **FERPA and breaches.** studentprivacy.ed.gov does not address breach notification; the questions never claim FERPA has (or lacks) a breach-notification rule. In `ferpa-eligible-student` the decision to write to the rights holders is stated as the college's own choice.
7. **French.** Terms follow chapter 53 (`confinement, éradication et récupération`, `activité post-incident`, `retour d'expérience`, `kit d'intervention (jump kit)`, `précurseur` / `indicateur`, `autorité de contrôle`, `responsable du traitement`, `sous-traitant`, `personnes concernées`, `partenaire commercial (business associate)`, `entité couverte`). "community college" and "eligible student" kept in English (US terms). Exhibits are identical in EN and FR (English log/ticket text).
