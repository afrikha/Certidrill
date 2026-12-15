# Q-scor-2e — questions, SCOR (350-701 v2.0), domain `network`, English only

Date: 2026-12-15. 54 standalone questions in `content/scor/questions/network/scor-2e-*.yaml`, all `status: draft`, `{ en }` only.

| Objective | Count | Types | Difficulty (1/2/3) |
| --- | --- | --- | --- |
| 2.9.1 (configure S2S and RA VPN on FTD with Secure Client) | 27 | 20 single, 4 multi, 2 dragdrop, 1 ordering | 7 / 14 / 6 |
| 2.10.1 (troubleshoot VPN tunnel establishment on FTD) | 27 | 19 single, 5 multi, 2 dragdrop, 1 ordering | 6 / 13 / 8 |

Total 39 single, 9 multi, 4 dragdrop, 2 ordering; 13 easy / 27 medium / 14 hard. 16 questions carry an exhibit. Checks: `CERT=scor npx tsx factory/validate.ts --prefix scor-2e-` → 54 files, 0 problem(s); `npm run -s content:validate -- --cert scor --prefix scor-2e-` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-15)

FMC 7.6 device configuration guide: Site-to-Site VPN (secure-connections-s2s), Remote Access VPN (secure-connections-remote-access), Dynamic Access Policies (secure-connections-dap); FMC 7.1 VPN Monitoring and Troubleshooting; FTD command reference "show c" (s_3) and "show s - sz" (s_8); tech notes 215470 (S2S on FTD by FMC), 216276 (route-based S2S), 220662 (FTD–StrongSwan, debug lines), 212972 (Secure Client common problems), 220647 (platform settings for VPN troubleshooting); RFC 7296.

## Exhibits

- `show crypto ikev2 sa detail`, `show crypto ipsec sa peer`, `show vpn-sessiondb anyconnect` exhibits use only lines and field layouts seen in the FTD command reference examples (subsets of lines, documentation addresses). RESPONDER as an IKEv2 role value was not seen on the page (the example shows INITIATOR); it is used in scor-2e-ts-ikev2-sa-responder as the counterpart role.
- IKEv2 debug lines (scor-2e-ts-peer-id-san) follow tech note 220662, including Cisco's spelling "retreive" in the output line.
- `packet-tracer input inside icmp ...` from tech note 215470; its output is described in prose.
- Topology, NAT and connection-profile summaries are labelled summaries, not device output.
- `show vpn-sessiondb anyconnect` prints "Session Type: AnyConnect", and the client error "The AnyConnect package on the secure gateway could not be located" uses the old name: both are quoted device/client text, never an answer naming the product.

## Doubts and choices

1. Contradictions logged in cisco4-pipeline.md (RADIUS ports, DHCP snooping, DLP counts, Trust Monitor...) are not used. No answer depends on a default not read on a fetched page.
2. Chapter 26 says a dynamic VTI should borrow its tunnel source from a loopback; tech note 216276 says "Do not use a borrow-IP interface as the tunnel source address" (static VTI context). No question uses the tunnel source; FIX-course: check how ch26 states it.
3. The 7.6 RA page lists the wizard step "Configure Group Policy settings" separately after client address assignment, while ch26 groups it with the connection profile. The ordering question (scor-2e-ravpn-wizard-order) puts connection profile, AAA, address assignment and group policy in one action, so it does not depend on this.
4. DAP "Continue" semantics come from a summary of the 7.6 DAP page; no answer depends on them (option text in scor-2e-ravpn-split-tunnel explanation only).
5. Split-tunneling UI labels not seen; questions describe the behaviour (group policy, ACL) only.
6. "Allow Users to select connection profile while logging in" is mandatory for IPsec-IKEv2 per the 7.6 RA page (scor-2e-ravpn-ikev2-profile-select); the tab it sits on was not confirmed, so the stem says "access setting".
7. The "allow connection only if the user exists in the authorization database" behaviour (scor-2e-ts-authz-db-missing) is from the 7.6 RA page; its exact check-box label was not seen and is described in words.
8. Expired certificate / missing trusted CA as causes of certificate authentication failure (scor-2e-ts-cert-auth-failed) rest on ch26 and general PKI behaviour, not on a fetched Cisco sentence.
9. DTLS fallback (session showing only SSL-Tunnel when UDP 443 is blocked, scor-2e-ts-sessiondb-no-dtls) is inferred from the documented two-tunnel behaviour and the Protocol line format; no page states the fallback explicitly.
10. FTD license names (IPS, Malware Defense, URL) used as distractors were not refetched today.
11. Overlap with other batches: two questions were replaced because scor-1b-natt-udp4500-blocked and scor-1c-vpn-order-ikev2-nat test the same decisions (UDP 4500 after NAT detection; IKE_SA_INIT then IKE_AUTH order). scor-2a-cluster-remote-access-vpn covers RA VPN on clusters; scor-2e does not test clustering.
