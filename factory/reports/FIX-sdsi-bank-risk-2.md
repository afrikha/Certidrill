# Report FIX-sdsi-bank-risk-2 (batches 3c and 3e)

All 93 questions `sdsi-3c-` (50) and `sdsi-3e-` (43) were reread. 17 files changed. No answer key, id, objective, type or difficulty changed.
Checks: `CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-3c-` and `sdsi-3e-`: 0 problem(s). `content:validate -- --cert sdsi`: nothing on these files (what remains: quizzes not written yet, and one warning on a reference of `sdsi-3b-admin-reads-mail`, outside this task). The correct answer is the longest option, ties included, in 8 of 37 (3c) and 10 of 32 (3e) `single`.
No page of www.cisco.com was needed or fetched. Titles of the references compared with the pages, except EUR-Lex (see below).

## Changed files

- `sdsi-3c-acquired-company-trust`: the one-way trust could be defended, because the applications already accepted federated logins. The stem now says that they use the trust today and can be changed, and that the group accepts the remaining risk. Second reference replaced by the page on trust directions. https://learn.microsoft.com/en-us/entra/identity/domain-services/concepts-forest-trust and https://attack.mitre.org/techniques/T1482/ (keep trusts to a minimum)
- `sdsi-3c-metadata-credentials-stolen`: the stem now says that the application sends a GET request and that the customer controls neither method nor headers; the token of the session-oriented version needs a PUT request. https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html
- `sdsi-3c-from-facts-to-tested-change`: the stem now gives the rule that places the assumptions before the requirements. https://csrc.nist.gov/pubs/sp/800/61/r3/final (reference unchanged; root causes read in the PDF)
- `sdsi-3c-sensor-without-traffic`: too close to `sdsi-4b-silent-source-delay`. The sensor now answers the monitoring system while it receives no traffic, so an availability check is the main distractor. Figures per hour, delay of two hours. https://csrc.nist.gov/pubs/sp/800/92/final
- `sdsi-3c-deployment-needs-two`: an attacker who controls the deployment server could avoid its approval rule. The attack now starts from an administrator's workstation in the administration network. https://attack.mitre.org/techniques/T1072/
- `sdsi-3c-mitigation-that-fits`: the exhibit shortens the entry; the stem now says that the measures are derived from it. https://capec.mitre.org/data/definitions/664.html
- `sdsi-3c-login-passed-to-file-server`: explanation limited to the file servers. https://learn.microsoft.com/en-us/windows-server/storage/file-server/smb-signing-overview
- `sdsi-3c-gateway-attacked-before-login`: the answer now says that the internal firewall opens few flows. https://attack.mitre.org/techniques/T1190/ (reference unchanged)
- `sdsi-3c-update-with-valid-signature`: explanation, rights to read the counters only. https://attack.mitre.org/techniques/T1195/002/ (reference unchanged)
- `sdsi-3c-service-password-guessed`: the exhibit now speaks of failed logons of this account, not of the whole domain. https://attack.mitre.org/techniques/T1558/003/ (reference unchanged)
- `sdsi-3e-donations-by-phone`: second reference replaced by the PCI supplement on telephone payments, which says that recordings with card data must be protected under PCI DSS (5.2.6). https://listings.pcisecuritystandards.org/documents/Protecting_Telephone_Based_Payment_Card_Data_v3-0_nov_2018.pdf
- `sdsi-3e-controls-left-to-the-customer`: reference replaced by the page that defines the user entity responsibilities. https://learn.microsoft.com/en-us/compliance/regulatory/offering-soc-2
- `sdsi-3e-two-hundred-shops`: the stem now says that the application at headquarters has no connection to the card systems; otherwise the scope of the stock computers could be disputed. Answer shortened. https://listings.pcisecuritystandards.org/documents/Guidance-PCI-DSS-Scoping-and-Segmentation_v1_1.pdf
- `sdsi-3e-match-regulatory-scenarios`: t5 could be read as profiles stored in Ireland; now players in Ireland. https://learn.microsoft.com/en-us/compliance/regulatory/gdpr
- `sdsi-3e-company-in-eu-foreign-patients`: the explanation no longer says that GDPR has only two cases. https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng (reference unchanged, not readable in this pass)
- `sdsi-3e-second-service-same-provider`: answer shortened. https://learn.microsoft.com/en-us/compliance/regulatory/offering-fedramp
- `sdsi-3e-mailing-service-own-ads`: title of the Microsoft reference without the site name. https://learn.microsoft.com/en-us/compliance/regulatory/gdpr

## Doubts settled without a change

