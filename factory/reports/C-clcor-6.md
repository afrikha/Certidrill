# C-clcor-6 — course chapters 36 to 39 (2026-12-23)

| File (`content/clcor/course/chapters/`) | Words | Objectives |
|---|---|---|
| `36-dial-plan-monitoring-tools.en.md` | 2165 | 3.4.1 |
| `37-unified-cm-apis.en.md` | 2159 | 3.5.1, 3.5.2, 3.5.3 |
| `38-unity-connection-integration.en.md` | 2158 | 3.6.1, 3.6.2 |
| `39-call-handlers-routing-rules.en.md` | 2171 | 3.6.3 |

Check: `npx tsx factory/check-cert.ts clcor 36-… 37-… 38-… 39-…` → 0 problem for these chapters.

## Sources read

`www.cisco.com` pages were read with WebFetch, which returns extracts: check the wording before quoting. `UCM/` = `https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/`; `UC/` = `https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/connection/`; `DEV/` = `https://developer.cisco.com/`.

| Subject | Page |
|---|---|
| DNA: services, entry points, result | https://www.cisco.com/c/en/us/support/docs/troubleshooting/222342-troubleshoot-call-routing-issue-via-cucm.html |
| DNA and calling party transformation | `UCM/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_010010.html` |
| RTMT 15: monitoring, Session Trace, traces, counters | `UCM/service/15/rtmt/cucm_b_cisco-unified-rtmt-administration-15/` `cucm_b_cisco-unified-rtmt-administration-1251su2_chapter_011.html`, `…_chapter_01000.html`, `cucm_m_performance-counters-and-alerts-15.html` |
| Cause codes | `UCM/callReportingBillingAdmin/15/cucm_b_reporting-billing-administration-guide-15/cucm_b_reporting-and-billing-administration-guide_chapter_01010.html` |
| Digit analysis traces, method | `UCM/trouble/12_5_1/cucm_b_troubleshooting-guide-1251/cucm_b_troubleshooting-guide-1251_chapter_0101.html` (release 12.5) |
| AXL | `DEV/docs/axl/`, `/docs/axl/authentication/`, `/docs/axl/axl-developer-guide/`, `/docs/axl/hello-world-with-curl/`, `/docs/axl/faq` |
| UDS | `DEV/docs/user-data-services/` (with `response-status-codes`, `user-resources`), `/site/user-data-services/overview/authentication/` |
| Serviceability, WebDialer, JTAPI | `DEV/docs/sxml/` (`risport70-api`, `perfmon-api`, `control-center-services-api`, `log-collection-api`, `cdrondemand-api`), `/site/sxml/help/faq/`, `/docs/webdialer/`, `/site/jtapi/overview/` |
| SIP integration of Unity Connection 15 | `UC/15/integration/cucm_sip/b_15cucintcucmsip/` `b_15cucintcucmsip_chapter_00.html`, `…_010.html`, `…_011.html` |
| Phone system, users, storage, call management | `UC/15/administration/guide/b_15cucsag/` `b_15cucsag_chapter_0110.html`, `…_011.html`, `…_01000.html`, `…_0111.html` |
| MWI, transfers and greetings: faults | `UC/15/troubleshooting/guide/b_15cuctsg/` `b_15cuctsg_chapter_01110.html`, `…_0100.html` |
| Handlers and routing rules: fields | `UC/REST-API/CUPI_API/b_CUPI-API/` `b_CUPI-API_chapter_0101011.html`, `…_0101000.html`, `…_0100101.html` |
| Secure SIP trunk | `UCM/security/15_0/cucm_b_security-guide-release-15/cucm_m_trunk-and-gateway-sip-security_reog.html` ; https://www.cisco.com/c/en/us/support/docs/unified-communications/unity-connection/200504-Configure-and-Troubleshoot-Secure-Integr.html |
| SIP compared with SCCP | `UCM/admin/12_5_1/systemConfig/cucm_b_system-configuration-guide-1251/cucm_b_system-configuration-guide-1251_chapter_0110011.html` |
| Standards | RFC 3842 (message-summary), RFC 5806 (Diversion) |

The dial plans, traces, INVITE and NOTIFY of the exhibits are constructed examples, not captures. The trace lines follow the format of the 12.5 guide. No request was run against a real cluster.

## Doubts (no question may depend on these points)

- **AXL service.** The developer guide says that it is enabled by default on all nodes; the authentication page says to activate it. The chapter says nothing about the default.
- **AXL roles.** Pages differ on the additional roles. Safe: "Standard AXL API Access" reads and writes, "Standard AXL Read Only API Access" reads. The page speaks of an end user and of an application user; the chapter recommends a dedicated application user.
- **UDS codes.** Pages differ on 409, 415 and on the success code of a `PUT`. Not taught.
- **MWI.** The troubleshooting guide lights the lamp for voice, email and fax messages; the design guide for voice only. Ask only about voice messages.
- **NOTIFY and Diversion.** No Unity Connection page read shows these messages. The NOTIFY exhibit follows RFC 3842, and Diversion follows RFC 5806. Don't ask which exact headers Unity Connection sends.
- **REFER and Replaces boxes.** The integration guide asks for them; the pages read don't say which feature fails without each one. The chapter says only what is accepted.
- **Mixed mode for the secure SIP trunk.** Stated by the technical note 200504 and the 12.5(1) guide, not found in the integration guide 15. Don't ask.
- **SIP and SCCP.** "No directory numbers for ports and MWI with SIP" comes from the 12.5(1) guide.
- **DNA.** The DNA guide couldn't be opened (landing page only). How DNA treats an unregistered device, an authorization code or a hunt pilot, and the label of a blocked pattern, aren't verified. That DNA doesn't see the provider's answer follows from "without having to make actual calls".
- **RouteListExhausted.** Its description comes from the wording of the SNMP trap of the same name, not from the RTMT guide.
- **Supervised transfer.** "The voice port stays occupied during the ringing" follows from "Unity Connection stays on the line"; the page doesn't say it in these words. Don't ask.
- **Handler actions.** The names in the table of keys are partly derived from the CUPI pages; the labels on the screen can differ. CUPI also gives inconsistent numbers for the rule conditions: don't ask numbers.
- **`+` in Unity Connection extensions.** Sources disagree (see C-clcor-5). Not taught.

## Access

- The rule "one www.cisco.com WebFetch alone per message" was broken three times: once with a WebSearch in the same message, once with two WebFetch calls (213808 and the 12.5(1) voicemail chapter), once with a local Bash command (200504). No curl to www.cisco.com.
- No refusal (401, 403, 429). The DNA guide 11.5 opens on a landing page only; `developer.cisco.com/docs/jtapi/` and `/docs/cisco-unity-connection/` answer 404; the AXL schema reference page is empty.
- No instruction addressed to an AI was seen in the pages.

## Chapter to correct

None.
