# C-enna-3 — course chapters 22 to 25 (2026-12-22)

## Files

| Chapter | Objectives | Words (`wc -w`) |
|---|---|---|
| `22-endpoint-agents-at-scale.en.md` | 2.2.1 | 2010 |
| `23-network-tests.en.md` | 2.3.1 | 2159 |
| `24-dns-voice-tests.en.md` | 2.3.2, 2.3.3 | 2179 |
| `25-web-tests-meraki-insight.en.md` | 2.3.4 | 2078 |

Check: `npx tsx factory/check-cert.ts enna 22-… 23-… 24-… 25-…` → referential OK, 0 problem for the four chapters.

## Sources

docs.thousandeyes.com (Endpoint Agent installation, management and health; network, DNS, voice, web, API tests; metrics), documentation.meraki.com (Meraki Insight introduction and user guides), help.webex.com (RoomOS), rfc-editor.org (RFC 6349): `curl`. www.cisco.com (Secure Client 5.1 ThousandEyes module, Intune tech note): WebFetch, one per message; WebFetch returns excerpts, not the full page. The ITU-T G.107 page is linked for the name of the E-model only; its text was not read.

Calculated by me from documented definitions: the mean, jitter, loss and Both Directions examples, the probe count at 200 ms (8 s ÷ 300 ms, about 26), payloads for a 1,500-byte MTU, 1 MB in flight for 100 Mbps at 80 ms, HTTP phase sums, DNS availability 5/6 and 2/3. All result tables are invented examples. The MOS column in chapter 24 says High/Low on purpose: no score was calculated.

## Doubts

No question should depend on these points.

1. **Npcap version.** The Windows installation reference says that the driver must be v1.55; the Npcap upgrade page says that 1.86 is the default and 1.0 the minimum. The reference also asks for a reboot to make sure that Npcap is installed, while the installation page says that the agent needs no restart. The chapter gives no version and no reboot rule.
2. **Update check frequency.** The same page says every 3 hours (client updates) and every 4 hours (updater program). Only "automatic, gradual, over 72 hours" is taught.
3. **Secure Client module.** Cisco's guide says macOS 10.10 or later; ThousandEyes says macOS 11 or later. Minimum agent versions differ too (1.175.3 and 1.167.0). On macOS ARM64, the Cisco guide requires Rosetta. The guide also says that a JSON profile can be deployed from VPN or ISE headends on Windows, but I didn't confirm web deployment of the module itself. None of this is in the chapter.
4. **"Enterprise version of ThousandEyes".** The Secure Client installer refuses to install when it is present. The guide doesn't define the term (probably the standalone agent). The chapter keeps Cisco's words.
5. **HTTP Response Time.** The metrics page defines it as time to first byte (DNS, connect, SSL, wait). The HTTP Server page says "total time to complete the HTTP request", receive included. The chapter uses the first. A stem must state the definition or give the phases.
6. **Transaction completion.** Metrics page: share of steps executed. Web-layer page: share of test executions that complete. Not defined in the chapter.
7. **Number of path traces.** Agent-to-server: 3 to 10. Agent-to-agent: 1 to 10 on one page. DNS server test: default 1. SIP and RTP: default 3. The table in chapter 23 (3 by default, 10 at most) is for network tests.
8. **Probing mode.** "Force SACK" appears on the explanation, DNS and voice pages, but not in the agent-to-server settings table. Chapter 23 teaches Prefer SACK and Force SYN.
9. **Agent-to-agent target.** The settings page speaks of an Enterprise Agent target; the overview lists Enterprise to Cloud, Enterprise to Enterprise and Cloud to Enterprise; an example shows two Cloud Agents. Don't test which combinations exist.
10. **DNS Trace start.** The tests page says that the trace goes from the root through authoritative servers; the metric "Status" mentions "the initial resolver". Don't test whether the agent's resolver takes part.
11. **NTLM** is still offered in the page load settings, although its support is ending (R-cisco-24). Not in the chapters.
12. **VoIP Health targets.** The page says that monitoring by URL/FQDN is deprecated, then that IP addresses and domains can be configured. The chapter says "addresses".
13. **Meraki Insight root cause analysis** covers only WAN causes according to its page. Not in the chapter. The supported model lists differ slightly between pages (Z4). No model is named.
14. **RTP direction.** That a second test with reversed roles is needed for the return direction follows from the documented sender-to-receiver stream; no page says it in those words.

## Notes

- docs.thousandeyes.com pages carry a pointer to versions meant for AI tools. Ignored.
- The ThousandEyes page "Guidance for Windows Software Deployment Teams", read earlier the same day, answered 404 at the final link check. It is not cited; the same facts are on the installation reference and Group Policy pages.
- One guessed www.cisco.com address returned 404; the deployment page of the new Secure Client guide shows only a table of contents. No access was refused.
- License and unit figures were left out, as the task asks.
