# QZ-encor-23-gre-ipsec — report

Quiz `content/encor/quizzes/23-gre-ipsec.yaml`: 10 questions, all on 2.2.2, English only, status draft. Difficulty 1,1,2,2,2,3,3,3,3,3. Types: 7 single, 1 multi (08), 1 dragdrop (06), 1 ordering (07). `npx tsx factory/check-quiz.ts encor 23-gre-ipsec`: 0 problem(s), 0 warning(s).

Read first: the 19 mock-exam questions of 2.2.2 (`content/encor/questions/virtualization/encor-2b-*`). The quiz avoids their decisions: no keepalive defaults or keepalive-with-protection, no recursive-routing fix, no MM_NO_STATE/phase-1 policy, no encaps-only counters, no transport-mode effect, no no-NAT firewall flows, no packet-order item, no IKEv2 construct matching.

## Pages fetched (all used as references)
- RFC 7296 (IKE_SA_INIT + IKE_AUTH = four messages; NAT detected -> UDP 4500 and UDP-encapsulated ESP are mandatory).
- Cisco tech note 5409 "Understand and Use Debug Commands to Troubleshoot IPsec" (QM_IDLE, MM_NO_STATE, MM_KEY_EXCH = wrong pre-shared key or different peer addresses; IOS `show crypto isakmp sa` column layout used in the exhibit of question 05).
- Cisco tech note 25885 (default GRE tunnel IP MTU = physical MTU - 24, 1400 recommended).
- IOS XE 17.x IP Addressing guide, Configuring TCP (adjust-mss rewrites SYN MSS; 1492 MTU -> 1452 MSS, i.e. MTU - 40).
- IOS XE 16.6 IPv6 over IPv4 GRE Tunnel Protection (crypto map on the physical interface, `permit gre host A host B` ACL, tunnel protection on the tunnel interface).
- IOS XE 16 IPsec Virtual Tunnel Interfaces (sVTI supports multicast and routing, selector "IP any any", "The IPsec transform set must be configured in tunnel mode only", `tunnel mode ipsec ipv4`). The XE 17 URL of this chapter returned 404.
- IOS XE 16 Implementing Tunnels (`tunnel mode` keywords incl. `ipip`, `gre multipoint`; "the tunnel interfaces must reference each other"; one-sided tunnel stays up without keepalives).
- IOS XE 17.x IKEv2 guide (keyring before profile, `keyring local`, `set ikev2-profile` on crypto map or IPsec profile).
- Tech note 118370 GRE keepalives ("not supported together with IPsec tunnel protection under any circumstances").

## Inferences and doubts
- 03: the MSS value 1360 is computed (1400 - 20 - 20); no fetched Cisco page prints 1360 for a 1400-byte tunnel (the TCP guide shows the same rule with 1492/1452). The chapter's figure is consistent.
- 05: "transform-set mismatch or blocked ESP would leave the IKE SA in QM_IDLE" is inferred from the phase order; not printed on a fetched page.
- 09: that R1 drops (does not accept on Tunnel0) GRE packets whose outer source is not its tunnel destination is inferred from "the tunnel interfaces must reference each other" and the keepalive note's decapsulation description; no fetched page spells out the demultiplexing rule.
- 10: rests on the VTI chapter of the IOS XE 16 ASR 1000 guide (17.x version not reachable). The exact behaviour of a router given a transport-mode transform set on an sVTI (rejected, ignored or negotiated as tunnel) is not documented on the fetched page, so the question asks only which line breaks Cisco's configuration rule, not what symptom appears.
- 08: firewall placed in front of R1 (transit device) on purpose, to avoid the question of whether an IOS inbound interface ACL is evaluated before and after decryption.

## Chapter remarks (not edited)
- Chapter 23 shows the transform-set prompt as `cfg-crypto-trans`; already listed for FIX-course (17.x guides print `cfg-crypto-tran`). No question shows that prompt.
- Chapter says the sVTI encrypts "in IPsec tunnel mode" but does not state Cisco's rule that the transform set of a VTI must be in tunnel mode; worth an Exam trap callout next to the transport-mode advice for GRE over IPsec (question 10 tests it; a learner can deduce it from the chapter).
- Chapter does not say that, with NAT detected, ESP is UDP-encapsulated on port 4500 (it only lists UDP 4500 "with NAT traversal" next to ESP); question 08 relies on RFC 7296 for this.
