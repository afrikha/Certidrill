# QZ-ccna-auto-51-model-driven-iac — report

File: `content/ccna-auto/quizzes/51-model-driven-iac.yaml`, 10 questions (`ccnaauto-qz-51-01` to `-10`), English only, `status: draft`.
Check: `npx tsx factory/check-quiz.ts ccna-auto 51-model-driven-iac` → 0 problem(s), 0 warning(s) (run before and after the candidate reread).

## Layout

| # | Objective | Type | Difficulty | Decision tested |
|---|---|---|---|---|
| 1 | 5.1.1 | single | 1 | Which approach is model-driven (trap: controller host or GUI is not model-driven) |
| 2 | 5.5.1 | single | 1 | Ansible in Git applied directly to routers over SSH is IaC; no controller needed |
| 3 | 5.2.1 | single | 2 | Controller abstraction: one setting on a site, translated into device configuration |
| 4 | 5.2.1 | single | 2 | Platform missing from Catalyst Center compatibility information → device-level for those switches, mixed with controller-level |
| 5 | 5.1.1 | single | 2 | gNMI (Set + Subscribe over gRPC) vs NETCONF, RESTCONF, configured telemetry subscription |
| 6 | 5.2.1 | dragdrop | 3 | Classify four properties as device-level or controller-level (reuse) |
| 7 | 5.5.1 | ordering | 3 | IaC change flow: branch, PR, lab tests, merge, pipeline to production |
| 8 | 5.5.1 | single | 3 | `cisco.ios.ios_vlans` `merged` leaves undeclared VLANs; `overridden` enforces the full declared list |
| 9 | 5.1.1 | multi | 3 | RFC 8040 §1.4: RESTCONF on a candidate-only server auto-commits, NETCONF lock → 409, RESTCONF cannot lock, other candidate edits are committed too |
| 10 | 5.5.1 | single | 3 | Idempotent IaC step: RESTCONF PUT (create or replace) vs POST (409), PATCH (does not create), DELETE+POST |

The mock-exam questions of 5.1.1, 5.2.1 and 5.5.1 (47 files under `questions/automation/`) were read first; none of their decision/answer pairs is reused. I also dropped two planned items (RESTCONF enabling with `ip http secure-server`, NETCONF on SSH port 830) because mock questions of other objectives (3b/3c/6c) already test them.

## Sources fetched (2026-12-08)

- Cisco IOS XE 17.12 Programmability Configuration Guide: NETCONF, RESTCONF and gNMI chapters (port 830, candidate datastore and writable-running, RESTCONF restrictions including notifications and event streams, PUT = create or replace, gNMI Get/Set/Subscribe, JSON_IETF, PROTO for Subscribe only).
- RFC 8040 (§1.4 NETCONF/RESTCONF interactions, §4.4.1 POST 409, §4.5 PUT 201/204, §4.6 PATCH must not create, §2.2 HTTPS).
- Catalyst Center 2.3.7 user guide, "Get Started" chapter (central design/provision/policy, Compatibility Information for supported devices and releases).
- docs.ansible.com: `cisco.ios.ios_vlans` module page, "How Network Automation is Different".
- developer.hashicorp.com: "What is Infrastructure as Code with Terraform?" (WebFetch; direct download is blocked by a bot check).

## Doubts and unverified points

- Q3 describes "a network controller" that applies DNS/NTP servers set on a site to the switches of that site, including switches added later. This is the chapter's intent/site abstraction; I did not verify the exact Catalyst Center site-inheritance behaviour, so the stem does not name Catalyst Center.
- Q4 assumes an IOS XE platform absent from the Catalyst Center compatibility information. No real platform is named.
- Q8 relies on the `ios_vlans` documentation examples: `merged` keeps VLANs that are not listed, `overridden` removes them and keeps the default VLANs. The page's `replaced` example looks inconsistent (VLAN 30 disappears from the after-state although it is not listed), so `replaced` is not used as an option.
- Q9 and Q10 cite RFC 8040 behaviour and say "as RFC 8040 specifies" instead of claiming exact IOS XE behaviour. The Cisco guide does not say how IOS XE RESTCONF behaves when the candidate datastore is enabled.
- References use the 17.12 (Dublin) programmability guide, the release the other ccna-auto questions use. A newer guide may exist; the facts used here are long-standing.

## Chapter / mock remarks

- Chapter `51-model-driven-iac.en.md`, gNMI row: "Protobuf or JSON". On IOS XE, PROTO encoding supports only Subscribe, not Get or Set (Cisco gNMI chapter). This is a detail the chapter could state, not an error.
- Chapter, RESTCONF: the Cisco guide lists "Notifications and event streams" among IOS XE RESTCONF restrictions. The chapter does not mention it, and Q5 uses it in an explanation.
- No mock-exam question found to be wrong or out of date while reading.
