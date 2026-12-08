# QZ-ccna-cyber-22-visibility-data-types — report

File: `content/ccna-cyber/quizzes/22-visibility-data-types.yaml`. It has 10 questions, English only. `npx tsx factory/check-quiz.ts ccna-cyber 22-visibility-data-types` reports 0 problem(s) and 0 warning(s), both before and after the candidate reread.

## Coverage and formats

| # | Objective | Difficulty | Type | Decision tested |
|---|---|---|---|---|
| 1 | 2.4.5 | 1 | single | Enrichment fields (ASN, provider, country, domain creation date) are metadata |
| 2 | 2.3.1 | 1 | single | Placing the sensor inside the PAT point so that alerts name the workstation |
| 3 | 2.4.2 | 2 | single | Reading flow records: short RDP attempts, then one long session (byte direction is the trap) |
| 4 | 2.4.4 | 2 | single | Many small TLS uploads: per-host statistics compared with a baseline |
| 5 | 2.4.3 | 2 | dragdrop | Naming the data type of four records about the same activity (DNS transaction, flow, hourly count, TLS and ASN enrichment) |
| 6 | 2.4.6 | 3 | single | Checking an alert against the reassembled packets: a search term matched the rule (false positive) |
| 7 | 2.3.1 | 3 | single | Load balancing and asymmetric return path, read in a one-direction tcpdump with ack numbers that keep growing |
| 8 | 2.4.1 | 3 | multi (2 of 5) | Which sessions full packet capture can rebuild: clear text and within retention |
| 9 | 2.3.1 | 3 | multi (2 of 5) | IOS ACL log: the first packet is logged at once, then counts per 5-minute interval (1+57+112=170), and the log can be rate-limited |
| 10 | 2.4.2 | 3 | dragdrop | Choosing the only source that can answer each question, given placement (outside PAT), retention and decryption |

I read all 49 mock-exam questions for 2.3.1 and 2.4.1–2.4.6 first. None of their decisions is repeated with the same answer. Closest neighbours: Q8 vs `ccnacyber-2b-enc-ssh-host` (there SSH leads to host logs; here the decision is clear text plus retention), Q10 vs `ccnacyber-2b-dt-match-questions` and `ccnacyber-2b-fpc-retention` (there abstract question → data type, or retention alone; here concrete sources with placement, retention and decryption combined), and Q6 vs `ccnacyber-2b-alert-validate` (there "review the packets first"; here interpreting the packets once they are reviewed).

## Sources fetched

- sec.cloudapps.cisco.com, "Understanding Access Control List Logging". Source for Q9: the first packet is logged at once; later messages report the packets matched since the previous message, at five-minute intervals; the `%SEC-6-IPACCESSLOGP` format; rate limiting; `show access-lists` counters are updated whatever the logging interval. The old www.cisco.com URL redirects to tools.cisco.com, which is not an accepted host. I cite the sec.cloudapps.cisco.com copy, which is accepted.
- tcpdump.org man page. Source for Q7: `-S`, `-n`, the TCP line format, `.` for ACK. The current man page no longer documents `-nn`, so the exhibit uses `-n`.
- NIST SP 800-94 PDF, text extracted locally: anomaly-based detection with statistical profiles, false positives and negatives, no inspection of encrypted traffic, IDS load balancers that reassemble a session split between two networks.
- CSRC glossary "metadata" and "False Positive"; Wireshark guide 7.2 "Following Protocol Streams"; RFC 3022; RFC 7011.

## Doubts and unverified points

- Q7: the Windows-style SYN options string (`mss 1460,nop,wscale 8,nop,nop,sackOK`) and the packets without TCP timestamps follow usual Windows client behaviour. The man page does not show that exact string. Every line follows the documented format, and the seq and ack arithmetic is consistent (517 and 126 bytes; acknowledgements grow by 4,380 = 3 × 1460).
- Q6: the alert is shown as a generic field table, not in Snort's fast-alert format. I did not verify the Snort classification names and priority numbers, so I left them out.
- Q9: the statement that `show access-lists` match counters stay complete comes from the Cisco page's wording: they are "updated properly regardless of" the `ip access-list logging interval` command. The page does not literally say "all packets".
- Q3: "about 38 minutes" = 2,310 s / 60 = 38.5. The question says the long session "suggests" a successful logon, because session data cannot prove it, and the explanation says to confirm with the jump server's logon events.

## Chapter and mock exam

No error found in chapter 22 for the points used. A minor remark: the chapter says router ACL log messages are "summarized and rate-limited". The Cisco page agrees, and it adds that ACL hit counters are not affected by the logging interval. That would be a useful addition, but I did not edit the chapter.
