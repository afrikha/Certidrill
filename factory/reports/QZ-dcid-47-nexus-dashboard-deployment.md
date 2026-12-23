# QZ-dcid-47-nexus-dashboard-deployment: end-of-chapter quiz, DCID, chapter 47

File: `content/dcid/quizzes/47-nexus-dashboard-deployment.yaml`, 10 questions, all on 4.4.1. `npx tsx factory/check-quiz.ts dcid 47-nexus-dashboard-deployment`: 0 problem, 0 warning.

- Types: 7 single, 1 ordering, 1 multi, 1 dragdrop.
- Right answers of the `single` questions: a 1, b 2, c 2, d 2. The right answer is the longest option in 1 of 7.

## Sources read on 2026-12-23

- www.cisco.com (WebFetch, extracts), Nexus Dashboard 4.3.1 articles: inventory (first 100,000 of 179,264 characters), configuration compliance, change control and rollback, Data Center VXLAN fabric settings (200,000 to the end, of 398,426), creating fabrics and fabric groups (first 100,000 of 221,547), Fabric Designer.

## Doubts

- Question 6: the article gives the order import, roles, vPC pairs, recalculation, preview, deployment, then new switches. The creation of the fabric "with the values of the running one" combines two passages: the procedure, and the limitation that says that some values, such as the BGP AS number, must match.
- Question 9: "build a new fabric beside it and move the workloads" is the advice of the chapter, not a quotation. The two reasons that exclude the import (eBGP underlay, super spines) are in the article.
- Question 10: no page says in one sentence that Nexus Dashboard can't bootstrap an ACI leaf. The stem gives the deciding fact: the APIC cluster stays the controller.
- Question 7: the extract says that a fabric administrator can perform the actions of the approver and of the deployer. It also mentions an automatic approval for the Network Admin role and an option *Allow self approval*, whose scope isn't clear. No question uses them.
- Question 3: says nothing about the effect of the import on the traffic.
- In-band management isn't used in any question (doubt of C-dcid-8).
- Nearest mock-exam questions: `dcid-4c-nd-three-groups` (10: four sites, with ACI and Fabric Designer), `dcid-4c-nd-importable-fabric` (9: what to do when the import is impossible), `dcid-4c-nd-night-operator` (7: combinations of roles), `dcid-4c-nd-mu-strict-compliance` (4: what the default check reports).

## Chapter to complete / correct

- `47-nexus-dashboard-deployment`, section `change-control`, table row "Detect a manual change | Configuration compliance": add that, by default, a line without a matching intent isn't flagged. Only strict compliance reports and removes it. Without this, the reader may think that every manual change is found. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuration-compliance.html
- Same chapter, section `brownfield`, list "Check these points": add that route reflectors and multicast rendezvous points must be on the spines, that the first import must include all the switches except the ToR switches, that values such as the BGP AS number must match the running fabric, and the order of the import (create, import, roles, recalculate, preview, deploy, then new switches). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-data-center-vxlan.html
- Same chapter, section `change-control`, table row "Go back after a bad change": add that the rollback is refused if it conflicts with another pending ticket or with a newer deployed change on the same object. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/using-change-control-rollback.html
- Same chapter, section `onboarding-options`, paragraph on Fabric Designer: add that it disables the manual pre-provisioning of other devices, and that the serial numbers are entered later with *Bulk swap*. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-fabric-designer.html
- No sentence found wrong.

## Access

- Each www.cisco.com page was fetched alone in its message. No refusal, no git command, no sub-agent, nothing downloaded into the repository. On the change control article, the reading tool spoke of instructions at the end of the page; they were the words of my own request, not of the page.
