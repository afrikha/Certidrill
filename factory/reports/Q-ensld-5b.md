# Q-ensld-5b — QUESTIONS, ENSLD (300-420 v1.1), domain `automation`, English only

33 questions in `content/ensld/questions/automation/`, prefix `ensld-5b-`: 5.4.1 = 11 (`rpc-`), 5.5.1 = 11 (`cc-`), 5.6.1 = 11 (`sm-`). Types: single 24, multi 6, dragdrop 2, ordering 1. Difficulty: 8 easy, 17 medium, 8 hard. 13 questions have an exhibit. Correct letters of the single questions: 6 each. No correct single option is the longest one.

## Sources (read 2026-12-22)

- gNMI specification (first 100,000 of 108,954 characters); RFC 6241, section 8.4; IOS XE 17.18.x Programmability guide, gNMI and model-driven telemetry chapters; Cisco model-driven telemetry white paper.
- AWS Direct Connect user guide (overview, dedicated, hosted, virtual interfaces, quotas, encryption, MACsec, classic setup); Azure ExpressRoute (overview, connectivity models, circuits and peerings, encryption, FAQ in part); Google Cloud Interconnect overview (not cited).
- Cloud OnRamp 26.x guide (Azure, SaaS in two versions, Megaport) and the cloud-first case study.
- NIST SP 800-145 (text of the PDF) and SP 800-144 (parts of the text: accountability).
- Most pages were read through WebFetch, whose answers are extracts made by a small model; long pages were read in part.
- www.cisco.com: one WebFetch per message, 8 pages, no refusal. One of these calls was sent in the same message as a local command, never with another web request.

## Doubts and points for review

1. `rpc-http1-proxy`: deduced. The white paper gives HTTP/2 as the transport of gNMI; the failure behind a proxy that speaks HTTP/1.1 is not described by Cisco.
2. `rpc-sample-suppressed`: `suppress_redundant` and the heartbeat interval come from the specification. IOS XE support was not verified; the stem says that the devices implement these options and names no platform.
3. `rpc-large-table-once`: `ONCE` was not verified on IOS XE (the 17.18.x extracts show only `STREAM` examples); the stem names no platform.
4. `cc-prefix-limit`: the limit of 100 prefixes is given in the exhibit, so the answer doesn't depend on a provider's current quota.
5. `cc-policed-hosted`: the 70 ms of delay is a calculation (18 Mbit in 20 ms, 200 Mbit/s).
6. `cc-multi-multicloud` relies on the Azure page only: overlapping addresses are refused there. The stem names Azure.
7. `sm-split-application`: arithmetic; no page describes this case. The references only support the subject.
8. `sm-multi-always-yours`: SP 800-144 states the accountability of the organization; that it also decides on user access in every model comes from chapter 53.
9. A question on the NETCONF confirmed commit was dropped, because `ensld-5a-nr-unattended-site` tests the same decision.

## Chapter to complete

- 52: `Set` semantics: `update` changes only the listed elements, `replace` deletes the omitted ones, the order is delete, replace, update; `Subscribe` modes `ONCE`, `POLL`, `STREAM`; suppression of redundant samples combined with a heartbeat; gNOI certificate management.
- 53: order of the steps for a dedicated connection (port request, LOA-CFA, cross-connect, virtual interface, BGP, test).
