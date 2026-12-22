# QZ-encc-11-internet-based-connectivity

10 questions, `content/encc/quizzes/11-internet-based-connectivity.yaml`. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Objectives: 1.1.1 = 5, 1.1.2 = 5. The right answer is the longest option in 0 of 7 singles. `check-quiz`: 0 problem, 0 warning.

## Sources

AWS, Azure and Google Cloud VPN pages read with curl on 2026-12-22, no refusal. On www.cisco.com, with WebFetch, one page per message: the Cloud OnRamp for Multicloud whitepaper, the AWS chapter of the 26.x Cloud OnRamp guide and the OMP route advertisements page. WebFetch returns extracts, not the full pages. One guessed Cisco address returned 404 and is not cited.

## Doubts

- 11-07: the four rules (transit gateway only, no change on an existing connection, new connection then router, old connection deleted) are on the AWS page. The place of the VPC route change, after the check of the new tunnels, follows from the stem ("must carry the traffic until the new path works").
- 11-08: the recovery times of Azure are given in the exhibit.
- 11-10: the rule on overlapping addresses is quoted from the AWS chapter of the guide. The rest is arithmetic.

## Chapter to complete / correct

- Chapter 11, sentence "On Azure, Virtual WAN hubs don't support segmentation, so VPNs mapped to the same tag must not have overlapping addresses.": add that on AWS too, overlapping addresses in different VPNs mapped to one host VPC are not supported, and that tags whose host VPCs overlap can't be mapped to each other. Used in 11-10. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-aws.html
- Chapter 11, sentence "It needs a transit gateway and is chosen when the connection is created.": add that acceleration can't be turned on later, so a new connection is created and the old one deleted. Used in 11-07. https://docs.aws.amazon.com/vpn/latest/s2svpn/accelerated-vpn.html
