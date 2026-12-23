# FIX-sdsi-course-4: SDSI course, chapters 31 to 36, and their quizzes (2026-12-23)

7 files changed: 6 chapters, 1 quiz. No answer key, id, objective, type or difficulty changed; everything stays `status: draft`. No bank question changed: no correction makes one wrong. `check-cert`: 0 problems. `check-quiz`: 0 problems, 0 warnings. `content:validate -- --cert sdsi`: 0 problems, 1 warning on the reference of `sdsi-3b-admin-reads-mail`, a bank question outside this scope.

## Changed files

- `chapters/31-soc-incident-tools.en.md`:
  - account disabled first, sessions revoked next, session created by an application itself: https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access
  - quarantine for wired and wireless, port shutdown for wired only and reopened by hand: https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_maintain_monitor.html
  - case record, escalation and elevation, sandbox discussed with the legal department, inventory entry behind a playbook branch: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (RS.MA, RS.MA-04, RS.MI)
  - end of validity of an indicator: https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html
  - maximum number of automatic isolations: https://docs.amp.cisco.com/en/SecureEndpoint/Secure%20Endpoint%20User%20Guide.pdf (Endpoint Isolation Automated Action)
- `chapters/32-design-changes-risk.en.md`:
  - accounts of last resort, lockout provoked by an outsider, remaining capacity, shared lines, loss of keys, diversity: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf (AC-2, AC-7, CP-2(2), CP-8(2), SC-12(1), SC-29)
  - updates on a small group first: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf
  - interval of point-in-time copies: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-209.pdf (4.2.3)
  - rights on request: https://attack.mitre.org/mitigations/M1026/
  - supplier that stops its activity: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-161r1-upd1.pdf
  - direction of the connection: design reasoning, tested in `sdsi-qz-32-10`
- `chapters/33-design-changes-incident.en.md`:
  - registration of a second factor: https://attack.mitre.org/techniques/T1098/005/ and SP 800-53 (IA-5)
  - deployment tool: https://attack.mitre.org/techniques/T1072/ and https://attack.mitre.org/mitigations/M1026/ (two approvals)
  - service account: https://attack.mitre.org/techniques/T1558/003/
  - open resolver: https://www.rfc-editor.org/rfc/rfc5358.txt
  - script of a supplier: https://cheatsheetseries.owasp.org/cheatsheets/Third_Party_Javascript_Management_Cheat_Sheet.html
  - system-level backups: SP 800-53 (CP-9)
  - silent source: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-92.pdf (5.5)
  - local account of the same name as a directory account: tested in `sdsi-qz-33-10`
- `chapters/34-mitre-capec.en.md`: search for the same weakness in other applications, https://capec.mitre.org/about/use_cases.html (UC-3); limit of a rule per source address, https://capec.mitre.org/data/definitions/600.html
- `chapters/35-rmf-safe.en.md`:
  - https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf : early assessment (introduction of chapter 3), supplemented common control and results given to the owners (P-5, S-2), own set of controls (S-1), plan as built (I-2), original result kept (A-5), short authorization, authorization to use and ongoing authorization (Appendix F), disposal (M-7)
  - corrected: the chapter spoke of a "full" reauthorization; Appendix F allows a complete or a targeted review
  - flows between systems, several physical designs: https://www.cisco.com/c/en/us/solutions/collateral/enterprise/design-zone-security/safe-secure-dc-architecture-guide.html
  - service level agreement: https://www.cisco.com/c/en/us/solutions/collateral/enterprise/design-zone-security/safe-overview-guide.html
