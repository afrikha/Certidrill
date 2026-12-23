# QZ-spri-17-session-interdomain-security — end-of-chapter quiz, SPRI, chapter 17

Date: 2026-12-23. 10 questions in `content/spri/quizzes/17-session-interdomain-security.yaml`, all 1.5.5. Types: 7 single, 2 multi, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 17-session-interdomain-security` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, a, d, b, c, d, a. The right answer is the longest option in 2 of 7 (one of them a tie).

## Pages read

- IOS XR BGP guide 26.x, characters 200,000 to 300,000 (roles and OTC, origin validation); Cisco 8000 GTSM page; IOS XE TCP-AO chapter; Cisco 8000 RPKI white paper (217020).
- RFC 6811 (section 2), RFC 9234 (section 5) and RFC 9319 (minimal ROA), read as text. RFC 10102: search for the requirement words only. RFC 5082 and 5925 are cited for the subject; their text was downloaded, not reread in full.

## Doubts

- Origin validation on IOS XR: `validation enable` and `use validity` are given in the stems (positions 6 to 8), because the Cisco pages disagree on the default.
- Position 5: that both routers need a key valid at the same moment comes from the chapter and from the principle of the key lifetimes. The IOS XE page read describes no rollover procedure. The secrets, IDs and clocks are given.
- Position 8: the behavior (an iBGP route takes its state from the extended community, Not found without it) comes from the white paper, written for the Cisco 8000. The ASR 9000 guide wasn't seen to say it in the extracts. The command name `validation signal ibgp` was seen in the white paper.
- Position 10: the prefix filter as the only answer rests on RFC 9234 (a customer's route without OTC is accepted; strict mode needs the neighbor's role) and on the facts of the stem.
- The outputs of position 8 are composed on the format of the chapter, with the codes read in the white paper; not captured.
- Not tested, as asked: TTL security with multihop, roles on IOS XE, a TCP-AO algorithm name, the IOS XE default for Invalid routes.

## Chapter to complete / correct

- `17-session-interdomain-security`, table row "iBGP neighbors | Not supported | For eBGP sessions": already reported by Q-spri-1b. The GTSM page speaks of eBGP neighbors only and doesn't say that iBGP is unsupported. Source: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-session-security-mechanisms/c-bgp-ebgp-security-gtsm.html
- Optional addition to section `rpki-systems`, after "Only routes from eBGP are checked by default": without the signal, an iBGP route is marked Not found on IOS XR (position 8). Source: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/217020-bgp-rpki-with-xr7-cisco8000-whitepaper.html

## Access and rules

- **One rule slip, mine:** the WebFetch of the RPKI white paper was sent in the same message as a local shell command (reading RFC copies). The other WebFetch calls of this quiz were alone in their message. The two slips of chapter 16 are in its report.
- No refusal. No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
