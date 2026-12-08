# QZ-ccna-cyber-31-endpoint-protection — report

File: `content/ccna-cyber/quizzes/31-endpoint-protection.yaml` (10 questions, English only).
Check: `npx tsx factory/check-quiz.ts ccna-cyber 31-endpoint-protection` gives 0 problem(s), 0 warning(s), before and after the reread. `content:validate --cert ccna-cyber` reports nothing for this file. Its only problems are quizzes of other chapters that are not written yet.

## Coverage

| # | Objective | Type | Diff. | Decision tested |
|---|---|---|---|---|
| 1 | 3.1.2 | single | 1 | Predictive AI (an ML score before execution) vs signature, anomaly and sandbox |
| 2 | 3.1.1 | single | 1 | Event 1102 (log cleared at the console): only HIDS log analysis sees it |
| 3 | 3.1.3 | single | 2 | Hotel Wi-Fi with no VPN: host firewall, Public profile |
| 4 | 3.1.2 | single | 2 | Cisco Secure Endpoint retrospective detection |
| 5 | 3.1.1 | single | 2 | Rule vs signature vs anomaly vs predictive AI (an Office application starts a script interpreter) |
| 6 | 3.1.3 | multi (2) | 3 | Windows Firewall defaults: outbound allowed, and replies count as solicited inbound traffic (C2 beacon) |
| 7 | 3.1.2 | dragdrop | 3 | Pattern signature, behavioural analysis, sandboxing and heuristic analysis, from detection descriptions |
| 8 | 3.1.1 | multi (2) | 3 | Reading events 4625/4624/4720/4732 forwarded by a HIDS agent |
| 9 | 3.1.2 | single | 3 | ML threshold from 0.90 to 0.70: false negatives go from 3 to 1, false positives from 1 to 2 (arithmetic checked twice) |
| 10 | 3.1.3 | multi (3) | 3 | Kernel LOG lines: IN= empty and OUT=eth0 mean outbound. Plus east-west traffic, the FIM alert and why the edge NIDS is blind to TLS |

None of them repeats the decision of the 36 mock-exam questions for 3.1.1, 3.1.2 and 3.1.3 (`content/ccna-cyber/questions/host/ccnacyber-3a-{hids,av,hfw}-*`). Q6 is close to `hfw-default-inbound` in topic, but it tests the outbound and solicited-reply behaviour instead. No answer depends on CVSS or NIST SP 800-61 versions, PSI, ATT&CK, or password length.

## Sources fetched (all used as references)

- learn.microsoft.com: Windows Firewall overview (default behaviour, profiles, Public profile for hotels); Appendix L, Events to Monitor (4624, 4625, 4688, 4720, 4732, 1102, 4697); Overview of next-generation protection in Microsoft Defender for Endpoint (ML models, behaviour, heuristics).
- cisco.com: Secure Endpoint Best Practices Guide. It covers 7-day retrospective cloud processing, "retroactively remove file based threats", the SPERO machine learning engine, the cloud lookup and the detection progression.
- NIST SP 800-94 (text extracted locally): signature vs anomaly, the trade-off between false positives and false negatives, HIDS log analysis, and that host agents see traffic after decryption.
- NIST SP 800-83r1 (text extracted locally): on-access scanning, behaviour monitoring, quarantine, sandboxing.
- man7.org, iptables-extensions(8): the LOG target logs IP header fields to the kernel log, `--log-prefix`, and LOG is a non-terminating target.

## Doubts and unverified points

- **Q10, kernel log fields.** The man page says that LOG prints "most IP/IPv6 header fields" but does not document `IN=`/`OUT=` one by one. The reading that an empty `IN=` with `OUT=eth0` means a locally generated outbound packet is standard netfilter behaviour, but no fetched page states it. The exhibit is marked "kernel fields shortened" (LEN, TTL, ID and WINDOW are left out).
- **Exhibits whose format I made up.** The EDR telemetry (Q6), the HIDS alert line (Q10) and the event summary table (Q8, a count aggregated into one line) are generic, invented layouts. They are not the output of any product, and they say so only through their titles.
- **Chapter, `[UFW BLOCK]` prefix.** The chapter's example uses ufw's log prefix. I could not verify it on a host that `lib/vendors.ts` accepts, so the quiz uses a custom iptables LOG prefix instead.
- **Chapter, event 7045.** The chapter's table lists 7045 (System log, "A service was installed in the system"). Appendix L does not list it: it lists 4697 "Attempt to install a service" in the Security log. 7045 is probably right, but I did not verify it, and the quiz does not use it. A future chapter revision could add 4697 next to it.
- **Chapter, ClamAV.** The Cisco best practices guide says that ClamAV is an OEM engine of the Secure Endpoint connector on Linux and macOS, not on Windows. The chapter's sentence (open-source, signature-based, maintained by Talos) is not wrong, and the quiz does not use it.
- No mock-exam question was found wrong or out of date in the part I read for this task (stems and keys of the 3.1.x questions).
