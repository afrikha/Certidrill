# FIX-cbrcor-bank-techniques-1: correction pass, batches 2a, 2b, 2c (2026-12-22)

166 files read, 118 changed: 10 in their content (6 rewritten), 108 in reference titles only. No wrong answer key and no arithmetic error found. No retired product is a correct answer.
`content:validate -- --cert cbrcor`: 0 problem(s), 0 warning(s) for the bank. `factory/validate.ts --prefix cbrcor-2a-`, `2b-`, `2c-`: 0 problem(s).
Correct answer strictly the longest option: 9 of 43 (2a), 6 of 36 (2b), 10 of 41 (2c) single questions.

## Changed files: content

Near-duplicates rewritten with the same id, objective, type and difficulty. Some ids no longer describe the content:
- `cbrcor-2a-ga-plan-missing-fields` (same decision as `3f-mit-exception-record`): now a table of requirements and results, where two of five controls have a gap. https://csrc.nist.gov/pubs/sp/800/53/a/r5/final
- `cbrcor-2a-ga-rule-order` (same first-match decision as `2c-hst-rule-order`): now a multifactor control bypassed by a legacy mail protocol. https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-legacy-authentication
- `cbrcor-2c-dso-earliest-check` (close to `4e-cd-order-stages`): now the response to a compromised package installed by a build, five steps fixed by the rules of the stem. https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204D.pdf
- `cbrcor-2c-dst-usb-for-home` (subset of `2c-dst-theft-register`): now used laptops given away without media sanitization. https://csrc.nist.gov/pubs/sp/800/88/r2/final, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf (MP-6)
- `cbrcor-2c-tip-own-resolver-blocked` (was `2e-wf-protected-addresses`): now a revoked STIX indicator whose block stays on the firewalls. https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html (3.6, versioning and revocation)
- `cbrcor-2c-tip-platform-roles` (was `4a-so-response-chain`): now the STIX 2.1 object types Indicator, Sighting, Relationship and Course of Action. Page above (4.3, 4.7, 5.1, 5.2)

Facts and wording:
- `cbrcor-2a-ha-cis-level`: no page read confirms that the CIS Benchmark for IOS XE has a STIG profile. The wrong option now names a STIG published by DISA. Answer unchanged. https://www.cisecurity.org/benchmark/cisco, https://www.cisecurity.org/cis-benchmarks/cis-benchmarks-faq
- `cbrcor-2b-seg-pci-out-of-scope`: the stem names the scoping guidance of the PCI Security Standards Council, and the current PCI glossary is added. Its definitions of the CDE and of system components support the answer. https://www.pcisecuritystandards.org/glossary/
- `cbrcor-2b-svc-branch-router`: exhibit title now says "defaults included", because `service pad` is a default and usually not displayed. https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html
- `cbrcor-2c-hst-offline-copy`: the reference to SP 800-53 is replaced by the Cisco page on endpoint DLP, which says that protection continues when users are offline. https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/edlp-secure-client-intro/c_Manage_EDLP_Using_Cisco_Secure_Client__1.html

## Changed files: reference titles only

