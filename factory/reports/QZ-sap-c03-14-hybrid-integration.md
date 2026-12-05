# QZ-sap-c03-14-hybrid-integration — report

File: `content/sap-c03/quizzes/14-hybrid-integration.yaml`. 10 questions: 7 single and 3 multi (positions 7, 9 and 10). Objectives 1.3.1 (×3), 1.3.2 (×2), 1.3.3, 1.3.4 (×2), 1.3.5 (×2). Check: `npx tsx factory/check-quiz.ts sap-c03 14-hybrid-integration` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

Direct Connect quotas; Direct Connect Resiliency Toolkit; Private IP Site-to-Site VPN with Direct Connect; API Gateway REST API quotas; Route 53 "Considerations when working with a private hosted zone", "How Resolver endpoints forward DNS queries…", "Forwarding outbound DNS queries…"; EKS Hybrid Nodes overview and "Prepare networking for hybrid nodes"; ECS clusters for external instances; Volume Gateway and Tape Gateway "What is"; S3 File Gateway "What is".

## Doubts and unverified facts

- Q10, explanation of option c: the 1.25 Gbps limit of a standard VPN tunnel comes from the chapter; the VPN quotas page was not fetched.
- Q6: the claim that MACsec is not IPsec is general knowledge (MACsec is layer 2); which Direct Connect connection types support MACsec was not checked. The option is wrong only because the stem requires IPsec.
- Q8 relies on the documented rule "a Resolver rule takes precedence over a private hosted zone with the same domain name". That a more specific forwarding rule (onprem.example.com) is applied while the parent private hosted zone keeps answering the other names follows from that rule and from "most specific match", but no fetched page shows this exact combination.
- Q7: no fetched page says that Volume Gateway snapshots are EBS snapshots; the question only says that backups can be recovered to Amazon EC2, as the page states.
- API Gateway: the quotas page says the integration timeout can be raised above 29 seconds for Regional and private REST APIs, with no maximum stated. Q5 uses an edge-optimized API (not adjustable) so the answer doesn't depend on that maximum.

## Chapter and mock-exam remarks (not edited)

- Chapter section "DNS for hybrid environments", last bullet: "A name missing from the private zone returns NXDOMAIN; VPC Resolver does not fall back to the public zone." Out of date: Route 53 now has an opt-in **public DNS fallback** per private hosted zone (VPC Resolver then retries names missing from the zone against public DNS instead of returning NXDOMAIN). The statement is true only when fallback is off.
- Mock question `sapc03-1c-dns-split-view-nxdomain`: its explanation states that Resolver returns NXDOMAIN "instead of forwarding the query to public DNS" without the fallback exception. The answer (c) is still correct among the offered options, but the explanation should mention that turning on public DNS fallback is another way to fix it, and option a/d explanations may need a check.
- Chapter "Data synchronization": the Tape Gateway page also lists a hardware appliance as a deployment option; not relevant to the chapter.
- No other error found in the chapter against the fetched pages (Direct Connect quotas, resiliency models, private IP VPN route limits 5,000/1,000, API Gateway 29 s/10 MB/300 KB, ECS Anywhere limits, EKS Hybrid Nodes 15 CIDRs and no AWS/Local Zones hosting).
