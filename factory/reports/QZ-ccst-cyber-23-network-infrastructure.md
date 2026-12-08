# QZ-ccst-cyber-23-network-infrastructure — report

File: `content/ccst-cyber/quizzes/23-network-infrastructure.yaml`. There are 10 questions in English and French, all on 2.3.1. Mix: single ×5 (Q1–4, Q8), multi ×3 (Q5 choose two, Q9 choose three, Q10 choose two), dragdrop ×1 (Q6, reuse true), ordering ×1 (Q7). `check-quiz`: 0 problems, 0 warnings.

## Coverage and difference from the mock exam
I read all 21 mock-exam questions for 2.3.1 (`questions/network/ccstcyber-2b-*`) and avoided their decisions:
- Q1 zero trust. The mock tests defense in depth and default deny.
- Q2 VM sprawl and its control. The mock tests escape, snapshots, inter-VM visibility and type 1.
- Q3 transparent proxy for a guest network. The mock tests a forward proxy for a school and a reverse proxy for a banner.
- Q4 container vs VM isolation (shared kernel). Not in the mock.
- Q5 PaaS duties (the customer's own application code, plus data access). The mock tests IaaS OS patching and SaaS account duties.
- Q6 IDS/IPS outcomes (TP/FP/FN/TN). Not in the mock.
- Q7 order of steps in forward-proxy processing. The mock orders the devices on an inbound DMZ path.
- Q8 honeypot isolation (an outbound rule in a plan). The mock tests honeypot value and a log from an internal source.
- Q9 costs of moving from an IDS to an inline IPS. The mock asks only "IPS blocks" and "IDS alerts only".
- Q10 design review that combines a DMZ, a reverse proxy, IDS vs IPS and the DB flow.

## Sources fetched (2026-12-08)
- csrc.nist.gov glossary: zero_trust, honeypot.
- NIST SP 800-94 (inline vs passive sensors, latency and disruption under load, false positive and false negative, §8.3.4 honeypots).
- NIST SP 800-145 (PaaS/IaaS control).
- NIST SP 800-190 (§3.5.2 shared kernel).
- NIST SP 800-125 (image sprawl).
- RFC 9110 §3.7: a proxy is chosen by the client, a gateway is a reverse proxy, and an interception proxy is the "transparent proxy" found on public access points. I fetched the .txt version, and the HTML page title separately; the references point to the .html URL.
- RFC 3040 (interception proxy). Read, not cited.

## Doubts / unverified
- Honeypot isolation (Q8): the requirement that a captured honeypot must not reach production or the internet comes from the chapter. None of the NIST pages I fetched states it explicitly. SP 800-94 §8.3.4 says only that honeypots have no authorized users, should be run by qualified analysts, and have unclear legal status. The chapter does not mention the legal caveat, which is minor.
- "True positive" and "true negative" (Q6): SP 800-94 defines only false positive and false negative. The other two terms are the standard complements and follow the chapter's table.
- Q7 states that PX1 may inspect encrypted traffic. Without HTTPS inspection, a forward proxy sees only the CONNECT host and cannot scan the content.
- Chapter and mock exam: I found nothing wrong. The chapter's "IPS failure can cut the link" is consistent with SP 800-94, which covers disruption under load and outages during inline deployment but does not discuss fail-open or fail-closed.
