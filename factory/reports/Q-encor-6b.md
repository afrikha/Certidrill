# Q-encor-6b — ENCOR questions, domain automation (6.3.1, 6.4.1)

Date: 2026-12-08. 48 draft questions, English only, prefix `encor-6b-`, in `content/encor/questions/automation/`.

## Counts

- 6.3.1 (YANG principles and benefits): 24; 6.4.1 (Catalyst Center and SD-WAN Manager APIs): 24.
- Types: 35 single, 8 multi (all "Choose two."), 3 dragdrop, 2 ordering.
- Difficulty: 12 easy, 24 medium, 12 hard. Single answers spread a 8 / b 10 / c 9 / d 8.
- 16 questions with exhibits (YANG tree diagrams copied from the RFC 8343/8344 layouts, YANG module snippets, a Command Runner body and a JWT login response following the DevNet layouts, Python code, one technician's note). No device `show` output.
- Checks: `CERT=encor npx tsx factory/validate.ts --prefix encor-6b-` and `npm run -s content:validate -- --cert encor --prefix encor-6b-`: 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-08)

- RFC 7950 (YANG 1.1), RFC 8340 (tree diagrams), RFC 7951 (JSON encoding), RFC 8199 (module classification), RFC 8343 (ietf-interfaces), RFC 8344 (ietf-ip), RFC 6244 and RFC 6991 (background: statement table, counter64 = uint64).
- IOS XE Programmability Configuration Guide 17.17 and 17.12, NETCONF chapter (CLI vs SNMP vs data models, YANG 1.1 from 17.10.1, ietf-yang-library instead of the NETCONF hello, `show running-config | format netconf-xml` from 17.7.1); 17.12 RESTCONF and gNMI chapters (checked, not cited).
- Catalyst Center: Platform User Guide 2.3.7 "About Catalyst Center Platform"; DevNet 3.1.6 Introduction, Getting Started (resource list, path prefixes), API Quick Start (task-based responses for PUT/POST/DELETE, Developer Toolkit and REST API bundle), Command Runner guide, Authentication API; dnacentersdk Quickstart; tech note 222190 (checked, not cited).
- SD-WAN Manager: DevNet 26.2 Introduction, Getting Started (categories, `/dataservice`), Authentication (sessions, XSRF, JWT from 20.18.1, refresh, no JWT logout, 24 h / 30 min / 100 sessions LRU); Getting Started Guide "API Cross-Site Request Forgery Prevention"; "The Cisco Catalyst SD-WAN Solution" (OMP, used in one explanation).

## Overlap avoided

Read the sibling and related banks first: 5c already covers the Catalyst Center token request, `X-Auth-Token`, token expiry, Catalyst Center roles, the SD-WAN XSRF token, POST headers and the 30-minute idle timeout; 6a covers JSON encodings of YANG nodes (container/list/leaf-list/empty), uint64 as string and the module-qualified top-level member. This batch tests other decisions: augmented member qualification, tree-diagram reading, presence, choice/case, if-feature, deviation, grouping vs typedef, config inheritance, mandatory leafs, module classification, ietf-yang-library; for APIs, interface directions, resources, path prefixes, task-based design, Command Runner limits, Developer Toolkit/REST API bundle, SDK credentials, SD-WAN categories, session limit, login failure detection, JWT login/refresh/duration.

## Doubts

- `encor-6b-sdwan-login-check`: Cisco documents a failed `j_security_check` login only by its body (HTML login page); the status code of a failure is not documented. The stem says a reviewer finds the status check unreliable and the answer follows the documented body check, without stating which code a failure returns.
- `encor-6b-sdwan-session-limit`: the scenario relies on the documented 100-session maximum with least-recently-used invalidation and a 30-minute idle timeout; the timing (about eight minutes at 12 logins per minute) is my arithmetic, not a Cisco figure.
- Catalyst Center path prefixes: the DevNet 3.1.6 Getting Started table describes `/dna/intent/api/` oddly ("Intent API for event management and subscriptions") while the same page uses it for `network-device`; `encor-6b-cc-path-prefixes` only asserts the `/dna/system/api/` and `/dna/data/api/` rows and the documented `network-device` path.
- Intent API domain names (Know Your Network, Site Management, Operational Tasks...) used in chapter 63 were not found on the current 3.1.6 pages, which list resources instead (Command Runner, SWIM, PnP, Path Trace...); questions use the current resource names.
- Catalyst Center event subscriptions exist for REST webhook, email and syslog (operation names in the 3.1.6 API reference), but SNMP destinations also appear in the docs; no question on delivery channels was written.
- `encor-6b-cc-sdk-credentials` cites the dnacentersdk Quickstart, whose title carries a development version string ("2.11.1.dev8+g4013a2df"), as other banks already do.
