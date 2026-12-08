# Q-ccna-auto-1a — CCNA Automation questions, domain `software` (1.1.1, 1.2.1, 1.3.1)

63 standalone questions, English only, `status: draft`, in `content/ccna-auto/questions/software/ccnaauto-1a-*.yaml`.

- Per objective: 1.1.1 = 21, 1.2.1 = 21, 1.3.1 = 21.
- Types: single 46, multi 11 (10 "Choose two.", 1 "Choose three." with 6 options), dragdrop 4, ordering 2. No scoring NOTE sentence.
- Difficulty: 19 easy / 32 medium / 12 hard (30 / 51 / 19 %).
- Correct option positions for `single`: a 10, b 13, c 11, d 12. Two questions use `shuffle: false` (ordered snippet or response labels).
- Exhibits: 30 questions have an exhibit, and 5 more show a short code line in the stem. That is more than the third the task suggests, because objectives 1.1.1 and 1.2.1 are about reading payloads and code.
- Check: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-1a-` → `63 files, 0 problem(s)`; `npm run content:validate -- --cert ccna-auto --prefix ccnaauto-1a-` → `0 problem(s), 0 warning(s)`.

## How facts were verified

- Pages fetched on 2026-12-08 and used as references: docs.python.org `json`, `xml.etree.ElementTree` and `unittest`; pyyaml.org PyYAML Documentation; RFC 8259 (JSON), RFC 8040 (RESTCONF media types), RFC 6241 (NETCONF uses XML); W3C XML 1.0 Fifth Edition (well-formedness, case, `&`/`<` escaping); docs.ansible.com "YAML Syntax"; requests.readthedocs.io "Quickstart" (`r.json()`, `r.text`).
- Every Python behaviour in the questions was run locally in the scratch folder with Python 3.13 and PyYAML 6.0.3. This covers JSON duplicate keys (the last value wins), integer keys becoming strings after a round trip, the output of `dumps`, the errors raised by `loads`, and the `TypeError` message for list indexes. It also covers ElementTree `find`/`findall`/`iter`/`get`, namespace prefix maps (a map with an `xmlns` key and an unprefixed path still returns `[]`), and parse errors for a tag-case mismatch and a literal `&` in text or in an attribute. For PyYAML: `17.10` → `17.1`, `yes`/`off` → bool, quoted values stay strings, the five list snippets, and `yaml.load` without `Loader` → `TypeError`. For `unittest`: the `E.F` output, failure vs error, the `test` method prefix, the default discovery pattern `test*.py` ("NO TESTS RAN"), `setUp` once per test, `discover -p`, and `s` for skipped tests. The four boundary implementations and the three passing assertions were run too.
- Test-run exhibits are real outputs from those runs, with paths shortened to `./`. The Python 3.11+ caret lines (`~~~^^^`) were removed, and in one exhibit the loader traceback was cut down to `...`.

## Doubts and deviations

1. **TDD has no source on an accepted host.** Red-green-refactor, test first and minimum code are standard concepts, but neither docs.python.org nor any accepted Cisco page describes them. The developer.cisco.com "Network Automation Delivery Model" pages found by search return 404. TDD questions cite the `unittest` page, which covers the mechanics they use (fixtures, assertions, failure vs error, discovery) but not the TDD cycle itself. The concept wording matches course chapter 12.
2. **xmltodict was left out.** Its documentation is on GitHub/PyPI, which `lib/vendors.ts` does not accept, so no question uses it, although DevNet material uses it a lot. If the orchestrator accepts a reference host for it, a 1.2.1 question on `@` attributes or single-element-vs-list would fill the gap.
3. **YAML 1.2 superset of JSON** is not stated on any fetched page: yaml.org is not an accepted host, and the PyYAML and Ansible pages do not mention JSON. No question relies on it.
4. **`yes`/`off` as Booleans** is PyYAML (YAML 1.1) behaviour, verified locally. The PyYAML page does not list the words, but it gives the tag→type table. The Ansible page says to quote `yes` when a string is meant. The question names PyYAML `safe_load` explicitly.
5. **RESTCONF Accept header** (`fmt-restconf-accept`): RFC 8040 shows clients choosing the encoding with `Accept` (GET) and `Content-Type` (request bodies). The stem says the router supports both encodings. `application/json` is not offered as an option, to avoid arguing about device-specific acceptance.
6. Option `Accept-Encoding` in `fmt-restconf-accept` and `-k`/`-b` in `tdd-verbose` are real headers and options used as distractors. Their meaning in the explanations comes from HTTP common knowledge and the unittest page.
7. Reference titles are the H1 of each page (for example "Quickstart" for requests, and "json — JSON encoder and decoder" without code formatting).
