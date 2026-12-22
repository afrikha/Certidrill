# QZ-sncf-33-engine-debug-system-support-trace — end-of-chapter quiz, SNCF, chapter `33-engine-debug-system-support-trace`

Date: 2026-12-22. 10 questions in `content/sncf/quizzes/33-engine-debug-system-support-trace.yaml`, all `status: draft`. Objective 3.3.3: 5 questions, 3.3.4: 5 questions. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering.

| Position | Objective | Type | Difficulty | What is tested |
| --- | --- | --- | --- | --- |
| 1 | 3.3.4 | single | 1 | Signature ID in `Event: 2000:1000045:2` |
| 2 | 3.3.3 | single | 1 | IP protocol number in a debug line |
| 3 | 3.3.3 | single | 2 | An established, trusted session gives no evaluation: open a new one |
| 4 | 3.3.4 | single | 2 | `PASS` on the first packets isn't a final decision |
| 5 | 3.3.3 | single | 2 | Temporary Allow rule above the Block rules, with inspection kept |
| 6 | 3.3.4 | dragdrop | 3 | What the trace shows for five rule actions |
| 7 | 3.3.3 | ordering | 3 | Order of the debug lines with two Monitor rules and a pending rule |
| 8 | 3.3.4 | single | 3 | Trace shows that a client falls outside the /25 of the exception rule |
| 9 | 3.3.4 | multi | 3 | Would drop, PERMITLIST and a silent drop compared |
| 10 | 3.3.3 | multi | 3 | Effect of a Monitor rule above a simple Block rule on Lina, Snort and the output |

Check: `npx tsx factory/check-quiz.ts sncf 33-engine-debug-system-support-trace` → 0 problem(s), 0 warning(s).

## Sources (WebFetch, 2026-12-22, one www.cisco.com call per message, no refusal)

- Tech notes 212321 (rule actions, read three times with different questions), 214577 (phase 4), 214609 (phase 7), 214610 (phase 8), 214576 (phase 3), 214574 (phase 1), 212474, 221881 (Snort 3 custom rule).
- Device Configuration Guide 10.x, `access-rules` (first 100,000 characters).
- One guessed address for note 214574 returned 404; the correct one was then read.
- WebFetch returns the answer of a small model with short quotes, not the raw page.

## Doubts

1. **Exhibits are assembled** from line formats quoted from notes 212321 and 221881, with our own names, addresses and numbers. They are not real captures. In particular:
   - Q4: `Firewall: pending rule-matching, id ..., pending AppID` is quoted by 212321 for the Block rule with an application, but it may come from the capture trace rather than from `system support trace`.
   - Q7: `match rule order ..., action Allow` was not seen in a Cisco sample (only Block, Audit, Trust, Reset, Interactive). Same doubt as in `Q-sncf-3b`.
   - Q8: the event is placed on a client-to-server packet; the sample in 221881 has it in the other direction.
   - Q9: the exhibit is a summary table, because the "would drop" output exists on the Cisco page only as an image.
2. **Q7**: no Cisco sample combines Monitor and pending rules. The order is deduced from the top-down evaluation. The stem says that each different line is noted once, because the evaluation can repeat for each packet.
3. **Q10**: that a Monitor rule above a simple Block rule moves the block from Lina to Snort is deduced from two facts of 212321 (Monitor is a `permit` entry in Lina, a simple Block is `deny`) and from the first match in the access list. That Snort then blocks on the SYN is deduced as well. No Cisco page read shows this case.
4. **Q3**: that a trusted, established flow displays no rule evaluation is deduced from 212321 (the verdict is cached and later packets are not forwarded to Snort).
5. **Q8, Q9**: suppression and "would drop" come from note 214609, written for Snort 2 ("Drop when Inline"). The behaviour with Snort 3 was not verified on a 10.x page.
6. Not tested: order of the trace prompts, reversed client and server, unit of a failover pair or cluster, meaning of `Starting with minimum`, order between decryption, identity and network analysis.

## Mock-exam questions

No error found in the 28 questions of objectives 3.3.3 and 3.3.4. Some basic facts (PERMITLIST, would drop, suppression, Audit) are necessarily used again in positions 7 to 10, but combined in other situations and decisions.

## Chapter to complete / correct

Chapter `33-engine-debug-system-support-trace`. A = `https://www.cisco.com/c/en/us/support/docs/security/firepower-ngfw/212321-clarify-the-firepower-threat-defense-acc.html`, G = `https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/access-rules.html`

1. Section `read-trace`, table row "`BLOCKLIST` (older output: `BLACKLIST`)": note 221881, written for Snort 3, still shows `Verdict: blacklist`, and the chapter shows it itself in section `intrusion-nap`. Write "also shown as `blacklist`" instead of "older output". Source: `https://www.cisco.com/c/en/us/support/docs/security/secure-firewall-threat-defense/221881-configure-custom-local-snort-rules-in-sn.html`
2. Section `read-engine-debug`, sentence "Snort needs a few packets, usually 3 to 10 according to Cisco's tech note, to identify the application." The 10.x guide says 3 to 5 packets, or after the server certificate exchange for encrypted traffic. Give both, the guide first. Not used by the quiz. Sources: G and A
3. Section `actions-compared`, row "**Monitor** | Permitted, sent to Snort | `action Audit`, then the match of a later rule". Add the consequence: a simple Block rule below a Monitor rule that matches the same traffic is no longer enforced by Lina, so its flows appear in the output. Used by Q10; deduced from A, see doubt 3.
4. Section `actions-compared`, row "**Block with reset**": add that with addresses and port only, the SYN reaches Snort and is answered with the reset, so no handshake is completed. Used by the explanation of Q6. Source: A
5. Section `method`, sentence "Trust also removes deep inspection, so keep it specific and delete it after the test." Add that an Allow rule with an intrusion policy keeps the inspection. Used by Q5. Sources: G and `https://www.cisco.com/c/en/us/support/docs/security/firepower-ngfw/214577-firepower-data-path-troubleshooting-phas.html`
6. Section `read-engine-debug`, to add: a flow can match a Trust rule in the debug and still be blocked with the reason Intrusion Block, when an application condition in an earlier rule leaves the first packets to the intrusion policy used before a rule is determined. The correction is to place the Trust rule first. Not used by the quiz. Source: note 214577 (address in point 5)
