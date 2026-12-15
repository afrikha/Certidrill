# QZ-scor-21-firewall-ips-management — quiz report (2026-12-15)

File: `content/scor/quizzes/21-firewall-ips-management.yaml`, 10 questions, English only.

| # | Objective | Type | Difficulty | Decision tested |
| --- | --- | --- | --- | --- |
| 1 | 2.1.1 | single | 1 | IDS vs IPS (copy and alert vs inline and drop) |
| 2 | 2.1.1 | single | 1 | Snort 3 default engine for devices newly registered on 7.0+ |
| 3 | 2.4.1 | single | 1 | Single device, no separate manager: Firewall Device Manager |
| 4 | 2.1.1 | single | 2 | Transparent mode: egress interface by destination MAC lookup |
| 5 | 2.1.1 | single | 2 | Routed mode with a bridge group and named BVI (integrated routing and bridging) instead of a switch |
| 6 | 2.4.1 | dragdrop | 3 | Two axes at once: on-prem FMC out-of-band (transparent devices), on-prem FMC in-band, cdFMC |
| 7 | 2.1.1 | single | 3 | Leaving tap mode while keeping the default Snort Fail Open behavior |
| 8 | 2.1.1 | single | 3 | FTD Virtual on Azure: routed mode with user-defined routes (no transparent, no inline set) |
| 9 | 2.1.1 | multi (2 of 5) | 3 | Inline set on a routed-mode device; physical/EtherChannel only |
| 10 | 2.1.1 | multi (3 of 6) | 3 | Transparent design review: BVI, static route for device-originated syslog, inline set in transparent mode vs data-interface manager access, VPN, QoS |

Check: `npx tsx factory/check-quiz.ts scor 21-firewall-ips-management` gives 0 problems, 0 warnings (run before and after the reread).

All 56 mock questions of 2.1.1 and 2.4.1 (`scor-2a-*`, `scor-2b-*`) were read first. The quiz avoids their decisions. Points they do not test: Snort 3 default, MAC-lookup forwarding, IRB in routed mode, transparent and inline modes unsupported on FTD Virtual in Azure, inline sets on a routed-mode device, interface types allowed in inline sets, static routes for device-originated traffic in transparent mode, the transition out of tap mode, and a combined manager plus access-path choice.

## Sources fetched (2026-12-15)

- FMC Device Configuration Guide 7.6, Transparent or Routed Firewall Mode.
- FMC Device Configuration Guide 7.4, Inline Sets and Passive Interfaces.
- Snort 3 inspection engine page (Custom Snort 3 Intrusion Policies) and the Threat Defense Compatibility Guide.
- FDM Configuration Guide 7.6, Getting Started.
- TAC 222145 (manager access on a data interface).
- Security Cloud Control cdFMC overview.
- FTD Virtual Getting Started Guide (7.2 and earlier), Azure chapter.
- IOS XE 17 UTD Snort IPS.

## Doubts and notes

- **Azure guide version.** The Azure deployment page cited in question 8 is the "Version 7.2 and Earlier" guide. Two of its statements are used: routed mode only, and inline-set and passive modes unsupported ("Azure policy prevents ... transparent firewall or inline mode"). The 7.6 firewall-mode chapter confirms that transparent mode is not supported on AWS, Azure, GCP or OCI. I did not find a newer Azure page that says the same about inline sets. The chapter itself says nothing about inline sets in public clouds, so distractor d of question 8 relies on the Cisco page, not on the chapter.
- **Snort 2 end of support.** The compatibility guide says that 7.6.0 is the last major version supporting Snort 2, and that Snort 2 is deprecated in 7.7+ and prevents Threat Defense upgrade. This confirms the point that C-scor-2 left unconfirmed. FIX-course could add it to chapter 21. Question 2 mentions it only in the explanation.
- **Bridge group member types.** The 7.6 firewall-mode page appears to exclude EtherChannel members from bridge groups (physical, redundant and subinterfaces only). The chapter does not say so, and no question uses it. Bridge groups with clustering stay contradictory (Q-scor-2a note), and no question uses them either.
- **QoS on bridge groups** (question 10, D6). The 7.6 page lists QoS as unsupported in transparent mode (table entry without text) and, for bridge groups in routed mode, as supported only on non-bridge-group interfaces.
- **FDM pre-setup HTTPS defaults.** The FDM 7.6 page contradicts itself for FTD Virtual, 4100/9300 and ISA 3000. Question 3 does not depend on these defaults.
- No chapter statement used by the quiz was found wrong. The chapter's "Bridge groups also exist in routed mode ... a named BVI routes" and "egress interface comes from a MAC address lookup" match the 7.6 page.
