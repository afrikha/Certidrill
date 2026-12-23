# C-wlsi-7 — course chapters 65, 66, 71 and 72 (2026-12-23)

## Files

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| `65-client-security-architectures.en.md` | 6.3.1 | 2139 |
| `66-identity-based-networking.en.md` | 6.4.1 | 2099 |
| `71-catalyst-center-reports.en.md` | 7.1.1 | 2134 |
| `72-alarms-rogues.en.md` | 7.2.1, 7.2.2 | 2071 |

Check: `npx tsx factory/check-cert.ts wlsi 65-… 66-… 71-… 72-…` → referential OK, 0 problem for the four chapters.

## Sources

`www.cisco.com` pages were read with WebFetch, which returns extracts and summaries: check a quote on the page before copying it. `CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`; `SD/` = `https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/`; `TR/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/`; `PR/` = `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/Catalyst-Center-Platform-Documentation/3-3-x/user-guide/cisco-catalyst-center-platform-ug-3-3-x/b-dnac-platform-ug-3-3-x-chapter-0110/`.

| Chapter | Pages |
|---|---|
| 65 | `SD/213921-flexconnect-configuration-with-central-a.html`, `CG/m-sniffer-cg.html` (characters 0 to 200,000), `TR/cat-9800-flexconnect-branch-deployment-guide-og.html` (first 100,000), `SD/213924-flexconnect-wlan-with-802-1x-aaa-overrid.html`, `CG/m_software_defined_access_wireless.html`, `CG/m_fiab_fe.html`, `SD/220427-implement-software-defined-access-for-wi.html`; Meraki: `https://documentation.meraki.com/Wireless/Design_and_Configure/Deployment_Guides/MAC-Based_Access_Control_Using_Microsoft_NPS_-_MR_Access_Points/Configuring_RADIUS_Authentication_with_WPA2-Enterprise` |
| 66 | `CG/m_wlan_security_9800.html` (AAA override, VLAN fallback), `SD/221941-configure-troubleshoot-downloadable-ac.html`, `CG/m_dACL.html`, `CG/m_native_profile_ewlc.html`, `CG/m_wireless_qos_cg_vewlc1_from_17_3_1_onwards.html`, `SD/215441-configure-qos-rate-limiting-on-catalyst.html`, `SD/224722-configure-and-verify-sgacl-on-catalyst.html`, `https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wlan-security/217043-configure-dynamic-vlan-assignment-with-c.html`, `https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/catalyst-center/222562-understand-dynamic-sgt-l2vnid-assignment.html`, `TR/c9800-best-practices.html` (characters 200,000 to 300,000) |
| 71 | `PR/t_run_first_report.html`, `t_run_client_report.html`, `t_run_access_report.html`, `t_create_rogue_report.html`, `t_view_generated_reports.html`, `t-generate-a-flexible-report.html`, `c_data_reports_2_1_1.html`; template names and formats: `https://developer.cisco.com/docs/catalyst-center/reports/`; 2.3.7 chapter for the 90 days of the executive summary |
| 72 | `CG/m_manage_rogue.html`, `CG/m_classify_rogue_aps_ewlc.html`, `CG/m_snmp_wireless_traps.html`, `SD/221688-identify-and-locate-a-rogue-ap-client-on.html`, `TR/c9800-best-practices.html`; Rogue Management and aWIPS quick start guide 3.3.x (PDF, full text read): `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-rogue-management-application/3-3-x/quick-start-guide/rogue-management-qsg-3-3-x.pdf`; Assurance 3.3.x, *View open issues*: `https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/3-3-x/cisco-catalyst-assurance-user-guide-3-3-x/b_cisco_catalyst_assurance_3_2_x_ug_chapter_01001/t_view_open_issues.html` |

Seen only in a search result, page not opened: definitions of P1 to P3 (Catalyst Center 3.3.1 guide) and P4 (2.3.7 guide); the ISE message "Could not locate Network Device or AAA Client". Cases, names and figures are invented. The client outputs of chapter 66 combine fields seen in three documents (SGACL, QoS and native profiling pages); no page shows them all together.

## Doubts (no question may depend on them)

