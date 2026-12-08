Threat, vulnerability, exploit and risk are the four words of every security decision, and the exam checks that you never swap them. The Common Vulnerability Scoring System (CVSS) then gives a standard way to rate how severe a vulnerability is. The exam topics use the **CVSS v3.1** metric names (Scope, Temporal metrics); this chapter teaches them as the exam states them and ends with what changed in CVSS v4.0.

<!-- section: threat-vulnerability-exploit | objectives: 1.4.2, 1.4.3, 1.4.4 -->
## Threat, vulnerability and exploit

| Term | Definition | Question it answers | Example |
| --- | --- | --- | --- |
| Threat | Any circumstance or event with the potential to adversely impact the organization through unauthorized access, destruction, disclosure, modification of information or denial of service | What could harm us? | A ransomware group targeting the sector; a flood in the data center; an employee mistake |
| Vulnerability | A weakness in a system, security procedures, internal controls or implementation that could be exploited or triggered by a threat source (NIST) | Where are we weak? | An unpatched VPN appliance; a default password; no MFA on remote access; a missing background check procedure |
| Exploit | The code, tool or technique that takes advantage of a specific vulnerability | How is the weakness used? | A crafted request that triggers a buffer overflow; a phishing kit that abuses the lack of MFA |
| Risk | The likelihood that a threat exploits a vulnerability, combined with the impact if it does | How much should we care? | "High: the VPN flaw is internet-facing, exploited in the wild, and protects payroll data" |

The chain is always the same: a **threat actor** (chapter 12) uses an **exploit** against a **vulnerability** of an **asset**, which creates a **risk** for the organization. Remove any link and the risk falls: patch the vulnerability, block the exploit (IPS signature, WAF rule), or reduce the threat's reach (the service is no longer exposed to the internet).

Vulnerabilities are not only software bugs: misconfigurations, weak processes and untrained people are vulnerabilities too. Publicly disclosed software vulnerabilities receive a **CVE** identifier (CVE-YYYY-NNNNN) from the CVE Program, and the US National Vulnerability Database (NVD) publishes a CVSS score for many of them. A **zero-day** is a vulnerability that the vendor doesn't know about or hasn't fixed yet, so no patch exists when it is exploited.

> **Exam trap.** "An attacker group interested in our patents" is a **threat** (an actor). "Our file server runs an unsupported operating system" is a **vulnerability**. "A publicly available script that gains a shell on that operating system" is an **exploit**. A stem that combines all three and asks how much to worry is asking about **risk**.

<!-- section: risk | objectives: 1.4.1 -->
## Risk: assessment, scoring and weighting, reduction

NIST defines risk as a measure of the extent to which an entity is threatened by a potential circumstance or event, typically a function of the **adverse impact** if it occurs and the **likelihood** of occurrence. Without a threat or without a vulnerability, there is no risk; without impact on something of value, there is nothing to protect.

**Risk assessment** is the process that identifies and evaluates risks. Following NIST SP 800-30, it identifies the threat sources and events, the vulnerabilities and conditions that make them possible, determines the likelihood and the impact, then combines them into a level of risk that decision makers can rank.

**Risk scoring** turns that evaluation into a number or a level. Qualitative scoring uses a matrix; quantitative scoring uses money:

| Approach | How | Example |
| --- | --- | --- |
| Qualitative | Likelihood × impact on ordinal scales (for example 1 to 5 each), read in a heat map: low, medium, high, critical | Likelihood 4 (likely) × impact 5 (severe) = 20, critical |
| Quantitative | Single loss expectancy SLE = asset value × exposure factor; annualized loss expectancy ALE = SLE × annualized rate of occurrence (ARO) | Asset 200,000; exposure factor 25 % gives SLE 50,000; ARO 0.5 (once in two years) gives ALE 25,000 per year |

**Risk weighting** adjusts the score for what matters to this organization: the same vulnerability weighs more on a server that holds payment card data than on a test machine, and a threat to a safety system weighs more than one to a brochure site. Asset criticality, data classification, exposure (internet-facing or internal) and compliance obligations are the usual weights. This is why two companies can rank the same CVE differently.

**Risk reduction** lowers likelihood, impact or both until the remaining (**residual**) risk is within the organization's tolerance. NIST lists the possible risk responses:

| Response | Meaning | Example |
| --- | --- | --- |
| Mitigate (reduce) | Apply controls that lower likelihood or impact | Patch, add MFA, segment the network, back up offline |
| Avoid | Stop the activity that creates the risk | Decommission the legacy FTP service |
| Transfer or share | Move part of the impact to a third party | Cyber insurance, outsourcing to a provider under contract |
| Accept | Formally decide to live with the risk, documented by the risk owner | A low-impact system for which the control would cost more than the expected loss |

