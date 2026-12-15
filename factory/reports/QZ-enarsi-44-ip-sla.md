# QZ-enarsi-44-ip-sla — end-of-chapter quiz, ENARSI chapter 44 (IP SLA and object tracking)

The file is `content/enarsi/quizzes/44-ip-sla.yaml`. It has 10 questions on 4.5.1, English only. `npx tsx factory/check-quiz.ts enarsi 44-ip-sla` reports 0 problems and 0 warnings, before and after the candidate reread.

| # | Type | Diff. | Decision tested |
| --- | --- | --- | --- |
| 1 | single | 1 | `timeout` vs `threshold`: a reply at 450 ms gives OverThreshold |
| 2 | single | 1 | `ip dhcp client route track` binds a DHCP-learned default route to a track |
| 3 | single | 2 | No `source-port`: UDP can pick port 1967, which loads the responder CPU |
| 4 | multi (2 of 5) | 2 | Two probes with the same addresses and ports must not run at the same time |
| 5 | ordering (5 of 7) | 2 | Failover sequence with `delay down 10` and a floating static route |
| 6 | dragdrop | 3 | Verification command for each question (configuration, statistics, track, route track table, responder) |
| 7 | single (exhibit) | 3 | Per-direction loss without NTP: loss is valid, and it is lost from source to destination |
| 8 | multi (2 of 5) | 3 | `configure replace` (17.14.1+): frequency and threshold can change; ports and probe type cannot |
| 9 | multi (2 of 5) | 3 | `triggerOnly` plus `ip sla reaction-trigger 20 30`; the target stays pending |
| 10 | dragdrop (exhibits) | 3 | Track list `boolean and` with `object 2 not`, combining state and reachability return codes with distances |

## Not repeating the mock exam

I read the 24 `enarsi-4c-sla-*` questions and the PBR `verify-availability` questions (`enarsi-1b-pbr-*`). None of their decisions is reused with the same answer.

- Q8 is the complement of `enarsi-4c-sla-configure-replace-socket`. That question asks how to change the target (answer: delete and recreate). Q8 asks which parameters `configure replace` can change.
- Nothing in the quiz depends on the following:
  - the UDP jitter default interval (10 vs 20 ms);
  - the "no jitter toward non-Cisco" statement or the MOS statement of chapter 44 (pipeline FIX notes);
  - the trap/syslog channel of threshold notifications.

## Exhibit layouts

- **Q7:** `show ip sla statistics N details`, an extract that keeps Cisco's line wording. Layout seen on the IOS XE 17 "Configuring IP SLAs UDP Jitter Operations" page, which I downloaded and read verbatim.
- **Other exhibits:** configuration extracts built from syntax on the fetched pages:
  - `track ... list boolean and` and `object N not` (EOT 17);
  - `ip sla reaction-trigger operation-number target-operation` (threshold monitoring);
  - `path-echo ... source-ip` (ICMP path echo page);
  - `start-time pending` (9300 26.x IP SLA page).

## Doubts and unverified points

- **`show ip sla application` (Q6 distractor).** The 9300 26.x page says only that it "Displays global information about Cisco IOS IP SLAs". The chapter says that it lists the supported operation types, and the sample output on the page shows only counters. The quiz uses the command only as a distractor, with the page's wording.
- **`show ip route track table` (Q6).** The only description I found is "Displays information about the IP route track table" (9300 26.x EOT). I saw no sample output, so Q6 asks only which static routes are bound to tracks.
- **`show track` "Tracked by" (Q6).** Seen in the IOS XE 17 EOT sample, with an HSRP client.
- **Q2, `ip dhcp client route track`.** Confirmed on the 9300 26.x EOT page, and only there; I found no router 17.x page for it. Distractor `set ip next-hop dynamic dhcp` with `ip local policy route-map`: the same page lists these as the routing-policy steps for DHCP networks. Its role, steering locally generated packets, is my reading of `ip local policy`. An older Cisco IOS guide, seen only in a search snippet, says the command must be entered before `ip address dhcp`. The quiz does not use this.
- **Q3, port 1967.** From the 9300 26.x IP SLA page, not from the router UDP jitter page.
- **Q8, `configure replace`.** From the 9300 26.x page, so the stem uses a Catalyst 9300. The page says that "socket related parameters" are source and destination IP and ports. I read frequency and threshold as ordinary parameters.
- **Q9, pending target.** The threshold-monitoring page does not say that the target must be scheduled `pending`. The overview page says that the pending state "is also used when an operation is a reaction (threshold) operation waiting to be triggered". From 15.2(3), the target runs until the condition clears and then goes back to Pending. The stem's exhibit already has `start-time pending`, so no answer depends on whether it is mandatory.
- **Q1, return code.** That an RTT above `threshold` returns OverThreshold comes from the chapter and from the EOT pages, which define state and reachability by acceptance of the OverThreshold return code. The ICMP echo page defines `threshold` only as the upper value used for statistics.
- **Q4, the fix.** The rule is from the router UDP jitter page ("must not be run simultaneously"). That a different source or destination port is enough to separate the probes is inferred from the rule's wording (same addresses and port number).

## Chapter remarks (FIX-course)

- The chapter's "Two probes with the same source and destination addresses and ports must not run at the same time" is right. The two errors already logged for chapter 44 (non-Cisco jitter, and MOS without a codec) still stand.
- Chapter 44 says that `show ip sla application` "lists the operation types the image supports". The 9300 26.x page says only "global information". Consider softening.
