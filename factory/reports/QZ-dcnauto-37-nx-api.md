# QZ-dcnauto-37-nx-api — chapter quiz (2026-12-22)

10 questions, objective 3.6.1, English only, all draft: 5 single, 2 dragdrop, 2 multi, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. `npx tsx factory/check-quiz.ts dcnauto 37-nx-api`: 0 problem, 0 warning. The correct option is the longest in none of the 5 `single` questions.

## Read

NX-OS 10.6(x) Programmability Guide: NX-API CLI, NX-API REST, NX-API Developer Sandbox, through a page summariser. The NX-API REST SDK guide on developer.cisco.com answered 404. No question depends on the REST login, class queries, filters, DELETE, or the merge done by a plain POST.

## What was run

The code of question 7 and the error of question 8 ran in the scratch folder: headers built by `requests`, and the `JSONDecodeError` raised by an XML body from a local mock server. Not a switch. The size and time in the log of question 8 are invented.

## Doubts

- **37-09** (one VRF): the guide writes "In Cisco NX-OS Release 7.0(3)I2(1) NGINX listens on only one VRF", a note that names an old release. The chapter and `dcnauto-3d-nx-use-vrf` apply it without a release. No page read says that a later release listens in several VRFs.
- **37-09** (14 show commands): the guide says that the 11th and later commands are ignored, and also lists error 413. The answer (two requests) is the same in both cases.
- **37-10**: worked out from the documented rule (a PUT applies to the whole subtree of its node, omitted leaf nodes return to defaults). The guide's example is a PUT on the BGP feature, and it says that all levels of the tree are supported. The stem states that the switch supports the operation, because the guide names a single platform (N9K-92348GC-X).
- DCCOR has questions on the rollback, the 1 MB limit, JSON-RPC and PUT. Questions 4, 7, 8 and 10 use other situations and ask for other decisions.

## Chapter to complete / correct

Chapter `37-nx-api`:

- Section cli-messages: "`input` | The commands, separated by ` ; ` with spaces". For the type `bash`, the guide separates commands with `;` without spaces. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-nx-api-cli.html
- Section post-put: "Replace some properties only | `POST` with the attribute `status: 'replaced'`". Add the documented limit: this operation can fail when the configuration of the object is the default one. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-nx-api-rest.html
- Section two-interfaces: "It listens in **one** VRF only." Mention that the guide attaches this note to release 7.0(3)I2(1). Source: the NX-API CLI page above.

The additions already asked by `Q-dcnauto-3d.md` are not repeated here.
