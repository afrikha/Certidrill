# QZ-sap-c03-15-network-architectures — report

File: `content/sap-c03/quizzes/15-network-architectures.yaml`. 10 questions: 8 single and 2 multi (positions 8 and 9). Objectives 1.4.1 (×3), 1.4.2, 1.4.3 (×2), 1.4.4 (×2), 1.4.5 (×2). Check: `npx tsx factory/check-quiz.ts sap-c03 15-network-architectures` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)

VPC: network ACLs, security groups, "IPv6 support for your VPC", "Add IPv6 support for your VPC"; VPC peering "How VPC peering connections work"; Transit Gateway design best practices and route tables; Route 53 geoproximity routing and "Configuring failover in a private hosted zone"; Network Firewall stateful domain list rule groups.

## Doubts and unverified facts

- Q1: "security groups have no deny rules" is not stated on the fetched security group page (it is on the comparison page, not fetched); it is a well-known fact and in the chapter.
- Q6: the transit gateway MTU (8500 bytes) is not on the fetched pages; the best-practices page only states that the MTU mismatch between peering and transit gateway drops packets for asymmetric traffic during the migration, and the peering page gives 9001 bytes in one Region. The explanation says only "larger MTU".
- Q7: "an attachment is associated with exactly one route table" comes from the chapter; the fetched route table page says that an attachment can propagate to several tables and that a table is associated with attachments, without the word "one".
- Q9: HOME_NET defaulting to the firewall VPC CIDR is documented on the domain list page; whether the same applies to a firewall attached natively to a transit gateway was not checked, so the stem uses an inspection VPC.
- Q10 option c: that an alias record can't target an EC2 instance or an IP address is general Route 53 knowledge, not on a fetched page.

## Chapter and mock-exam remarks (not edited)

- Chapter section "Traffic inspection, filtering and application protection": it doesn't mention the **HOME_NET** rule variable. In a centralized inspection VPC, domain list rules (and Suricata rules using $HOME_NET) match only sources in the firewall VPC's CIDR unless HOME_NET is expanded to the spoke ranges. Worth one sentence; it is a classic trap of the centralized egress design that the chapter recommends.
- Chapter "IPv6 adoption": consistent with the fetched page (no IPv4-only to IPv6-only migration, NAT gateways don't support IPv6, IPv6 rules needed in security groups and custom NACLs). It could add that AWS automatically adds IPv6 rules to the default NACL and an IPv6 outbound rule to unmodified security groups.
- No mock-exam question found wrong for these objectives in what was read (`sapc03-1c-dual-stack-vpc-migration`, `-alb-dualstack-no-ipv4-auth`, `-peering-two-vpc-cost`, `-inter-subnet-inspection-routes`).
