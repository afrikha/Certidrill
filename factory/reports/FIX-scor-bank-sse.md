# FIX-scor-bank-sse — correction pass, SCOR question bank, domain `sse`

Date: 2026-12-15. Scope: the 110 files in `content/scor/questions/sse/`. All 110 were read. 8 files changed. No file was created or deleted. Ids, objectives, types, difficulty and `status: draft` are unchanged.

Checks:
- `npm run -s content:validate -- --cert scor` → `scor: 1102 files, 0 problem(s), 0 warning(s)`. The only problem reported is in the quizzes (`64-xdr-siem-soar-splunk.yaml` missing), which is outside this scope.
- `CERT=scor npx tsx factory/validate.ts --prefix scor-4` → 110 files, 0 problem(s).

Sources: the Secure Access help pages were read as plain HTML (`https://securitydocs.cisco.com/docs/csa/olh/<id>.dita`) with curl and a browser user agent, because WebFetch gets 503 on them. The www.cisco.com pages were read with WebFetch (curl gets 403). The developer.cisco.com pages were read with curl.

## Changed files

- `scor-4a-sia-iot-decryption-sources.yaml`:
  - Correct answer changed. It no longer uses the global "Disable Decryption for Specific Sources" setting, whose scope is contradictory: page 119694 says it affects the IPS only and not the SWG, while 120282 and 118822 give the broad reading.
  - The new answer is a rule above the warehouse rule, for source 10.30.8.0/24 and the update sites, with a security profile that does not decrypt. This is Cisco's recommendation for IoT devices and printers (121155). IP subnets are accepted as internet rule sources (120333).
  - Option c (SafeSearch) was replaced by "disable decryption in the existing warehouse rule's profile".
  - Option a's explanation now uses 120282: the global setting is for temporary troubleshooting and covers all rules. It no longer claims that the setting "removes IPS and file controls", which 119690 contradicts.
  - The explanation mentions the documented contradiction.
  - Sources: https://securitydocs.cisco.com/docs/csa/olh/121155.dita, https://securitydocs.cisco.com/docs/csa/olh/120333.dita, https://securitydocs.cisco.com/docs/csa/olh/119694.dita, https://securitydocs.cisco.com/docs/csa/olh/119690.dita, https://securitydocs.cisco.com/docs/csa/olh/120282.dita
- `scor-4a-sia-do-not-decrypt-list.yaml`: explanations a and d reworded. They no longer depend on what the global Decryption setting or "Disable Decryption for Specific Sources" actually disables: one is temporary, for all rules, and cannot target destinations; the other selects sources. The answer is unchanged. Sources: https://securitydocs.cisco.com/docs/csa/olh/120282.dita, https://securitydocs.cisco.com/docs/csa/olh/119694.dita
- `scor-4a-sia-fqdn-list-dns.yaml`: explanations c and d reworded for the same reason. The answer is unchanged. Source: https://securitydocs.cisco.com/docs/csa/olh/120282.dita
- `scor-4a-spa-dpd-failover.yaml`:
  - The stem now states the needed fact: the Secure Access DPD timeout is more than two minutes and cannot be negotiated.
  - Option d and the explanations no longer give 156 s, so nothing depends on 156 s versus the 150 s example.
  - The answer is unchanged (90 s BGP hold timer).
  - Sources: https://securitydocs.cisco.com/docs/csa/olh/118900.dita, https://securitydocs.cisco.com/docs/csa/olh/120435.dita