Full page title, without the name of the site when it only follows a separator. The address is the reference concerned.
- `cbrcor-2a-ai-acquired-site`: https://csrc.nist.gov/pubs/sp/800/94/final
- `cbrcor-2a-ai-before-blocking`: https://csrc.nist.gov/pubs/sp/800/94/final
- `cbrcor-2a-ai-break-glass-rule`: https://csrc.nist.gov/pubs/sp/800/94/final
- `cbrcor-2a-ai-learned-compromise`: https://csrc.nist.gov/pubs/sp/800/94/final
- `cbrcor-2a-ai-slow-growth`: https://csrc.nist.gov/pubs/sp/800/94/final
- `cbrcor-2a-ai-two-models-capacity`: https://csrc.nist.gov/pubs/sp/800/94/final
- `cbrcor-2a-ga-after-profiles`: https://csrc.nist.gov/pubs/cswp/29/the-nist-cybersecurity-framework-csf-20/final
- `cbrcor-2a-ga-agent-coverage`: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- `cbrcor-2a-ga-alerts-no-reader`: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final, https://csrc.nist.gov/pubs/sp/800/53/a/r5/final
- `cbrcor-2a-ga-backup-same-domain`: https://csrc.nist.gov/pubs/cswp/29/the-nist-cybersecurity-framework-csf-20/final
- `cbrcor-2a-ga-compensating-mfa`: https://csrc.nist.gov/glossary/term/compensating_security_control, https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- `cbrcor-2a-ga-function-balance`: https://csrc.nist.gov/pubs/cswp/29/the-nist-cybersecurity-framework-csf-20/final
- `cbrcor-2a-ga-no-evidence-finding`: https://csrc.nist.gov/pubs/sp/800/53/a/r5/final
- `cbrcor-2a-ga-retest-after-fix`: https://csrc.nist.gov/pubs/sp/800/53/a/r5/final, https://csrc.nist.gov/pubs/sp/800/115/final
- `cbrcor-2a-ga-sensor-behind-firewall`: https://csrc.nist.gov/pubs/sp/800/115/final
- `cbrcor-2a-ga-undetected-theft`: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final, https://csrc.nist.gov/pubs/cswp/29/the-nist-cybersecurity-framework-csf-20/final
- `cbrcor-2a-ga-valid-password-incidents`: https://csrc.nist.gov/pubs/cswp/29/the-nist-cybersecurity-framework-csf-20/final, https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- `cbrcor-2a-ha-agency-precedence`: https://csrc.nist.gov/pubs/sp/800/70/r5/final
- `cbrcor-2a-ha-find-checklists`: https://csrc.nist.gov/pubs/sp/800/70/r5/final
- `cbrcor-2a-ha-match-guide`: https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html, https://csrc.nist.gov/pubs/sp/800/190/final
- `cbrcor-2a-ha-military-checklist`: https://csrc.nist.gov/pubs/sp/800/70/r5/final
- `cbrcor-2a-ha-new-version`: https://csrc.nist.gov/pubs/sp/800/70/r5/final
- `cbrcor-2a-ha-record-deviation`: https://csrc.nist.gov/pubs/sp/800/70/r5/final, https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- `cbrcor-2a-ha-which-requirement`: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- `cbrcor-2a-im-build-order`: https://csrc.nist.gov/pubs/sp/800/123/final, https://csrc.nist.gov/pubs/sp/800/190/final
- `cbrcor-2a-im-check-exit-zero`: https://csrc.nist.gov/pubs/sp/800/190/final
- `cbrcor-2a-im-files-to-remove`: https://csrc.nist.gov/pubs/sp/800/190/final
- `cbrcor-2a-im-isolated-build`: https://csrc.nist.gov/pubs/sp/800/123/final
- `cbrcor-2a-im-match-container-risk`: https://csrc.nist.gov/pubs/sp/800/190/final
- `cbrcor-2a-im-ssh-in-container`: https://csrc.nist.gov/pubs/sp/800/190/final
- `cbrcor-2a-im-why-hardened`: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final, https://csrc.nist.gov/pubs/sp/800/70/r5/final
- `cbrcor-2a-po-backported-fix`: https://csrc.nist.gov/pubs/sp/800/115/final
- `cbrcor-2a-po-error-result`: https://csrc.nist.gov/pubs/ir/7275/r4/upd1/final
- `cbrcor-2a-po-evaluation-order`: https://csrc.nist.gov/pubs/sp/800/115/final, https://csrc.nist.gov/pubs/sp/800/53/a/r5/final
- `cbrcor-2a-po-external-view`: https://csrc.nist.gov/pubs/sp/800/115/final
- `cbrcor-2a-po-fragile-controllers`: https://csrc.nist.gov/pubs/sp/800/115/final, https://csrc.nist.gov/pubs/sp/800/82/r3/final
- `cbrcor-2a-po-match-result`: https://csrc.nist.gov/pubs/ir/7275/r4/upd1/final
- `cbrcor-2a-po-no-credentials`: https://csrc.nist.gov/pubs/sp/800/115/final
- `cbrcor-2a-po-old-agent-data`: https://csrc.nist.gov/pubs/sp/800/53/a/r5/final, https://csrc.nist.gov/pubs/sp/800/115/final
- `cbrcor-2a-po-rate-deviation`: https://csrc.nist.gov/pubs/sp/800/115/final, https://csrc.nist.gov/pubs/sp/800/53/a/r5/final
- `cbrcor-2a-po-reassess-during-session`: https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_compliance.html
- `cbrcor-2a-po-score-hides-unchecked`: https://csrc.nist.gov/pubs/ir/7275/r4/upd1/final
- `cbrcor-2a-po-strongest-evidence`: https://csrc.nist.gov/pubs/sp/800/53/a/r5/final
- `cbrcor-2a-po-wrong-baseline`: https://csrc.nist.gov/pubs/sp/800/70/r5/final, https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- `cbrcor-2b-net-match-control`: https://csrc.nist.gov/pubs/sp/800/215/final
- `cbrcor-2b-net-remote-laptops-tunnel`: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- `cbrcor-2b-net-ssh-from-guests`: https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html
- `cbrcor-2b-net-two-providers-urpf`: https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html
- `cbrcor-2b-pat-already-exploited`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-2b-pat-back-after-restore`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-2b-pat-canary-failure`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-2b-pat-canary-group`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-2b-pat-deadline-report`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-2b-pat-emergency-sequence`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-2b-pat-installed-not-running`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-2b-pat-match-scenario`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-2b-pat-plant-until-april`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-2b-pat-replace-mitigation`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-2b-pat-scan-without-login`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-2b-pat-unsupported-controller`: https://csrc.nist.gov/pubs/sp/800/40/r4/final
- `cbrcor-2b-seg-identity-of-services`: https://csrc.nist.gov/pubs/sp/800/215/final
- `cbrcor-2b-seg-match-design`: https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html
- `cbrcor-2b-seg-same-subnet-vms`: https://csrc.nist.gov/pubs/sp/800/215/final
- `cbrcor-2b-seg-security-tools`: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- `cbrcor-2b-svc-cdp-toward-provider`: https://www.cisco.com/c/en/us/support/docs/ip/access-lists/13608-21.html
- `cbrcor-2b-svc-ftp-until-june`: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- `cbrcor-2b-svc-linux-web-server`: https://csrc.nist.gov/pubs/sp/800/123/final
- `cbrcor-2b-svc-match-treatment`: https://csrc.nist.gov/pubs/sp/800/123/final, https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- `cbrcor-2b-svc-remove-or-disable`: https://csrc.nist.gov/pubs/sp/800/123/final
- `cbrcor-2b-svc-unknown-service-first`: https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final, https://csrc.nist.gov/pubs/sp/800/123/final
- `cbrcor-2c-ati-extracted-values`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-2c-ati-first-host`: https://attack.mitre.org/techniques/T1568/002/
- `cbrcor-2c-ati-lists-too-late`: https://attack.mitre.org/techniques/T1568/002/
- `cbrcor-2c-ati-no-record`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-2c-ati-report-relevance`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-2c-ati-threshold-capacity`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-2c-dso-advisory-inventory`: https://cheatsheetseries.owasp.org/cheatsheets/Dependency_Graph_SBOM_Cheat_Sheet.html, https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html
- `cbrcor-2c-dso-console-fix-lost`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204D.pdf, https://cheatsheetseries.owasp.org/cheatsheets/Infrastructure_as_Code_Security_Cheat_Sheet.html
- `cbrcor-2c-dso-dast-empty-result`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204D.pdf
- `cbrcor-2c-dso-design-review-queue`: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf
- `cbrcor-2c-dso-exception-scope`: https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf
- `cbrcor-2c-dso-finding-to-test`: https://cheatsheetseries.owasp.org/cheatsheets/Infrastructure_as_Code_Security_Cheat_Sheet.html
- `cbrcor-2c-dso-key-in-history`: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- `cbrcor-2c-dso-public-package`: https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204D.pdf
- `cbrcor-2c-dso-same-flaw-again`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf, https://dora.dev/capabilities/pervasive-security/
- `cbrcor-2c-dso-scan-age`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204D.pdf, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-190.pdf
- `cbrcor-2c-dso-slow-checks`: https://dora.dev/capabilities/pervasive-security/, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-204D.pdf
- `cbrcor-2c-dso-test-job-prod-key`: https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html, https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- `cbrcor-2c-dst-copy-loses-protection`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-111.pdf, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
- `cbrcor-2c-dst-decoy-customer`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
- `cbrcor-2c-dst-disk-encryption-case`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-111.pdf
- `cbrcor-2c-dst-flow-gap`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf, https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-137.pdf
- `cbrcor-2c-dst-protect-in-use`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf, https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-137.pdf
- `cbrcor-2c-dst-theft-register`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-137.pdf
- `cbrcor-2c-dst-three-states`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-137.pdf, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
- `cbrcor-2c-dst-tls-upload`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-137.pdf, https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
- `cbrcor-2c-dst-tool-before-inventory`: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-137.pdf
- `cbrcor-2c-hst-read-only-limit`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
- `cbrcor-2c-hst-uncovered-paths`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf, https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-137.pdf
- `cbrcor-2c-tip-auto-block-policy`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-2c-tip-derived-address`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-2c-tip-export-amber`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-2c-tip-look-back`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-2c-tip-missing-context`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-2c-tip-no-end-date`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-2c-tip-self-confirmation`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-2c-tip-silent-feed`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf
- `cbrcor-2c-tip-source-value`: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-150.pdf

