# QZ-spcor-19-data-plane-security — end-of-chapter quiz (2026-12-23)

`content/spcor/quizzes/19-data-plane-security.yaml`: 10 questions (single 8, multi 1, ordering 1). Objectives: 1.7.1 ×3, 1.7.2 ×1, 1.7.3 ×4, 1.7.4 ×2. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of 8 singles (question 5, by one digit).

## Sources (read 2026-12-23)

- www.cisco.com with WebFetch, alone in its message each time (extracts): ASR 9000 26.x chapters CEF, access lists (first 100,000 characters) and MACsec (first 100,000 characters); IOS interface command reference I to K, whole page; Cisco 8000 RTBH page.
- RFC 5635 (text file, sections 3 and 4 searched).
- No refusal, no instruction addressed to an AI.

Exhibits are configurations in the form of the guides and tables of facts. Nothing was captured on a router.

## Figures recomputed

/28 covers .0 to .15; 1514 + 32 = 1546 bytes.

## Doubts

1. Questions 7 and 10, IOS XR: the IOS XR page doesn't speak of Null0 with uRPF. The rule is in the IOS command reference ("resolved to a null adjacency, the packet will be dropped") and in RFC 5635. Question 10 names no system.
2. Question 10, PE5: that the /32 to Null0 decides although `allow-default` is present follows from the longest match. The chapter says the same in its table.
3. Question 8: the symptoms by packet size are facts of the exhibit. The page gives the 32 bytes and the example 1514 to 1546.
4. Question 9: the removal of the static route as the end of the black hole comes from the chapter. The Cisco 8000 page describes the start only.
5. Question 6: the case (a useful server whose address is forged) isn't described in these words in RFC 5635. It follows from the loss of all the traffic to and from the source, stated in the chapter.
6. 1.7.2 has a single question: the bank already has six on this objective, and the points left are among the unsettled ones (counters, packets created by the router).
7. The browser title of the MACsec page was put together from the book and chapter names.

## Chapter to complete / correct

- Chapter `19-data-plane-security`, section `macsec`, table row "Large packets lost | MACsec adds 32 bytes: raise the interface MTU": confirmed. Optional addition: the example of the guide, 1514 to 1546 bytes. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/implementing-macsec-encryption.html
- Same section, "Overlap two keys to change them without loss": optional addition, the guide asks for an overlap of at least one minute. Same source.
- Section `urpf-configuration`: the 26.x page says "IPv6 uRPF checking is not supported on ASR 9000 Ethernet line cards", while the example configures `ipv6 verify unicast source reachable-via rx`. The page contradicts itself on this point (C-spcor-3, doubt 6); no question depends on it. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/Implementing-cisco-express-forwarding.html
