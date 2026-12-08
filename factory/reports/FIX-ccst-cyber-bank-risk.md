# FIX-ccst-cyber-bank-risk — correction pass, `content/ccst-cyber/questions/risk/` (en + fr)

Scope: 131 files (`ccstcyber-4a-*` 44, `ccstcyber-4b-*` 45, `ccstcyber-4c-*` 42). I read all of them, and I read the batch reports Q-ccst-cyber-4a/4b/4c. Ids, objectives, types, difficulty, answer positions and `status: draft` are unchanged. Every change is made in both languages.

Checks:
- `npm run -s content:validate -- --cert ccst-cyber` → 525 files, 0 problem(s), 0 warning(s).
- With `--prefix ccstcyber-4` → 131 files, 0 problem(s), 0 warning(s).
- `factory/validate.ts` for 4a, 4b and 4c → 0 problem(s) each.

## Changed files
- `ccstcyber-4c-ctrl-flood-preventive.yaml`: the "water sensors" distractor depended on classing a water detector as not preventive, and SP 800-34 §3.3 lists water sensors among its preventive controls. It is replaced by "backup tapes kept in the same basement", with a matching explanation. Source: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf
- `ccstcyber-4c-dd-ctrl-types.yaml`: target t2 was an environmental sensor (a temperature alert) graded Detective, which is close to the detectors that SP 800-34 calls preventive. It is now "monitoring that emails the on-call technician when a server stops answering its health checks", still Detective, and the explanation follows. Same source.
- `ccstcyber-4c-ctrl-missing-detective.yaml`: option d (correct) said "alerts to power, temperature … failures", and the explanation mentioned a UPS battery. Both now name failed backup jobs and servers that stop responding, so no environmental sensor decides the answer. Same source.
- `ccstcyber-4c-plan-hot-site-choice.yaml`: in SP 800-34, a warm site has "some or all of the system hardware" (§3.4.2), and Appendix G says its equipment is installed but not loaded with software or data. The stem's deciding detail ("no time to install or configure hardware") therefore did not exclude a warm site. The stem now says there is no time to install hardware or to load the production software. The warm-site and hot-site explanations now follow Appendix G: a hot site has the current production software and needs only the latest data. Same source.
- `ccstcyber-4b-m-level-statements.yaml`: this risk-scale question had no matrix, and its correct option d ("severe impact … medium level when likelihood is low") depended on one. The stem now shows the batch's matrix in a `text` exhibit (the same as in the other 4.3.5 items), and option d and the explanation refer to it. Source: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf
- `ccstcyber-4b-level-from-matrix.yaml`: this was a near-duplicate of `ccstcyber-4b-dd-risk-levels` t2, with the same objective (4.3.5) and the same cell (medium likelihood, high impact → High). The risk is now phishing-driven password theft with likelihood High and impact Medium (still High). The explanation and the option b explanation are adapted. Same source.
- `ccstcyber-4b-cvss-severity-not-risk.yaml`: this was a near-duplicate of `ccstcyber-4b-same-vuln-two-servers` (4.3.1, "the CVSS base score is not the risk"). It is rewritten as a different 4.3.1 decision: the server and the flaw are unchanged, the flaw is now in the KEV catalog and has public exploit code, so the vulnerability is the same but the risk is higher. The answer is still b. The id is kept. Sources: https://csrc.nist.gov/glossary/term/vulnerability ("vulnerability - Glossary | CSRC") and https://csrc.nist.gov/glossary/term/risk ("risk - Glossary | CSRC"), both fetched.
- `ccstcyber-4a-dd-recon-passive-active.yaml`: target t5 (search certificate transparency logs → Passive) repeated the answer of `ccstcyber-4a-recon-passive-only-scope` (same objective, 4.1.2). It is now "read a trade magazine article about the company's new data center and its suppliers" (Passive), and the explanation follows. Source: https://attack.mitre.org/tactics/TA0043/
- `ccstcyber-4a-vm-prioritize-exposed.yaml`: the reference title "Common Vulnerability Scoring System v3.1: User Guide" (the H1) became "CVSS v3.1 User Guide", the page `<title>`. It now matches the other references. Source: https://www.first.org/cvss/v3.1/user-guide
- `ccstcyber-4a-db-cisco-environmental.yaml`: the reference title "Security Vulnerability Policy - Cisco" became "Security Vulnerability Policy", the head `<title>` and the form the other four references use. Source: https://sec.cloudapps.cisco.com/security/center/resources/security_vulnerability_policy.html