## Doubts of the Q reports settled, no change needed

- `cbrcor-2b-pat-already-exploited`: BOD 26-04 asks for a forensic triage of the asset with the fastest remediation. https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk
- `cbrcor-2b-seg-private-vlan-gateway`: the Cisco page says that hosts can communicate at Layer 3 and that router ACLs apply only to the primary VLAN interface. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-14/configuration_guide/vlan/b_1714_vlan_9300_cg/configuring_private_vlans.html
- `cbrcor-2c-dst-own-customers-only`: exact data match compares content with the values of a real table. Confirmed on https://learn.microsoft.com/en-us/purview/sit-learn-about-exact-data-match-based-sits, which is not cited because the question describes the method and names no product.
- `cbrcor-2c-hst-rule-order`, `cbrcor-2c-hst-read-only-limit`: confirmed (first match, and a file on a read-only drive can be copied and run). https://docs.amp.cisco.com/devicecontrol.pdf

## Not confirmed / left as is

- Judgements, not standards, already listed in the Q reports: gap types, conditions before automatic blocking, `tip-self-confirmation`, `tip-silent-feed`, `dso-design-review-queue`. The stems give the deciding facts.
- The access list of `seg-private-vlan-gateway` (subnet to itself) stays a deduction from the Cisco page.
- The Harden IOS Devices guide is written for IOS, not IOS XE. `svc-branch-router` and `svc-cdp-toward-provider` use it for that reason only.
- In the new `dso-earliest-check`, no source gives the five steps as a list: the three rules of the stem fix the order.
- STIX 2.1 doesn't say how a product must handle revoked data. In the new `tip-own-resolver-blocked`, the stem states that the platform can send deletions.
- The `www.cisa.gov` pages refuse a command-line client. BOD 26-04 was opened with WebFetch; the titles of the other CISA pages were left as they were.
- Close pairs kept, because the decision is different: `po-no-credentials` / `pat-scan-without-login`; `dso-console-fix-lost` / `4e-iac-refresh-only`; `im-check-exit-zero` / `4e-cd-exit-code-hidden` / `4b-py-silent-failure` (same idea, other tool and objective); `ati-threshold-capacity` / `4b-opp-closing-threshold`; `tip-no-end-date` / `3e-ioc-valid-until`; `tip-look-back` / `3c-sh-under-investigation`; `dst-decoy-customer` / `2d-app-false-contacts`; `po-evaluation-order` / `3f-tri-method-order`; `im-ssh-in-container` / `3f-mit-corrected-image-not-deployed`; `svc-ftp-until-june` / `3f-mit-exception-record`; `ai-slow-growth` / `2e-ue-slow-growth`; `tip-export-amber` / `ati-restricted-report` / `3c-sh-green-post`.

