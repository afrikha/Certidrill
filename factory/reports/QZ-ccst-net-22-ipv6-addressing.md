# QZ-ccst-net-22-ipv6-addressing — report

File: `content/ccst-net/quizzes/22-ipv6-addressing.yaml`, 10 questions (en + fr), objective 2.3.1 throughout.
Check: `npx tsx factory/check-quiz.ts ccst-net 22-ipv6-addressing` → 0 problem(s), 0 warning(s) (run before and after the candidate reread).

## Layout

| Pos | Type | Diff. | Decision tested |
|---|---|---|---|
| 1 | single | 1 | 128 bits, eight groups of four hex digits |
| 2 | single | 1 | `2001:db8::/32` is a documentation prefix |
| 3 | single | 2 | `%14` = zone index |
| 4 | single | 2 | Recommended text form (longest zero run, maximum shortening) |
| 5 | multi (2 of 5) | 2 | The two /64 inside a /63 |
| 6 | multi (3 of 6) | 3 | Which of a host's addresses can be the source towards another VLAN (GUA, temporary, ULA vs link-local, gateway, `::1`) |
| 7 | dragdrop (reuse) | 3 | How far a packet travels by destination (`ff02::1`, `fe80::`, ULA, `::1`, GUA) |
| 8 | single | 3 | Last /64 of a delegated /56 |
| 9 | multi (2 of 5) | 3 | Equivalent notations when two zero runs have the same length |
| 10 | multi (2 of 5) | 3 | /64 membership with `::` expansion and the leading-vs-trailing-zero trap |

The 22 mock-exam questions for 2.3.1 were read first. None of their scenarios or decisions is reused: the mock has a /48 count, a /60 membership, one same-/64 single, a shortest form with a single zero run and a full-form expansion. The quiz tests a /63, a /56, two equal zero runs, multi-step `::` expansion and reach by scope.

## Sources fetched (2026-12-08)

RFC 4291, RFC 5952, RFC 3849, RFC 4007, RFC 4193 and RFC 6177 on www.rfc-editor.org. All references are to these pages.

## Exhibits

There is no command-output exhibit. Q6 uses a technician's note, not an `ipconfig` layout, because no fetched page shows the Windows `ipconfig` layout.

## Doubts / points for review

- The facts below were not on a fetched page, so the quiz does not rest on them:
  - temporary addresses being preferred for outgoing connections (RFC 8981 was not fetched), so I removed this from the Q6 explanation;
  - a MAC address being 48 bits (Q1 distractor explanation, standard knowledge).
- Q4 relies on RFC 5952 rules: `::` on the longest run, and `::` used as much as possible. The stem names RFC 5952 so that the valid but non-recommended forms are clearly wrong.
- Q7 says a ULA "can be routed between the company's VLANs, but not on the internet". RFC 4193 says these addresses are "not expected to be routable on the global Internet". The stem states that the company routes its ULA prefix internally.
- Chapter remarks (no change made):
  - The chapter says that a site "receives a /48" and a home "a /56". RFC 6177 (BCP 157) no longer recommends /48 as a single default and suggests less than /48, such as a /56, for homes. The chapter's wording is fine, but a FIX could cite RFC 6177.
  - Since RFC 9637 (2024), IANA also reserves `3fff::/20` for documentation. The chapter mentions only `2001:db8::/32`, and its tip "`2` or `3` → global unicast" would misclassify a `3fff::` example. This is not verified in this run (RFC 9637 not fetched) → FIX-ccst-net-course: verify, then mention it.
- Mock-exam remark: `ccstnet-2b-invalid-addresses` treats `2001:db8:0:0:1:0:0:1` as valid. That is correct under RFC 4291 but not the RFC 5952 recommended form. No change needed, noted only for consistency with quiz Q4.