A control is justified financially when it costs less per year than the reduction of ALE it brings: if a 10,000-per-year control lowers the ARO above from 0.5 to 0.1, ALE falls from 25,000 to 5,000, a saving of 20,000 for 10,000 spent.

> **Exam trap.** Risk can never be eliminated, only reduced to an acceptable residual level. "Ignoring" a risk is not acceptance: acceptance is a documented decision. Buying insurance transfers the financial impact, not the breach itself.

<!-- section: cvss-overview | objectives: 1.7.1 -->
## CVSS: what it measures

CVSS, maintained by FIRST, rates the **severity** of a vulnerability from 0.0 to 10.0. The CVSS v3.1 user guide states it plainly: CVSS is designed to measure severity and should not be used alone to assess risk. Risk also depends on your assets, exposure and threats, which is what the Environmental metrics and your own risk process add.

| Metric group | Describes | Set by | Changes over time? |
| --- | --- | --- | --- |
| Base | Intrinsic characteristics of the vulnerability: how it is exploited and what it impacts | The vendor or a vulnerability analyst (bulletins, NVD) | No |
| Temporal | The current state of exploit code, fixes and confidence in the report | The vendor or analyst | Yes, as exploits and patches appear |
| Environmental | The importance of the affected asset in **your** organization, and local changes to the Base metrics | The end-user organization | Per environment |

| Severity | CVSS v3.1 score |
| --- | --- |
| None | 0.0 |
| Low | 0.1 to 3.9 |
| Medium | 4.0 to 6.9 |
| High | 7.0 to 8.9 |
| Critical | 9.0 to 10.0 |

A score is published with its **vector string**, which shows every metric value. All Base metrics are mandatory; Temporal and Environmental metrics are optional and appended after them:

```text
CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H              Base score 9.8 (Critical)
CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H/E:P/RL:O/RC:C  Temporal score 8.8 (High)
```

<!-- section: cvss-base | objectives: 1.7.1 -->
## CVSS v3.1 Base metrics

The Base group has **exploitability** metrics (how hard the attack is), the **Scope** metric, and **impact** metrics (what is lost). For each metric, the first value listed gives the highest score.

| Metric | Values | What decides the value |
| --- | --- | --- |
| Attack Vector (AV) | Network (N), Adjacent (A), Local (L), Physical (P) | How remote the attacker can be. N: across routers, up to the whole internet. A: same shared physical or logical network, such as the local segment (an ARP flood) or a limited administrative domain such as a VPN. L: not bound to the network stack; the attacker has local or remote shell access (SSH), or relies on a user to open a malicious file. P: must touch the device (USB, cold boot) |
| Attack Complexity (AC) | Low (L), High (H) | H if success depends on conditions beyond the attacker's control: winning a race condition, gathering information about the target first, being in the path of the traffic |
| Privileges Required (PR) | None (N), Low (L), High (H) | The privileges the attacker needs **before** the attack. N: unauthenticated. L: a basic user account. H: administrative control of the component |
| User Interaction (UI) | None (N), Required (R) | R if a user other than the attacker must do something: open a file, click a link, install an application |
| Scope (S) | Unchanged (U), Changed (C) | C if exploiting the vulnerable component impacts resources of another **security authority**: escaping a virtual machine to the host, breaking out of a browser sandbox, a cross-site scripting or URL redirection flaw in a web application that affects the victims' browsers, a router, firewall or authentication manager whose failure takes down the primary availability of downstream components. A local user gaining root on the same OS stays Unchanged (one authority, the OS) |
| Confidentiality (C), Integrity (I), Availability (A) | High (H), Low (L), None (N) | H: total loss (all data read, any file modified, service fully down). L: partial or limited loss. N: no impact on that property |

Typical vectors and their CVSS v3.1 Base scores:

| Vulnerability | Vector | Score |
| --- | --- | --- |
| Unauthenticated remote code execution in a web server | `AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H` | 9.8 Critical |
| Same, but the code escapes to the hypervisor host | `AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H` | 10.0 Critical |
| Crafted document that runs code when a user opens it | `AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H` | 7.8 High |
| Reflected cross-site scripting | `AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:L/A:N` | 6.1 Medium |
| Remote crash of a service by one packet | `AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H` | 7.5 High |

> **Exam trap.** A malicious document delivered by email is scored **AV:L** with **UI:R**, not AV:N: the vulnerable component is the document parser on the host, whatever channel delivered the file. And Privileges Required describes the attacker **before** exploitation; gaining admin rights is the impact, not PR:H.

