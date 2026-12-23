# Q-wlcor-4b — QUESTIONS, WLCOR domain `operation`, objective 4.2.1 (2026-12-23)

## Result

38 files in `content/wlcor/questions/operation/`, prefix `wlcor-4b-`, all for `4.2.1`.

- Types: 28 single, 6 multi, 3 dragdrop, 1 ordering. Difficulty: 9 easy, 20 medium, 9 hard. 15 questions have an exhibit.
- `CERT=wlcor npx tsx factory/validate.ts --prefix wlcor-4b-`: `0 problem(s)`. `content:validate`: 0 problem, 0 warning.
- The correct answer is strictly the longest option in 5 of the 28 `single` questions (limit: 9). In some others, all or several options have the same length (ports, names, hexadecimal strings). Position: a 6, b 8, c 7, d 7.
- The option 43 strings were recomputed with a script.

## Sources

www.cisco.com pages were read with WebFetch, which returns extracts and paraphrases, not the raw page. The N+1 white paper and the PDF edition of the join troubleshooting note were read in full, from the copies that WebFetch saved.

Read today: join process (221056), join troubleshooting (218396), option 43 (97066), authorization list (213916), `-ROW` domain (217734), CW917x join (226085), trustpoint troubleshooting, N+1 white paper, best practices (first 200,000 of 324,861 characters), configuration model (profiles), and the 17.18 guide chapters AP Joining, Wireless Management Interface, Global Use Access Points, Locally Significant Certificates (first 100,000 of 126,293 characters), DHCP for WLANs, Security (data DTLS). Also RFC 5415. The Meraki 916X checklist was read from the text saved today by C-wlcor-4, and its address was opened again.

## Points for the reviewer

1. **`ap-auth-failure`**: the column names and values of `show wireless stats ap join summary` (Not Joined, Join, AP Auth Failure) were seen only in search extracts of Cisco pages. The 17.3 and 17.4 guide pages that hold the sample now return the index of guides. The exhibit is therefore a list of values, not a copy of the output. The answer needs only the phase and the reason.
2. **`uptime-association`, `same-process-disconnects`**: the note names the commands and says how to read them, without a sample. The exhibits are extracts or combined tables, with invented values.
3. **`failover-priority`**: the 17.18 guide gives the range, the default and the purpose. The white paper (17.4) adds that access points with a high priority are accepted "even if they have to push out low priority APs".
4. **`stay-until-night`**: the pages show `capwap fallback` and the default (enabled). The `no` form follows the usual IOS XE rule; it was not seen on a page.
5. **`priming-override`**: the extract prints the names of the parameters inside the commands. The exhibit uses the short form (`primary WLC-2 10.10.20.12`, `ap filter priority 12 filter-name FILTER-B2`). To check on the page.
6. **`expired-ap-certificate`**: the three wrong options are other lines of a trustpool policy, written from general IOS XE knowledge and not opened today. The clock is stated as right, so nothing depends on the unsettled point.
7. **`cw917x-broadcast`**: the 17.18 guide says that the default is unicast only, note 226085 says disabled. Both exclude broadcast, and the question doesn't ask for the default keyword.
8. **`cw917x-fast-migration`**: "several minutes" only, because the pages give 7 or 8 minutes.
9. **`no-preference-capacity`**: all controllers have the same maximum, so that the absolute and relative capacities give the same answer.
10. **`nat-response-ignored`**: the counters and the router log are evidence written for the question, not a command output.

## Overlaps

Compared with the files of 3a, 3b, 3c, 4a, 4c and 4d present at the end. A question on option 43 with a wrong controller interface was replaced, because `wlcor-3c-wlc-option43-service-port` tests the same decision. Close subjects to compare at the review: `link-encryption-effects` with `wlcor-3a-local-readable-client-data` (need against effects), `cw916x-ready-for-wlc` with `wlcor-4c-management-mode-mesh-block` (meshing is only a wrong option here), `trustpoint-changed-appliance` with `wlcor-4a-virtual-controller-certificate` (appliance against 9800-CL).

## Access

- Every www.cisco.com WebFetch was alone in its message; no curl on that site.
- 404: a guessed address of the 17.18 guide. No refusal, and no instruction addressed to an AI was seen.
- No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

No wrong sentence found. Chapter `43-ap-discovery-join` could be completed with facts that this batch tests:

- Section "Discovery", after the option 43 format: the internal DHCP server of the 9800 doesn't support option 43; use DNS, a broadcast in the same subnet or priming. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_dhcp_wlan_9800.html
- Section "Selection", sentence "*AP priming profiles* apply the same settings to a group of access points selected by a filter.": add that `priming-override` is disabled by default and that the access points then don't receive the profile; add the failover priority (1 to 4, default 1, the lowest). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_set_ap_priority.html
- Section "When the access point doesn't join", table of commands: add `show ap uptime` (uptime against association uptime) and the WNCD process shared by access points that disconnect together. Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/218396-troubleshoot-catalyst-9800-ap-join-or-di.html
- Same section, "Certificates and time": with an LSC as management trustpoint, access points with a manufacturer certificate can't join by default (`ap auth-list ap-cert-policy allow-mic-ap`). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_locally_significant_certificates.html. On an appliance, `no wireless management trustpoint` returns to the manufacturer certificate. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/trustpoints/b-configuring-trustpoints-on-cisco-catalyst-9800-series-controllers/m-troubleshoot-common-issues-for-certificate-configuration.html
