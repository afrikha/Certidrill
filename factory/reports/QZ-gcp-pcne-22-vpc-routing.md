# QZ-gcp-pcne-22-vpc-routing — report

Quiz: `content/gcp-pcne/quizzes/22-vpc-routing.yaml` (10 questions, 8 single, 2 multi). Check: 0 problem(s), 0 warning(s).

Pages fetched (2026-12-01): Routes (vpc/docs/routes), Policy-based routes, Internal passthrough Network Load Balancers as next hops, Advertised routes (Cloud Router).

## Doubts and possible chapter / bank issues

- **Mock question `gcppcne-2b-prio-static-beats-dynamic` (2.2.4)** states that dynamic routes are programmed "with a priority just below the lowest static route priority, so for the same prefix a static route always wins, whatever its priority value". The current Routes page describes the routing order as: most specific destination, local > NCC > peering custom routes, unusable next hops removed, **then priority** (highest kept), then next-hop preference category (static instance/Classic VPN, then dynamic, then static ILB, then default internet gateway). Nothing on that page says static routes always beat dynamic ones regardless of priority. Please re-verify that question's premise and explanation; the quiz deliberately avoids static-vs-dynamic comparisons for the same prefix.
- Chapter section "Route priorities..." lists the next-hop category order correctly, but its step 5 merges several steps; the doc puts "custom route type preference" (local > NCC > peering) **before** priority and "unusable next hops" before priority. Consistent with the chapter's text, only more detailed. Q6 and Q10 rely on this order.
- Routes page does not state the priority range/default (0–65535, 1000) — not used as a correct answer in the quiz.
- Advertised routes page: examples assume base priority 100 and inter-region costs up to 350, with no fixed range; Q7 only states "base priority plus an inter-region cost".
- Q8 relies on the ILB next-hop page's statement that traffic to Google APIs (including Private Google Access) should use the default internet gateway rather than an ILB next hop; the remedy (a more specific route for 199.36.153.8/30 to the default internet gateway) is standard PGA routing but was not re-fetched on the Private Google Access page.
- Q9: the "Policy-based routes" page lists that the forwarding rule needs a dedicated IP (no `SHARED_LOADBALANCER_VIP`) and that backends need IP forwarding.
- New facts worth adding to the chapter (not edited): policy-based routes can't match ports, can't be updated (delete and recreate), and their scope "all" also covers Cloud VPN tunnels; ILB next hops never use ECMP across several load balancers (Google picks one without consistency guarantee).
