# FIX-encc-bank-architecture — correction pass, ENCC question bank, domain `architecture`

Date: 2026-12-22. Scope: `content/encc/questions/architecture/**` (102 files, `encc-1a` and `encc-1b`). Every file was read; 12 were changed: 4 rewritten, 5 corrected in the stem, an option or an explanation, 3 in a reference only. No file created or deleted. Ids, objectives, types and difficulty kept, all `draft`.

Checks: `factory/validate.ts`: 54 and 48 files, 0 problem(s). `content:validate`: 0 problem and 0 warning on these files. The run also shows one warning on `sdwan/encc-4a-gcp-gateway-name` and the missing quiz of chapter 56, both outside this scope. In the `single` questions, the right answer is the longest option in 11 of 74.

How the pages were read: the non-Cisco reference pages with curl (all HTTP 200, all titles compared, deciding facts searched in the text). www.cisco.com with one WebFetch alone per message; it returns short quotes and summaries, not the page.

Short name: OR = https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/cloud-onramp/cloud-onramp-configuration-guide/

## Changed files

- `encc-1a-gcp-scale-gateway`: **error corrected, rewritten.** The answer added instances to an existing gateway, but the guide says "You can't edit settings for cloud gateways that are already created" and describes no scale-out of an existing gateway. A new-gateway version would have repeated `encc-4a-gcp-scale-out`, so the question now tests the placement of the two instances in different zones. Source: OR `cloud-onramp-multi-cloud-google-cloud.html`
- `encc-1a-aws-tag-second-region`: rewritten. "Add a second cloud gateway" was a deduction. The question now asks for the cause, which is the documented rule (connectivity limited to the Region, no crossing of transit gateway peering). Source: OR `cloud-onramp-multi-cloud-aws.html`
- `encc-1b-csp-m365-ips-decrypt`: rewritten. It no longer rests on the note of October 2024 or on the Microsoft 365 compatibility option. It uses a payroll application and the scope of the two kinds of do-not-decrypt list, from a tech note of 2026-11-04. The id keeps "m365". Source: https://www.cisco.com/c/en/us/support/docs/security/secure-access/226535-configure-sse-do-not-decrypt-for-ips.html
- `encc-1b-cen-dual-gateway-nat`: rewritten. Same decision and same symptom as `encc-1b-ded-er-nat-pool` (one NAT pool announced on two exits). It now tests the size of the NAT pool after a failover: 13,000 x 15 = 195,000 sessions, four addresses of 60,000. The limit of the firewall is in the exhibit. Source for the principle (watch the NAT pool for exhaustion): https://learn.microsoft.com/en-us/azure/expressroute/expressroute-nat
- `encc-1a-azure-several-service-vpns`: the white paper says that a single VPN can be connected to the hub, whereas the guide lets several VPNs be mapped to the tags. The stem now gives the rule of the white paper and names it. Same answer. Sources: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/whitepapers/cisco-catalyst-sdwan-cor-multicloud.html and OR `cloud-onramp-multi-cloud-azure.html`
- `encc-1b-sdci-encrypt-to-region`: by default, the branch traffic to a cloud gateway uses the internet, and control and data policies must prefer the interconnect. The right option and the explanation now say so. Two wrong options were lengthened for balance. Source: OR `sdwan-cloud-interconnect-equinix.html`
- `encc-1a-aws-existing-default-route`: settled. The guide confirms that no default route is added when one exists, and asks for a main route table without one before the mapping. Added to the explanation. Source: OR `cloud-onramp-multi-cloud-aws.html`
- `encc-1a-firewall-ipsec-entries`: port numbers 500 and 4500 replace the keywords `isakmp` and `non500-isakmp`, not found on a page read. A Cisco reference confirms the protocols `esp`, `ahp` and `gre`. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/iosxe/qualified-cli-command-reference-guide/m-acl-commands.html
- `encc-1b-csp-dlp-at-rest`: full page title. The explanation no longer says that Real Time rules inspect web traffic only, because they also cover transfers to external devices. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/data-loss-prevention-intro/manage-data-protection-policies.html
- `encc-1b-csp-tenant-control`: full page title. The need for decryption in the security profile of the rule is confirmed word for word. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/internet-saas-resource-intro/manage-tenant-controls.html
- `encc-1a-one-port-two-clouds`: second reference added, for several virtual cross-connects on one port. Source: https://docs.megaport.com/connections/overview
- `encc-1a-dd-native-vpn-objects`: the second reference now covers the local network gateway and the Cloud Router. Source: https://docs.cloud.google.com/network-connectivity/docs/vpn/tutorials/create-ha-vpn-connections-google-cloud-azure

