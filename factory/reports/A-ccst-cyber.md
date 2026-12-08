# A-ccst-cyber — architect report (2026-12-08)

## Files written

- `content/ccst-cyber/objectives.yaml` — 5 domains (`principles`, `network`, `endpoint`, `risk`, `incident`), 23 groups (the numbered topics), 83 objectives, en + fr.
- `content/ccst-cyber/blueprint.yaml` — values as the task says; `maxPerObjective: 3`.
- `content/ccst-cyber/course/course.yaml` — modules `intro` plus 5, chapters `00-getting-started` plus 16 (only `11-security-principles` free), all draft, `references: []`.
- `factory/plans/ccst-cyber.json` — `level: entry`, `bankTotal: 525` (ceil(50 × 10 × 1.05)), all 83 objectives in exactly one chapter (checked by script).
- `factory/profiles/ccst-cyber.md` — 441 words.

## Checks

- `npx tsx factory/check-cert.ts ccst-cyber` → `referential OK: ccst-cyber v100-160 (blueprint 2023-01-23), 5 domains, 83 objectives`.
- `npm run -s content:validate -- --cert ccst-cyber` → 117 problems, all expected: 34 missing chapter files (17 chapters × en/fr) and 83 "objective covered by no section". Nothing on the blueprint or the objectives. Vendor Cisco is known; the validator did not complain about the code.

## How the topics were split (decisions to review)

Every CCST topic has a single bullet listing its sub-items. Objectives = those sub-items verbatim, cut on the bullet's semicolons when it has some (1.1, 1.3, 1.4, 3.1, 4.1, 4.2, 5.2, 5.4), otherwise on its top-level commas (never inside parentheses). Case is kept as in the PDF, so most objectives begin with a lowercase letter ("password policies", "netstat").

- Kept as **one** objective (more than six short terms): 1.1 (8 principles), 1.2 (10 threat names), 2.1 (7 protocols), 2.3 (8 technologies). Text = topic, ": ", list verbatim.
- **4.3 has 7 sub-items** but they are descriptive phrases ("risks associated with specific types of data and data classifications", "security assessments of IT systems (…)"), not just terms: split into 7. Doubt: if the owner reads "just terms" more broadly, 4.3 becomes one objective (and domain `risk` drops to 14 objectives).
- 2.2 (6 items) and 3.3 (6 items) are split: six is not "more than six".
- Effect on weights: proportional to objectives, domain 1 gets only 0.10 because 1.1 and 1.2 are single objectives, though they cover 18 terms. Counting bundled terms instead would give domain 1 about 0.20. I kept the task's rule; maxPerObjective raised from the formula's 2 to 3 for the bundled objectives.
- Weights: 10 / 15 / 27 / 20 / 11 of 83 → 0.10 / 0.20 / 0.30 / 0.25 / 0.15. 27/83 = 0.325 is exactly between 0.30 and 0.35; I rounded down so that the weights total 1.

## Chapters (16 + intro)

Merged topics of the same section: 1.3 + 1.4, 2.4 + 2.5, 3.1 + 3.2, 3.3 + 3.4 (11 objectives, the largest), 3.5 + 3.6, 4.1 + 4.2 (9 objectives, 4.2's are wordy but light), 5.3 + 5.4. Single-topic chapters: 1.1, 1.2, 2.1, 2.2, 2.3, 4.3, 4.4, 5.1, 5.2. No topic split. Chapters 13, 32 and 41 are the ones most at risk of reaching 2,200 words.

## Facts and names

- Exam facts from `factory/reports/R-cisco-5.md` §3; topics text from `factory/sources/cisco/100-160-v2023-01-23.txt` (not refetched).
- Fetched (2 pages): NIST SP 800-61 Rev. 3, https://csrc.nist.gov/pubs/sp/800/61/r3/final — "Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile", final 2025-04-03, supersedes Rev. 2 (2012-08-06). **Point for writers:** topic 5.4 cites "800-61 sections 2.3, 3.1-3.4", i.e. Rev. 2's structure (policy/plan/procedure; four-phase lifecycle). The profile says to teach the Rev. 2 phases as the exam's reference and mention Rev. 3.
- Windows Firewall, https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/ — the product is now "Windows Firewall"; the service display name is still "Windows Defender Firewall". The topics' "Windows Defender" = Microsoft Defender Antivirus today (name not refetched, well established).
- The PDF says the next step is "Cisco's CyberOps"; the current name is CCNA Cybersecurity (200-201 CCNACBR): in the profile's names bullet.
- French: no official French topics; translations are Certidrill's. Choices to review: "comptabilisation" for AAA accounting, "chaîne de possession" for chain of custody, "code de déontologie" for code of ethics, "remédiation des logiciels malveillants", GDPR → RGPD in French text, DRP/BCP kept as English acronyms (French readers know PRA/PCA), "Observateur d'événements (Event Viewer)". Not in `content/glossary.yaml` (Microsoft-centred); no ccst-cyber glossary written.

## Documentation hosts needed, not in `lib/vendors.ts` (cisco)

`docsHosts` covers cisco.com, RFCs, IEEE, Wi-Fi Alliance, and three narrow client-OS paths. The course and questions will need:

- NIST: `csrc.nist.gov`, `nvlpubs.nist.gov` (SP 800-61, SP 800-63B passwords, glossary), `nvd.nist.gov` (NVD, CVSS calculator).
- `www.cve.org` (CVE program), `www.first.org` (CVSS), `attack.mitre.org` (ATT&CK), `www.cisa.gov` (KEV catalog, FISMA, incident reporting).
- `owasp.org`; `www.tcpdump.org` (tcpdump man page; man7.org does not host it); `www.wireshark.org`; `talosintelligence.com` / `blog.talosintelligence.com` (Cisco Talos threat intelligence), `www.snort.org`.
- Compliance: `www.hhs.gov` (HIPAA), `www.pcisecuritystandards.org` (PCI DSS), `eur-lex.europa.eu` or `gdpr.eu`-type official sources (GDPR: prefer eur-lex), `studentprivacy.ed.gov` (FERPA).
- `learn.microsoft.com` paths beyond the current list: `/en-us/windows/security/` (Windows Firewall, Defender Antivirus, BitLocker), `/en-us/windows/deployment/` or `/en-us/windows/whats-new/` (Windows Update), `/en-us/defender-endpoint/` (Microsoft Defender Antivirus), Event Viewer and audit policy pages (`/en-us/windows/security/threat-protection/auditing/` or `/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/`), `/en-us/powershell/module/microsoft.powershell.security/` (ACLs), `/en-us/powershell/scripting/`.
- `support.apple.com/guide/security/` (Apple Platform Security: FileVault, Gatekeeper, XProtect) beyond `/guide/mac-help/`.
- The Lockheed Martin Cyber Kill Chain (`www.lockheedmartin.com`) and the Diamond Model paper (no stable official host; `apps.dtic.mil` hosts a copy): to decide.
- `localizeDocsUrl` returns the English URL; the French course will link English pages, as for the CCNA. `catalogOrder` lists only `ccna`: add `ccst-cyber` when it is published.
