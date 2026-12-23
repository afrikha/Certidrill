# QZ-spri-42-unified-mpls-bgp-free-core — end-of-chapter quiz (2026-12-23)

10 questions in `content/spri/quizzes/42-unified-mpls-bgp-free-core.yaml`: single 7, multi 1, dragdrop 1, ordering 1. Objectives: 4.1.3 (6), 4.1.4 (4). `check-quiz.ts`: 0 problem, 0 warning. The correct answer is the longest option, ties included, in 2 of the 6 `single` questions with text options (question 03 has four numbers); positions a, d, b, c, b, a, d.

## Sources read

- Tech note 119191 (unified MPLS on IOS XR). Read for quiz 41 and used here: command reference MPLS forwarding, LDP chapter of the ASR 9000 MPLS guide 26.x.
- RFC 8277, 4364, 3032, 4271 (`curl`).

## Doubts

1. BGP-free core: no Cisco page names it (see C-spri-8). Question 08 asks which check reveals the missing label and doesn't say how the router without a label treats the packet. That the traffic passed while the core routers ran BGP is a fact of the stem.
2. Question 04: the requirement "no router between the PE routers may hold a label per VPN route" decides. Without it, a border router that changes the next hop of VPN routes is another possible design.
3. Question 09: the next hop of the customer routes is given in the exhibit, so the rule "`next-hop-self` uses the source address of the session" isn't needed to read it, but it is needed for the repair. It wasn't read on a Cisco page today; RFC 4271 section 5.1.3 speaks of the address of the interface that is used to reach the peer.
4. Question 10: administrative distances are in the stem.
5. `next-hop-self all` on IOS XE isn't tested, because C-spri-8 and Q-spri-4a saw it in a search extract only.
6. The exhibits are tables of facts composed by hand.

## Chapter to complete / correct

No error found in `42-unified-mpls-bgp-free-core`. Optional addition, section `bgp-free-faults`: a PE whose iBGP source is a loopback without a label in the core (question 09). Source for the allocation filter: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-ldp.html

## Access and rules

- The www.cisco.com fetch of this quiz was alone in its message. No `curl` to www.cisco.com.
- No refusal (401, 403, 429). No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
