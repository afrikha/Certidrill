# QZ-ssca-49-zero-trust-access — 10 questions, objectives 4.6.3 and 4.6.4, English only

Check: `npx tsx factory/check-quiz.ts ssca 49-zero-trust-access` → 0 problem(s), 0 warning(s).

- Objectives: 4.6.3 in questions 1, 4, 7, 9; 4.6.4 in questions 2, 3, 5, 6, 8, 10.
- Types: single 5, multi 3, dragdrop 1, ordering 1. Exhibits: 5 questions. The correct option is the longest in 1 of the 5 `single`; positions b, d, a, c, b.

## Sources (read 2026-12-22)

- Secure Access help, full text read with curl, `https://securitydocs.cisco.com/docs/csa/olh/<number>.dita`: 119976, 119977, 119994, 140155 (comparison, requirements); 120594, 119979, 119978, 119988, 119991, 119968, 121421 (browser-based); 119971, 119016, 118721, 120834, 120833, 168411, 144194, 120826 (client-based, steering, profiles).
- RFC 9000, section 9, read with curl on rfc-editor.org.
- No access refused. No instruction addressed to an AI seen.

## Doubts

- MASQUE isn't tested: the mock exam already matches QUIC and MASQUE (`ssca-4e`), and the fallback to HTTP/2 is excluded by the pipeline notes. Question 2 tests QUIC.
- Question 6: the help says that ZTA can be bypassed on a trusted network. The absence of a log in Secure Access comes from the chapter and is given in the stem.
- Question 7: Cisco gives no order between the access rule and the CNAME record. The two conditions of the stem fix it.
- Question 8: "takes the normal network path" is the wording of the chapter. The help says only that the client doesn't handle the traffic with ZTA.
- Question 9: the page on browser-based posture lists the system, the browser, the firewall and the disk encryption. The security agent appears only on the client-based page (121397).
- Question 10: Cisco documents the two causes on separate pages. Their combination in one case is a scenario.

## Close pairs to compare

- Question 9, file server and jump host, with the questions on RDP upload and SSH of `ssca-4e-bb-*`; contracts, with the quiz question of chapter 24 on the security agent.
- Question 4 with `ssca-4e-bb-*` on the two gaps of the portal: here the portal works, and the rule of one application is missing.
- Question 10, sign-in server, with `ssca-3b-dependent-application`: here a redirect, combined with an edited steering entry.
- Question 5 with `ssca-4e-cb-connection-used-match`: here the failure of the zero trust path.

## Chapter to complete / correct

- Chapter 49, "An exclusion is useful with a wildcard: intercept `*.example.com` except `www.example.com`, the public website.": the help describes this exclusion for internet destinations. The page on ZTA profiles doesn't describe an exclusion in the private access steps. Say that the example concerns internet destinations. https://securitydocs.cisco.com/docs/csa/olh/120826.dita
- Chapter 49, "Do not edit this entry: it would stop following the resource.": add that a changed address in the entry leaves the resource without steering. https://securitydocs.cisco.com/docs/csa/olh/119016.dita
- The other additions are in `factory/reports/Q-ssca-4e.md`.
