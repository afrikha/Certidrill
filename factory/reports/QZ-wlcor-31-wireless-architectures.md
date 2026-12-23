# QZ-wlcor-31-wireless-architectures — end-of-chapter quiz (350-101 WLCOR v1.0), 2026-12-23

## Result

- 10 questions in `content/wlcor/quizzes/31-wireless-architectures.yaml`: 3.1.1 = 3, 3.1.2 = 2, 3.1.3 = 2, 3.1.4 = 3.
- Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. The correct answer is the longest option in 1 of 6 singles (03). Positions of the right answers: c, b, d, a, c, c.
- `npx tsx factory/check-quiz.ts wlcor 31-wireless-architectures` → 0 problem(s), 0 warning(s).
- The mesh of question 08 was recomputed with a script: only a cable at `AP5` leaves 200 Mbps or more everywhere.

## Sources (read 2026-12-23)

- `www.cisco.com` with WebFetch (extracts): note 220427 (client onboarding and roaming in a fabric), SD-Access design guide (characters 0 to 200,000), FlexConnect branch deployment guide (0 to 100,000), note 213945.
- `documentation.meraki.com` with `curl`: Mesh Deployment Guide, Wireless Mesh Networking, SSID Modes for Client IP Assignment, Migration of a 9800 deployment, Wireless for Enterprise (Architecture), Campus Gateway design guide, VLAN tagging, Upstream Firewall Rules.

## Doubts and choices

- **06**: the FlexConnect guide presents 300 ms and 100 ms as recommendations, the design guide presents 20 ms as a requirement. The stem says "the latency that Cisco recommends".
- **08**: "half for each repeater" is an estimate of the Meraki guide (about 50 %). The stem gives it as the rule to apply. Only one client is active, so the sharing of the channel doesn't matter.
- **09**: the order follows the client workflow of note 220427. The mock exam has the onboarding of an *access point* in the same form (`wlcor-3a-fabric-order-ap-onboarding`), with other events.
- **07**: the four requirements come from the chapter's table "Choosing from the requirement", with other sites and other constraints.
- No question on the loss of the Meraki cloud, the limits of the Campus Gateway or the state of a local mode access point without its controller (doubts of C-wlcor-3 and Q-wlcor-3a).

## Access

- **One slip**: the `www.cisco.com` WebFetch of note 213945 went out with a local read of the question bank in the same message. The others were alone, and there was no `curl` on that site.
- No refusal, no instruction addressed to an AI. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

- Nothing new. The points of `Q-wlcor-3a.md` and `Q-wlcor-3b.md` on chapter `31-wireless-architectures` remain open. No question depends on them.
- Optional addition to **31**, "the controller updates the client's location in the control plane node, the traffic now goes to switch B": the controller registers the MAC address, and the edge node registers the IP address (after DHCP snooping, or when it receives traffic after a roam). Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/220427-implement-software-defined-access-for-wi.html
