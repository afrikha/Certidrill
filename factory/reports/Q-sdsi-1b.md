# Q-sdsi-1b — report (2026-12-22)

54 questions in `content/sdsi/questions/infrastructure/`, prefix `sdsi-1b-`: 1.2.1 14, 1.2.2 14, 1.2.3 13, 1.2.4 13. Types: 39 single, 9 multi, 4 dragdrop, 2 ordering. Difficulty: 14 easy, 27 medium, 13 hard. 18 exhibits. `CERT=sdsi npx tsx factory/validate.ts --prefix sdsi-1b-`: 0 problem. The right answer is the longest option in 9 of 39 `single`; positions a 9, b 8, c 10, d 12.

## Sources

- Downloaded with `curl` and searched for the point, not read in full: SP 800-46 Rev. 2, 800-82 Rev. 3, 800-207, 800-207A, 800-215; RFC 8520; ISA 62443 page; AWS (peering, transit gateway, PrivateLink, Network Firewall domain lists, non-AWS workloads, tags, Config); Microsoft (tenant restrictions, unmanaged devices, sharing, provisioning, double key encryption, audit retention, shared responsibility).
- `www.cisco.com`, read with WebFetch, which returns extracts (reread before quoting): Zero Trust Access module, MAB guide, OT remote access brief, iPSK with ISE, industrial security overview, Secure Workload data sheet, Secure Access data sheet, Multicloud Defense white paper. Each page was fetched alone in its message. One web search limited to this site ran beside a shell command.
- `securitydocs.cisco.com`: one guessed address answered 404; not used.

## Doubts, to check first in review

- `sdsi-1b-setpoints-need-a-return-path`: rejects one unidirectional gateway because the stem asks for setpoints and an acknowledgment. Designs with a gateway in each direction exist; none is offered as an option.
- `sdsi-1b-identical-machine-addresses`: that a DMZ gateway can't reach assets behind address translation is the vendor's statement (Cisco brief). The exhibit also gives the missing route and that the line switch can run a gateway.
- `sdsi-1b-client-refuses-inspection`: the pinned certificate is given in the stem; the pages cited cover the API scan of stored data only.
- `sdsi-1b-second-zone-breaks-sessions`: AWS documents appliance mode; the stem doesn't name a provider.
- `sdsi-1b-manual-change-at-night`: the AWS Config page covers detection and remediation; the expiring emergency exception is general design practice, decided by the stem.
- General design practice without a page that says it in these words: filtering between hosted desktops and servers, fallback segment limited to the alarm flows, simulation before enforcement in the order of the `ordering` item on the factory. The deciding facts are in the stems.
- The titles of the NIST references are those of the publications.

## Neighbouring questions

- Compared with the stems of 1a, 1c, 1d and 2b present at the time. Four drafts were replaced because they tested the same decision as `sdsi-1a-ep-posture-service-down`, `sdsi-1d-address-of-a-replaced-pod`, `sdsi-2b-mesh-control-plane-plants` and `sdsi-2b-connected-app-export`.
- Still close, with a different decision: `sdsi-1b-managed-database-gap` and `sdsi-2b-servers-vms-containers`; `sdsi-1b-match-access-approach` (hosted desktop) and `sdsi-1a-ep-supplier-no-local-copy`, `sdsi-2b-auditors-windows-program`; `sdsi-1b-provider-must-not-read` and `sdsi-2b-diagnosis-hosted-database`; `sdsi-1b-static-key-on-servers` and `sdsi-1d-cloud-api-stolen-key`; `sdsi-1b-controls-outside-the-tunnel` and `sdsi-1a-ep-roaming-malicious-domains`.

## Chapter to complete / correct

No wrong sentence found. Points tested that the chapters don't teach:

- Chapter 14, section `access-options`: where the VPN gateway stands, so that decrypted traffic can be inspected, and a separate external network for personal devices in the office. Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-46r2.pdf (3.2 and the recommendations on BYOD).
- Chapter 14, after "A reasonable order, which keeps people working:": the order of the migration steps of SP 800-207, 7.3 (actors, assets, processes and risks, policies, solutions, first deployment, extension). Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf
- Chapter 14, section `saas-control-points`: local passwords that remain beside single sign-on and automatic removal of accounts (https://learn.microsoft.com/en-us/entra/identity/app-provisioning/user-provisioning); encryption with a key that the provider doesn't hold (https://learn.microsoft.com/en-us/purview/double-key-encryption); export of activity records, which providers keep for a limited time (https://learn.microsoft.com/en-us/purview/audit-log-retention-policies); limited browser access for unmanaged devices (https://learn.microsoft.com/en-us/sharepoint/control-access-from-unmanaged-devices).
- Chapter 15, section `admit-devices`: one pre-shared key for each device on the same SSID. Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/216130-configure-catalyst-9800-wlc-ipsk-with-ci.html
- Chapter 15: intrusion prevention in line with a device that can't be patched. Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf (5.2.5.2).
- Chapter 16: temporary cloud credentials for servers of the data center, instead of static keys. Source: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_common-scenarios_non-aws.html
