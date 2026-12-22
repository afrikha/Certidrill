# Report Q-sdsi-1c

43 questions in `content/sdsi/questions/infrastructure/`, prefix `sdsi-1c-`: 1.3.1 (16), 1.3.2 (16), 1.3.3 (11). Types: 32 single, 7 multi, 3 dragdrop, 1 ordering. Difficulty: 11 easy, 22 medium, 10 hard. 17 questions have an exhibit. The correct answer is the longest option (ties included) in 7 of the 32 `single` questions.
Check: `CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-1c-` → `0 problem(s)`.

## Sources read on 2026-12-22

- With `curl`, searched for the points used, not read in full: SP 800-77 Rev. 1, SP 800-215; RFC 2784, 2890, 3715, 4111, 4364, 7296; AWS (Site-to-Site VPN quotas, tunnel options, redundancy, acceleration, private IP VPN; Transit Gateway; Connect attachments; PrivateLink; peering; MACsec); Microsoft Learn (highly available gateways, VPN over ExpressRoute, point-to-site).
- With WebFetch, which returns extracts: DMVPN guide 17.x and DMVPN data sheet; Catalyst SD-WAN design guide, certificate deployment guide, security overview, application-aware routing, Secure Access integration, segmentation (not cited); ASA overlapping networks; site-to-site VPN of the management center 7.1. Three long pages were read only in part (DMVPN guide and certificate guide: first 100,000 characters; design guide: first 200,000).
- Each `www.cisco.com` page was fetched alone in its message. No access was refused. `learn.microsoft.com` carries a pointer to `llms.txt`: ignored.

## Doubts

1. **`pat-pairs-hub-load`**: the DMVPN guide says that a session can't be established between two spokes behind different PAT devices, and a note elsewhere says that spokes must be behind NAT, not PAT. The case of a single spoke behind PAT is therefore given in the stem as a test result.
2. **`three-groups-one-service`**: one DMVPN per VRF rests on the guide's support of VRFs on the tunnel interface. The guide also describes segmentation inside one DMVPN with MPLS; this option isn't offered.
3. **`all-through-hub`**: the hub-and-spoke model comes from the data sheet, an old document.
4. **`fail-closed-clear-path`**: the leak risk is in SP 800-77; dropping the prefixes outside the tunnel is design advice that follows from the policy in the stem. Same for the last step of `private-ip-vpn-over-circuit`, whose order also depends on "production must not be interrupted".
5. **`controllers-one-region`**: the forwarding time and the activation time of the standby manager are in the exhibit, not asked from memory.
6. **`router-lost-in-transit`**: the page describes the Invalid state, not the case of a lost router. The effect of the states is in the exhibit.
7. **`control-on-premises`**: the page says that such customers "may choose" on-premises components; the stem imposes the rule.
8. **Limits of AWS tunnels** and MACsec capacities: given in the stem or the exhibit.

Priority for the review: `pat-pairs-hub-load`, `three-groups-one-service`, `private-ip-vpn-over-circuit`.

## Overlaps checked

The stems of `sdsi-1a-`, `sdsi-1b-` and `sdsi-2b-` present at the end of the task that mention a tunnel, a VPN or a transit hub were compared (the others weren't). Two near neighbours:

- one pair of `sdsi-1b-match-network-connection` (private endpoint for one API and overlapping addresses) tests the same decision as `sdsi-1c-scoring-service-customers`;
- `sdsi-1c-match-cloud-connections` has the same form as this question, with other needs and options.

`sdsi-1d-` had no file yet.

## Chapter to complete / correct

No error found. Points tested and absent from the chapters, which could be added:

- Chapter 17, section `ipsec-choice`, after "For many sites, use certificates.": perfect forward secrecy, IKEv2 instead of IKEv1 aggressive mode, rejected algorithms and groups, AH and NAT, padding, tunnel mode that hides the real addresses (https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-77r1.pdf); translation of both sides when networks overlap (https://www.cisco.com/c/en/us/support/docs/security/asa-5500-x-series-firewalls/211275-Configuration-Example-of-ASA-VPN-with-Ov.html).
- Chapter 17, section `separation-not-encryption`, after "cryptography must be added between the customer's own routers.": encryption between provider routers leaves clear text inside them (https://www.rfc-editor.org/rfc/rfc4111.html, 5.1.4); the GRE key isn't a security function (https://www.rfc-editor.org/rfc/rfc2890.html).
- Chapter 17, section `many-sites`: DMVPN hub-and-spoke model when a central inspection is required (https://www.cisco.com/c/en/us/products/collateral/security/dynamic-multipoint-vpn-dmvpn/data_sheet_c78-468520.html); one DMVPN per VRF; states Valid, Staging and Invalid of an SD-WAN router (https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-controller-cert-deploy-guide.html).
- Chapter 18, section `internet-or-private`, after "MACsec protects only the link between your equipment and the provider's location.": modes must_encrypt and should_encrypt, the default (https://docs.aws.amazon.com/directconnect/latest/UserGuide/MACsec.html); acceleration is chosen when the connection is created (https://docs.aws.amazon.com/vpn/latest/s2svpn/accelerated-vpn.html).
