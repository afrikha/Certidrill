# Q-encor-3f: ENCOR 3.3.2 NAT/PAT, 3.3.3 FHRP, 3.3.4 multicast

## Result

- 81 questions, all `status: draft`, English only, in `content/encor/questions/infrastructure/encor-3f-*.yaml`.
- Check: `CERT=encor npx tsx factory/validate.ts --prefix encor-3f-` gives `81 files, 0 problem(s)`.
- Per objective: 27 for 3.3.2 (NAT/PAT), 27 for 3.3.3 (HSRP, VRRPv3), 27 for 3.3.4 (RPF, PIM-SM, IGMPv2/v3, SSM, bidir, MSDP, RP discovery).
- Types: single 59, multi 13, dragdrop 6, ordering 3. The multi count is 13 instead of 14, which keeps 27 per objective.
- Difficulty: 20 easy, 41 medium, 20 hard.
- Exhibits: 19 questions carry a ```` ```text ```` exhibit, a little under a third. Each command output follows a layout seen on a fetched Cisco page. Where none was seen, the question uses a running-config extract or a description.
- Correct-option position for singles: a 10, b 16, c 16, d 17.

## Sources fetched

- NAT:
  - IOS XE 17 IP Addressing guide, chapters "Configuring NAT for IP Address Conservation" and "Monitoring and Maintaining NAT".
  - Tech notes 8605-13 (verify and troubleshoot), 6209-5 (order of operation) and 13772-12 (configure NAT).
- FHRP:
  - IOS XE 17 Network Services guide, chapters on HSRP, HSRP for IPv6 and VRRPv3 object tracking.
  - Catalyst 9500 17.12 HSRP chapter and Catalyst 9600 17.17 VRRPv3 chapter.
  - RFC 5798.
- Multicast:
  - Catalyst 9300 17.15 IP Multicast Routing guide, chapters Technology Overview, PIM, IGMP, SSM, MSDP and Basic IP Multicast Routing.
  - RFC 7761 and RFC 2236.

## Doubts, for the reviewer

1. **`ip pim ssm default` = 232.0.0.0/8:** the fetched pages show the command syntax and the IANA reservation of 232/8 for SSM. They do not say in one sentence that `default` selects 232/8. Questions: mcast-ssm-default, mcast-ssm-igmpv3, mcast-spt-infinity, mcast-multi-autorp-sparse (the last two as a distractor).
2. **VRRP tracking sample output:** the Cisco sample shows "Master Down interval 3609" next to priority 80, which does not fit the formula. The fhrp-vrrp-track-equal exhibit therefore leaves that line out.
3. **`show ip mroute count` figures (mcast-rpf-fail exhibit):** the layout is Cisco's, but the numbers (2 routes, 1336 bytes) are extrapolated from the ratio in the guide's sample.
4. **HSRP version 2 IPv4 UDP port:** not verified. fhrp-hsrp-acl uses version 1 (224.0.0.2, UDP 1985), which is verified, on routers R1/R2 to avoid a question about the Catalyst control-plane ACL.
5. **`ip nat inside destination`:** the exact syntax is shown only as "destination-list" on the fetched page, so nat-rotary-load describes the rotary pool without quoting the full command.
6. **NAT exhibits:** the "Total number of translations" line and the PAT rows of `show ip nat translations` combine the 8605-13 and 13772-12 layouts. The PAT table in nat-read-pat-table has 3 tcp rows.
7. **HSRP tracking configuration:** shown as a running-config extract, because the `(config-track)#` prompt was not seen on a fetched page.
8. **Distractor `standby use-bia`:** it is a real command, used as a distractor in fhrp-hsrp-v2-groups and fhrp-hsrp-ipv6-version. A reviewer may want to confirm that its explanation is fair.
9. **mcast-multi-autorp-sparse:** the explanation of the BSR distractor says only that a candidate BSR gives the Auto-RP groups no RP. The guide implies that Auto-RP and BSR can coexist, so the question claims no restriction on them.
10. **Exhibit share:** 19 of 81 exhibits, against about 27 requested. Adding more show outputs would have meant layouts not seen on a fetched page.
