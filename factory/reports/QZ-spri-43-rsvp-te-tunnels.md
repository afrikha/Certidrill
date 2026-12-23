# QZ-spri-43-rsvp-te-tunnels — end-of-chapter quiz (2026-12-23)

10 questions in `content/spri/quizzes/43-rsvp-te-tunnels.yaml`: single 7, multi 1, dragdrop 1, ordering 1. Objective: 4.1.5 (10). `check-quiz.ts`: 0 problem, 0 warning. The correct answer is the longest option in none of the 7 `single` questions, apart from two ties in which three or four options have the same length (09, 10); positions c, a, d, b, a, c, d.

## Sources read

- IOS XR: MPLS-TE chapter (characters 0 to 200,000) and RSVP chapter of the ASR 9000 MPLS guide 26.x; MPLS-TE command reference (ASR 9000); MPLS-TE chapter of the NCS 5500 guide 7.11 (IS-IS example, reoptimization in the output, relative metric).
- IOS XE: MPLS Traffic Engineering and Enhancements (17.x).
- RFC 3209, 3906, 4090 (`curl`).

## Doubts

1. Question 05: the interval of 3600 seconds is seen in a sample output only. The value is in the stem, and the explanation says what a periodic reoptimization is. The current guide has no sentence about it in the parts read.
2. Question 06: the NCS 5500 example uses `metric-style wide` and `mpls traffic-eng` in a level. The page doesn't say in words that wide metrics are required; the IOS XE page and the chapter speak of the new TLVs.
3. Question 07: the message `Explicit path has unknown address` comes from the chapter; it wasn't found again on the pages opened today.
4. Question 10: the comparison of the two routes to one prefix follows RFC 3906 section 4 (relative metric, comparison with the existing routes). The default metric of the tunnel is in the stem. 30 + 10, 25 + 10 and 24 + 10 were recomputed.
5. Question 09: no question about the stage where MaxFlow or a stale topology makes a tunnel fail; the stem says that the topology is updated after each reservation.

## Chapter to complete / correct

No error found in `43-rsvp-te-tunnels`. Optional precision, section `no-traffic`: the metric of `autoroute metric` is compared only between routes to the same prefix; it doesn't change the shortest path to a router that isn't behind the tail. Source: https://www.rfc-editor.org/rfc/rfc3906.txt (section 4)

## Access and rules

- Every www.cisco.com fetch of this quiz was alone in its message. No `curl` to www.cisco.com.
- No refusal (401, 403, 429). Long pages are cut by the tool; the last part of two references wasn't reached. No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
