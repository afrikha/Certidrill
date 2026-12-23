# Q-wlsi-6c — QUESTIONS, WLSI (300-120 v1.2), domain `clientsec` (2026-12-23)

50 files in `content/wlsi/questions/clientsec/`, prefix `wlsi-6c-`, English only, all draft. `CERT=wlsi npx tsx factory/validate.ts --prefix wlsi-6c-` → `50 files, 0 problem(s)`.

| | Count |
|---|---|
| Objectives | 6.3.1: 25; 6.4.1: 25 |
| Types | single 37, multi 8, dragdrop 3, ordering 2 |
| Difficulty | easy 11, medium 27, hard 12 |
| With an exhibit | 26 |
| Correct option of a `single` is the longest | 10 of 37 |
| Position of the correct option (`single`) | a 9, b 9, c 10, d 9 |

The stems of `wlsi-1a-`, `1b-`, `2b-`, `6a-` and `6b-` and the related stems of WLCOR, SISE and ENCOR were compared; other decisions were chosen. Nearest pairs, to compare in the correction pass:

- `fallback-with-vlan-on-controller`, `dd-vlan-group-and-fallback` and `wlcor-4f-ise-vlan-fallback-result` (simple fallback)
- `named-list-never-used` (named list, `Method-List`) and `sise-2b-wlc-dacl-authz-method` (default list missing)
- `where-a-dacl-cannot-work` and `wlsi-1b-from-dacl-to-named-acl`, `sise-2b-wlc-dacl-flex-local`
- `fabric-limit-per-flow` and `wlsi-2b-two-policy-maps-six-flows` (same rule, FlexConnect)
- `plans-that-need-central-auth` and `wlsi-1a-needs-that-exclude-local-auth`, `wlsi-2b-vlan-applied-policy-ignored`

## Sources read (2026-12-23)

WebFetch returns extracts and paraphrases, not the full page: check a quote before copying it. `CG/` = 17.18 configuration guide of the 9800, `SD/` = support notes of the 9800.

| Subject | Page |
|---|---|
| Local authentication, no CoA, access points as RADIUS clients, association and switching paired | `SD/213921-…` |
| Missing VLAN or ACL with local switching | FlexConnect Branch Deployment Guide (first 100,000 characters) |
| AAA override, VLAN fallback and groups, broadcasts between VLANs, change of a name-to-number mapping, MAC authentication with 802.1X | `CG/m_wlan_security_9800.html` (two readings) |
| dACL | `SD/221941-…`, `CG/m_dACL.html` |
| VLAN from ISE, "black hole" VLAN, trunk | note 217043 |
| QoS overrides, limit per flow | `CG/m_wireless_qos_cg_vewlc1_from_17_3_1_onwards.html`, `SD/215441-…` |
| Fabric: client onboarding, over the top, DHCP search | `SD/220427-…`, `CG/m_software_defined_access_wireless.html` |
| Fabric: central switching and DHCP off, no local authentication | `CG/m_fiab_fe.html` |
| Fabric: pool name, SGT | note 222562 |
| SGACL | `SD/224722-…` |
| Combinations of authentications, 100 ms with MAC filtering | `CG/m_multiple_authc_for_a_client.html` |
| Network devices of ISE | ISE 3.5 guide, *Secure Access* (first 100,000 characters) |
| Two VLAN attributes accepted outside a fabric, one SSID with AAA override | 9800 best practices (characters 200,000 to 300,000) |
| 802.1X | `SD/213919-…`; RFC 3748 (section 2.3, table of contents and search only) |
| Meraki | *Configuring RADIUS Authentication with WPA2-Enterprise* |

Also read, not cited: `CG/m-sniffer-cg.html` (to character 200,000), `SD/213924-…`, the 26.1 SGACL page, the ISE 3.3 *Secure Access* chapter.

## To reread in the correction pass

