# QZ-ccna-cyber-12-security-terms — end-of-chapter quiz, CCNA Cybersecurity, chapter 12-security-terms

## Output
- `content/ccna-cyber/quizzes/12-security-terms.yaml`: 10 questions `ccnacyber-qz-12-01` to `-10`, English only, objective 1.3.1 for all, `status: draft`.
- Positions 1–2 difficulty 1, 3–5 difficulty 2, 6–10 difficulty 3. Types: single ×6 (1–5, 9), dragdrop (6), multi "Choose two." (7), ordering (8), multi "Choose three." (10). No scoring NOTE.
- Check: `npx tsx factory/check-quiz.ts ccna-cyber 12-security-terms` → 0 problem(s), 0 warning(s), before and after the candidate reread. `npm run -s content:validate -- --cert ccna-cyber` reports nothing for this file (its only problems are other chapters' quizzes not written yet).

## How it avoids the 20 mock-exam questions of 1.3.1
Decisions the mock exam does not test: TI level for a board (strategic), malicious insider, TAXII vs STIX/TLP, hunting vs monitoring/IR/TI production, TTP vs IOC durability (pyramid of pain), reverse engineering outside malware (firmware protocol), static triage of a packed file, DevSecOps activities ordered by the earliest stage their input exists, a sliding window baseline inflated by the anomaly itself (not low-and-slow), and an AI assistant's recommendations matching goal and activity. The sliding-window exhibit uses a different metric, window, interval and numbers from the two mock items.

## Sources fetched (2026-12-08)
- NIST SP 800-150 PDF (nvlpubs): threat intelligence definition, indicators (IP, domain, hash) vs TTPs, strategic use of threat information "when planning major changes to an organization's security architecture", "forcing them to develop new TTPs" raises actors' costs.
- CISA: How Automated Indicator Sharing (AIS) Works (STIX for indicators, TAXII for machine-to-machine communications, TAXII server/client); AIS page; Defining Insider Threats (insider definition, intentional insider with a grievance such as a missed promotion).
- Cisco: What Is Threat Hunting? (active, beyond alerts, scope and goals); Secure Network Analytics At-a-Glance (baseline of normal behaviour); Secure Malware Analytics Admin Guide 2.20.2 introduction (static and dynamic analysis); What Is Cyber Threat Intelligence? (no levels; not cited).
- OWASP DevSecOps Guideline (SAST, SCA, IaC, DAST, shift left); OWASP Threat Modeling Cheat Sheet (design phase).
- Sliding-window values (Q9) computed in a script, population standard deviation like the chapter and the mock items; a 24-interval window was also checked to support the explanation of option c (threshold about 435, so 598 would have alerted).

## Doubts and unverified points
- **Threat-intelligence levels** (Q1): no fetched page names the four levels; Q1 rests on the chapter and on SP 800-150's "strategic" use. Strategic for a board is consistent in every common model; technical/tactical boundaries (which vary between models) are deliberately not asked.
- **Pyramid of pain** (Q5): no fetched page states it; SP 800-150 supports only that TTPs are costly to change. The stem makes each IOC distractor fail on a stated fact (recompiled loader, new domains, new servers per campaign) so the answer does not depend on the pyramid alone.
- **TAXII** (Q3): options use the acronyms only. CISA expands TAXII as "Trusted Automated Exchange of Indicator Information", the OASIS name is "...of Intelligence Information" (OASIS host not accepted, not fetched). Nothing depends on the expansion or on HTTPS.
- **Reverse engineering** (Q6, Q7, Q10): no accepted page defining it was fetched (CSRC glossary entry is a 404 per the Q-ccna-cyber-1a report); the facts come from the chapter. Q6 cites the sliding-window and DevSecOps pages for the other targets.
- **Packed-file exhibit** (Q7): a generic triage summary, not a named tool's output. The four imports are real Windows API names (kernel32); "section layout of a known packer" stays generic. The SHA-256 is a placeholder.
- **DevSecOps ordering** (Q8): OWASP lists SCA before SAST, so SCA was left out to avoid an ordering tie; the stem's "earliest stage at which its input exists" rule makes the order deterministic. Container image scanning is not in the OWASP list as fetched (it is in the chapter's build stage).
- **Chapter**: no error found. It cites the CISA TLP labels as TLP:RED/AMBER/GREEN/CLEAR and omits AMBER+STRICT, which the CISA TLP page lists according to the Q-ccna-cyber-1a report (page not refetched; not asked here).
