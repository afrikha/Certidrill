# QZ-spcor-16-control-plane-security — end-of-chapter quiz (2026-12-23)

`content/spcor/quizzes/16-control-plane-security.yaml`: 10 questions (single 8, multi 1, ordering 1). Objectives: 1.5.1 ×3, 1.5.2 ×4, 1.5.4 ×3. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of 8 singles, a tie between three-digit values.

## Sources (read 2026-12-23)

- www.cisco.com with WebFetch, one per message (extracts, not full text): ASR 9000 LPTS command reference, IOS XE 17 control plane policing, IOS XE 17 BGP neighbor session options, Cisco 8000 GTSM page, ASR 9000 26.x keychain and LDP chapters, IOS XE LDP MD5 global configuration, IOS XE 17 LDP lossless MD5.
- RFC 5082 (text file, sections 2 and 3). No refusal, no instruction addressed to an AI.

Exhibits are tables of facts, or a log line and an access list in the format of these pages, with documentation addresses. Nothing was captured on a router.

## Doubts

1. Question 6: the page doesn't say which protocols fall into class-default. The answer applies the match conditions of the exhibit, as section `copp` of the chapter does.
2. Question 7: the pages read don't say which TTL IOS XR sends with `ttl-security`, nor that both ends must be configured. The TTL values are in the exhibit, and the rule for the two ends comes from RFC 5082.
3. Question 8: the order in which IOS XR chooses between two valid keys isn't tested. The stem gives the rule for the overlap.
4. Question 10: no page describes this fault. It applies the port of each side of the TCP session, given in the exhibit, to the access list.
5. The full browser titles of the ASR 9000 pages were put together from the book and chapter names.

## Chapter to complete / correct

- Chapter `16-control-plane-security`, section `ttl-security`, table row "Effect on what the router sends | TTL 255, instead of 1 for ordinary eBGP | Same principle": to check for IOS XE. The IOS XE page says "Enabling this feature secures the eBGP session in the incoming direction only", and the extract adds that it doesn't change the outgoing packets. No question depends on it. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-neighbor-0.html
- Same chapter, section `ldp-authentication`, `Exam trap.` "So the discovery can look healthy while the session never comes up": true for two different secrets. The MD5 page adds that LDP ignores the hellos of a router without a configured password (when a password is required). Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-ldp-md5-global.html