## Checked, no change needed
- Cisco Security Vulnerability Policy (fetched). It confirms the following:
  - Cisco provides the Base score and, "in some instances", the Temporal score, and end users compute the Environmental score (db-cisco-environmental);
  - Cisco is a CVE Numbering Authority (CNA) (cve-common-name);
  - My Notifications, the RSS feed and the cust-security-announce list exist (subscription-advisories).
- FIRST TLP 2.0 (fetched) confirms the AMBER, AMBER+STRICT, GREEN, RED and CLEAR wording used in tlp-amber-strict and tlp-green-sharing.
- Nmap port-scanning basics: "filtered" covers dropped probes and ICMP type 3 code 13 (dd-tcp-port-states). This was checked on nmap.org, which is not cited because it is not an accepted host.
- I checked SP 800-34 Rev. 1 in a local copy of the official PDF. It confirms:
  - the preventive list (UPS, generators, detectors, water sensors, off-site storage of media, non-electronic records and documentation);
  - full, incremental and differential backups; RPO, reprocessing and the RTO < MTD reasoning; off-site criteria (geographic area, accessibility);
  - the alternate site in a different hazard area; diverse link paths (a cable cut); advance notice (a hurricane); the pandemic annex (absenteeism);
  - tabletop and functional exercises.
- The generator-preventive answer matches SP 800-34's preventive list. Smoke detectors appear only as a "not corrective" distractor in ctrl-corrective-example, and that answer does not depend on preventive vs detective.
- Exhibits recomputed: 203.0.113.1 is in 203.0.113.0/28; the differentials total 50 GB; the RPO gap is 23.5 h; MTD 48 − 12 = 36 h; the 7-day retention starts on 13/11 (after the corruption began on 10/11); all matrix cells are consistent across the 4.3.2 and 4.3.5 items.
- Settled rules: no correct answer depends on CVSS 3.1 vs 4.0, SP 800-61 Rev. 2 vs Rev. 3, password length, the PSI expansion, an ATT&CK tactic count or name, or a technique ID. "TA0043" appears only in reference URLs and titles, and the page title was checked live. The Nmap "Not shown" line decides nothing.
- Other near-duplicate pairs test different decisions and were kept:
  - transfer-insurance vs insurance-keeps-harm;
  - ctrl-backup-failure-alert vs ctrl-missing-detective vs m-ctrl-detective;
  - assess-ops-restore-evidence vs m-assess-operations-review;
  - 4a-vm-prioritize-exposed vs 4b-m-rank-add-context.

## Not confirmed / left as is
- The Nmap exhibits keep "Not shown: 996 closed ports"; recent releases print "closed tcp ports (reset)". Settled: no answer depends on the line.
- The SSH banner `SSH-2.0-OpenSSH_8.9p1` (recon-ssh-banner) was not refetched; the answer depends only on a connection being made.
- The CISA KEV and AIS pages and the Cisco TID 6.2.3 page refuse curl (403), so their titles were not refetched; the batch agents had fetched them with WebFetch. The TID guide uses the old Firepower name, but only as a reference title, never as an answer.
- The four 4.3.7 assessment areas and the commercial classification labels rest on chapter 42 and on the exhibits (as the batch report says); there is no outside source for them on an accepted host.
- The French wording that the batch flagged (« site tiède », « fourreau », « parafoudre », « niveau des plus hautes eaux ») is kept, pending review by a French-speaking reviewer.
