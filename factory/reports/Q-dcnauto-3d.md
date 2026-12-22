# Q-dcnauto-3d — 53 questions, objectives 3.5.1 (25) and 3.6.1 (28)

Date: 2026-12-22. Files: `content/dcnauto/questions/programmability/dcnauto-3d-*.yaml` (`nt-` = Nexus Dashboard templates, `nx-` = NX-API).

- Types: single 38, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 28 medium, 12 hard. 21 questions have an exhibit.
- The correct option is the longest in 8 of the 38 `single` questions.
- `CERT=dcnauto npx tsx factory/validate.ts --prefix dcnauto-3d-`: 0 problem(s).

## Sources

Read today with WebFetch, which answers through a page summariser: Nexus Dashboard 4.3.1 articles on the template library and on configuration policies; NX-OS Programmability Guide 10.6(x), chapters NX-API CLI, NX-API REST and Developer Sandbox. The last 6,000 characters of the NX-API CLI chapter (sample outputs) were not all read.

Two developer.cisco.com pages of the NX-API REST SDK still answer with the DevNet home page. So no question depends on the REST login, class queries, query filters, the `sys/bd` payload or DELETE.

## What was run

- The two Python scripts in exhibits (`nx-conf-single-output`, `nx-inner-code`) ran against a local mock server, not a switch. The `TypeError` text and the printed line are the real output; the JSON responses were written from the documented elements.
- The Jinja2 text of `nt-from-jinja` was rendered with Jinja.
- The generated configurations of the Nexus Dashboard templates were worked out by hand from the documented syntax, never in the product.

## Points avoided

Default state of NX-API, format of chunked output, annotations, Python template code, spelling of the TLS command.

## Doubts

1. More than 10 show commands: the guide says that the 11th and later ones "are ignored", and also lists error 413 `EXCEED_MAX_SHOW_ERR`. `nx-dd-error-correction` starts from the error itself.
2. Chunking with several commands: the guide says only the first one is chunked and returned, but also lists `CHUNK_ALLOW_ONE_CMD_ERR`. Not asked.
3. DME full config replace: the REST chapter names a single supported platform (N9K-92348GC-X). The PUT questions say that the switch supports it.
4. For BGP, the guide sends a `bgpInst` payload to `/api/mo/sys/bgp.json`, whereas chapter 37 says that the outer class is the class of the DN. No question names the class.
5. `nx-multi-request-faults`: the guide requires spaces around the semicolon, but the exact error without them was not seen.
6. `nx-json-native`: `json native` is documented for the CLI pipe, so the stem uses a saved file, not an NX-API request.

## Chapter to complete / correct

- **Chapter 36** (`36-nexus-dashboard-template-construction.en.md`), section content-logic: "It works only in an `if` block, which must have an `else`, even empty". The article states the rule for the `if` block: "The if block must be followed by an else block in a new line, which can be empty." It was not settled whether this applies to every `if`. The first template of the chapter (`if($$EDGE_PORT$$ == "true"){`) has no `else`: adding an empty one is the safe form. All the templates in this batch have one, except the one whose fault is its absence. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/managing-template-library-lan.html
- **Chapter 37** (`37-nx-api.en.md`), section limits: "Chunking: show commands only, and only the first command of the request; two chunk sessions at a time". Add that `eoc` in the `sid` marks the last part, and that the 20 VSH sessions of the same table cannot be increased (the `sid` itself is already explained in section cli-messages). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-nx-api-cli.html
- **Chapter 37**, section two-interfaces: "`nxapi client certificate authentication` has three modes". Add that an invalid certificate in `optional` mode is refused without falling back to the password, and that every trustpoint needs a CRL. Same source.
- **Chapter 37**, section post-put: "Make a feature identical to the payload | `PUT` on the DN of the feature". Add the platform limitation of doubt 3. Source: same guide, `m-nx-api-rest.html`.
