# Q-ensld-1b — QUESTIONS, ENSLD (300-420 v1.1), objective 1.3.1 (EIGRP), English only

23 questions in `content/ensld/questions/routing/`, prefix `ensld-1b-`: 16 single, 4 multi, 2 dragdrop, 1 ordering (the task's approximate mix adds up to 24; one single fewer). Difficulty 6 easy, 11 medium, 6 hard. 6 exhibits. `CERT=ensld npx tsx factory/validate.ts --prefix ensld-1b-`: 0 problem(s).

## Sources (read 2026-12-22)

- Text read in full or by search: RFC 7868; Campus Network for High Availability Design Guide (PDF, 2008).
- WebFetch extracts made by a small model, not the page itself: tech note 16406; EIGRP FAQ 13681; IOS XE 17.x EIGRP, stub routing, IWAN Simplification, wide metrics, HMAC-SHA-256; EIGRP command reference I-R; routed access design guide; Catalyst 9300 17.14 BFD.

## Doubts and choices

1. **Learned default withdrawn by the hub** (`dual-hub-single-default`, `dd-site-designs`). C-ensld-1 lists this as an inference (its doubt 8). The 17.x EIGRP guide says that the floating summary continues to be advertised and recommends a distribute list that permits only the default route. The withdrawal itself follows from EIGRP advertising only routes it has; no page read states it word for word. To confirm in FIX.
2. **DMVPN timers** (`dmvpn-hub-timers`). The 20/60-second values come from Cisco's IWAN Design Summary (March 2017), which is now marked "ARCHIVED". It is not cited. The answer rests on the stated requirements and on the command reference (hold time at least three times the hello interval).
3. **Classic metric on fast links** (`named-mode-wide-metrics`). The guide says that fast links look like one Gigabit Ethernet link and may cause equal-cost sharing. The 100 Gbps and 2 x 10 Gbps paths are my example; their equal classic metric is computed from the RFC 7868 formula with integer division and equal delay.
4. **HMAC-SHA-256 and named mode** (`access-security-two`). The guide shows only named-mode steps but does not say "named mode only". The question says that the hash is configured in named mode, as chapter 13 does.
5. **Second AS**: tech note 16406 also lists AS borders among the query limits. The questions test only that a new query starts in the other AS, as chapter 13 teaches.
6. No question depends on the auto-summary default.

## Chapter to complete

- Chapter 13 doesn't teach the keywords `receive-only` and `connected` of `eigrp stub`; they appear only in distractors, explained in the question.
- Chapter 13 names BFD without its reason (sub-second detection, less CPU than short timers); chapters 21 and 24 teach it.
