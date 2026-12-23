# Q-spcor-5a — QUESTIONS, SPCOR (350-501 v1.1), domain `automation`, English only (2026-12-23)

58 files in `content/spcor/questions/automation/`, prefix `spcor-5a-`: 5.1.1 = 13 (`api-`), 5.2.1 = 17 (`scr-`), 5.3.1 = 13 (`nso-`), 5.4.1 = 15 (`yang-`).

- Types: single 42, multi 10, dragdrop 4, ordering 2. Difficulty: easy 16, medium 27, hard 15. Exhibits: 25 questions, 15 lines at most each.
- `single`: right answers a 9, b 10, c 12, d 11. The right answer is the longest option in 11 questions of 42, and tied for the longest in 2 more.
- `shuffle: false` on two questions with ascending numbers (`scr-count-requests`, `scr-link-address`).
- Checks: `CERT=spcor npx tsx factory/validate.ts --prefix spcor-5a-` = 58 files, 0 problem(s); `content:validate` = 0 problem, 0 warning. The Python extracts parse and the JSON extracts load. The scripts were not run against a router.
- No file of batches 5b and 5c was in the folder when this batch was finished: no comparison with them was possible.

## Sources (read 2026-12-23)

- www.cisco.com, with WebFetch, which returns extracts: YANG models and gRPC chapters of the ASR 9000 programmability guide (26.x), RESTCONF chapter of the IOS XE 17.18 guide. For gRPC, characters 100,000 to 143,881 of the page were not read.
- nso-docs.cisco.com: NSO at a Glance, Device Manager, Services, Manage Network Services, Services Deep Dive, NED Administration, Northbound APIs, RESTCONF API.
- RFC 6241, 6242, 6750, 7950, 7951, 8040, 8340, 8343, 8344, 9110; draft-openconfig-rtgwg-gnmi-spec-01 (expired); `requests` and Python documentation; grpc.io introduction.
- The names of the four CDP and ping modules were checked in the YangModels repository (IOS XR 24.1.1 folder).

## Doubts

1. **HTTP codes on IOS XE.** The Cisco page shows the success codes. The error codes (400, 404, 409) come from RFC 8040 and RFC 9110. They are always given in the stem or the exhibit; the explanations rest on the RFCs.
2. `scr-read-then-put`: the replacement of the whole resource is RFC 8040 § 4.5, and the JSON received and the code 204 are given. It wasn't checked on a router that IOS XE accepts exactly this body.
3. `scr-two-body-errors`: the tree is shortened from RFC 8343 (the `if-mib` feature marks are removed). The code 400 is given.
4. `api-three-patches`: the independence of the requests follows from the definition of the methods in RFC 8040; no page states it in one sentence. The stem says that each accepted request changes the running configuration.
5. `api-needs-netconf`: lock and confirmed commit are optional or session functions of RFC 6241; the stem names the standards, not a system.
6. `yang-module-for-state`: the Cisco page shows the modules `-cfg`, `-oper` and `-act` as examples and doesn't define the suffixes in words.
7. `nso-shared-policy`: the count of references is the default with XML templates, not with every Java function. The stem says that it is used.
8. `nso-queue-effects`: written for the queue that returns immediately. The synchronous form exists and isn't asked.
9. Title of the gRPC page of IOS XR: rebuilt from the title of the other chapter of the same book. To be checked.

## Access

- Every www.cisco.com WebFetch was alone in its message (three in total). No `curl` on that site, no git, no sub-agent, no page saved in the repository. No refusal (401, 403, 429).
- The pages of nso-docs.cisco.com end with a section "Agent Instructions" addressed to AI tools (query the documentation through an `ask` parameter or an MCP server). It was treated as data and not followed. The index `llms.txt` was opened once, as data.

## Chapter to complete / correct

Nothing wrong was found. These facts are tested and absent from the chapters (optional additions):

- **53**, section `nso-components`, after "Otherwise a NED uses the interface that the device has: command line, SNMP or a proprietary API.": a *CLI* driver serves a command line, a *generic* one a proprietary API such as REST. https://nso-docs.cisco.com/guides/administration/management/ned-administration
- **53**, section `nso-transactions`, after "For a first contact with an existing network, NSO is empty: use `sync-from`, never `sync-to`.": the import brings device configurations, not service instances; these must be created to match the network. https://nso-docs.cisco.com/guides/operation-and-usage/operations/managing-network-services
- **52**, section `read-yang`, after "`config false` marks **state data**: a client can read `oper-state`, never write it.": the nodes below inherit it. Also absent: `leafref`, `deviation`, `mandatory`, a key made of several leaves, and the rule that a new revision must not break the old clients. https://www.rfc-editor.org/rfc/rfc7950.txt (§ 7.21.1, 9.9, 5.6.3, 7.6.5, 7.8.2, 11)
- **52**, section `model-families`: in JSON, a member takes the module name as a prefix when its parent belongs to another module. https://www.rfc-editor.org/rfc/rfc7951.txt (§ 4)
- **51**, section `script-loop`, after "`quote` turns the slashes of the name into `%2F`": only with `safe=''`, because the default value keeps the slash. https://docs.python.org/3/library/urllib.parse.html