- `chapters/36-compliance-documents.en.md`:
  - **GDPR scope corrected** in the table, the exam trap and the key point, and made consistent in the exam trap on the water company and in step 2 of the method. Source: https://commission.europa.eu/law/law-topic/data-protection/data-protection-explained_en ("When and to whom does EU data protection law apply?"). The same page covers free services, targeting and anonymised data
  - provider with a purpose of its own: conclusion from the definition of the controller, https://learn.microsoft.com/en-us/compliance/regulatory/gdpr
  - HIPAA, cloud provider of a business associate and employment records: https://learn.microsoft.com/en-us/compliance/regulatory/offering-hipaa-hitech and https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-66r2.pdf
  - NIS2 sectors: https://digital-strategy.ec.europa.eu/en/policies/nis2-directive and the Commission's FAQ on NIS2
  - DORA, contract provisions and register: https://www.eiopa.europa.eu/digital-operational-resilience-act-dora_en
  - FedRAMP per service offering: https://learn.microsoft.com/en-us/compliance/regulatory/offering-fedramp
  - PCI DSS, security services, redirection server, jump host, order of the work, date of the guidance: https://listings.pcisecuritystandards.org/documents/Guidance-PCI-DSS-Scoping-and-Segmentation_v1_1.pdf ; recordings of calls: https://listings.pcisecuritystandards.org/documents/Protecting_Telephone_Based_Payment_Card_Data_v3-0_nov_2018.pdf (5.2.6)
  - SOC 2, criteria and controls left to the customer: https://learn.microsoft.com/en-us/compliance/regulatory/offering-soc-2
  - ISO/IEC 27002: https://learn.microsoft.com/en-us/azure/compliance/offerings/offering-iso-27001
  - building automation: https://www.isa.org/standards/isa-62443-series-of-standards
- `quizzes/33-design-changes-incident.yaml`: `sdsi-qz-33-05`, the stem now gives the limit of the passkeys (sign-in only on the device that holds them), because the answer rested on general knowledge. References unchanged.

## Quizzes reread without a change

31, 32, 34, 35, 36 and the nine other questions of 33: the deciding facts named in the doubts of the QZ reports are in the stems or exhibits, or now in the chapters. `sdsi-qz-36-06` agrees with the corrected chapter.

## Not confirmed / left as is

- EUR-Lex: one request (GDPR), empty answer (status 202, 0 bytes), not repeated. The Commission page replaces it, but its host `commission.europa.eu` isn't in `lib/vendors.ts`. The page isn't linked in chapter 36 and isn't a reference of `sdsi-qz-36-06`, whose Microsoft page doesn't cover the criterion of establishment. To add if the host is accepted.
- Three guessed or older addresses on `commission.europa.eu` were tried: two answered 404, one 429; not repeated.
- DORA, tested exit plan: not on the EIOPA page, so not added.
- One device that provides several SAFE capabilities (`sdsi-3d-eighty-shops-one-shelf`): no page says it; not added, the stem gives the fact.
- "New to CAPEC" exchanges the descriptions of the two views: the chapter still follows the page of each view.
- Copies kept longer than an intrusion can stay hidden: SP 800-209 asks to define the retention and says this reason for logs; for copies, it is design advice.
- CMMC: one row, scope only, not reread.
- Lengths (`wc -w`): 2,357, 2,379, 2,386, 2,088, 2,391 and 2,413; without table bars and addresses, 1,823 to 2,152. A few short sentences of chapters 32, 33 and 36 were removed or shortened to compensate.

## Priority for the human review

1. Chapter 36: GDPR scope (three places), and the sentence on a provider with a purpose of its own.
2. Chapter 36: PCI DSS scope, which rests on a guidance of May 2017 written for version 3.2; the chapter now says so.
3. Chapter 31: order "disable, then revoke", and the two safeguards of automatic isolation.
4. Chapter 33: five new rows of "Incident to design change"; approval by a second person is advice, ATT&CK gives it for privileged roles.
5. `sdsi-qz-33-05`: new sentence in the stem.

## Method

Three `www.cisco.com` pages with WebFetch, each call alone in its message; WebFetch returns extracts (first 100,000 characters for the ISE guide). The other pages were downloaded to the scratch folder and searched for the points used, not read in full. No git command, no sub-agent. The `learn.microsoft.com` pages may carry a pointer to an index for language models: not used.
