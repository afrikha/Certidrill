# Q-sdsi-3e — report (2026-12-23)

43 questions in `content/sdsi/questions/risk/`, prefix `sdsi-3e-`: 3.5.1 23, 3.5.2 20. Types: 32 single, 7 multi, 3 dragdrop, 1 ordering (the mix of the task adds up to 42: one more single). Difficulty: 11 easy, 21 medium, 11 hard. 13 exhibits. `CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-3e-`: 0 problem; `content:validate`: 0 problem, 0 warning. The right answer is the longest option in 10 of 32 `single`; positions 8 a, 8 b, 8 c, 8 d.

## Sources

- Downloaded with `curl` and searched for the point, not read in full: GDPR, NIS2 and DORA texts on `eur-lex.europa.eu` (readable today, unlike in the earlier reports); Commission page on NIS2 and its FAQ; EIOPA (DORA); PCI SSC standard page and scoping guidance; ISA 62443 page; SP 800-66 Rev. 2, SP 800-171 Rev. 3; Microsoft Learn compliance pages (GDPR, HIPAA, FedRAMP, PCI DSS, SOC 1, 2, 3, ISO/IEC 27001; Azure pages on CMMC, SOC 2, ISO/IEC 27001); `dora.dev`.
- `www.cisco.com`: no page fetched, none was needed.
- Refused: `www.ftc.gov` (403), not worked around. Not found: a guessed Microsoft Learn CMMC page (404); the Azure page was used instead.
- Microsoft Learn pages carry a pointer to an index for language models (`llms.txt`): not used.

## Doubts, to check first in review

- `sdsi-3e-data-set-for-analysts`: whether coded data is personal data for a recipient without the key is debated. The stem therefore gives the recipient the list of card numbers with names, and the table of codes in design 2. Keep these facts if the question is edited.
- `sdsi-3e-metal-parts-workshop` (CMMC): purpose and scope only. The Azure page describes the program at the rulemaking stage and is old; no level, date or assessment type is asked.
- `sdsi-3e-bank-in-two-lists`: DORA in place of NIS2 for ICT risk and incident reporting, from the Commission's FAQ and NIS2 (specific acts of a sector). The stem gives the size, the sector and ICT risk.
- `sdsi-3e-two-entities-under-nis2`: the stem excludes the cases where the size doesn't matter; without this sentence, the small electricity supplier could be disputed.
- PCI DSS scope questions rest on the council's guidance of May 2017, written for version 3.2 (same doubt as C-sdsi-7). The scope sentence on entities that could affect the card environment was read on the current page of the standard.
- `sdsi-3e-donations-by-phone`: that the recordings store card data follows from the stem (number read aloud, calls kept) and the definition of the scope; the pages cited don't name call recordings.
- `sdsi-3e-sports-watch-cloud`: conclusion from the list of covered organizations in SP 800-66; no page on such a product could be read.
- `sdsi-3e-service-opened-three-weeks-ago`: definition of Type 1 from Microsoft Learn (report at a date, no period).
- No question depends on the regulatory or industry group of a document. FedRAMP and CMMC are only offered with documents that fail the stem for another reason.

## Neighbouring questions

- Compared with the stems of 1a to 2c, 3a, 3b and 3d present at the time: none tests the choice of a compliance document.
- CBRCOR 1.4 (`cbrcor-1b-*`) covers the same documents. The decisions already used there (US shop with EU customers, billing company under HIPAA, agency that still authorizes, hotel card environment, cloud attestation of a merchant, SOC 1 for payroll, SOC 3 for a website, ISO certificate scope) were avoided.
- Closest pairs inside the batch: `tracking-without-sales`, `free-language-app` and `which-company-targets-eu` (three reasons for GDPR outside the EU); `three-systems-outside-card-zone` and `report-server-in-october` (which system is in scope, against what to do after a change).

## Chapter to complete / correct

Chapter `36-compliance-documents`:

- **To correct**, table "Regulatory documents", GDPR row: "Personal data of people in the European Union, in any sector", and key point "GDPR: personal data of people in the EU." Incomplete: the regulation also covers every processing by an organization established in the EU, wherever the persons and the servers are. The exam trap "The people matter, not the place of the server" needs the same addition. Source: https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng (territorial scope).
- After "the **processor** acts on its behalf": a free service and the monitoring of behavior are enough; a website that is only visible isn't; anonymous data is outside; a processor that decides on its own purpose is treated as a controller. Same source.
- HIPAA bullet: a cloud provider that is a subcontractor of a business associate is concerned; employment records held as an employer are excluded. Sources: https://learn.microsoft.com/en-us/compliance/regulatory/offering-hipaa-hitech and https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-66r2.pdf (glossary).
- NIS2 row, "Energy, transport, water, health, digital infrastructure, public administration": add managed (security) service providers and postal services. Source: https://eur-lex.europa.eu/eli/dir/2022/2555/oj/eng (annexes).
- DORA bullet: register of ICT contracts and tested exit plan. Source: https://eur-lex.europa.eu/eli/reg/2022/2554/oj/eng
- FedRAMP bullet "makes a security assessment reusable by several agencies": the certification concerns one service offering, not the whole provider. Source: https://learn.microsoft.com/en-us/compliance/regulatory/offering-fedramp
- After "so are the systems connected to them": also the systems that provide a security service (updates, logins, jump host) and a web server that redirects to a payment page; order of the scoping activities. Source: https://listings.pcisecuritystandards.org/documents/Guidance-PCI-DSS-Scoping-and-Segmentation_v1_1.pdf
- SOC 2 bullet "**SOC 2** has two types": a report covers only the criteria that it names, and lists the responsibilities of the customer. Source: https://learn.microsoft.com/en-us/azure/compliance/offerings/offering-soc-2
- ISO/IEC 27001 bullet: ISO/IEC 27002 gives guidelines, without certification of an organization. Source: https://learn.microsoft.com/en-us/azure/compliance/offerings/offering-iso-27001
- IEC 62443 row, "Factory, power plant, controllers": also the controllers of buildings. Source: https://www.isa.org/standards/isa-62443-series-of-standards
