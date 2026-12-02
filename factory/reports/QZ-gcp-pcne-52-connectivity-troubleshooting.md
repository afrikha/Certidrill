# QZ-gcp-pcne-52-connectivity-troubleshooting — end-of-chapter quiz (2026-12-01)

## Result
- File: `content/gcp-pcne/quizzes/52-connectivity-troubleshooting.yaml`, 10 questions, English only, `status: draft`.
- Objectives: 5.2.1 (q1), 5.2.2 (q3, q6, q10), 5.2.3 (q4, q9), 5.2.4 (q5, q7), 5.2.5 (q2, q8). Difficulty 1,1,2,2,2 then 3 ×5. Types: 8 single, 2 multi (q9, q10, "Choose two.", 5 options, no scoring NOTE: multi is all_or_nothing).
- `npx tsx factory/check-quiz.ts gcp-pcne 52-connectivity-troubleshooting`: 0 problem(s), 0 warning(s).
- Not in the mock exam: read the 35 `gcppcne-5a-*` questions of 5.2.x; the quiz tests other decisions (drain basics, PSK rotation by recreating tunnels one at a time, BANDWIDTH_THROTTLE, underlay-first BGP check, UDP + prefragmentation MTU, peer ASN mismatch from `routers describe`, mirroring bandwidth and filters, MED-based drain with sessions kept up, new subnet not advertised / blocked on premises).

## Verified with WebFetch (docs.cloud.google.com, 2026-12-01) — all references are these pages
Connection draining; Cloud VPN Troubleshooting; Cloud VPN MTU considerations (gateway MTU 1460, peer must prefragment, Cloud VPN clamps TCP MSS, ICMP for DF packets); `gcloud compute vpn-tunnels` reference (only create/delete/describe/list); Cloud Interconnect Troubleshooting (BANDWIDTH_THROTTLE, spread traffic or update capacity, same MTU end to end); Packet Mirroring (consumes VM bandwidth, filters, collector same region / same or peered VPC); Troubleshoot BGP sessions (check tunnel ESTABLISHED first, ASN conflict, task migration, 5,000 prefixes); Advertised routes (base priority = MED, default 100, higher = less preferred); Learned routes (next hops ranked by lowest MED). gcloud flags checked with local `gcloud --help` (`update-bgp-peer --advertised-route-priority/--peer-asn/--md5-authentication-key`, attachment `--bandwidth`).

## Doubts / unverified
- q3: "HA VPN shared secret can't be edited" is inferred from the absence of an update command (no doc sentence for HA VPN; the VPN troubleshooting page says it only for Classic VPN).
- q7 option c explanation (multihop is an Interconnect fix, not needed over HA VPN) and q10 (custom advertisement with explicit ranges doesn't announce new subnets) are from established knowledge, consistent with the chapter.
- The MD5 how-to page (`router/how-to/configuring-md5-authentication`) returned a client error, so no MD5 question was written.

## Chapter issues (52-connectivity-troubleshooting.en.md)
- VPN table row "Large transfers stall, small packets pass → lower MTU or MSS clamping on the peer": the MTU page says Cloud VPN already clamps the TCP MSS itself and that the peer must **prefragment** (fragment before encryption) and use an MTU matching 1,460 (1,440 over Interconnect). Suggest rewording the fix as "peer MTU 1,460 + prefragmentation; UDP/DF traffic is the usual victim".
- Interconnect `BANDWIDTH_THROTTLE`: the troubleshooting page calls occasional throttling normal (TCP retransmits; exponential backoff with jitter if frequent) and recommends more attachments or more capacity only when the attachment is overloaded. The chapter gives only the capacity fix.
- Interconnect maintenance bullet ("raise MED and advertised priority"): the troubleshooting page states that with L3 Partner Interconnect, MED can't pass and advertised route priorities can't be set. Worth a caveat.
