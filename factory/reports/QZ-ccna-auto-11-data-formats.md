# QZ-ccna-auto-11-data-formats — report

File written: `content/ccna-auto/quizzes/11-data-formats.yaml` (10 questions, `ccnaauto-qz-11-01` to `-10`, English only, all `status: draft`).

Check: `npx tsx factory/check-quiz.ts ccna-auto 11-data-formats` → 0 problem(s), 0 warning(s). The first run flagged q4's stem as too close to `ccnaauto-1a-py-yaml-nested-map` (0.36), so I reworded it. I then reread the quiz as a candidate and ran the check again: same result.

## Plan

| # | Obj. | Diff. | Type | What it tests |
|---|---|---|---|---|
| 1 | 1.2.1 | 1 | single | `yaml` (PyYAML) is the only module of the four that is not in the standard library |
| 2 | 1.1.1 | 1 | single | XML needs exactly one root element (fix: a parent element) |
| 3 | 1.2.1 | 2 | single | `json.loads(f)` gives a `TypeError`, so use `json.load(f)` (traps: binary mode, `str(f)`, `dumps`) |
| 4 | 1.1.1 | 2 | single | The folded block scalar `>` joins the lines with a space (vs `|`) |
| 5 | 1.1.1 | 2 | multi | YAML rules: indent with spaces and never tabs; put a space after the colon |
| 6 | 1.1.1 | 3 | dragdrop | Assess four files: a comment in JSON, valid flow-style YAML with unquoted keys, overlapping XML elements, an unquoted XML attribute |
| 7 | 1.2.1 | 3 | single | `xmltodict` returns a single element as a string, so `len()` counts characters (SW2 gives 3) |
| 8 | 1.2.1 | 3 | ordering | Multi-document YAML to a JSON file: `safe_load_all` + `json.dump` (distractors: `safe_load`, `dumps`, `write`) |
| 9 | 1.1.1 | 3 | multi | Which YAML files load to the same data as a JSON body (traps: octal `0420`, unquoted date, `"10"`; correct files use `on`/`True`, empty value/`~`) |
| 10 | 1.2.1 | 3 | multi | Disabled interfaces from namespaced XML with ElementTree and `xmltodict` (traps: `'false'` is truthy, namespace in `iter`, `@` prefix only for attributes) |

## Verification

- **Pages fetched on 2026-12-08:** docs.python.org `json` and `xml.etree.ElementTree`; pyyaml.org PyYAMLDocumentation; docs.ansible.com YAML Syntax; W3C XML 1.0 (Fifth Edition); RFC 8259; RFC 9512 (fetched, not used as a reference); the CiscoDevNet `dne-dna-code` NETCONF sample on GitHub (accepted path `/ciscodevnet/`); the xmltodict README on PyPI (fetched to check facts only, because the host is not accepted).
- **Code checked by running it** (Python 3.13, PyYAML 6.0.x, xmltodict 0.13.0) in the scratch folder:
  - I read the exhibits and options straight from the quiz file and executed them: q4 (all four options), q6 (one parser per file), q7 (prints `SW1 2`, `SW2 3`), q9 (only files 4 and 5 equal `json.loads` of the body), q10 (only b and e return `['Loopback0']`; a and c return `[]`, d raises `KeyError`).
  - q2, q3 and q8: I ran the same code and checked the error messages, including the `ComposerError` "expected a single document in the stream", the `dumps()` positional-argument `TypeError` and the `write()` `TypeError`.

## Doubts and unverified points

1. **xmltodict (q7, q10):** its documentation is on GitHub/PyPI, which are not accepted hosts.
   - The `@` attribute prefix, `force_list` and the default "no namespace processing" were checked on the PyPI README and by running the library.
   - The fact that a single element comes back as a value, not a list, and that every value is a string, was checked only by running it. The README's examples show this but do not state it.
   - The reference for q7 and q10 is a Cisco DevNet sample that parses NETCONF replies with `xmltodict` and loops over `["interfaces"]["interface"]`. It shows the pattern, not the single-element behaviour.
2. **PyYAML implicit typing (q9):** the PyYAML page has no YAML 1.1 resolution table. It shows `on`/`off` as Booleans and `~`/`null` as None, but says nothing about octal (`0420` → 272) or date-only timestamps (→ `datetime.date`). I checked those two by execution only. The chapter states them (its `010` → 8 and date rows). yaml.org, the YAML 1.1 type spec, is not an accepted host.
3. **Tabs (q5):** the PyYAML page only says "the best rule for tabs in YAML is to not use them at all". The `ScannerError` on tab indentation was checked by execution. The Ansible page does not mention tabs.
4. **PyYAML page wording vs behaviour:** the PyYAML documentation says `load` builds the object "for the first document in the stream". In fact PyYAML 6 `safe_load` raises `ComposerError` on a stream that holds two documents. q8 follows the real behaviour, which I verified by running it. The chapter does not contradict this.
5. **YAML as a superset of JSON:** I first planned a question on it, but no accepted page states it (RFC 9512 says only that flow-style YAML "could look like JSON"), so I dropped it. The chapter's sentence "YAML 1.2 is a superset of JSON" is right but has no source on an accepted host.
6. **Overlap with the mock exam:**
   - q10 uses the ElementTree namespace prefix map that `ccnaauto-1a-py-et-namespace` tests, and q9 touches the YAML implicit typing of `ccnaauto-1a-py-yaml-booleans-multi`, `-float-version` and `-fmt-quoted-boolean`.
   - In both cases the decision is different: in q10, string vs Boolean comparison and `@` keys with two parsers; in q9, octal, date and quoting compared with a JSON body.
   - No mock-exam stem, scenario or answer is reused.
7. **Chapter and mock exam:** I found no error in chapter 11 or in the mock-exam questions of 1.1.1 and 1.2.1.
