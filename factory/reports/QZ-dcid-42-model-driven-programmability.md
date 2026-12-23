# QZ-dcid-42-model-driven-programmability (2026-12-23)

10 questions, all on 4.1.3. Types: single 7, multi 1, dragdrop 1, ordering 1. The correct option is the longest in 2 of 7 `single` questions (3, equal with another, and 10). Check: `npx tsx factory/check-quiz.ts dcid 42-model-driven-programmability` gives 0 problem, 0 warning. The calculations of questions 5 and 6 were redone.

## Sources read today

- www.cisco.com, WebFetch (extracts, not full pages): NX-OS 10.6(x) Programmability Guide, chapters NETCONF Agent, gNMI, Telemetry (characters 0 to 100,000 of 205,000), Original and OpenConfig YANG.
- `curl`: RFC 6241, 7950, 8040.
- **Rule slip:** the fetch of the YANG chapter went out in the same message as a shell command that downloaded the RFCs. The three others were alone.
- No refusal, no instruction addressed to an AI, no git command, no sub-agent.

## Doubts

- All the figures of questions 5 and 6 (switches, sizes, calls) are invented and in the exhibits. In question 6, the limits of the switch (8 by default, 1 to 16, for each VRF) are quoted from the gNMI page and given in the exhibit.
- Question 7: the gNMI specification has an optional extension for a commit that must be confirmed. The target on NETCONF also asks for the check of a group of edits before their activation, which only the candidate datastore gives.
- Question 9: the method (validate everywhere, confirm only if all have succeeded) is the one of the chapter. No page describes it for several switches; it follows from the scope of a commit and from the behavior of a confirmed commit, both documented. One risk remains and isn't tested: a loss of access between two confirmations.
- Question 10: the wording of the exhibit makes `persist` common to all the NETCONF designs, because without it the end of the session also reverts the change, and the default delay would no longer decide.
- The page of the guide on YANG shows `feature netconf` in its example for the OpenConfig activation. No question depends on it.
- Not tested: a single active on-change subscription across gNMI and telemetry (doubt of Q-dcid-4a), order of operations in a gNMI `Set`.

## Overlap

Nearest mock-exam questions, with another decision: `dcid-4a-md-prepare-and-lock` (question 8 tests the order), `dcid-4a-md-two-stage-confirm` (question 10 gives `persist` to all and tests the delay, the model and the direction of the session), `dcid-4a-md-mu-dial-in-reasons` (question 3 is the opposite case), `dcid-4a-md-telemetry-disk` (question 5 calculates bandwidth). Question 4 uses the same fact as `dccor-1e-tel-grpc-error-reconfigure`, in another certification and with another text.

## Chapter to complete / correct

- `42-model-driven-programmability`, section `protocols`, table row "Automatic return if nobody confirms | Yes: confirmed commit, 600 seconds by default": add that the end of the session also reverts the change unless `persist` is used (questions 8 and 10). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-netconf-agent.html
- Section `telemetry-or-polling`, table row "Two collectors | Two sessions from outside; at most 16 simultaneous calls, 8 by default": add that the configured value applies to each VRF (question 6). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-gnmi.html
- Section `telemetry-or-polling`, table row "Loss of a BGP session, known at once | Streaming, on change": add that dial-out telemetry on NX-OS also does it, with an interval of 0 (question 10). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/chapter-3.html
- Section `protocols`, table row "Lock the configuration | Yes": the guide also gives a maximum of ten parallel NETCONF requests, one for each session; useful for a design with several tools. Source: the NETCONF Agent page above.
