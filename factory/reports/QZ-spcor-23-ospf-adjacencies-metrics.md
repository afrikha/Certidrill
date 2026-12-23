# QZ-spcor-23-ospf-adjacencies-metrics — end-of-chapter quiz, SPCOR, chapter 23

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/23-ospf-adjacencies-metrics.yaml`: 2.2.1 seven, 2.2.4 three. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spcor 23-ospf-adjacencies-metrics` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, c, c, d, a, c, b. The right answer is never strictly the longest option (ties in positions 3 and 5).

## Figures recomputed

- Position 3: 1000000 / 100000 + 1000000 / 40000 + 1000000 / 10000 = 10 + 25 + 100 = 135.
- Position 9: 4 + 4 = 8 before the work, 40 + 40 = 80 during the work, 4 + 65535 = 65539 after the failure.
- Position 10 (reference 400000: 100 Gbps = 4, 10 Gbps = 40): from R1 44 and 44; from R4 44 and 20 + 40 = 60. The four options were calculated in both directions: only the removal of `cost 20` gives two equal costs each way.

## Pages read

- www.cisco.com, with WebFetch (extracts): ASR 9000 26.x "Implementing OSPF" (first part), ASR 9000 OSPF command reference (first part), NCS 5500 OSPFv3 command reference (one part, not used as a reference), ASR 9000 26.x "Implementing Keychain Management", tech note 7112-26.
- RFC 2328 (9.4, 10.1 to 10.8), RFC 6987, RFC 5340.

## Doubts

- Position 5: the promotion of the BDR and the election of R4 as the new BDR come from RFC 2328, section 9.4. The Cisco extract only gives the priority and the tie rule.
- Position 7: the page recommends overlapping lifetimes and a hitless rollover, but gives no numbered procedure. The page doesn't say which key is sent when two are active, so in the question the sending of key 1 ends when the one of key 2 starts.
- Position 9: RFC 6987, section 4, says that routers which follow the old RFC 1247 ignore such links. The stem names RFC 2328 and gives the metric.
- Position 4: that the process has no router ID is a fact of the stem. The fallback to an IPv4 address comes from the NCS 5500 reference.

## Chapter to complete / correct

No sentence found wrong. Optional addition to `23-ospf-adjacencies-metrics`, section `network-types`, after "A better router that arrives later waits for the next election": "When the DR disappears, the BDR takes its place, and only the role of BDR is elected again." Source: https://www.rfc-editor.org/rfc/rfc2328.txt (section 9.4).

## Access and rules

No refusal, no instruction addressed to an AI noticed. Each www.cisco.com WebFetch was alone in its message. No git command, no sub-agent, no page saved in the repository.
