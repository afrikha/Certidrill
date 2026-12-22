# QZ-encc-33-tunnels-to-azure

10 questions (5 single, 3 multi, 1 dragdrop, 1 ordering), objective 3.1.2. The correct answer is never the longest option in the `single` questions. No configuration was run on a router or in Azure.

| Position | Decision tested |
| --- | --- |
| 01 | Object that describes the on-premises router |
| 02 | Parameters that must match, and those that needn't |
| 03 | Empty address space with BGP only |
| 04 | One custom policy for each connection |
| 05 | Azure uses both tunnels in active-active mode |
| 06 | Number of local network gateways, connections and tunnels |
| 07 | Valid BGP peer address for a second router |
| 08 | Replacement of a policy-based gateway |
| 09 | Integrity and PFS compared with the policy |
| 10 | Move to APIPA addresses for BGP |

## Sources

Microsoft Learn: "Configure BGP for Azure VPN Gateway", "Azure VPN Gateway FAQ", "Design highly available gateway connectivity", "Configure custom IPsec/IKE connection policies", "Cryptographic requirements for VPN gateways".

## Doubts

- 08: Microsoft documents the order "delete the connections, delete the gateway, create the new gateway, complete the VPN setup". The router comes last because the stem says so.
- 09: the question asks for the differences with the policy, not for the moment when a PFS mismatch appears, which stays a doubt in the reports of the bank.
- 10: the page says that the on-premises device must open the BGP session with APIPA addresses. The explanation of the passive neighbor rests on this sentence.
- Not tested: exact MSS for Azure, the row on traffic selectors below, GRE on Azure VPN Gateway ("not documented", not "refused").

## Chapter to complete / correct

- `33-tunnels-to-azure`, row "Router with a VTI | Enabled | Mismatch: the VTI offers any to any": not certain, because the gateway accepts the selectors that the remote device proposes. Already noted in `factory/reports/Q-encc-3a.md`. Source: https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq
- Missing: a policy-based gateway can't become route-based. The connections and the gateway are deleted, the gateway is created again and its public address changes. Tested in 08. Same source.
- Section on BGP, to complete: the chapter says that the BGP peer address can't be the public address or an address of the virtual network. It doesn't say that, with several on-premises devices, each local network gateway needs its own peer address (tested in 07), nor that the address space can stay empty with BGP only (tested in 03). Same source.
- Missing: with gateway transit, a prefix that is identical to one of the virtual network or of a peered network can't be advertised to Azure. Not tested. Same source.

## Access

- The Microsoft Learn pages were read with curl. No site refused access.
- The Microsoft Learn pages contain a pointer to `llms.txt` ("Documentation index"). It was ignored.
