# FIX-ensld-bank-automation — correction pass, `content/ensld/questions/automation/`

Scope: 68 questions (ensld-5a 35, ensld-5b 33), all read once. Every calculation was redone: record rates, link loads, template counts, subnets, delays, queue times. No arithmetic error found. No answer letter changed. Ids, objectives, types, difficulty and `status: draft` unchanged. Check: `npm run -s content:validate -- --cert ensld` gives 684 files, 0 problem(s), 0 warning(s).

Sources read 2026-12-22. www.cisco.com pages through WebFetch, one per message, no refusal: these are extracts of a small model, and long pages were read in part. RFC 6241, 7950, 8040, 8341, 8641, the gNMI specification and NIST SP 800-145 and 800-144: relevant passages read in the full text.

## Changed files: content

- `ensld-5b-sm-steady-and-variable.yaml`: near-duplicate of `ensld-5b-sm-hybrid-peaks` (data kept on the site, short peaks in a public cloud). Rewritten: the decision is now the cost break-even between owned servers and servers charged by use. Prices are invented and given in the exhibit. Source: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf
- `ensld-5a-nr-rule-out-restconf.yaml`: option e could be read as several edits in one request, which YANG Patch allows (unsettled on IOS XE). It now says that the edits wait on the router until one commit; explanation adapted. Source: https://www.rfc-editor.org/rfc/rfc8040.html (1.4)
- `ensld-5a-nr-order-network-change.yaml`: the explanation took a side on network-wide transactions, on which the Cisco white paper and RFC 6241 differ. It now names only what NETCONF supplies on each router and what the orchestrator does. The answer never depended on it. Source: https://www.rfc-editor.org/rfc/rfc6241.html (appendix E.2)
- `ensld-5a-nr-securing-access.yaml`: option a now names access lists on the two services, as documented (it said filters on the management VRF); references replaced by the two pages that support the answer. Sources: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/grpc-network-operations-interface.html and https://www.rfc-editor.org/rfc/rfc8341.html
- `ensld-5a-oc-stale-state.yaml` (option c) and `ensld-5a-pe-proof-of-life.yaml` (option d): the wrong option sent the same subscriptions to a second collector. The second collector now has its own subscriptions, so nothing depends on the number of receivers per subscription, on which the Cisco sources disagree. Sources: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/model-driven-telemetry.html and https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/model-driven-telemetry-wp.html
- `ensld-5a-oc-collector-returns.yaml`: the exhibit now says that one state is one record, which the calculation needs. Source: https://www.rfc-editor.org/rfc/rfc8641.html
- `ensld-5b-rpc-sample-suppressed.yaml`: limit raised from 10 to 15 seconds. With a sample every 10 seconds, a change can arrive just after 10 seconds. Source: https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-specification.md (3.5.1.5.2)
- `ensld-5b-cc-temporary-site.yaml`: case study replaced by the page that says that Direct Connect doesn't encrypt by default, a fact used in the explanations. Source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/encryption-in-transit.html
- `ensld-5b-sm-iaas-address-plan.yaml`: the ExpressRoute page cited says nothing about overlapping addresses; replaced by the Cisco page that refuses them. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cloud-onramp-multi-cloud-azure.html

## Changed files: reference titles only

"- Cisco" added to the title of the gNMI chapter (https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/gnmi.html):

- `ensld-5b-rpc-capabilities-first.yaml`
- `ensld-5b-rpc-dd-interfaces.yaml`
- `ensld-5b-rpc-multi-certificates.yaml`
- `ensld-5b-rpc-multi-grpc-without-gnmi.yaml`
- `ensld-5b-rpc-one-interface.yaml`
- `ensld-5b-rpc-set-one-transaction.yaml`

"Design Zone for Branch/WAN - " and " - Cisco" added to the title of the cloud-first case study (https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/Cisco-Cloud-First-Case-Study-4Dachs-Consulting.html):

- `ensld-5b-cc-regional-hub.yaml`
- `ensld-5b-cc-several-clouds.yaml`

## Doubts of the Q reports settled, question unchanged

