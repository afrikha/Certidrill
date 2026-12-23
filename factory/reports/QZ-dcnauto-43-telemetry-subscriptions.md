# QZ-dcnauto-43-telemetry-subscriptions — chapter quiz (2026-12-22)

10 questions, objective 4.4.1, English only, all draft: 5 single, 3 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. `npx tsx factory/check-quiz.ts dcnauto 43-telemetry-subscriptions`: 0 problem, 0 warning.

## Read

NX-OS 10.6(x) Programmability Guide (telemetry, gNMI, gRPC agent), gNMI specification, Telegraf input plugins `cisco_telemetry_mdt` and `gnmi`. All through a page summariser. No site refused access. Nothing was sent to a switch and Telegraf was not run: the exhibits are configurations written by hand in the layouts of the guide, and the `ss` line of question 3 is written by hand too.

## Doubts

- **43-04**: the guide gives the command `certificate trustpoint <label> <hostname>`, but it doesn't say which certificate is checked, or what the switch reports when TLS is on one side only. The question says that the trustpoint holds the required certificate and doesn't depend on this point.
- **43-06**: combines documented rules (links, interval in milliseconds, 0 is event-based, depth 0). `merge-subscriptions` is not in the exhibit; with it, the result could be different, and the guide excludes it for event subscriptions.
- **43-07**: the guide says "disables the connection" after 20 errors and gives the procedure (unconfigure, then reconfigure the address of the receiver). It doesn't say that the state never ends by itself; the answer follows the procedure. The question gives no status text.
- **43-08**: the RPC of `ONCE` ends after the values (gNMI specification). The rest comes from the NX-OS page.

## Chapter to complete / correct

- `43-telemetry-subscriptions`, section `event-subscription`, sentence "The filter names the **class** and its property, `l2BD.operSt`, and the switch sends a message only if VLAN 100 goes down.": already reported by `Q-dcnauto-4b.md`, still in the chapter today.
- Section `verify-troubleshoot`, table row "For each path: successful, failed, skipped and dropped collections": add the meaning of the counters. An empty collection isn't a failure; `Skipped` counts collections left out because the interval is too short or resources are missing; `Dropped` counts payloads. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/chapter-3.html
- Section `dial-out-options`: could add the limit of five receivers, and that one address and port can be reached through one VRF only. Same source.
- Mock-exam questions of 4.4.1: no error found.
