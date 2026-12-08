# Q-encor-6a — ENCOR automation, objectives 6.1.1 and 6.2.1

## Result

- 48 draft questions in `content/encor/questions/automation/`, prefix `encor-6a-`, English only.
- 6.1.1 (Python): 24 — 18 single, 4 multi, 1 dragdrop, 1 ordering; difficulty 6/12/6.
- 6.2.1 (JSON): 24 — 17 single, 4 multi, 2 dragdrop, 1 ordering; difficulty 6/12/6.
- Batch: single 35, multi 8, dragdrop 3, ordering 2; 34 questions with an exhibit. Correct options of the single questions are spread over a–d (6.1.1: 4/4/5/5, 6.2.1: 4/4/5/4).
- `CERT=encor npx tsx factory/validate.ts --prefix encor-6a-`: 48 files, 0 problem(s). `npm run content:validate -- --cert encor --prefix encor-6a-`: 0 problem(s), 0 warning(s).

## How the facts were checked

- Every Python snippet, and every output, exception and error message quoted in a stem, option or explanation, was run with Python 3.13 (scratch scripts). The Requests behaviour (form encoding with `data=`, `Content-Type: application/json` with `json=`, `raise_for_status()`, default `verify`) was checked with the installed Requests 2.34.2 as well as its documentation.
- Pages fetched and cited: Python tutorial chapters 3, 4, 5, 6, 7 and 8, "Built-in Types", "json — JSON encoder and decoder" (docs.python.org, 3.15.3 pages); Requests Quickstart, Authentication and Advanced Usage (2.34.2); RFC 8259; RFC 7951; Cisco tech note "Use Catalyst Center APIs with Python" (token API, `Token` key, `X-Auth-Token`, Basic authentication, top-level array reply of the client enrichment API); "Programmability Configuration Guide, Cisco IOS XE 17.17.x - RESTCONF Protocol" (GET reply `{"Cisco-IOS-XE-native:severity": "informational"}`, `show running-config | format restconf-json`).

## Deviations

- Code exhibits use ```` ```python ```` fences (and ```` ```text ```` for invalid JSON, device output and API replies), not only ```` ```text ````, as the CCNA Automation bank does for Python code; the validator accepts them. Change to `text` if the orchestrator wants a single fence type.
- `encor-6a-order-json-lines` has `count: 6` (8 lines offered); the writing guide suggests 3–5. Six lines are needed for a complete file in which only one order is valid.

## Doubts and points for review

- `encor-6a-json-empty-null`: the exhibit copies the layout and the values of the `show running-config | format restconf-json` example of the 17.17 RESTCONF guide (prompt changed to `R1#`, cut after `memory`). That `boot-start-marker` is a leaf of type `empty` in `Cisco-IOS-XE-native` is inferred from RFC 7951 (`[null]` is the encoding of `empty` only); the YANG module itself was not fetched.
- The same Cisco guide shows a working PATCH body whose top-level member is the unqualified `"native"`, although RFC 7951 requires module-qualified top-level names. No question depends on that point; `encor-6a-json-uint64-string` tests the RFC rule on a fictional module (`example-stats`) only.
- `encor-6a-json-top-level-array`: exhibit on the layout of the tech note's client enrichment reply, with a documentation MAC address (00:00:5E:00:53:01) and an invented hostname.
- Possible overlap with `encor-6b-` (6.3.1 YANG), written at the same time: `encor-6a-json-empty-null`, `encor-6a-json-uint64-string`, `encor-6a-json-restconf-reply` and `encor-6a-dd-yang-json-encoding` test the JSON encoding of YANG data (RFC 7951). No `encor-6b-` file existed when this batch was written, so the overlap could not be checked.
- `encor-6a-json-valid-texts`: `{"rate": NaN}` is the invalid answer under RFC 8259, although Python's `json.loads()` accepts it by default; the stem says "according to RFC 8259", and the explanation says so.
