# QZ-encc-55-diagnose-sdwan-cloud-connections

10 questions, `content/encc/quizzes/55-diagnose-sdwan-cloud-connections.yaml`. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Objective: 5.3.1 = 10. The right answer is the longest option in 2 of 7 singles. `check-quiz`: 0 problem, 0 warning.

## Sources

- www.cisco.com with WebFetch, one page per message (extracts, not full pages): Cloud OnRamp guide 26.x for AWS, Azure and Google Cloud, note 222290, OMP route redistribution and OMP route advertisements 26.x. Note 15986 was fetched for quiz 54. One WebSearch limited to www.cisco.com, sent in the same message as a local Bash call.
- docs.aws.amazon.com read with curl on 2026-12-22, HTTP 200.

## Doubts

- 55-02, 55-06, 55-09: the reasoning by scope is the method of the chapter, not a sentence of a Cisco page.
- 55-07: Edge1's two tables are assembled extracts. The legend is in the exhibit. The rule used (OMP path installed only if the TLOC has an active BFD session) is on the page "OMP route redistribution".
- 55-10: the outputs are assembled. The decision depends only on the longest prefix match.

## Chapter to complete / correct

- Chapter 55, table of colors, "Orange | Intent partially realized": not found in the extracts of the three provider pages (they give blank, grey, blue, green and red). No question uses orange. To be confirmed or removed. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-aws.html
- Chapter 55, "The audit doesn't run while another cloud operation is in progress.": not confirmed by my extract, which gives the opposite direction: "all regions are locked while the audit is on". Same page. No question uses it.
- Chapter 55, "more than 25 VPC peerings": 25 is the default limit of Google Cloud, which support can raise. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-google-cloud.html
- Chapter 55, section "The mapping is green, the workload doesn't answer": add the return path (route table of the subnet, transit gateway, OMP route, LAN), used in 55-08, and the case of a more specific local prefix that hides the OMP route, used in 55-10.