- `3c-audit-trail-stopped-first`: AWS says that users of member accounts can't delete, stop or change an organization trail.
- `3c-second-public-container`: AWS says that the organization level overrides the account settings and that the most restrictive setting applies.
- `3c-condition-to-remove`, `3c-one-of-several-weaknesses`, `3c-first-pattern-to-treat`: prerequisites, weaknesses and the four typical severities compared with the CAPEC entries.
- `3c-attacker-registers-first`: ATT&CK advises limiting the first registration to trusted places or devices.
- `3c-one-door-to-three-zones`, `3c-hosts-opened-by-directory`: design judgments; the stem or the exhibit gives the deciding facts.
- `3e-metal-parts-workshop`: the Azure page says that a prime contractor must validate its subcontractors before the award. Nothing else on CMMC decides.
- `3e-bank-in-two-lists`, `3e-two-entities-under-nis2`, `3e-monitoring-provider-clients`, `3e-three-subsidiaries-one-directive`, `3e-district-heating-company`: confirmed by the Commission's FAQ on NIS2 (DORA for the risk management and reporting of credit institutions, list of sectors, size, state of establishment). Its address isn't accepted by `lib/vendors.ts` (only `/en/policies/`), so it isn't cited.
- `3e-service-opened-three-weeks-ago`: Microsoft Learn says that Type 1 audits don't look back over a period.
- `3e-sports-watch-cloud`, `3e-hospital-systems-in-scope`, `3e-dictated-notes-chain`: roles, exclusion of employment records and subcontractors confirmed in SP 800-66 Rev. 2 and on Microsoft Learn.
- PCI scope questions (order of the activities, redirection server, services to the card environment, flat network): confirmed in the guidance.
- Figures recomputed: 400 requests per second, nine days of recovery, age of the backup copies.

## Close pairs kept

- `3c-second-public-container` and `4b-wrong-before-logging` (opposite results on a daily search): one must prevent any case, the other must find spaces that are already public within a day. Each stem says so.
- `3c-sensor-without-traffic` and `4b-silent-source-delay`: after the change, type of check against choice of the delay.
- `3c-update-with-valid-signature` and `3b-signed-but-harmful-update`: effects on one server against number of shops hit at once.
- `3c-all-copies-infected` and `3a-which-backup`: schedule against choice of a copy.
- `3c-hosts-opened-by-directory` and `3a-consoles-behind-directory`: new design of the hosts against access to the SOC tools during an incident.
- `3c-container-attacked-again` and `4b-base-image-corrected`: both rebuild an image; corrected library after repeated attacks, against thirty services on a corrected base.
- `3c-second-attack-without-volume` and `2a-expensive-search-page`: cost of one request against a limit per address; the exhibits rule out the other answer.
- `3c-attacker-registers-first` and the `1a-id-` questions: registration of the first factor, tested nowhere else.
- Inside 3e: `tracking-without-sales`, `free-language-app`, `which-company-targets-eu` (three different reasons); `three-systems-outside-card-zone`, `report-server-in-october` (which systems, against what to do after a change).

## Not confirmed / left as is

- EUR-Lex returned an empty page in this pass (GDPR, NIS2, DORA). The references stay: the author of the batch read these texts on 2026-12-23. The points on GDPR (territorial scope, anonymous data, processor treated as controller) and on the contents of DORA contracts were not reread.
- The text of PCI DSS 4.0.1 is refused (403), not worked around. The scope rests on the guidance of May 2017; only the sentence on entities that could affect the card environment was read on the current page of the standard.
- The Commission proposed amendments to NIS2 on 20 January 2026 (its NIS2 page). No question depends on them today.

## Priority for the human review

- `sdsi-3c-acquired-company-trust`: replacing the trust by federation is a design judgment; no page prescribes it.
- `sdsi-3c-sensor-without-traffic`, `sdsi-3c-deployment-needs-two`: new situations, never reviewed.
- `sdsi-3c-metadata-credentials-stolen`: the answer holds only while the attacker controls neither method nor headers, as the stem says.
- `sdsi-3c-from-facts-to-tested-change`: the order follows from the stem, not from a standard.
- `sdsi-3e-data-set-for-analysts`: whether coded data is personal data for a recipient without the key is debated; the stem gives the recipient the means to identify. Keep these facts.
- `sdsi-3e-company-in-eu-foreign-patients`, `sdsi-3e-mailing-service-own-ads`: rest on the GDPR text, not readable in this pass.
- PCI DSS scope questions: guidance of May 2017, written for version 3.2.

## Chapter to complete / correct

- Chapter 36 (`36-compliance-documents`), after "so are the systems connected to them": recordings of calls in which a card number is read aloud contain card data and must be protected. Source: https://listings.pcisecuritystandards.org/documents/Protecting_Telephone_Based_Payment_Card_Data_v3-0_nov_2018.pdf (5.2.6)
- Chapter 33 (`33-design-changes-incident`), section `verify-the-change`: a sensor can run and answer while it receives no traffic; compare its records with the usual number. Source: https://csrc.nist.gov/pubs/sp/800/92/final (monitoring of the logging status)