- `scor-4a-spa-rule-order-block.yaml`: explanation a no longer says that "the action of a saved rule cannot be changed". This was logged as unconfirmed, and Rule Action 120547 does not state it. The answer is unchanged. Sources: https://securitydocs.cisco.com/docs/csa/olh/120547.dita, https://securitydocs.cisco.com/docs/csa/olh/119699.dita
- `scor-4a-sia-ips-connectivity-list.yaml`: the correct-answer explanation no longer ranks the other lists ("the other lists set more signatures to block"). That ranking conflicts with the "Balanced … less strict than Connectivity Over Security" sentence (IPS list order logged as contradictory). It now quotes Cisco's general rule. The answer is unchanged. Source: https://securitydocs.cisco.com/docs/csa/olh/118739.dita
- `scor-4b-dlp-password-protected.yaml`: explanation b no longer relies on the "first 50 MB of plain text" figure (5 vs 50 MB logged as contradictory). It now says that the PCI classification can never match a password-protected file, whatever the size range. The answer is unchanged. Source: https://securitydocs.cisco.com/docs/csa/olh/161419.dita
- `scor-4b-dlp-executables-classification.yaml`: added a second reference for the "100 files nested up to 10 levels" fact used in explanation c. That fact is on the DLP policy page, not on 161419. Source: https://securitydocs.cisco.com/docs/csa/olh/118847.dita

## Review / FIX notes checked: no change needed

- **Notification-page certificates.** The only Warn question (`scor-4a-sia-warn-no-page`) states that the Secure Access root certificate is installed, which every page accepts. No answer depends on the corporate-CA certificate.
- **DLP classifications (4 vs 5).** No question gives a count.
- **Investigate DGA score and risk-score bands.**
  - No question uses dga_score.
  - The risk scores used are 95 and 100, and no band boundary is used.
  - "Blocked domain = 100" is confirmed on the DevNet "Get Risk Score for Domain" page.
  - The asn_score and rip_score ranges (-100..0) are confirmed on the DevNet security-information page.
- **DLP proximity (10 vs 20 terms).** `scor-4b-dlp-false-positive-tuning` uses proximity terms without a number. The threshold 10 example and the tolerance definitions are confirmed (120079, 119014).
- **Discovery scan (5 vs 50 MB).** `scor-4b-dlp-discovery-scan` uses no size.
- **ECMP conditions, Admin > Licensing vs Subscription, DTLS/TLS same source IP, DLP for private resources (CSV/TXT).** No question in this domain tests or mentions them.
- **Reference titles.** All 98 distinct references were compared with the fetched page titles: securitydocs `<title>`, DevNet `<title>`, and the www.cisco.com page titles through WebFetch. All match.
- **Link aggregation.** It is listed as an SD-WAN quality in the SASE/SSE architecture guide, which `scor-4a-sse-shared-services` cites. It is not on the "What Is SASE?" page, so `scor-4a-sase-single-pass` option b rests on general knowledge. The explanation is still correct.
- **Isolate threat categories** (Malware, Command and Control, Phishing Attacks, Potentially Harmful Domains) and the "destinations or threat categories, not both" rule are confirmed (144263, 120296).
- **Near duplicates.** None found between the 4a and 4b batches. Inside 4a, three questions share the idea "this feature needs decryption", each for a different feature: `sia-warn-no-page` (Warn page), `sia-tenant-controls-decryption` (tenant controls) and `sia-features-need-decryption` (multi). They were left as is.
- **Defensive content.** The prompt-injection items (`scor-4b-ai-*`) only describe what the guardrails detect. They contain no working prompts.

## Not confirmed / left as is

- **"Disable Decryption for Specific Sources".** Cisco's pages still contradict each other: 119694 says IPS only, while 120282 and 118822 give the broad reading. No answer depends on it any more.
- **DPD.** The exact Secure Access DPD timeout (156 s maximum on 120435 and 118900, against the 150 s customer example on 118900) is no longer used.
- **`show crypto session detail` exhibit** (`scor-4a-spa-tunnel-session-output`). "origin: crypto map" follows Cisco's ISR guide sample (121341), not an IOS XE command reference. Left as is (distractor b only).
- **Smart Search URL input, sample retention, SaaS API Delete platforms.** Contradictions already logged by Q-scor-4b. No answer depends on them.
