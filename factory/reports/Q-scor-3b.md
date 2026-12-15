# Q-scor-3b — SCOR questions, domain cloud (3.3.1, 3.4.1), 2026-12-15

## Result

- 48 questions in `content/scor/questions/cloud/`, prefix `scor-3b-`: 24 on 3.3.1, 24 on 3.4.1.
- Types: 35 single, 8 multi, 3 dragdrop, 2 ordering. Difficulty per objective: 6 easy, 12 medium, 6 hard.
- 13 questions have exhibits. They are requirement lists, design notes, a change log, a support ticket and a scope tree, written as notes. None of them copies the layout of a product screen or command output: no fetched Cisco page shows a CLI or UI layout for Multicloud Defense or Secure Workload.
- `CERT=scor npx tsx factory/validate.ts --prefix scor-3b-` → 48 files, 0 problem(s); `npm run content:validate -- --cert scor --prefix scor-3b-` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-15)

- NIST SP 800-145 (PDF text extracted; reference page csrc.nist.gov/pubs/sp/800/145/final).
- Cisco "What Is a CASB?" page and Cisco Secure Access Data Sheet (CASB, tenant restrictions, OAuth plug-in revocation, cloud malware, real-time and SaaS API DLP).
- Multicloud Defense: white paper, architecture guide, product page, docs.manage.security.cisco.com pages (Ingress Gateways, Egress Gateways, Components, Gateway and Service VPCs, Enable Traffic Visibility), tech note 222248 (HTTPS flow in the gateway proxy).
- Secure Workload: Platform Datasheet (June 2026), FAQ ("formerly Tetration"), Quick Start Guide 3.7, Secure Workload and Secure Firewall white paper.

## Doubts and choices

- **Secure Access docs unreachable**: securitydocs.cisco.com returned 503 or a JavaScript shell for the pages on Cloud Malware, SaaS API rules and App Discovery, and docs.sse.cisco.com redirects there (C-scor-4 hit the same problem). The CASB and DLP questions rest on the Secure Access data sheet: "SaaS API functionality for analysis of data at rest in the cloud", real-time analysis, tenant restrictions, revoking OAuth grants of plug-ins, and cloud malware detection that scans files automatically. The questions give no timing (search snippets disagree on when the retroactive scan starts) and no quarantine folder names.
- **App Discovery risk score**: not seen on a fetched page (the data sheet lists vendor category, application name and volume of activity), so no question uses it. Chapter 31 mentions a risk score per app; a FIX-course pass could confirm it.
- **Multicloud Defense forwarding mode**: the egress page documents it ("doesn't proxy or decrypt traffic", with malicious IP blocking and FQDN filtering). No question assumes that ingress gateways have a forwarding mode. Multi `mcd-proxy-required` counts DLP and full-path URL filtering of HTTPS as needing the proxy with decryption, which follows from the egress page; "source and destination access control" in forwarding mode comes from chapter 32 and Cisco's blog wording, not from the egress page.
- **Explicit-proxy flow**: tech note 222248 says that for an explicit proxy with a decryption exception the gateway "forwards the CONNECT" to the server. This is unusual, so no question uses it. The ordering question uses only the transparent-proxy flow with decryption.
- **Secure Workload "formerly ADM"** (chapter 32): not seen on a fetched page. Questions say "policy discovery" only. The FAQ confirms "formerly Tetration", but no question needs the old name.
- **Advanced policies** (vulnerability score, FQDN, process, user/group): the datasheet names the types but gives no UI or matching semantics. `sw-vulnerability-policy` stays at the level of "policy type", with no dynamic re-evaluation claimed.
- **Agent data `open unused ports`**: the multi option is worded "Open ports that are not in use".
- **Retired facts** in cisco4-pipeline.md (Trust Monitor, DLP classification count, dga_score, RADIUS ports, SGT ranges, zero-trust mapping): no question depends on them. The Cisco CASB page links "Cisco Secure Cloud Analytics", which is not named in any question.
- **Overlap with scor-3a- (3.1.1, 3.2.1)**: questions keep off the shared-responsibility matrix, CSPM/CWPP/CNAPP definitions and frameworks (CCM, CAIQ, STAR, CIS). `saas-migration-controls` and the three NIST service-model questions (`saas-consumer-settings`, `iaas-host-firewall`, `paas-consumer-scope`) test what the consumer controls under NIST 800-145, which is close to 3.1.1. The orchestrator may want to compare them with the 3a batch once it is written: the cloud folder held no 3a/3c file when this batch was written.