1. **Attribute that carries the fabric pool name.** Note 222562 shows Tunnel-Private-Group-ID with the pool **name**; the best practices guide says that in a fabric the 9800 supports only Airespace-Interface-Name. Safe: ISE returns the name of the pool, not the number.
2. **dACL with FlexConnect central switching.** Note 221941 says supported; the 17.18 guide lists only local mode access points. Safe: local mode yes, local switching no.
3. **dACL in a fabric**: not mentioned by the guide. No question. The same for a named ACL returned by ISE to a fabric client.
4. **Mode of the access points in a fabric.** `CG/m_fiab_fe.html` says "In Fabric deployments, local mode, local authentication, and local association are not supported", and doesn't explain "local mode". The chapter keeps local authentication only. Don't ask for the AP mode of a fabric access point.
5. **Local authentication while the access point is connected.** `CG/m-sniffer-cg.html` also contains old text that says that access points use the controller's primary RADIUS servers in connected mode. The chapter names the server group in the flex profile. No question on what happens without this group.
6. **Per-client rate limit with local switching.** 17.5 (guide) or 17.6 (note 215441) for the release; both agree on AAA override and `class-default` alone. No question on the release.
7. **Missing VLAN without fallback.** The 17.18 page describes the exclusion for 17.5.1 and earlier; the branch guide describes it without a release. A question must show whether `aaa-override vlan fallback` is configured.
8. **Policy map or named ACL missing on the controller, central switching**: no page read gives the result. The chapter says only that the name can't be applied.
9. **Filter-Id or Airespace-ACL-Name** for a named ACL: only community posts compare them. The chapter names the Airespace ACL. No question between the two.
10. **Local policies template priority and name** (`wlan_svc_…_local`, priority 254): copied from the examples, not explained by Cisco.
11. **Seven copies of a report**: the page says both "a total of seven reports" and the last seven runs in the last seven days. Use only its two examples (eight runs in one day, one daily report).
12. **Report periods**: 180 or 90 days are given for client, access point and flexible reports. No figure was found for rogue and network devices reports. The developer page also lists **Long Term** templates (some generated in the cloud), not described in the 3.3.x guide: not taught.
13. **Names of the schedule options**: the pages say "one-time or recurring", without the names of the buttons.
14. **Roles needed to see or generate reports**: not in the pages read.
15. **Honeypot that is also on the wire**: the 3.3.x guide tests the wired side for access points that do *not* use your SSID. No question on a rogue that has both properties.
16. **How the 9800 finds a rogue on the wired network.** RLDP is supported only on 802.11ac Wave 1 access points (best practices), and isn't in the extracts of the 17.18 chapter. A question may give the state `Threat`, but must not ask for the mechanism. RLDP isn't taught.
17. **Auto-containment on the controller**: the 17.18 page says "works only on Monitor Mode APs", and also shows a check box to limit it to them. No question.
18. **Command names for the RSSI deviation.** The Catalyst Center guide writes `notify-rssi-deviation`; the 17.18 extract writes `notify-min-deviation` for clients. The chapter copies the first. No question on this keyword. The same for `rogue detection min-rssi` (guide of Catalyst Center, chapter 43) and `rogue detection rssi` (extract of 17.18).
19. **Number of containments** (625 on the 9800 in the Catalyst Center guide, 10,000 manual classifications in the 17.18 guide): not in the chapter.

## Suggested references for `course.yaml`

The first two pages of each row of the table "Sources".

## Notes

- **Rule slips, twice.** The first request for note 220427 went out in the same message as a WebSearch (its result was lost, and the page was read again, alone), and the page *Manage generated reports* in the same message as an empty shell command. Every other `www.cisco.com` page was fetched alone; no `curl` on that site.
- One guessed address of the TrustSec chapter returned 404. `developer.cisco.com/docs/dna-center/reports/` and `/docs/catalyst-center/reports/` answered 200 once, then 404 to `curl`; the second was then read normally with WebFetch. A 404 isn't a refusal of access. No page answered 401, 403 or 429.
- No page read contained an instruction addressed to an AI. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

None known in the chapters of this task. Chapter 15 says that a client whose VLAN exists nowhere is excluded: true without `aaa-override vlan fallback`, which chapter 66 teaches. A pointer to chapter 66 would help (source: `CG/m_wlan_security_9800.html`).
