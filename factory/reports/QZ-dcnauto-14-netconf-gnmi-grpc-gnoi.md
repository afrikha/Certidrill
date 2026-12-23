# QZ-dcnauto-14-netconf-gnmi-grpc-gnoi — chapter quiz (2026-12-22)

10 questions, objective 1.4.1, English only, all draft: 5 single, 2 dragdrop, 2 multi, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. `npx tsx factory/check-quiz.ts dcnauto 14-netconf-gnmi-grpc-gnoi`: 0 problem, 0 warning. The correct option is the longest in none of the 5 `single` questions.

## Read

NX-OS 10.6(x) Programmability Guide (gNMI, gRPC agent, gNOI, NETCONF agent), RFC 6241, RFC 6242, gNMI specification and its commit confirmed extension, gRPC core concepts, the gNOI repository. All through a page summariser. No site refused access. Nothing was sent to a switch: the exhibits of questions 8 and 10 are a plan and a request written by hand, not device output.

## Doubts

- **14-06** (commit confirmed): the pages say that the configuration is reverted when no confirmation arrives in the rollback duration. They don't say what happens if the client disconnects. The answer rests on the timer, and on the fact that a `Set` is a unary call, already finished. No page of Cisco contradicts it. The Cisco page adds that a supervisor switchover can prevent the rollback; the question has no switchover.
- **14-08**: the page says "management VRF and one user specified VRF for a total of two gRPC servers". The spelling of the command of the concurrent calls is unsettled, so the stem gives the limit in prose.
- **14-09**: NETCONF errors come from RFC 6241 and the NX-OS page. In `explicit` mode of `with-defaults`, `create` and `delete` behave differently for default values; the VLAN of the question was created by a client, so the result doesn't change.
- **14-10**: the effect of `replace` on the access VLAN is deduced from the specification (the type of the leaf `accessVlan` has the default `vlan-1` in the native module 10.6(1)). The stem says "by the gNMI specification". The question doesn't depend on the order of the fields of a `Set`.
- **14-03**: `exec-timeout` as a setting of command-line sessions was not reopened on a Cisco page.

## Chapter to complete / correct

No error found in `14-netconf-gnmi-grpc-gnoi`. Two additions would help:

- Section `gnmi-service`, after "No other `Set` is accepted meanwhile.": add that the confirmation must carry the identifier of the first `Set`, that a cancel action also exists, and that the timer runs on the switch, whatever happens to the client. Source: https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-commit-confirmed.md
- Section `grpc-agent`, after "A client can set a **deadline** (otherwise it may wait for a long time)": add the status `DEADLINE_EXCEEDED`, and that client and server judge the success of a call separately, so a `Set` that reached its deadline may have been applied. Source: https://grpc.io/docs/what-is-grpc/core-concepts/

Additions already asked by `Q-dcnauto-1b.md` for this chapter are not repeated here.
