# Cisco pipeline (CCNA 200-301 v2.0)

Orchestrator log: tasks launched, results, and the discrepancies each agent reports (input of the FIX passes).

## Decisions (owner, 2026-12-07)

- Exam version v2.0 (first test date 2027-02-03); official exam topics PDF read on 2026-12-07.
- Bank option A: exam of 100–110 questions, bank ≈ 1,155 questions (ceil(110 × 10 × 1.05)).
- Pass threshold 80 % (Cisco publishes pass/fail only). English only (exam in English and Japanese).
- No credit limit set by the owner.

## Runs

| Task | Result |
|---|---|

## review / FIX notes
| A-ccna | 5 domains, 52 objectives, 24 chapters (00 + 23); referential OK; maxPerObjective 4; readiness +10 vs gcp-ace |
- A-ccna: AI Canvas / Cisco AI Assistant are beta/alpha in the sources found → never a correct answer that depends on GA; objective 5.1 taught as generic agentic-AI concepts. Host cloud.cisco.com added to lib/vendors.ts.
- A-ccna: v2.0 dropped WLC GUI, NTP, QoS, TFTP/FTP, REST/JSON, SDN architecture, BPDU filter, VRFs… (list in factory/reports/A-ccna.md): never teach them as exam content.
- Bank split: by topic with TOPIC_WEIGHT in factory/cisco_tasks.py (not per objective as make_tasks.py does): 1,156 questions, 20 batches.
Running (wave 1, 10): C-ccna-1..6, Q-ccna-1a, 1b, 2a, 3a. Queue: factory/ciscoqueue.txt (16).
| C-ccna-5 | 42-nat-pat, 43-dns, 44-ipsec-vpn, 45-acls; 0 problems |
- C-ccna-5 (FIX course): unverified — NAT `clear ip nat translation *`/`show ip nat translations` layout; ACL placement rule and "one ACL per interface per direction", numbered ACL editing, `show ip access-lists` format; DNS RFC section numbers; IPsec IKEv1 message counts, AH/NAT, tunnel mode default, `show crypto ikev2 sa`. course.yaml references still [] (orchestrator: fill at the end).