> **Exam trap.** Don't confuse a **metric** with its **value**: "Attack Vector" is a metric, "Adjacent" is one of its values. Scope is a Base metric, not part of the Environmental group (although its Environmental counterpart, Modified Scope, exists).

<!-- section: cvss-temporal-environmental | objectives: 1.7.1 -->
## Temporal and Environmental metrics

**Temporal metrics** measure the current state of exploit techniques or code availability, the existence of patches or workarounds, and the confidence in the vulnerability's description:

| Metric | Values (from the highest score to the lowest) |
| --- | --- |
| Exploit Code Maturity (E) | Not Defined (X), High (H), Functional (F), Proof-of-Concept (P), Unproven (U) |
| Remediation Level (RL) | Not Defined (X), Unavailable (U), Workaround (W), Temporary Fix (T), Official Fix (O) |
| Report Confidence (RC) | Not Defined (X), Confirmed (C), Reasonable (R), Unknown (U) |

For Remediation Level, Workaround means an unofficial, non-vendor solution; a temporary hotfix, tool or workaround issued by the vendor is a Temporary Fix, and a complete vendor patch or upgrade is an Official Fix. Each Temporal value is a multiplier of at most 1, so the Temporal score can only **lower** the Base score or leave it unchanged. In the vector above, a proof-of-concept exploit (E:P) and an official fix (RL:O) bring 9.8 down to 8.8. As exploit code matures to High, the score climbs back toward the Base score.

**Environmental metrics** let the organization that runs the vulnerable system adapt the score:

| Part | Values | Use |
| --- | --- | --- |
| Security Requirements: Confidentiality (CR), Integrity (IR), Availability (AR) | Not Defined (X), High (H), Medium (M), Low (L); Not Defined counts as Medium | Weight the impact by what matters for this asset: CR:H on the patient-records server, AR:L on a test VM |
| Modified Base metrics (MAV, MAC, MPR, MUI, MS, MC, MI, MA) | Same values as the Base metrics, plus Not Defined (keeps the Base value) | Reflect local mitigations or exposure: a service reachable only from an isolated management network can be rescored with MAV:A or MAV:L |

> **Exam tip.** Environmental metrics are the CVSS link to **risk weighting**: same CVE, same Base score, but a different Environmental score on the payment server and on a lab machine. When a stem says "adjust the score for our organization", the answer is the Environmental group; "a patch was released" or "exploit code is now public" points to Temporal.

<!-- section: cvss-v4-context | objectives: 1.7.1 -->
## CVSS v4.0: current context

FIRST published CVSS v4.0 after the v3.1 terms were written into the exam topics. It keeps the idea of metric groups but changes several names the exam uses:

| CVSS v3.1 (exam topics) | CVSS v4.0 |
| --- | --- |
| Scope (Unchanged / Changed) | Retired; impacts on the vulnerable system and on subsequent systems are rated separately |
| Temporal metrics | Renamed Threat metrics |
| User Interaction: None / Required | None / Passive / Active |
| Attack Complexity only | Attack Complexity plus a new Attack Requirements metric |

Many vendor advisories and vulnerability databases now show v4.0 vectors (prefix `CVSS:4.0/`) next to or instead of v3.1 ones. CVSS v4.0 also names score combinations: CVSS-B (Base only), CVSS-BT (Base and Threat), CVSS-BE (Base and Environmental), CVSS-BTE (all three). Answer exam questions with the v3.1 terms; Certidrill questions name the version in the stem.

<!-- section: key-points -->
## Key points

- Threat = potential harm (often an actor); vulnerability = the weakness; exploit = the means of using it; risk = likelihood × impact of the combination.
- Risk assessment identifies and evaluates risks; scoring is qualitative (matrix) or quantitative (SLE = AV × EF, ALE = SLE × ARO); weighting adds asset criticality and exposure.
- Risk responses: mitigate, avoid, transfer or share, accept. Residual risk always remains.
- CVSS measures severity, not risk. Base (intrinsic, vendor), Temporal (exploit and fix status, can only lower the score), Environmental (your organization).
- Base metrics: AV (N/A/L/P), AC (L/H), PR (N/L/H), UI (N/R), S (U/C), C/I/A (H/L/N). Severity bands: 0.1–3.9 Low, 4.0–6.9 Medium, 7.0–8.9 High, 9.0–10.0 Critical.
- Scope Changed = the impact crosses a security authority (VM escape, sandbox escape, XSS or URL redirection, a firewall that takes down downstream servers); local privilege escalation on one OS is Unchanged.
- CVSS v4.0 retired Scope and renamed Temporal to Threat; the exam uses v3.1.
