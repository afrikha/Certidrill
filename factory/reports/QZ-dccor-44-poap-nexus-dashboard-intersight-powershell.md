# QZ-dccor-44-poap-nexus-dashboard-intersight-powershell — end-of-chapter quiz, DCCOR chapter 44

Date: 2026-12-15. File: `content/dccor/quizzes/44-poap-nexus-dashboard-intersight-powershell.yaml`, 10 questions `dccor-qz-44-01` to `-10`, English only, all `status: draft`.

| Pos. | Objective | Type | Diff. | Decision tested |
| --- | --- | --- | --- | --- |
| 1 | 4.2.3 | single | 1 | Serial number in the DHCP client-identifier option |
| 2 | 4.2.7 | single | 1 | Intersight Assist VM for vCenter with SaaS |
| 3 | 4.2.4 | single | 2 | Deployment Plan (shadow objects in the other fabric, JSON per fabric) |
| 4 | 4.2.5 | single | 2 | `Get-IntersightNtpPolicy -Name … \| Set-IntersightNtpPolicy -Description` |
| 5 | 4.2.3 | single | 2 | POAP DHCP failure under high traffic on front-panel ports: use the management port |
| 6 | 4.2.5 | ordering | 3 | Install module, configure API key, create org, create NTP policy in it |
| 7 | 4.2.3 | dragdrop | 3 | POAPv3 YAML, option 43 (IPv4), `boot poap enable`, `system no poap` |
| 8 | 4.2.4 | single | 3 | Fabric-local template for APP1 plus shared stretched template for the VRF |
| 9 | 4.2.5 | multi (2) | 3 | `Get-IntersightManagedObject` returns JSON: `ConvertFrom-Json` or the specific cmdlet |
| 10 | 4.2.7 | multi (3) | 3 | PVA + built-in Assist services + Essentials tier |

Check: `npx tsx factory/check-quiz.ts dccor 44-poap-nexus-dashboard-intersight-powershell` → 0 problem(s), 0 warning(s) (run before and after the candidate reread).

## Sources fetched (2026-12-15)

- NX-OS 10.6(x) Fundamentals guide, Using PowerOn Auto Provisioning (full page downloaded).
- Nexus Dashboard 4.3.1 article Templates Overview and Operations for ACI Fabrics; ND 4.3.x deployment guide, Deployment Overview and Requirements.
- Intersight hardening guide white paper; Intersight data sheet.
- UCS Manager PowerTool User Guide 3.x (Introduction, Getting Started, Examples).
- github.com/CiscoDevNet/intersight-powershell README (raw) and cmdlet docs `Get-IntersightNtpPolicy.md`, `Get-IntersightServerProfile.md`, `Set-/New-IntersightNtpPolicy.md`, `New-IntersightOrganizationOrganization.md`; page titles confirmed with WebFetch.

## Overlap with the mock exam

All 31 bank questions of 4.2.3/4.2.4/4.2.5/4.2.7 and the Intersight claim/licence questions of dccor-2c/2e and dccor-1e-nd-unified-product were read. Avoided decisions: lease time, MD5, rogue DHCP controls, option 43 alone, `system poap`, phases order, mode file names; ND bootstrap, approvers, Controller choice, drift reconcile, VRF-before-BD order, version check; EU BasePath, 10,000-object paging, Initialize cmdlets, ConvertTo-UcsCmdlet, InvalidCertificateAction, SupportMultipleDefaultUcs, transactions; Advantage-for-workflow as the main answer. Q7 reuses option 43 and `boot poap enable`/`system no poap` only inside a four-way matching; Q10 uses Essentials (API/SDK) rather than Advantage as the deciding tier.

## Doubts and unverified points

1. Q9: the README says the generic cmdlet returns the object "in json format" and pipes it to `ConvertFrom-Json`; that `$sp` is a JSON string (so `.Name` returns nothing) is inferred from that wording, not stated. The doc page `docs/Get-IntersightManagedObject.md` does not exist (404). Option e (`ServerProfile`) is wrong whatever the cmdlet does with that value (error or JSON).
2. Q4 option c relies on the cmdlet help note "The output returns by the ParameterSet QueryParam cannot be piped to the New or Set cmdlet"; the OData filter quoting in the option is plain (the README uses odd backtick quoting), which does not change the answer.
3. Q10: the data sheet lists Essentials and Advantage PIDs for the Private Virtual Appliance and says Essentials includes full API and SDK support; it does not say explicitly that every Essentials feature is identical on PVA. Assist services "collocated" on CVA/PVA is from the hardening guide (WebFetch's summary did not reach that part of the long page; it was read in the full download).
4. Q2: the hardening guide does not say how the Assist VM itself is registered; the option avoids the word "claimed".
5. Q5 rests on a POAP guideline (front-panel ports under high traffic, use a management port) that chapter 44 also teaches.
6. Not used (Cisco pages contradict themselves or chapter does not teach it): POAP "HTTPS is not supported" vs secure POAP HTTPS (already logged); ND "secondary nodes cannot be added" vs "worker nodes can be added"; POAP vPC/LACP guideline and secure POAP on old images (guide only, not in chapter 44).

## Chapter / bank remarks

- Chapter 44 says nothing about the ND template versioning limits (20 Deployed / 20 Intermediate, Intermediate versions deleted on deployment) or the disassociation preconditions (single fabric, not stretched); Q8 uses the latter only in a distractor explanation.
- No error found in chapter 44 or in the bank questions read.
