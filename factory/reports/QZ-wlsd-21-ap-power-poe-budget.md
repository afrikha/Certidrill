# QZ-wlsd-21-ap-power-poe-budget — quiz report (2026-12-23)

`content/wlsd/quizzes/21-ap-power-poe-budget.yaml`: 10 questions, objective 2.1.1. Types: single 6, multi 2, dragdrop 1, ordering 1. Check: `npx tsx factory/check-quiz.ts wlsd 21-ap-power-poe-budget` → 0 problem, 0 warning. The right answer is the longest option in 1 of 6 `single` questions. All budgets recomputed.

## Sources read

www.cisco.com pages were read with WebFetch, which returns extracts: check the wording before quoting.

- Access point power note (215467): losses per model on 802.3at and 802.3af, CDP or LLDP, USB.
- Catalyst 9300 PoE chapter, 17.18: `auto` (order of arrival, refusal beyond the budget), `static` (power reserved without a device), allocated power different from consumption.
- StackPower white paper: power-sharing, redundant mode, port priorities ("By default, all ports are low priority").
- UPOE+ white paper: watts at the port and at the device.
- Also read, not cited: Low Power Mode page (documentation.meraki.com).

## Doubts

- `03`: the guide describes the order of arrival and the refusal; that the dark group changes after each power cut is the reading of the chapter, not a quoted sentence. The stem gives the symptoms that exclude the other causes.
- `05`, `06`, `09`, `10`: the rule "one supply less" is arithmetic on data of the stem. The PoE watts per supply are given; no switch model is named for a budget.
- `08`, target t4 (adjacent access points on different switches) is design reasoning; the campus LAN and WLAN design guide, cited in the bank, recommends spreading access points. Not reopened here.
- `07` uses the figures of the CW9176 without naming the model. "No access point needs more than 2 Gbps" is data of the case.

## Neighbors in the bank

- `07` and `wlsd-2a-pwr-requirement-forces-bt`: opposite decisions (here nothing has to be bought).
- `08` (t4) and `wlsd-2a-pwr-corridor-survives-switch`; `08` (t5) and `wlsd-2a-pwr-two-critical-access-points`: same facts, one line of a matching here.

## Chapter to complete / correct

- `21-ap-power-poe-budget`, section `failure`, sentence "Low-priority ports are switched off first": could add that all ports are low priority by default. Source: https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/white-paper-c11-741945.html
- No error found.

## Access and rules

Each www.cisco.com WebFetch of this chapter was alone in its message, except one: see the note below.

- **Rule slip, once**: the WebFetch of the UPOE+ white paper (www.cisco.com) went out in the same message as a local command that read two Meraki pages with `curl`.
- No refusal. No instruction addressed to an AI seen. No git command, no sub-agent. Pages kept in the private scratch folder only.
