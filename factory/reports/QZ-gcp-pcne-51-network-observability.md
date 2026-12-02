# QZ-gcp-pcne-51-network-observability — end-of-chapter quiz (2026-12-01)

- File: `content/gcp-pcne/quizzes/51-network-observability.yaml` (10 questions, English only; 8 single, 2 multi at positions 7 and 10; objectives 5.1.1 ×6, 5.1.2 ×4).
- `npx tsx factory/check-quiz.ts gcp-pcne 51-network-observability`: 0 problem(s), 0 warning(s).
- The 15 mock-exam questions of 5.1.x were read. The quiz avoids them: it tests firewall logging off by default, the implied rule workaround, logging only TCP/UDP, flow log filters and performance, `route_quota_events` details, `bgp/received_routes_count`, BFD flap and session metrics, the 125,000 pps VPN alert and Network Management API defaults.

## Fetched (docs.cloud.google.com)
Firewall policy rules logging overview (URL `firewall/docs/firewall-rules-logging`, current title as given); VPC Flow Logs; View logs and metrics (Cloud Router); View logs and metrics (Cloud VPN).

## Doubts / unverified
- Q3: the explicit deny rule at priority 65534 as a workaround for the unloggable implied rule is from the chapter and knowledge; the firewall logging page says the implied rules can't be logged but gives no workaround.
- The VPC Flow Logs page says both that "ingress packets denied by firewall rules aren't sampled" and that flow logs "generate log records for dropped traffic" (separate records). The quiz avoids making either the deciding fact.
- Q4: flow log filter expressions exist per the page; the exact gcloud flag isn't shown and isn't used.

## Chapter issues
- The chapter lists "learned-route quota metrics (dropped unique destinations)" as a way to detect quota drops without a stage. The Cloud Router metrics page marks `dynamic_routes/learned_routes/*` metrics as **BETA**. The chapter should say so, or prefer `route_quota_events`, which also lists the dropped prefixes in `jsonPayload.affectedResource.routes`.
- The chapter doesn't say that Firewall Rules Logging records only TCP and UDP connections (confirmed on the page; it was a doubt in C-gcp-pcne-5). Worth an exam trap line.
- The fetched page title for `firewall/docs/firewall-rules-logging` is now "Firewall policy rules logging overview | Cloud Next Generation Firewall". Any chapter or bank reference using the older title "Firewall Rules Logging overview" should be updated.
- The chapter's VPN metric delay ("60 to 180 seconds") matches the page: up to 60 s for packet counts and connections, up to 180 s for bytes, dropped packets and `tunnel_established`.
