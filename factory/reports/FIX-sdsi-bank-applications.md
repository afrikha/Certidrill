# FIX-sdsi-bank-applications: correction pass, SDSI bank, domain `applications`

All 171 questions (2a 50, 2b 42, 2c 39, 2d 40) were read, and the figures that decide an answer were recomputed. 37 files changed: 15 for their content (4 of them rewritten under the same id), 22 for a reference title only. Checks: `factory/validate.ts` gives 0 problem for the four prefixes; `content:validate -- --cert sdsi` reports nothing on these files (only quizzes that weren't written yet). The right option is the longest, ties included, in 25 of 125 `single` questions.

## Rewritten (same id, objective, type and difficulty)

- `sdsi-2a-booking-form-requests`: asked the same decision as `sdsi-1d-injection-in-stock-application` (add a web application firewall). It now asks to withdraw a form that nobody uses. https://cheatsheetseries.owasp.org/cheatsheets/Attack_Surface_Analysis_Cheat_Sheet.html
- `sdsi-2a-database-outbound`: asked the same decision as `sdsi-1d-outbound-any`, and nearly that of `sdsi-1b-servers-that-call-out` (outbound default deny). The default deny is now in the stem; the question is which exception the zone needs, from the initiator of each flow. https://csrc.nist.gov/pubs/sp/800/41/r1/final
- `sdsi-2a-from-records-to-enforcement`: had the same steps as `sdsi-2b-segment-running-application` (record, confirm, write, report only, enforce). It now orders the controls that an inbound request crosses. The id no longer describes the content. https://csrc.nist.gov/pubs/sp/800/41/r1/final and https://attack.mitre.org/techniques/T1498/
- `sdsi-2b-ledger-on-virtual-machine`: had the same decision as `sdsi-2c-old-firewall-one-source` (gateway with one fixed address). The restriction is now applied by the mesh on the side of the caller. SP 800-204A, SM-DR8: https://csrc.nist.gov/pubs/sp/800/204/a/final

## Corrected

- `sdsi-2a-payroll-client-refuses` (priority): the pinned certificate is now a fact of the exhibit, not a deduction. https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/ssl-rules/760/deploy-ssl-rules-with-examples_76/decryption_rule_best_practices.html
- `sdsi-2a-udp-443-grows` (priority): the stem says that this firewall can't decrypt QUIC, and the explanation limits the answer to this case. https://docs.aws.amazon.com/network-firewall/latest/developerguide/tls-inspection-considerations.html and https://www.rfc-editor.org/rfc/rfc9308.txt
- `sdsi-2a-large-bodies-not-inspected`: the stem says that the limit can't be raised, which separates it from `sdsi-1d-body-larger-than-inspected`. https://docs.aws.amazon.com/waf/latest/developerguide/waf-oversize-request-components.html
- `sdsi-2b-laptop-in-hotel` (priority): the open management connection is now documented; the product page is replaced by a page that says that isolation doesn't affect the link between the connector and the Cisco cloud. https://www.cisco.com/c/en/us/support/docs/security/secure-endpoint/218064-troubleshoot-secure-endpoint-stuck-in-is.html
- `sdsi-2c-review-three-gaps` (priority): the stem also protects the data of the teams; the explanation adds that the Baseline level forbids hostPath volumes. https://kubernetes.io/docs/concepts/security/pod-security-standards/
- `sdsi-2c-stolen-node-credential` (priority): steps 2 and 4 follow the multi-tenancy page (credentials of the kubelet or of other pods of the node, workloads on other nodes). The node agent alone reads only the pods of its own node since Kubernetes 1.34. https://kubernetes.io/docs/concepts/security/multi-tenancy/ and https://kubernetes.io/docs/reference/access-authn-authz/node/
- `sdsi-2c-burst-against-database` (priority): the right option is a limit on the copies that the queue starts (maximum concurrency of the event source), because a reserved concurrency that is too low can throttle messages. That reference was removed. https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html
- `sdsi-2d-invoice-bank-details` (priority): the details are held for each supplier, so an instruction can't send the money to another known account. LLM06, "Complete mediation": https://genai.owasp.org/llmrisk/llm062025-excessive-agency/
- `sdsi-2d-guardrail-hospital-placement` (priority): the stem says that a proxy has the same programming interface as the model (R3). The data sheet confirms inspection of prompts and responses, and enforcement in the customer's infrastructure. https://www.cisco.com/c/en/us/products/collateral/security/ai-defense/ai-defense-ds.html
- `sdsi-2d-mosca-shorten-migration` (priority): the gateways use a hybrid key exchange, so the 3 years count (9 + 3 = 12, below 14). https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf
- `sdsi-2d-ike-larger-messages` (priority): the explanation names IKEv2 fragmentation, with its RFC as a second reference. https://www.rfc-editor.org/rfc/rfc7383.txt

## Reference titles

The titles of all pages outside `www.cisco.com` were compared with the pages. "| CSRC" was missing on the csrc.nist.gov references of 24 files. Two of them are listed above (`ledger-on-virtual-machine`, `laptop-in-hotel`). The 22 others are: `approved-usb-sticks`, `auditors-want-network-rules`, `auditors-windows-program`, `call-center-three`, `connection-rules-only`, `customer-identity-inside`, `direct-call-behind-gateway`, `disk-encryption-scope`, `fixed-program-set`, `last-clear-text-callers`, `mesh-control-plane-plants`, `mtls-is-not-permission`, `one-identity-per-namespace`, `processor-egress`, `proxy-blast-radius`, `requirement-to-tier`, `segment-running-application`, `service-moves-to-cloud`, `test-copy-of-production`, `token-revoked-payouts`, `two-self-signed-roots`, `what-the-mesh-lets-pass` (prefix `sdsi-2b-`). Source: https://csrc.nist.gov/pubs/sp/800/204/a/final and the other addresses of these files.

## Points settled without a change of content

- `sdsi-2a-other-tenant-of-the-waf` (priority): AWS documents this method for its own service (a client certificate toward the origin, so that only authorized distributions can connect): https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-mtls-authentication.html . The path `/AmazonCloudFront/` isn't accepted by `lib/vendors.ts`, so the page isn't cited in the question. `sdsi-1d-requests-that-avoid-the-waf` accepts the address filter alone: the stem of 2a gives the reason for the difference (requests through the account of another customer).
- `sdsi-2b-proxy-blast-radius` (priority) and `sdsi-2b-connection-rules-only`: SP 800-233, sections 6.3 and 6.1, says it directly (compromise limited to one service instance: sidecar; no layer 7 need: shared layer 4 proxy). https://csrc.nist.gov/pubs/sp/800/233/final
- `sdsi-2b-agent-missing-inventory` (priority): the ability to check any software is in the stem; the Duo page describes the principle for security agents only.
- `sdsi-2d-agility-plan-order`: the five activities are in this order in CSWP 39-upd1, section 5. `sdsi-2d-hybrid-mixed-estate`: RFC 8784, section 4.
- Pairs compared and kept: `large-bodies-not-inspected` and `1d-body-larger-than-inspected` (exception and malware scan, against raising the limit); `payroll-client-refuses` and `1b-client-refuses-inspection` (width of the exception, against the control that replaces inspection); `processor-egress` and `old-firewall-one-source` (closing the direct way, against a stable source address); `partner-changing-addresses` and `1b-servers-that-call-out` (policy for selected pods, against an egress firewall); `paste-into-translator` and `use-public-assistant-designs`.

## Not confirmed / left as is

- `sdsi-2a-authority-for-decryption`: separate revocation of a subordinate authority is general certificate practice; the pages cited require only an authority that the clients trust. The need is in the stem.
- `sdsi-2d-gateway-both-ends`: the place of the gateways follows from the path in the exhibit; CSWP 39 only describes the gateway.
- The titles of the `www.cisco.com` pages not named above were not read again. QUIC decryption in Secure Firewall 7.7 comes from the Q-sdsi-2a report.

## Priority for the human review

- `sdsi-2a-from-records-to-enforcement`: new ordering item; the order follows from the four rules of the exhibit, not from a quoted sequence.
- `sdsi-2b-ledger-on-virtual-machine`: the control rests on the fact, given in the stem, that no connection avoids the proxy.
- `sdsi-2a-other-tenant-of-the-waf`: the page that confirms the method can't be cited (path not accepted).
- `sdsi-2d-guardrail-hospital-placement`: what each placement sees is a design reading given in the options; no page compares the four.

## Chapter to complete / correct

Only what the Q- reports don't say:

- **Chapter 24**: access to resources outside the mesh disabled by default, permitted by an explicit policy, and these resources declared in the mesh (SM-DR8). https://csrc.nist.gov/pubs/sp/800/204/a/final
- **Chapter 26**: with a queue, limit the concurrency at the event source; a lower reserved concurrency can throttle messages. https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-scaling.html
- **Chapter 21**: remove functions that nobody uses instead of filtering them. https://cheatsheetseries.owasp.org/cheatsheets/Attack_Surface_Analysis_Cheat_Sheet.html

## Access and rules

- **Rule not respected once:** the WebFetch of the decryption best practices page (`www.cisco.com`) was in the same message as a local shell command. The two other fetches of that site were alone in their message. Never `curl` on that site, no git command.
- No access refused. No instruction addressed to an AI was followed.