## Doubts settled without a change

- `encc-1b-sdci-second-pair`: one pair of interconnect gateways for each ExpressRoute circuit and at most four circuits for each VNet, on the Megaport and Equinix pages.
- `encc-1b-sdci-branch-policy`: the VRF and a centralized policy on the interconnect gateways, on both pages.
- `encc-1b-csp-reserved-ip-scope`: IPv4 web traffic of the secure web gateway only; IPv6 not supported.
- `encc-1a-aws-out-of-band-attachment`: the correction of the audit deletes the attachments created outside the workflow.
- `encc-1a-aws-move-to-transit-gateway`: the AWS page asks for the new ASN on the customer device.
- `encc-1b-sdci-gateway-capacity`: the rule that a link counts on both gateways stays in the stem. The aggregate limit is confirmed.
- `encc-1b-dia-endpoint-category`: the web service page gives this very case (Optimize before Allow).

## Close pairs compared

- `cen-dual-gateway-nat` and `ded-er-nat-pool`: rewritten, see above. The new version stays apart from `cen-gateway-failover-size` and quiz 14-08 (bandwidth), because the circuit isn't the limit.
- Kept, different decisions: `aws-large-tunnels-count` and `encc-2a-dx-backup-tunnel-size`; `gcp-havpn-packet-rate` and `encc-2a-vpn-packets-per-second`; `microsoft-peering-nat`, `ded-er-nat-pool` and `encc-2a-er-microsoft-peering-nat`; `csp-primary-hub-only` and `csp-tunnel-count`.
- `encc-2a-er-private-peering-prefixes` and `encc-3a-az-active-active-single-tunnel`, named in Q-encc-1a, no longer exist under these ids.
- Quizzes 11 to 15: 14-10 combines `cen-dns-near-egress` and `cen-proxy-bypass`; 14-07 repeats the ideas of `dia-tracker` and `dia-slow-after-cutover` in a matching format; 13-10 uses the rule of `sdci-second-pair` in a count; 15-03 and 15-08 are near `csp-shared-range`; 15-09 is near `ded-webex-private-prefix`. Facts and results agree, and the decisions or formats differ.
- For the `sdwan` domain: `encc-4a-aws-summarize-routes` (the command) and `encc-1a-aws-route-limit-aggregate` (the design) have nearly the same facts. Not changed here.

## Not confirmed / left as is

- Not reread in this pass, because no doubt named them: the Cisco pages on network tunnel groups, routing options, the data sheet, NAT DIA and its trackers.
- `encc-1b-cen-gateway-failover-size`, `cen-outage-impact` and `cen-ord-session` rest on arithmetic and general network behavior applied to the exhibit. Their references cover the design principle only.

## Priority for the human review

- `encc-1a-azure-several-service-vpns`: the white paper and the configuration guide don't describe the same limit on service VPNs. The stem gives the rule of the white paper.
- `encc-1a-gcp-scale-gateway`: the placement in different zones is documented; that the branches keep their path after the loss of a zone follows from the capacity given in the stem.

## Chapter to complete / correct

- Chapter 13, bullet "**Gateway to a cloud gateway.** Cisco calls this an **encrypted multicloud interconnect**.": add that the branches reach the cloud gateway over the internet by default, and that control and data policies must prefer the interconnect. Source: OR `sdwan-cloud-interconnect-equinix.html`
- Chapter 15, sentence "Cisco's note on Microsoft 365 in Secure Access (October 2024) explains that …, unless its domains are added to the do-not-decrypt list.": say "the **system-provided** do-not-decrypt list", and add that a list used in a security profile bypasses the decryption of the web gateway only. Source: tech note 226535 above.
- Chapter 41, sentence "Google Cloud: two to eight routers, three reserved VPCs, …": add that the settings of an existing gateway can't be edited, so the number of routers is chosen at creation, and that the routers are spread over at least two zones. Source: OR `cloud-onramp-multi-cloud-google-cloud.html`
- Chapter 11, sentence "SD-WAN Manager deploys a **cloud gateway** in a region": add that, on AWS, a service VPN reaches the VPCs of a tag only in the Region of the gateway, not across the peering of transit gateways. Source: OR `cloud-onramp-multi-cloud-aws.html`
