# QZ-dcnauto-51-ai-assisted-code-risks — 10 questions (5.1.1: 4, 5.2.1: 6), 2026-12-22

Check: `npx tsx factory/check-quiz.ts dcnauto 51-ai-assisted-code-risks` → 0 problem(s), 0 warning(s).
Types: single 7, multi 1, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. The correct option is the longest in 2 of 7 `single` questions (51-04, 51-05, by two characters).

## How the facts were checked

- 51-06: the task was run in check mode with ansible-core and `cisco.nxos` 14.1.0 against two simulated NX-API servers, **not switches**. Commands computed: `vlan 30`, `name APP30` for Leaf101; `no vlan 40`, `vlan 30`, `name APP30` for Leaf102.
- 51-09: the pattern was run in Python with `match`, `fullmatch`, `search`, `IGNORECASE` and `strip()` on `APP30`, `APP30 ; no feature bgp` and other names. NX-API was not called.
- Pages opened today: OWASP LLM03, LLM05, LLM06, LLM09, the OWASP cheat sheet "Secure Coding with AI", `nxos_vlans`, Ansible check mode, Python `re`, and the ACI policy model (www.cisco.com).

## Doubts

- 51-01: `keep_existing` is invented on purpose. It isn't in the options of `nxos_vlans` (documentation 14.x); the question doesn't depend on a module.
- 51-07: the order of the four controls is given by the stem. It isn't a Cisco sequence.
- 51-08: the order rests on the four rules of the stem and on the section `gate` of the chapter. No page lists these six steps.
- 51-09: since Python 3.15, the documentation describes `re.match` as soft deprecated in favor of the new name `re.prefixmatch`. The behavior is the same, and `re.match` still works. The gate of the chapter also uses `re.match`.
- 51-10: the chapter gives each control; the choice of the three missing ones is reasoning from the design in the exhibit.

One guessed OWASP address answered 404. No site refused access.

## Chapter to complete / correct

No error found in the chapter or in the mock-exam questions of 5.1.1 and 5.2.1. Possible additions to `51-ai-assisted-code-risks.en.md`:

- Section `review`, table row "`--check --diff`, `terraform plan` | The change on **this** switch": add "run it on every target, because the result depends on the configuration of each switch". https://docs.ansible.com/ansible/latest/collections/cisco/nxos/nxos_vlans_module.html
- Section `gate`, sentence "The model doesn't write commands but **fills in fields** … whose values are validated.": add that the validation must cover the whole value, with `re.fullmatch` and not `re.match`, which checks only the beginning. https://docs.python.org/3/library/re.html
