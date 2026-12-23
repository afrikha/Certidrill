# Q-wlsi-8b — QUESTIONS, WLSI (300-120 v1.2), domain `hardening`, English only (2026-12-23)

41 files in `content/wlsi/questions/hardening/`, prefix `wlsi-8b-`.

| Objective | Questions |
|---|---|
| 8.2.1 | 23 (single 17, multi 4, dragdrop 1, ordering 1) |
| 8.3.1 | 18 (single 13, multi 3, dragdrop 2) |

Difficulty: 10 easy, 21 medium, 10 hard. Exhibits: 17. Positions of the right answer (single): a 7, b 7, c 8, d 8. The right answer is the longest option in 3 of the 30 singles. Check: `CERT=wlsi npx tsx factory/validate.ts --prefix wlsi-8b-` → 41 files, 0 problem.

## Rule slips and access

- **git, once**: a read-only `git status --short` was run at the start, in the same block as the reading of the instructions that forbid it. No other git command.
- **www.cisco.com, twice**: the first read of `m-acl-and-traffic-filtering-on-ap.html` went with a local `date` command, and the read of the 17.15 NETCONF page went with a WebFetch of `sec.cloudapps.cisco.com`. Every other www.cisco.com fetch was alone. No `curl` on that site.
- No refusal, no instruction addressed to an AI in the extracts, no page saved, no sub-agent.

## Sources (read 2026-12-23 with WebFetch: extracts chosen by a tool, not whole pages)

`CG/` = https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/ ; `SD/` = https://www.cisco.com/c/en/us/support/docs/

- `CG/`: `m_data_dtls.html`, `m_locally_significant_certificates.html` (both parts), `m_dns_based_acls.html`, `m_conf_ipv4_acl_ewlc.html`, `m-acl-and-traffic-filtering-on-ap.html`, `m_eff_image_upgrade_ewlc.html`
- `SD/`: 217848 (AP supplicant), 221127 (LSC), 213916 (authorization list), 221107 (web access list), 221965 (CPU), 200718 (`vrf-also`)
- 17.18 release notes (port matrix), best practices guide (characters 0 to 200,000), CoPP chapter of the 17.x QoS guide, NETCONF/RESTCONF service-level ACLs (17.15 and 17.17), Catalyst 9300 17.15 chapter on 802.1X, IOS XE hardening guide (first 100,000 characters)

## Points to check in the correction pass

1. **`service-port-refuses-ssh`, `dd-refusal-to-filter`**: `vrf-also` is documented in note 200718 for Cisco IOS routers, not on a 9800 page. The note also says that the counter of the list increases while the session is refused, which the exhibit uses.
2. **`portal-login-without-effect`**: the port matrix gives UDP 1700 for the change of authorization. The missing entry and its symptom are a scenario built on this row; no page describes the case. The stem says that ISE gets no answer. The list is applied to a physical uplink, as in the guide, never to a port channel.
3. **`access-points-still-accept-ssh`**: rests on "The default action for AP MGMT ACL is allow". The page doesn't restate that the entries are read in order; this is the normal rule of an IPv4 ACL (`m_conf_ipv4_acl_ewlc.html`).
4. **`deny-in-a-policing-class`**: the CoPP policy is on an IOS XE router `R1`, not on the 9800. No CoPP command is given for the 9800. Same principle as `encor-5b-multi-copp-trusted-deny`, asked from the output side.
5. **`certificates-expired-in-closed-wing`**: the page says that there is no recovery from the controller for an expired certificate, and that 802.1X must be disabled on the port. The new provisioning after the join isn't described step by step.
6. **`what-certificate-login-needs`**: `dot1x lsc-ap-auth-state` with "Both" would also open the port; the stem keeps the tunnels on the factory certificates. The lab note 221127 also enters a `dot1x username` with EAP-TLS without saying why: no question asks whether it is needed.
7. **`ise-object-for-mac-as-user`**: note 213916 was tested with 17.3 and ISE 2.2.
8. **Exhibits**: layouts of the documentation with invented values. The columns of `show platform software punt-policer drop-only` are shortened (said in the title). In `joined-but-no-wlan`, the syslog line quotes the guide without its prefix.
9. **Neighbours**: `wlsi-1b-https-download-falls-back` (missing access point subnet) is close to `subnets-for-the-web-list`, which asks to choose among five subnets before the change.

Not used, because pages are silent or disagree: an ACL on the management SVI, on a port channel or on the service port; VTY access class and web sessions; NMSP transport; the value for PEAP in `dot1x lsc-ap-auth-state`; which messages are dropped at each admission control level; the violation action of a single-host port.

## Chapter to complete / correct

- **Chapter 82**, to complete, section "Giving each access point a certificate (LSC)", row "`join-attempt 10` | Beyond this number of joins, the access point comes back with its MIC": add the **fallback state**. The access point joins with its MIC but receives no WLAN; `show wireless summary` counts "DTLS LSC fallback APs"; `ap lsc dtls-fallback clear-flag` makes it use its LSC again, `clear-certificate` removes the LSC. Source: `CG/m_locally_significant_certificates.html`. Tested by `joined-but-no-wlan`.
- **Chapter 82**, to complete, table "How many MAC addresses are behind the port?", row "Model with two Ethernet ports, even if only one is used": add the three addresses (base address for CAPWAP, one address per port for 802.1X). Source: `CG/m_data_dtls.html`. Tested by `two-addresses-for-one-ap`.
- **Chapter 82**, to complete, "The second door uses `ap auth-list authorize-mac` with a `credential-download` method list, local or RADIUS.": add the two ISE objects (**MAC-Filtering** None = user with the MAC address as name and password; MAC = endpoint, the advised one). Source: `SD/wireless/catalyst-9800-series-wireless-controllers/213916-catalyst-9800-wireless-controllers-ap-au.html`. Tested by `ise-object-for-mac-as-user`.
- **Chapter 83**, to complete, "This list is unusual: its default action is **allow**.": add the two checks, `show ap profile name … detailed` on the controller and `show ip access-lists` on the access point. Source: `CG/m-acl-and-traffic-filtering-on-ap.html`. Tested by `proof-that-the-list-arrived`.
- **Chapter 83**, to check, "The best practices guide asks for lines up to 50, because the web interface uses them too.": the extract gives the command `line vty 5-50`; the meaning is the same. Source: best practices guide.
- No sentence of the two chapters was found wrong.
