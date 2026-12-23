# QZ-dcnauto-42-telemetry-architecture — chapter quiz (2026-12-22)

10 questions, objective 4.3.1, English only, all draft: 5 single, 3 dragdrop, 2 multi. Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. `npx tsx factory/check-quiz.ts dcnauto 42-telemetry-architecture`: 0 problem, 0 warning. The correct option is the longest in none of the 5 `single` questions.

## Read

NX-OS 10.6(x) Programmability Guide (Telemetry, gNMI, gRPC Agent), Nexus Dashboard 4.3.1 "Detecting Anomalies", Telegraf `cisco_telemetry_mdt`. All with WebFetch, through a page summariser. No site refused access. The last 5,000 characters of the telemetry chapter were not read.

Nothing was run on a switch or a collector. The observations of question 7 and the times of question 8 are written by hand, in prose, not as command output.

## Doubts

- **42-08** (20 errors): the guide says that the connection is disabled after 20 errors and that the receiver's address must be removed and configured again. The same page says that `no grpc-retry`, since 10.6(4)M, disables "automatic gRPC retry", without saying how this retry relates to the 20 errors. The exhibit shows that no packet arrives 30 minutes after the repair, so the answer doesn't depend on it. To recheck if Cisco documents the retry. DCCOR has a question on the same rule (`dccor-1e-tel-grpc-error-reconfigure`); the situation here is different.
- **42-06**: the guide says that a restart of the gRPC server drops the active subscriptions. That a dial-out stream continues is deduced from two facts: the switch is the client of the receiver, and the guide separates the telemetry gRPC from the gRPC agent.
- **42-03**: the word "self-describing" comes from the Telegraf page; the Cisco guide says "generic key-value format".
- **42-09**: the port 50051 is the documented default of the gRPC agent.
- **42-10**: "the load must be as low as possible" separates the DME from NX-API. Reasoning on the documented cost of show commands.
- No question on depth or filters of YANG paths, `feature nxapi` for the NX-API source, the meaning of depth 1 to 32, or the certificate checked by dial-out.

## Chapter to complete / correct

Chapter `42-telemetry-architecture`:

- Section four-components: "GPB travels over gRPC, and JSON over HTTP; Cisco lists UDP as another transport." Add that UDP carries JSON or GPB. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/chapter-3.html
- Section decoding-security: "A compact encoding is smaller, but the receiver needs the exact definition of each path." Add that NX-OS supports compact GPB for the native data source only. Same source.
- Section limits-availability: "If a receiver returns 20 errors, the switch disables the connection to it." Mention the automatic gRPC retry and `no grpc-retry` (10.6(4)M), and check how the two rules combine. Same source.

The additions already asked by `Q-dcnauto-4a.md` are not repeated here.

## Fetching

The rule "one www.cisco.com WebFetch per message, no other call" was not respected everywhere in this session (quizzes 37, 41, 42): several cisco.com fetches shared a message with a local command, a search or a fetch on another site. Never two cisco.com pages in one message, never curl.
