# QZ-wlcor-24-topologies-frame-types: end-of-chapter quiz

Quiz `content/wlcor/quizzes/24-topologies-frame-types.yaml`: 10 questions (2.3.4 = 3; 2.3.5 = 7); 7 single, 1 multi, 1 dragdrop, 1 ordering. `npx tsx factory/check-quiz.ts wlcor 24-topologies-frame-types`: 0 problems, 0 warnings. The right answer is the longest option in 1 of the 7 single questions (question 4). Positions of the right answer: a 1, b 2, c 2, d 2.

## Sources (read 2026-12-23)

- With curl: documentation.meraki.com (association process, 802.11w, mesh, multi-SSID); RFC 4118, 5416 and 8110; an expired IETF draft with the table of the address fields; the pcap-filter man page.
- With WebFetch, one page per message (extracts, not whole pages): roaming note 116493 (characters 0 to 100,000); "802.11 Network Security Fundamentals" of the Cisco Secure Services Client.
- No refusal, no instruction addressed to an AI seen.

## Doubts

- Questions 9 and 10: the content of messages 1 to 4 comes from a Cisco guide of a retired client program. The page describes the 802.11 handshake itself, which hasn't changed, and says that the authenticator validates the MIC of message 2 before the step of message 3. No question names the program.
- Question 10: that a wrong passphrase makes this check fail follows from the handshake (the pairwise key is derived from the master key). The mock-exam question `wlcor-2b-frames-m1-m2-repeat` rests on the same fact, with a Cisco note.
- Question 5: the addresses with both bits set come from the IETF draft, as in `wlcor-2b-topo-to-ds-frame`. The order of the third and fourth addresses isn't asked.
- Question 8: the number of EAP frames (10) is an example. The roaming note says between four and twenty.
- As in the report of Q-wlcor-2b: no question says that a wrong SAE password stops the client before the association.
- All the captures are invented.

## Not repeated from the mock exam

The bank questions on these objectives were read first. Close subjects with another decision: question 7 and `topo-which-event-is-roam`; question 8 and `frames-order-sae-connection`; question 10 and `frames-m1-m2-repeat` (here the opposite case: message 3 excludes a wrong passphrase).

## Chapter to complete / correct

- Chapter 24, section `four-way-handshake`: nothing false. After the exam trap on M1 and M2, it can add the opposite case: if message 3 appears, the network accepted message 2, so the shared key is right (question 10). Source: https://www.cisco.com/en/US/docs/wireless/wlan_adapter/secure_client/5.1.0/administration/guide/C1_Network_Security.html
- Chapter 24, section `capture-case`: it can add the case where the 4-way handshake succeeds and DHCP fails, so that the search goes on after the 802.11 connection (question 6). Source: https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/802.11_Association_Process_Explained
