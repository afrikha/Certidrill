# QZ-dcid-111-management-monitoring: quiz report (2026-12-23)

`content/dcid/quizzes/111-management-monitoring.yaml`: 10 questions; 1.7.1 = positions 1, 3, 7, 9; 1.7.3 = positions 2, 4, 5, 6, 8, 10. Types: single 7, multi 2, dragdrop 1. The correct option is the longest in 1 of 7 `single` questions; right answers a 2, b 2, c 1, d 2.
Check: `check-quiz.ts dcid 111-management-monitoring`: 0 problem, 0 warning. Calculation of position 9 redone.

## Sources (read on 2026-12-23)

With WebFetch, which returns extracts, each call alone in its message: Nexus Dashboard 4.3 deployment overview and prerequisites, high availability paper (characters 0 to 100,000 of 116,000), out-of-band network with VXLAN EVPN. No refusal, no instruction addressed to an AI, no git command, no sub-agent.

## Doubts

- Position 3: the out-of-band paper describes VRFs as tenants and a redirection to a firewall. The jump host is general design practice, as in the chapter.
- Position 6: the paper says that the secondary clusters "continue to operate independently for their locally managed features and fabrics" and that the coordination of the federation stops. The single view over the clusters isn't tested.
- Position 7: the paper says that console access doesn't rely on IP reachability. The four situations are design reasoning (chapter table of failures); the stem gives the power and the circuit of the console server, and asks for SSH where two paths would work.
- Position 8: the paper says that the failover to a standby node is done in the user interface; no duration is given in the question. The deployment guide accepts up to two standby nodes with physical nodes.
- Position 9: invented figures, all in the stem or exhibit.
- Position 10: the limits and the rule on the subnets are given in the stem.
- Not used, as the notes ask: single view over connected clusters.

## Mock-exam questions

No error seen in the 15 questions of 1.7.1 and 1.7.3. Neighbours, with another decision: position 9 and `dcid-1e-mg-shared-uplink-load`; position 10 and `dcid-1e-mg-hidden-dependencies`; position 8 and `dcid-1e-nd-three-buildings`.

## Chapter to complete / correct

- `111-management-monitoring`, section `cluster-design`, table row "Secondary nodes (up to 3) | More capacity | They don't replace a primary": add that they must be part of the initial deployment and can't be added to a cluster in service (back up, rebuild, restore). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/deployment/43x/cisco-nexus-dashboard-deployment-guide-43x/m-deployment-overview-and-requirements.html
- Same section, row "Standby nodes (up to 2) | Fast replacement of a failed primary": add that an administrator starts the failover in the user interface, and that a standby node can't replace a secondary node. Source: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/deploying-highly-available-services-with-cisco-nexus-dashboard_4_1.html
- Same section, sentence "It must therefore have a route to their OOB or in-band addresses, or both.": flow telemetry needs the in-band addresses. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/deployment/43x/cisco-nexus-dashboard-deployment-guide-43x/m-prerequisites.html
- Single view over connected clusters (worked example): already settled by Q-dcid-1e.
