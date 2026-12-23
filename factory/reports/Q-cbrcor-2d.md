# Q-cbrcor-2d: questions, CBRCOR domain `techniques` (2026-12-22)

53 questions, prefix `cbrcor-2d-`: 2.14.2 = 6 (`nw-`), 2.14.3 = 6 (`app-`), 2.14.4 = 6 (`cl-`), 2.15.1 = 12 (`tu-`), 2.16.1 = 11 (`dm-`), 2.17.1 = 12 (`si-`). Types: single 38, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 27 medium, 13 hard. Exhibits in 28. Correct letters of the single questions: a 9, b 11, c 9, d 9. The correct answer is the longest option in 9 of 38 single questions, and tied for the longest in 1 more. Check: `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-2d-` gives 0 problem, and `content:validate` gives 0 warning.

## Sources read

- NIST SP 800-53 Rev. 5 (AC-23, AU-5, AU-6, AU-9, AU-11, AU-12, SC-7, SI-4, SI-15, SI-19, SI-20), SP 800-92, SP 800-94, SP 800-61 Rev. 3, SP 800-122, SP 800-137 (definitions).
- RFC 5424, RFC 5425, RFC 5426.
- Cisco: Secure Access DLP policy, Secure Email Gateway DLP (AsyncOS 15.0), options to reduce false positive intrusions (117909), Secure Endpoint exclusions (213681).
- Snort `README.filters` and the Snort 3 rule guide, Sigma filters and rules, OWASP API1:2023, API3:2023 and the Logging Cheat Sheet.
- Splunk Help (urgency, risk-based alerting, retention, tuning, testing, throttling, Common Information Model, identity lists, event order functions).
- Microsoft Learn (tenant restrictions, PCI DSS requirement 10), AWS (S3 Block Public Access).

Not readable: the pages of `securitydocs.cisco.com` on Secure Access return only their navigation. The policy page on `www.cisco.com` was used instead, and no question depends on the actions available for each SaaS platform. Two Microsoft and NIST addresses gave 404 and are not cited. PCI DSS itself was not read: requirement 10.5.1 is quoted from the Microsoft page.

## Choices and doubts

- `dm-pci-tiers` depends on a secondary source (Microsoft Learn) for PCI DSS 10.5.1.
- `dm-two-limits` uses the settings of Splunk Enterprise. The stem names the product, because the rule "the first limit reached applies" is documented there. All values are in the exhibit.
- `tu-event-filter-type`: the stem says that a new period starts with each minute. In Snort, the period starts with the first event counted.
- `dm-untrusted-clock`: RFC 5424 only gives a hint to use the time of the collector. The stem adds that messages normally arrive in less than one second.
- `app-empty-search`: SP 800-53 (SI-15) describes the validation of output in general. The maximum number of records is an application of it, not a text of the publication.
- `si-slow-spray`, `si-clock-periods`, `si-risk-window`, `tu-shared-source`: the numbers were invented for the questions. The answers can be calculated from the exhibits.
- `nw-severity-scale` and `nw-test-message`: the scale and the rule are given in the exhibits, so no product default is needed.
- Four planned questions were replaced because another batch already tests the same decision: order of DLP rules (`2c-hst-rule-order`), masking on the server (`2c-dst-protect-in-use`), aliases of one person (`2e-ue-split-identity`) and search of the past for a new indicator (`2c-tip-look-back`).
- Close to other batches, with a different decision: `app-false-contacts` (which measure to choose) and `2c-dst-decoy-customer` (what the message proves); `tu-disposition-change` and `2e-db-false-positive-causes`; `dm-quiet-source` and `2e-db-lost-log-source`; `si-zero-results` and `1a-tl-siem-blind`.
- For batch 2f (2.24, rules that don't alert): `si-late-batch` already tests an event that arrives after the search, `si-empty-panel` missing common field names, and `tu-silent-drop` a suppressed drop rule.

## Chapter to complete / correct

Compared with chapters `26-data-loss-prevention`, `27-detection-rule-tuning` and `28-security-data-siem` as they stood on 2026-12-22: no contradiction found. Points tested and missing or incomplete:

- Chapter 26, section `network-dlp`: after "The primary actions are deliver, drop or quarantine, and delivery may add encryption." add "The gateway scans outgoing messages only. Many of its classifiers also need context near the number, such as an expiration date or the name of the issuer." (https://www.cisco.com/c/en/us/td/docs/security/esa/esa15-0/user_guide/b_ESA_Admin_Guide_15-0/b_ESA_Admin_Guide_12_1_chapter_010010.html; `nw-test-message`)
- Chapter 26, section `application-dlp`: add a row "Object-level authorization | On each request, the server checks that the record belongs to the user" (https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/; `app-invoice-owner`)
- Chapter 26, section `application-dlp`: complete the row "Audit log | User, record, action, volume, sent to the SIEM" with "and the search criteria". SP 800-53, AU-12(4), covers the audit of query parameters on personal data. (https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf; `app-audit-record`)
- Chapter 26, section `application-dlp`: add a row "Tainting | False contacts embedded in the data reveal that a copy is used elsewhere, SP 800-53 (SI-20)" and complete "Output control" with "a result that is much larger than expected is refused, SP 800-53 (SI-15)". (same URL; `app-false-contacts`, `app-empty-search`)
- Chapter 26, section `application-dlp`: add "For system tests, use anonymized data, not a copy of production." (https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf; `app-test-database`)
- Chapter 26, section `cloud-dlp`: complete "Inline, with a distinction between corporate and personal tenants" with "for example a proxy that adds the list of permitted tenants to the decrypted sign-in requests". (https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/tenant-restrictions; `cl-personal-tenant`)
- Chapter 26, section `cloud-dlp`: complete "Discovery and classification in storage, block public access, posture management" with "at account level, this block overrides the policy of each bucket". (https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html; `cl-bucket-guardrail`)
- Chapter 28, section `normalization-time`: after "A growing difference reveals a delay or a wrong clock." add "In RFC 5424, the element `timeQuality` with `isSynced="0"` says that the clock of the source isn't synchronized. The collector can then use its own time for correlation." (https://www.rfc-editor.org/rfc/rfc5424; `dm-untrusted-clock`)
- Chapter 28, section `retention-protection`: complete "Mask or drop the field at collection, limit retention" with "replace a session identifier with its hash if the events of one session must still be linked". (https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html; `dm-session-in-log`)