- 5a `nr-foreign-confirmation`, `nr-shared-candidate`: RFC 8040, 1.4 says it in the text (immediate commit, edits of other sources included, any new commit confirms a commit in progress; a persistent commit gives a 409, excluded by the stem). The IOS XE guide confirms that the candidate is shared by the sessions. https://www.rfc-editor.org/rfc/rfc8040.html
- 5a `nr-candidate-migration`: running isn't writable through NETCONF once the candidate is enabled, and sessions end. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/netconf_protocol.html
- 5a `nr-unattended-site`: confirmed commit supported with the candidate, 600 seconds by default. Same page.
- 5a `ym-deviation-neighbor-limit`: `deviate add` is right for a property that the node doesn't have, and the example of 16 BGP peers is in the RFC. https://www.rfc-editor.org/rfc/rfc7950.html (5.6.3, 7.20.3)
- 5a `oc-flapping-port`: the IOS XE guide requires a dampening period of 0, as the stem says. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/model-driven-telemetry.html
- 5b `rpc-http1-proxy`: gNMI over HTTP/2 confirmed by the white paper; the failure is a fact of the exhibit. https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/model-driven-telemetry-wp.html
- 5b `rpc-large-table-once`, `rpc-sample-suppressed`, `rpc-replace-full-list`, `rpc-capabilities-first`: each statement found in the gNMI specification (3.2, 3.3.3, 3.4, 3.4.4, 3.5.1.5).
- 5b `rpc-dd-interfaces`, `rpc-one-interface`: no telemetry with RESTCONF, configured subscriptions resume after a reload (telemetry white paper, same URL as above).
- 5b `cc-policed-hosted`, `cc-prefix-limit`, `cc-order-direct-connect`, `cc-public-service`, `cc-multi-design-review`: confirmed on the pages cited. AWS can raise the limit of 100 prefixes to 1,000; the stem says that the provider doesn't raise its limit. https://docs.aws.amazon.com/directconnect/latest/UserGuide/limits.html
- 5b `cc-onramp-saas`: loss and latency are measured on each direct and gateway exit. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/cor-saas.html
- 5b `sm-multi-always-yours`: accountability of the organization confirmed. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-144.pdf

Facts on which sources disagree: no question depends on the number of receivers per subscription, YANG Patch, the gNMI encodings of IOS XE, network-wide transactions, authorization per subscription, or a commercial figure of a cloud provider. No retired or renamed product is an answer.

## Near-duplicates

The two batches share no objective. Pair rewritten: `sm-steady-and-variable` / `sm-hybrid-peaks`. Left as is: `oc-dd-policy` (t4) repeats the decision of `oc-stale-state` in a matching question; `ym-common-plus-exception` and `ym-template-count` both combine OpenConfig and native, but one decides by owner of each item and the other by a count. No opposite answers.

## Chapter to complete / correct

No wrong sentence found. Additions, besides those of QZ-ensld-51, 52 and 53:

- `51-yang-netconf-restconf`, "Use centralized AAA, one account per application, a management VRF, and filters that accept only the automation servers.": add that on IOS XE these filters are service-level ACLs, and that without them every NETCONF and RESTCONF connection request is permitted. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/grpc-network-operations-interface.html
- `51-yang-netconf-restconf`, "Neither protocol gives a network-wide transaction.": right by RFC 6241, E.2, but Cisco's white paper says that NETCONF sessions "permit the notion of networkwide transactions". Add one sentence so that the reader isn't surprised. https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/catalyst-programmability-automation-wp.html
- `52-telemetry-grpc-gnmi`, table row "| `Set` | Deletes, replaces, updates |": add that `update` changes only the listed elements, `replace` removes the omitted ones, and the order is delete, replace, update. https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-specification.md (3.4)
- `52-telemetry-grpc-gnmi`, "A stream is sampled (periodic) or on-change": add the suppression of redundant samples with a heartbeat interval. Same source (3.5.1.5.2).
- `53-cloud-connectivity-service-models`, table row "| Cost profile | Investment, capacity bought for the peak | Pay per use, outbound traffic |": add the break-even by rate of use (question `sm-steady-and-variable`). The principle of measured service is in https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf; the calculation is general reasoning.

## Not confirmed / left as is

- `rpc-large-table-once` and `rpc-sample-suppressed`: `ONCE`, `suppress_redundant` and the heartbeat aren't in the IOS XE extracts read. The stems name no platform and say that the devices follow the specification.
- `nr-foreign-confirmation`: behavior of IOS XE not found. The stem says that the router follows the two RFCs.
- `nr-securing-access`: the RESTCONF page of IOS XE doesn't mention NACM. That access rules cover RESTCONF comes from RFC 8341.
- `sm-split-application`: arithmetic from the exhibit; no page describes this case, and the references support only the subject.
- `cc-regional-hub`: all delays are invented; the references support only the principle of an interconnect near the users.
- The page of the service-level ACLs has a URL that ends in `grpc-network-operations-interface.html`. This is Cisco's own link; the title of the page is right.
- The white paper on programmability, the telemetry chapter, the telemetry white paper and the `openconfig-interfaces` page were read in part.
