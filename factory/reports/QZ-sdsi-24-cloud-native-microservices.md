# QZ-sdsi-24-cloud-native-microservices — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/24-cloud-native-microservices.yaml`: 10 questions (6 single, 3 multi, 1 dragdrop), all on 2.2.1. Check: 0 problem, 0 warning. Single answers: d a c b d a; the right option is the longest in 1 of 6.

## Sources

Read with curl and searched by keyword: NIST SP 800-204, 800-204A, 800-204B, 800-207A, 800-233; Kubernetes pages on network policies and RBAC good practices; OWASP API1:2023. No `www.cisco.com` page was needed. No refusal, no instruction addressed to an AI.

## Doubts

- 01: SP 800-204 (table 2) says that an API gateway can control north-south and east-west traffic, and that a mesh is "for purely east-west traffic". The stem asks for the main use of the mesh.
- 03: that whoever sets the labels obtains the access is reasoning on the policy model. Kubernetes describes the same effect for namespace labels.
- 07: the deciding fact of each mesh model is in the target (scope of a flaw, HTTP rules, no separate proxy).
- 09: the stem says that the partner can't join the mesh and that the gateway can use credentials given by the agency.
- No question on Cilium mutual authentication or on a stopped control plane.

## Chapter to complete / correct

- Chapter 24, no sentence found wrong. The points of `Q-sdsi-2b.md` stay open (one identity for each service, intermediate certificates, one control plane for each cluster).
- To complete, chapter 24, table "API gateway and service mesh", line "Main traffic": add that a gateway can also control east-west traffic. Source: https://csrc.nist.gov/pubs/sp/800/204/final (table 2)
