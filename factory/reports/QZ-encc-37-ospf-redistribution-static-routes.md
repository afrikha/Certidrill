# QZ-encc-37-ospf-redistribution-static-routes

10 questions (7 single, 1 multi, 1 dragdrop, 1 ordering): objective 3.3.2 in 01, 04, 06 and 09, objective 3.3.3 in the six others. The correct answer is the longest option in 1 of the 6 `single` questions with text options. No configuration was run on a router.

## Doubts

- 01: the default tag was read in the command reference for Catalyst 9300, IOS XE 16.9, not in a 17.x router guide.
- 02: the object tracking guide for 17.x gives `show track object-number`. It doesn't mention `show track brief`, which the chapter names, so the question uses the first form.
- 04 and 09: the comparison of external routes comes from RFC 2328, sections 16.4 and 11 (type 2 metric first, then the path to the advertising router; type 1 before type 2).
- 08: the order follows from the constraints of the stem and the default distances. No Cisco page describes this migration.
- 09: the traffic figures are invented. The preference of the cloud gateway is given in the stem.
- www.cisco.com pages were read with WebFetch, which returns summaries with quotations: reread before quoting.

## Chapter to complete / correct

- `37-ospf-redistribution-static-routes`, "`show track brief` the state of the tracked objects": confirm on a Cisco page, or use `show track 100`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_iap-eot-xe.html
- `37-ospf-redistribution-static-routes`, "Type 2 on both, lower metric on `R1`": add that with equal type 2 metrics, the internal cost to the advertising router decides (section 16.4): https://www.rfc-editor.org/rfc/rfc2328.txt
- `37-ospf-redistribution-static-routes`, "`R1` still forwards by the longest match, so the OSPF subnets win over `Null0`": add that packets for unused addresses of the block are dropped instead of following the default route.
- `37-ospf-redistribution-static-routes`, "Match the tag": add that the tag must be on every route of the pair, the floating one included. Otherwise the campus loses the prefix during a failover.

## Access

One WebFetch per message on www.cisco.com, except two that were sent in the same message as a local shell command (article 5242 and the second reading of the object tracking guide): a slip. No site refused access. No instruction addressed to an AI was followed.
