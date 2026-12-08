# QZ-ccna-cyber-15-visibility-detection: report

File written: `content/ccna-cyber/quizzes/15-visibility-detection.yaml` (10 questions, `ccnacyber-qz-15-01` to `-10`, English only).
Check: `npx tsx factory/check-quiz.ts ccna-cyber 15-visibility-detection` gives 0 problems and 0 warnings. I ran it after writing the file and again after the candidate reread.

## Coverage and formats

| Pos. | Objective | Diff. | Type | Decision tested |
| --- | --- | --- | --- | --- |
| 1 | 1.8.1 | 1 | single | TLS decryption (decrypt and re-sign) where policy allows it, to see the content of uploads |
| 2 | 1.11.1 | 1 | single | A custom filter in an NBA tool is rule-based. The method depends on how the alert is decided, not on the product. |
| 3 | 1.9.1 | 2 | single | The user is absent, so business hours do not clear a reversed ratio |
| 4 | 1.10.1 | 2 | single | Pivot on the host as source, toward internal destinations, to find lateral movement. The trap is the direction of the query. |
| 5 | 1.8.1 | 2 | single | Event 4688 without a command line: enable "Include command line in process creation events" |
| 6 | 1.11.1 | 3 | dragdrop | Edge IPS vs NBA: which tool alerts on five events (IPS only, NBA only, both, neither) |
| 7 | 1.9.1 | 3 | multi | Server profile: the ratio is normal for a producer. The server opened the session itself to a destination it never contacted before. |
| 8 | 1.8.1 | 3 | single | Sampled NetFlow (1 in 1,000): zero records is not proof that no host made contact. Search the unsampled firewall log. |
| 9 | 1.10.1 | 3 | multi | Two hosts to isolate. One beacons through the firewall. The other beacons every 5 minutes and is denied: a deny stops the traffic, not the malware. The two DMZ servers are only targets. |
| 10 | 1.10.1 | 3 | single | DNS tunnelling through recursive resolvers: the 5-tuple at the edge ends at the resolvers, so only the resolver query logs show the client |

All four objectives are tested. Positions 6–10 use dragdrop and multi. I read all 80 mock-exam questions of 1.8.1–1.11.1 first. None of these decisions has the same answer in the bank: TLS inspection never appears as the correct answer there, and the bank has no questions on NBA custom filters, absent users, pivot direction, command-line auditing, sampling, denied beacons or recursive resolvers.

## Sources fetched (2026-12-08)

- NIST SP 800-94, *Guide to Intrusion Detection and Prevention Systems (IDPS)*. I extracted the PDF text locally. Sections used:
  - 2.3.1 and 2.3.2 (signature and anomaly detection);
  - 6.1.1 (flow data fields);
  - 6.2.3.1 (worms make hosts talk to hosts they normally don't);
  - 6.2.3.2 (NBA is less accurate on small-scale attacks over common ports);
  - 6.2.3 ("custom filters that are essentially signatures").
- Cisco Secure Firewall Management Center 7.6, *Traffic Decryption Overview*: decrypt and re-sign for outbound traffic, clients must trust the firewall's certificate, and encrypted traffic cannot be inspected.
- Cisco IOS XE 16.12 Flexible NetFlow guide, *Using Flexible NetFlow Flow Sampling*: "Flow sampling exchanges monitoring accuracy for router performance." Catalyst 9000 samplers accept 1 out of 2 to 1024, so "1 in 1,000" is a valid rate. The question shows no command.
- Microsoft Learn, *Command line process auditing*: event 4688, "Include command line in process creation events" (not configured by default), Audit Process Creation as the prerequisite, and the warning that command lines can contain passwords.
- RFC 9499, *DNS Terminology*: recursive mode, caching, stub resolvers.
- MITRE ATT&CK pages T1048, T1071 and T1071.004. They are cited only as references: no answer depends on a technique ID or on a tactic name.

## Doubts and points to review

- **Q6 (dragdrop).** "Expected to raise an alert" is a judgement based on SP 800-94's stated strengths and limits. Two answers deserve a second look:
  - t1 (one clear-text exploit request): the key says IPS only. SP 800-94 says NBA is "less accurate at detecting small-scale attacks… [that] use common ports and protocols". The NBA tool could still alert if a profile were very tight.
  - t4 (known scanning worm): the key says both tools. That relies on the IPS signature matching the worm's exploit traffic, which the stem states explicitly.
- **Q8.** The probability argument (less than 1 % for a 9-packet session at 1 in 1,000) assumes per-packet random selection. Cisco's random mode selects one packet at random in each window of N, which gives at most 9/1000. The explanation states only "less than a 1 % chance".
- **Q10.** I deliberately avoided claiming that DNS messages never carry client information: the EDNS Client Subnet option exists (RFC 7871, not fetched). The explanation for option d rests only on the fact that flow records hold no DNS content.
- **Q5.** This is Windows-specific. The chapter names "process and command-line auditing" as a host remedy but not the exact policy name. It is difficulty 2 because the empty "Process Command Line" field points to the setting.
- **Chapter.** I found no error in the chapter. It might add two points that the quiz relies on, both from SP 800-94:
  - sampled flow export loses short sessions;
  - intermediaries (recursive resolvers, explicit proxies) end the 5-tuple, just as PAT does.

  This is a suggestion only; I did not edit the chapter.
