# QZ-dcnauto-13-dpu-smart-switches — quiz report (2026-12-22)

10 questions, `dcnauto-qz-13-01` to `-10`, objective 1.3.1. Types: single 5, multi 3, dragdrop 1, ordering 1 (positions 6–10: dragdrop, multi, ordering, single, multi). `check-quiz.ts`: 0 problem, 0 warning. The correct answer is the longest option in 1 of the 5 `single` questions.

## Checked by running

- pyang 2.7.1 on `Cisco-NX-OS-device` 10.6(4): the tree of question 6 is an extract of the real output of `/System/sas-items`, with types and lines removed and single-child containers joined on one line.
- Nothing was run on a switch. The status outputs follow the field names and values of the guide; in question 9 the two switches are placed side by side.

## Doubts

- The guide doesn't say on the pages read what happens to a flow that no Hypershield rule matches. No question depends on it: the stems say that a rule exists.
- Question 8: the architecture page says that the NPU redirects the traffic, that the DPU inspects it and that the NPU forwards it "as usual". The events about connection state follow from the terms "stateful" and "symmetric" in the guide and the FAQ, not from a published packet walk.
- Question 9: the guide says that independent inspection by both peers may lead to failures of asymmetric flows. It doesn't define the value `not-initialized`; its examples show it on a switch without a peer.
- Question 2: the comparison with a DPU on a server's network card is general knowledge taught by the chapter; the FAQ only says that the switch protects all connected workloads, whatever their type.
- Reference titles are those returned by WebFetch. Only the registration page returned its full browser title; the mock-exam questions use the title of the guide for all these pages.
- Not asked: the pinning command, licences, the place of the agent, the general availability of Hypershield functions.

## Chapter to complete / correct

- `13-dpu-smart-switches`, section `enable-service`, step 4 "Create a loopback for the Hypershield agent: an IPv4 `/32` address in the **default VRF**, reachable from the controller through a routed front-panel port.": add that IPv6 isn't supported for this connection, and that the address can't be reused by a control protocol of the switch (for example as router ID or BGP source). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/cisco-smart-switches-configuration-guide-for-dpu-security-mode-release-106x/onboarding-and-security-enablement/create-a-loopback-interface-for-hypershield-connectivity.html
- Section `high-availability`, "Without synchronization, an asymmetric flow, which leaves through one switch and returns through the other, can be dropped.": add that both switches work as independent firewalls when they lose contact, and that the peer links must be at least 25G, direct, and not through a routed or VXLAN fabric. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/cisco-smart-switches-configuration-guide-for-dpu-security-mode-release-106x/high-availability-and-redundancy/high-availability-and-redundancy-in-smart-switches.html
- Section `redirection`, "It passes only when the service is in service **and** a Hypershield rule permits it.": the second half isn't stated on the guide pages read; check it in the Hypershield documentation or cite its source.
- Section `automation`, table of nodes: `fwpolicy-items/operState` (read-only) is the real state, `adminState` only the requested one. The row "Firewall `in-service` or `out-of-service`" should name both. Source: https://github.com/YangModels/yang/tree/main/vendor/cisco/nx/10.6-4
- Mock-exam questions of 1.3.1: nothing wrong found. The explanation of `dcnauto-1b-dpu-same-vlan-not-inspected` ("It will be dropped if no Hypershield rule permits it") rests on the same unverified point.
