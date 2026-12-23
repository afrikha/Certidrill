# Q-cbrcor-2c: questions, CBRCOR domain `techniques` (2026-12-22)

56 questions, prefix `cbrcor-2c-`: 2.10.1 = 14 (`dso-`), 2.11.1 = 12 (`tip-`), 2.12.1 = 12 (`ati-`), 2.13.1 = 12 (`dst-`), 2.14.1 = 6 (`hst-`). Types: single 41, multi 9, dragdrop 4, ordering 2. Difficulty: 15 easy, 27 medium, 14 hard. Exhibits in 26. Correct letters of the single questions: a 10, b 11, c 10, d 10. The correct answer is the longest option in 10 of 41 single questions, and tied for the longest in 5 more. Check: `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-2c-` gives 0 problem; `content:validate` gives 0 warning.

## Sources read

- NIST: SP 800-204D, 800-218 (PO.4, RV.3), 800-190 (sections 3 and 4), 800-150, 800-137 (D.1.8), 800-111 (section 3.2), 800-53 Rev. 5 (AC-11, AC-23, MP-7, SC-7(10), SC-28, SI-20).
- OWASP cheat sheets: CI/CD, secrets, threat modeling, vulnerable dependencies, SBOM, IaC. DORA pervasive security. GitLab: secret push protection, removal of a secret, approval policies, DAST browser-based analyzer, dependency and container scanning.
- STIX 2.1 (`confidence`, `valid_until`, `revoked`, sighting), FIRST TLP 2.0, Splunk (intelligence workflows, observable scores), Talos threat hunting (June 2026), ATT&CK (Domain Generation Algorithms), CISA Best Practices for MITRE ATT&CK Mapping.
- Cisco: email DLP policy (226070), Secure Access DLP policy and DLP overview, AI-powered IP detection white paper, Secure Endpoint User Guide and Device Control document.

## Choices and doubts

- **Exact data match** (`dst-own-customers-only`): the Cisco pages on EDM show only their menu in this session. The white paper only names the technique. The option describes the method, and the explanation gives the name. The mechanism (index of real records) rests on the page titles ("Index Data for an EDM", "Update the Indexed Data Set Periodically") and on the course.
- The proxy, DLP, TIP and feed tables are worksheets composed for the questions, not the output of a product. The endpoint DLP event is invented too, and its fields are generic.
- Judgement, not a standard: matches in the company's own SIEM don't raise the confidence (`tip-self-confirmation`), alert on the volume of a feed (`tip-silent-feed`), trained developers who lead threat models (`dso-design-review-queue`), narrow exception with owner and date (`dso-exception-scope`; OWASP limits the exception to one CVE).
- `hst-offline-copy`, `hst-uncovered-paths`: that an agent keeps its rules offline is general practice. The Cisco page read lists USB, Bluetooth, network shares and printers, but doesn't describe the offline behavior. In the second question, the stem lists what the agent inspects.
- `dst-theft-register`: SP 800-137 puts a lost **or stolen** laptop under data leakage. The stem names the publication and gives both definitions.
- Close to CBRFIR questions, with a different decision: shared address (`tip-derived-address`), circular reporting (`tip-self-confirmation`).
- Options that are labels (MR-1, Report 3, Incident 2) aren't in numerical order in the files.

## Chapter to complete / correct

No contradiction found with chapters 21, 25 and 26. Points tested and missing or incomplete:

- `25-devsecops`, section `supply-chain`: after "because they only list the components." add "A component missing from an SBOM is not proof that it is absent from the software." (https://cheatsheetseries.owasp.org/cheatsheets/Dependency_Graph_SBOM_Cheat_Sheet.html; `dso-advisory-inventory`)
- `25-devsecops`, section `supply-chain`, row "Vulnerable or malicious dependency": add that the package manager should use a single private registry, or a public package with the same name can replace an internal one. (https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html; `dso-public-package`)
- `25-devsecops`, section `security-tests`: add "A DAST result is worth its coverage: if the sign-in fails, only the public pages are tested." (https://docs.gitlab.com/user/application_security/dast/browser/; the sentence itself is a deduction; `dso-dast-empty-result`)
- `21-ai-analytics-threat-intelligence`, section `automate-actions`: add "A match in your own SIEM shows presence, not malice: it raises the priority of a review, not the confidence." (deduced from https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html, sections on confidence and sighting; `tip-self-confirmation`)
- `21-ai-analytics-threat-intelligence`, section `ai-driven-ti`: add a row on automatic ATT&CK mapping: "a port number alone doesn't prove the protocol, so it doesn't support a mapping to Web Protocols". (https://www.cisa.gov/sites/default/files/2023-01/Best%20Practices%20for%20MITRE%20ATTCK%20Mapping.pdf; `ati-mapping-weak-evidence`)
- `26-data-loss-prevention`, section `classification-detection`: after the sentence on the threshold, add "A threshold can count every occurrence or only different values: one number repeated twelve times is not twelve cards." (https://www.cisco.com/c/en/us/support/docs/security/secure-email-threat-defense/226070-how-to-configure-an-email-dlp-policy-in.html; `dst-count-distinct`)
- `26-data-loss-prevention`, section `loss-leakage-states`: "full disk encryption protects a computer that is **turned off**": add "if authentication is required before the system starts". (https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-111.pdf, section 3.2; `dst-disk-encryption-case`)
- `26-data-loss-prevention`, section `application-dlp` or `rollout`: add "An invented record with a unique address (tainting, SP 800-53 SI-20) shows that a copy left, not when, how or by whom." (https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf; `dst-decoy-customer`)
