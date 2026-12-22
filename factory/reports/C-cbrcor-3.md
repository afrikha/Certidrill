# C-cbrcor-3 — course chapters 23, 24, 25, 26 (2026-12-22)

Files: `content/cbrcor/course/chapters/{23-hardening-patching-services,24-segmentation-network-controls,25-devsecops,26-data-loss-prevention}.en.md`. English only. `check-cert`: 0 problem in these chapters. Length: about 2,000 to 2,200 words each, table pipes excluded.

## Sources read
- NIST: SP 800-40 Rev. 4, 800-41 Rev. 1, 800-53 Rev. 5 (AC-23, CM-6, CM-7, SC-7, SC-28, SI-2), 800-70 **Rev. 5** (May 2026), 800-111, 800-123, 800-137 (data loss, theft, leakage), 800-204D, 800-207, 800-215, 800-218; glossary (data loss, DLP, STIG).
- CISA: KEV page, BOD 26-04 and its implementation guidance, SSVC, microsegmentation Part One (July 2025), securing network devices, SMB best practices (archived).
- CIS Benchmarks page and FAQ (profiles); PCI SSC scoping and segmentation guidance (2016), SAQ D v4.0.
- Cisco: IOS XE hardening guide, ACL logging, DAI troubleshooting, Secure Access DLP policy, IDM, log formats and troubleshooting, DLP rules API, Secure Endpoint user guide and Device Control.
- Microsoft Learn: SMB versions, services guidelines, `netstat`, `Get-Service`, security baselines. man7: `systemctl`, `ss`. GitLab: SAST, DAST, secret detection, dependency scanning, approval policies. OWASP: CI/CD cheat sheet, DevSecOps guideline, SAST tools, component analysis. DORA: pervasive security.

## New facts for the other writers
- **BOD 26-04 (10 June 2026) revokes BOD 22-01 and BOD 19-02.** Never write "BOD 22-01 requires two weeks" as current (SP 800-40 Rev. 4 still says it). Chapter 39 is concerned. The full table of deadlines is an image: only the three-day case and "next system upgrade" were read in text. Don't ask for other deadlines.
- SP 800-70 is at Rev. 5; SSDF 1.2 (SP 800-218 Rev. 1) is only a draft of December 2025, no final page found.

## Read only in search extracts, or inference
- Cisco Secure Email Gateway DLP (risk factor 0–100, critical 90–100, deliver/drop/quarantine), TrustSec (classification, propagation, enforcement) and EDM: search extracts of the Cisco guides, pages not opened.
- Exhibits marked worksheet (baseline scan, patch triage) are the analyst's own notes, not tool output. The Secure Access event shows selected log fields, one per line; the real log is CSV.
- `netstat` prints `LISTENING`; the Microsoft page lists the state as `LISTEN`.
- IOS deny line: the Cisco page shows only a permitted `%SEC-6-IPACCESSLOGP` example; the denied form uses the same layout.
- Judgement, not a standard: the gradual gate (observe, block new critical findings, widen), the DLP rollout order, the order of steps for disabling a service, the choice tables by scenario.
- "Data loss" and "data leakage" vary between vendors: questions should give the facts (intention, exposure) or name SP 800-137.
- Microsoft's Print Spooler advice comes from a page written for Windows Server 2016.

## Hosts
- `learn.microsoft.com` paths `/en-us/windows-server/security/`, `/en-us/windows-server/storage/` and `/en-us/powershell/module/microsoft.powershell.management/` are not in `docsPaths` for Cisco: question writers can't cite them unless they are added. `listings.pcisecuritystandards.org` isn't listed either.
