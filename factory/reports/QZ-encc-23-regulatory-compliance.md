# QZ-encc-23-regulatory-compliance

Quiz of chapter `23-regulatory-compliance` (objective 2.3.1), 10 questions, 2026-12-22. `check-quiz.ts`: 0 problem, 0 warning.

## Content

| Position | Type | Decision tested |
|---|---|---|
| 01 | single | Which standard leads to a certificate |
| 02 | single | Default encryption of an ExpressRoute provider circuit |
| 03 | single | IPsec in addition to MACsec, up to the virtual network |
| 04 | single | SC-7(5) applied to the security group of a virtual router |
| 05 | single | What the provider's ISO certificate gives a customer |
| 06 | multi (2) | Private and encrypted designs on two clouds |
| 07 | dragdrop | Audit finding to SP 800-53 control |
| 08 | multi (2) | FedRAMP High: backup region and service out of scope |
| 09 | single | Direction of the traffic that avoids the tunnel |
| 10 | single | Four rules at once, also after a failure |

The correct answer is the only longest option in 2 of 7 single questions.

## Sources (fetched on 2026-12-22)

NIST SP 800-53 Rev. 5 and SP 800-77 Rev. 1 (PDF), CMVP. AWS compliance pages (FedRAMP, ISO 27001, shared responsibility), private IP VPN. Microsoft Learn: ExpressRoute encryption, VPN over ExpressRoute private peering, FedRAMP. Google Cloud: MACsec, HA VPN over Cloud Interconnect.

## Doubts

- 01: `www.iso.org` refuses access (C-encc-3). ISO/IEC 27001 and 27002 are described from the AWS page and the chapter.
- 08: the regions and levels are in the exhibit, without a provider's name, because the scope lists and the FedRAMP words change.
- 09: the preferences and the static route are example values. The Microsoft page asks for a preference of the VPN routes on premises, but doesn't name the BGP attribute; the choice of local preference is general BGP behavior.
- 04: the need for UDP 500 and 4500 comes from SP 800-77 and chapter 31 (NAT traversal). The stem says that the tunnel uses it.
- Close pairs in the bank, with another decision: `encc-2b-azure-regulated-prefix-in-tunnel` (direction from Azure, 09 is the other one), `encc-2b-fedramp-service-out-of-scope` (08 adds the backup path), `encc-2b-backup-path-requirements` (10 permits the internet).

## Chapter to complete / correct

- **Chapter 23 (`23-regulatory-compliance`)**, "make the on-premises side prefer the VPN path too": could add that the address of the VPN gateway must still be reached through the circuit, outside the tunnel. Source for the preference: https://learn.microsoft.com/en-us/azure/vpn-gateway/site-to-site-vpn-private-peering
- **Chapter 23**, table of encryption, Google Cloud: could add that IPsec encryption must be selected when the VLAN attachment is created and can't be added later. Source: https://docs.cloud.google.com/network-connectivity/docs/interconnect/concepts/ha-vpn-interconnect
- **Chapter 23**, "the agency that uses it still authorizes its own system": confirmed on https://aws.amazon.com/compliance/fedramp/
- The points already listed in `Q-encc-2b.md` for chapter 23 remain valid.

## Access

No refusal. Microsoft Learn pages contain a pointer to an index for AI tools (`llms.txt`), ignored. No page of www.cisco.com was needed.