## Chapter to complete / correct

The proposals of Q-cbrcor-2a, 2b and 2c stay valid: none depends on a rewritten question. To add:

- `21-ai-analytics-threat-intelligence`, section `automate-actions`: add "When a source revokes an indicator, the platform must also remove it from the tools that received it. In STIX 2.1, `revoked` set to `true` is permanent, and the specification leaves the handling of revoked data to the product." https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html
- `21-ai-analytics-threat-intelligence`, same section: add the object types "Indicator (a pattern to detect), Sighting (something was seen, with a count), Relationship (a link between two objects), Course of Action (an action to prevent or respond)". Same page.
- `22-images-posture-control-gaps`, section `control-gaps`: add "Multifactor authentication has a gap if a legacy protocol such as IMAP accepts the password alone: block legacy authentication." https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-legacy-authentication
- `25-devsecops`, section `supply-chain`, after the row "Vulnerable or malicious dependency": add "If a build installed a compromised package: block the version, replace the secrets that the build could read, rebuild on a clean runner, check the SBOM, then deploy." https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html (secrets, pinning; the order is a deduction)
- `26-data-loss-prevention`, section `loss-leakage-states`, after "Files copied to another location usually leave without the protection.": add "Equipment that leaves the company is data at rest too: sanitize its disks first, because an ordinary deletion usually leaves the content recoverable." https://csrc.nist.gov/pubs/sp/800/88/r2/final