1. `broadcasts-of-another-vlan`: one sentence of `CG/m_wlan_security_9800.html` ("Day 1" behavior). The page gives no correction, so the question asks only for the cause.
2. `mac-filtering-far-from-ise`: the 100 ms figure is in the stem. It comes from one page.
3. `two-secrets-one-branch`: note 213921 shows the server group in the flex profile, but doesn't write that the access points use the key of the `radius server` definition. Chapter 65 says it. Confirm.
4. `wlan-uses-the-old-servers`: that a WLAN without a list uses `default` comes from the warning of note 220427 (fabric); the question uses local mode.
5. `policy-set-tied-to-controller`: the exhibit shows `NAS-IP-Address` with the address of the access point. No Cisco page read shows this value; the stem gives it as evidence.
6. `branch-filters-between-groups`, `deny-by-default-no-address`: note 224722 (tested with 17.12). The 17.18 TrustSec chapter wasn't found.
7. `fabric-limit-per-flow`: the policy map has two classes on purpose. The page says "per flow" for a fabric without a condition, and AAA override "per client" from 17.5 without naming the fabric.
8. `order-fabric-client-onboarding`: the sending of the L2 VNID and SGT to the access point is left out, because its place relative to the registration isn't clear.
9. Exhibits are shortened. The fabric mapping tables, firewall rules and ISE lists are simplified presentations, not command layouts.

## Doubts (no question depends on them)

- **Address after a VLAN change that follows a web login.** The 17.18 chapter *WLAN Security* says that the controller disassociates the client, which joins the new VLAN and sends a new DHCP request (field `Vlan Override after L3 Auth`). `wlsi-6a-phones-keep-the-old-address` says that nothing forces a client to ask for a new address, and its phones keep the old one. To settle: a question on this subject was dropped here, and the 6a question must be checked.
- **Attribute of the fabric pool name**: note 222562 shows `Tunnel-Private-Group-ID`, the best practices guide allows only `Airespace-Interface-Name`. `pool-number-instead-of-name` gives the value without the attribute.
- **SGACL in FlexConnect with central switching**: the 26.1 page says on the egress access point. No question.

## Chapter to complete / correct

- **Chapter 66, "VLAN: where must it exist?"**, table "Case, with central switching": add the FlexConnect cases of the fallback (VLAN missing in the flex profile: with VLAN-based central switching and the VLAN on the controller, returned VLAN and central switching; in the other cases, VLAN of the policy profile). Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_wlan_security_9800.html
- **Chapter 66, same section**, sentence "One more rule: if the WLAN uses MAC authentication and 802.1X together, Cisco says that both must return the **same** VLAN.": add after it that a changed name-to-number mapping in a flex profile needs `shutdown` and `no shutdown` on the policy profiles that use this name, and that clients of different VLANs on one SSID can decode each other's broadcasts. Same source.
- **Chapter 66, "ACL: by name or downloaded?"**, table line "FlexConnect, local switching | … | **No**": add that a dACL isn't supported on an RLAN, and that IPv6 dACLs need ISE 3.0 or later. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_dACL.html
- **Chapter 66**, no section on security groups outside a fabric: add `cts role-based enforcement` and `cts inline-tagging` (policy profile in local mode, flex profile with local switching), and DHCP to permit in an allow-list matrix. Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/224722-configure-and-verify-sgacl-on-catalyst.html
- **Chapter 65, "One ISE policy for all architectures"**, sentence "On the **Meraki dashboard**, the access points are also the RADIUS clients: Cisco asks you to declare every gateway access point, or their subnet.": add the two exceptions (repeaters aren't declared; with a concentrator SSID, only the concentrator is). Source: https://documentation.meraki.com/Wireless/Design_and_Configure/Deployment_Guides/MAC-Based_Access_Control_Using_Microsoft_NPS_-_MR_Access_Points/Configuring_RADIUS_Authentication_with_WPA2-Enterprise
- **Chapter 65, same section**: add the default network device of ISE (used when no entry matches, only for basic authentications). Source: https://www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/b_ISE_admin_secure_wired_access.html
- **Chapter 65, "Requirement to architecture"**: add MAC filtering in local mode with a distant ISE (less than 100 ms; no such limit in FlexConnect), and identity PSK with central web authentication but not with local web authentication. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_multiple_authc_for_a_client.html

## Access and rules

- **Rule slips, five times**: five www.cisco.com fetches (note 217043, `m-sniffer-cg.html` once, the branch guide, the QoS chapter, the best practices guide) went in the same message as a local shell command. The other www.cisco.com fetches were alone. No `curl` on that site; RFC 3748 was read with `curl` on www.rfc-editor.org.
- No refusal by a site, and no instruction addressed to an AI in the extracts. No git, no sub-agent, no page saved in the repository.
