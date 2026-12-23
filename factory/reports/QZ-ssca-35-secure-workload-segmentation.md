# QZ-ssca-35-secure-workload-segmentation: end-of-chapter quiz

Quiz `content/ssca/quizzes/35-secure-workload-segmentation.yaml`: 10 questions, 3 on 3.7.1, 4 on 3.7.2 and 3 on 3.7.3 (7 single, 2 multi, 1 dragdrop). `npx tsx factory/check-quiz.ts ssca 35-secure-workload-segmentation`: 0 problems, 0 warnings. The right answer is the longest option in 1 of the 7 single questions; positions a, b, c and d are all used.

`OP` = `https://www.cisco.com/c/en/us/td/docs/security/workload_security/secure_workload/user-guide/4_0/cisco-secure-workload-user-guide-on-prem-v40/`

## Sources (read 2026-12-22, WebFetch extracts, not raw pages)

- `OP`manage-policy-lifecycle-in-secure-workload.html (offsets 0, 90,000 and 188,000), `OP`manage-inventory-for-secure-workload.html, `OP`enforce-policies-with-agents.html, `OP`deploy-software-agents.html (offset 60,000).
- Cisco Secure Workload and Secure Firewall Management Center Integration Guide.

## Not repeated from the mock exam

The `ssca-3c-` and `ssca-3d-` questions of 3.7.1 to 3.7.3 were read first, `quarantine-steps` included. New subjects: golden rules, draft state of a scope and commit, Istio sidecar ports, quarantine prepared before any detection. Closest pairs: question 7 and `ssca-3c-lm-absolute-in-child` (here, the rank of a quarantine is wrong), question 8 and `ssca-3c-lm-firewall-blind-spot` (here, the coverage of a virtual patch, with a server that has two interfaces), question 10 and `ssca-3c-ms-global-policy-order` (here, five flows are evaluated on both ends).

## Doubts

- Question 8: the guide requires a Threat Defense address as the gateway of the workload. That a flow inside the VLAN escapes the intrusion policy follows from the paths given in the exhibit, not from a sentence of the guide.
- Question 9: the page says to use the updated ports if the Istio defaults were changed. The value 25006 is ours; 15006 is the default inbound port of the sidecar.
- Question 5: the layout of the exhibit is ours; the draft state and the commit are documented.
- No question uses the exploit count, the loss of connection of an agent, or a workload that leaves a CVE filter.
- **Rule not respected once:** the WebFetch of the integration guide was sent in the same message as a local shell command (a search in the question files). The other `www.cisco.com` fetches of this chapter were alone in their message. No `curl` on this host.

## Chapter to complete / correct

- Chapter 35, section "Finding vulnerable workloads", "for each CVE its scores and the number of known exploits": to correct, as already said in `Q-ssca-3d.md`. The value is the number of times that the CVE was seen exploited during the previous year. Source: `OP`view-vulnerability-dashboard.html (read for that batch, not again here)
- Chapter 35, section "Elements of a segmentation policy", "Membership is dynamic.": add that a changed scope query stays in the draft state until the changes are committed, and that **Review query change impact** compares the old and the new query (question 5). Source: `OP`manage-inventory-for-secure-workload.html
- Chapter 35, section "What the enforcement agent does", list "Common behavior": add that in an Istio service mesh the policies must also contain the ports of the sidecar proxies (question 9). Source: `OP`deploy-software-agents.html
