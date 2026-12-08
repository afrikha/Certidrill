# QZ-ccst-cyber-31-os-security-tools — report

File: `content/ccst-cyber/quizzes/31-os-security-tools.yaml`, 10 questions en+fr, `npx tsx factory/check-quiz.ts ccst-cyber 31-os-security-tools` → 0 problem(s), 0 warning(s). `content:validate --cert ccst-cyber` reports only the quizzes of other chapters that have not been written yet.

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 3.1.1 | 1 | single | XProtect (signature antimalware) vs Gatekeeper / FileVault / firewall |
| 2 | 3.1.2 | 1 | single | cloud-delivered protection for a threat that the latest intelligence update does not yet cover |
| 3 | 3.1.3 | 2 | single | `tasklist /fi "PID eq …"` to identify a process without ending it |
| 4 | 3.1.4 | 2 | single | `icacls … /grant group:(OI)(CI)M` vs F / Everyone / local Administrators |
| 5 | 3.1.5 | 2 | single | UAC credential prompt for a standard user (vs consent prompt) |
| 6 | 3.2.2 | 3 | single | company resolver vs authoritative server → poisoned resolver cache |
| 7 | 3.2.1 | 3 | multi (2) | inbound Remote Desktop session: direction read from the Local and Foreign columns |
| 8 | 3.2.3 | 3 | dragdrop | tcpdump filters with and / or / not (`not port 22`, `udp and port 53`…) |
| 9 | 3.1.2 | 3 | multi (3) | Get-MpComputerStatus + Get-NetFirewallProfile exhibit against a baseline |
| 10 | 3.1.4 | 3 | multi (2) | Linux: directory search (x) permission blocks "others", and directory w is needed to create or delete files |

None of these repeats a mock-exam decision. I read all 43 bank questions of 3.1.1–3.2.3 first.

## Sources fetched (2026-12-08)
Apple "Protecting against malware in macOS"; Learn: cloud protection, about_Execution_Policies, tasklist, netstat, nslookup, icacls, How User Account Control works, Windows Firewall, tamper protection overview, Get-MpComputerStatus, MSFT_MpComputerStatus (not cited, because its path is not accepted); CSRC least privilege; pcap-filter(7); path_resolution(7).

## Doubts and unverified points
- **Execution policy default (chapter 31, section cli-powershell)**: the chapter says the Windows client default is `Restricted`. The current about_Execution_Policies page (7.6) contradicts itself: `RemoteSigned` is "the default execution policy for Windows computers" and `Default` = RemoteSigned "for Windows clients and servers", yet `Undefined` in every scope still gives Restricted on clients. Because of this I wrote no question on the default. → FIX-ccst-cyber-course: soften the claim or cite the page's exact wording.
- **Share + NTFS "most restrictive wins" (chapter 31)**: I found no page on an accepted host that states this rule. Only Microsoft Q&A threads and an Azure NetApp Files page do. That is why the quiz does not test it.
- **Q9 exhibit**: the `Get-NetFirewallProfile` property names (Name, Enabled) come from the chapter, not from a fetched page (the netsecurity module path is not accepted). The Format-Table column alignment is approximate. The answer does not depend on the alignment.
- **Q9, tamper protection**: `IsTamperProtected` exists in Get-MpComputerStatus output, but no fetched page shows it, so the exhibit leaves it out and the stem states the status instead. The unit of AntivirusSignatureAge (days) was checked on the MSFT_MpComputerStatus page.
- **Q4**: the icacls page does not say in so many words that F includes change permissions and take ownership. It lists WDAC and WO as specific rights and F as "Full access". The explanation relies on this standard meaning.
- **Q6**: the explanation says that nslookup sends its queries to DNS servers (per the nslookup page). It makes no claim about the hosts file. The chapter error that Q-ccst-cyber-3a already reported (hosts file "shows up" in nslookup) is still in chapter 31 (nslookup section, last paragraph before the trap) → FIX-ccst-cyber-course.
- **Q3**: `taskkill /pid` is used as a distractor. Its syntax is standard, but I did not fetch its page.
