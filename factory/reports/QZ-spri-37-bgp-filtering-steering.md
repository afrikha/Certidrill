# QZ-spri-37-bgp-filtering-steering — end-of-chapter quiz (2026-12-23)

10 questions in `content/spri/quizzes/37-bgp-filtering-steering.yaml`: single 7, multi 1, dragdrop 1, ordering 1. Objectives: 3.4.1 (6), 3.4.2 (4). `check-quiz.ts`: 0 problem, 0 warning. The correct answer is the longest option in 2 of the 7 `single` questions; positions b, d, a, c, b, c, d.

## Sources read

- IOS XR: routing policy chapter of the ASR 9000 guide 26.x (first 100,000 characters), RPL command reference (Cisco 8000, first 100,000 characters), "How BGP path selection works" and soft reconfiguration (Cisco 8000), tech note 217097 (`bestpath-compare`).
- Tech note 13753 (best path). RFC 4271 and RFC 1997 (`curl`).

## Doubts

1. The exhibits are composed by hand (policies, tables of facts). Nothing was captured on a router.
2. Question 02: the tech note shows `bestpath-compare` with a VPNv4 prefix; the question uses the IPv4 unicast form that the chapter teaches.
3. Question 03: the guide names `bgp auto-policy-soft-reset`; the effect of `disable` comes from the chapter (command reference read by C-spri-7). The question asks for "an inbound soft reset", without the exact `clear` syntax.
4. Question 06: the route of peer AS 64511 with the customer mark is announced. This is the leak of the bank question `spri-3d-filt-peer-imitates-customer-mark`, seen here from the outbound side, with another task (follow five routes).
5. Question 10: the loss of the announcement is the combination of three documented rules (local preference before AS path, only the best path is announced, default drop of the policy). No Cisco page describes the whole case.

## Chapter to complete / correct

None needed. Optional addition to `37-bgp-filtering-steering`, section `outbound-filter`: a customer that asks for a low local preference can lose the announcement to the peers, when the provider also learns the prefix from a peer (question 10). Source for the order of the criteria: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-path-selection-and-route-preference/pr-how-bgp-path-selection-works.html

## Access and rules

- **Three slips on www.cisco.com**: the fetch of tech note 13753 was sent in the same message as a shell command (`curl` to rfc-editor.org); the two Cisco 8000 BGP pages were fetched in one message; the first fetch of tech note 217097 was sent with a local grep. The other Cisco fetches were alone in their message. No `curl` to www.cisco.com.
- No refusal (401, 403, 429). No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
