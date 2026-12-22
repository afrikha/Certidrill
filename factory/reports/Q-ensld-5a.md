# Q-ensld-5a — QUESTIONS, ENSLD (300-420 v1.1), domain `automation`, English only

35 questions in `content/ensld/questions/automation/`, prefix `ensld-5a-`: 5.1.1 = 12, 5.2.1 = 11, 5.3.1 = 6, 5.3.2 = 6. Types: single 26, multi 6, dragdrop 2, ordering 1. Difficulty: 9 easy, 17 medium, 9 hard. 12 questions have an exhibit. `factory/validate.ts` and `content:validate`: 0 problems. No question existed in `automation/` when the batch was written: overlap with `ensld-5b-` to be checked in review.

## Sources (read 2026-12-22)
- RFC 6241, 8040, 7950, 8641 (relevant sections read in the full text), RFC 8639 (dynamic subscriptions).
- WebFetch extracts (made by a small model): IOS XE 17.18.x Programmability guide, NETCONF, RESTCONF and telemetry chapters; white paper "Catalyst Programmability and Automation" (first 100,000 characters of 132,000); OpenConfig data models page, style guide, `openconfig-interfaces` documentation (first part); README of YangModels/yang, `vendor/cisco`.
- www.cisco.com pages were read one per message. No page refused access.

## Doubts
- `nr-foreign-confirmation` (a RESTCONF edit acts as the confirming commit) and `nr-shared-candidate` (option about RESTCONF) follow RFC 8040, section 1.4. The behavior of IOS XE was not verified; the first stem says that the router follows the RFCs, the second doesn't name a platform.
- The white paper says that NETCONF sessions enable network-wide transactions, while RFC 6241 (appendix E) says that NETCONF gives only the primitives. The questions follow the RFC, as chapter 51 does.
- RFC 8641 requires each receiver to get only authorized data, while the IOS XE guide says that authorization isn't checked for each subscription. Not tested.
- `ym-deviation-neighbor-limit`: the module of vendor B is invented, built from the RFC 7950 syntax and its example of 16 BGP peers.
- `ym-config-state-containers`: the JSON is an invented extract. Its leaves exist in `openconfig-interfaces`.
- `oc-flapping-port`: the absence of dampening is a fact of the scenario, so the question doesn't depend on a release.

## Points for review
- Record rates, link loads and template counts are calculations from invented figures, all given in the stems or exhibits.
- `nr-order-network-change` and `nr-which-changes-atomic` come from RFC 6241, appendix E.2 (non-normative).
- Not used, as asked: YANG Patch, gNMI encodings on IOS XE.

## Chapter to complete
- 51: the end of the session that issued a confirmed commit makes the device restore the previous configuration at once, unless the commit is persistent (RFC 6241, 8.4.1). Cited in an explanation only.
- 51: two classes of multi-device changes, those that may fail on some devices and those that must be complete or reversed (RFC 6241, E.2).
- 51: Cisco native models differ between IOS XE, NX-OS and IOS XR (the table says so in one cell; an example would help).
