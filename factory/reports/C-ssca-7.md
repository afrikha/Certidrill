# C-ssca-7 — Course chapters 48, 49, 51, 52 (300-740 SSCA v2.0), English only

| File (`content/ssca/course/chapters/`) | Objectives | Words (`wc -w`) |
| --- | --- | --- |
| `48-experience-monitoring.en.md` | 4.6.2 | 2,164 |
| `49-zero-trust-access.en.md` | 4.6.3, 4.6.4 | 2,133 |
| `51-visibility-tools-telemetry.en.md` | 5.1.1, 5.2.1 | 2,194 |
| `52-secure-access-dashboards.en.md` | 5.3.1 | 2,088 |

`check-cert.ts` on the four chapters: 0 problems.

## Sources read (2026-12-22), for `references:` in course.yaml (not edited)

Secure Access help pages are named by their number: `https://securitydocs.cisco.com/docs/csa/olh/<number>.dita`, read as raw text with `curl`. `www.cisco.com` pages were read with WebFetch, which returns extracts.

**48**
- `www.cisco.com` Secure Access help, folder `experience-insights-intro`: about-experience-insights, onboard-experience-insights, about_endpoint_agent_tests, c-Experience-Score, view_user_dashboard, endpoint_list, view_saas_application_performance, experience_insights_overview
- docs.thousandeyes.com: getting-started-with-cisco-secure-access, getting-started-with-endpoint-agents

**49**
- Secure Access help: 119976, 119977, 119978, 119979, 119988, 119994, 120594 (browser-based settings, portal, SSH and RDP); 140155, 140157, 121612, 121613 (client-based, enrollment); 118721, 118732, 172366 (profiles, steering, trusted networks); 120568 (user authentication interval); 121619 (client errors); 122369, 122370, 122371 (ZTA log fields and events)
- `www.cisco.com`: manage-client-based-zta-overview, the traffic steering page, zero-trust-network-requirements; Secure Access data sheet for QUIC and MASQUE (as read by R-cisco-22, not read again)
- RFC 9000, RFC 9298, RFC 9484 (rfc-editor.org)

**51**
- Secure Workload 4.0 guides on `www.cisco.com`: "Network Flows-Traffic Visibility" (`m-flows.html`, SaaS), "View Security Dashboard" (on-premises), "Manage Policy Lifecycle in Secure Workload" (`m-segmentation.html`, SaaS)
- docs.aws.amazon.com/vpc/latest/userguide: flow-log-records, flow-logs-limitations, flow-logs-records-examples
- docs.cilium.io (overview, Hubble, policy creation), tetragon.io/docs/overview
- Secure Access help 172983 (failed private resource access attempts)

**52**
- Secure Access help: 119664, 119665, 119666, 119681, 119682, 167253, 118747 (Overview); 170143 (service analytics); 169797, 169798, 169803 (Security Insights); 122032, 119335, 119337, 119339, 119342, 119344, 119346, 119349, 119380, 119382, 119389, 119405 (reports); 152901 (Events report); 122001, 160391 (connection logs); 122091, 122092, 118959 (retention, search window, export); 121201 (logging on a rule)

## Doubts (no question should depend on them)

1. **HTTP/2 when QUIC is blocked (49).** The chapter states the fallback, and one exam trap uses it. The word "fallback" comes from a Cisco blog post, and from the Universal ZTNA handbook only as a search extract (the page returned for the PDF did not contain it). On an accepted host, the log field `tunnel type` with the values HTTP2 and HTTP3 (122371) confirms that both transports exist, not the reason for the choice. The pipeline rule stays valid: the stem must give the behavior.
2. **ThousandEyes module (48).** The Cisco help says that it is included when Secure Client is deployed; ThousandEyes says that it is not installed by default. The chapter only says to include it explicitly and to check.
3. **Flow event names (49).** Page 122370 lists the values of `event type` without defining them; the "Reading" column is my reading of the names. Do not test a fine distinction.
4. **File Retrospective (52).** Page 167253 gives the fields only. "The first download may have reached a user" comes from page 118747 (the sandbox does not protect against the first download of an unknown file).
5. **Security Insights (52)** is enabled on request by Cisco Support: no question should assume that it is present.
6. **Causes in the diagnosis tables (48, 51, 52)** are general network and security reasoning, written as "check" or "suggests", not documented product behavior. The same is true of the advice to look at UDP 443 when one site shows HTTP2.
7. **Network Visibility Module (51)** was read only in search extracts of the Secure Client guides and on docs.xdr.security.cisco.com: context (user, application), data kept until a trusted network.
8. **Secure Workload** gives score formulas as images: the chapter keeps only what the text says (0 when escaped flows exceed permitted flows). The severity table of that page lists CRITICAL twice, so weights are left out.
9. **Experience score thresholds (48)** are the documented values, but may change: test the logic, not the numbers.

## Exhibits

All extracts are illustrative, with reduced columns and documentation addresses. The AWS extract uses documented field names. The Secure Workload extract joins columns of flow search and the result of policy analysis. The tables of 52 simplify the console's columns.

## Deviations

- **Rule not respected once:** one message held a `www.cisco.com` WebFetch (view_user_dashboard) and a WebSearch. Every other `www.cisco.com` fetch was alone in its message; `curl` was never used on that host.
- `securitydocs.cisco.com` returns only menus to WebFetch; its pages were read with `curl` and its own User-Agent. No site refused access; one Secure Workload address and a few help pages returned 404.
- No page contained an instruction addressed to an AI, as far as the text read shows.
- Left out: Universal ZTNA with Threat Defense, session timeouts, egress address through a private resource, real user tests, trust levels.

## Chapter to complete / correct

None found in the other chapters. Chapter 13 announces that "Chapter 51 adds the Cisco tools": done.
