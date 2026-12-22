# FIX-ensld-bank-wan — correction pass, `content/ensld/questions/wan/`

Scope: 137 questions (ensld-3a 47, 3b 46, 3c 44), all read once; subnets, delays, tunnel counts, availability and capacity figures recomputed. Ids, objectives, types, difficulty and `status: draft` unchanged; no answer letter changed. Check: `npm run -s content:validate -- --cert ensld` gives 684 question files, 0 problem(s), 0 warning(s). Sources read 2026-12-22 through WebFetch (extracts of a small model); the PDF guides were read as text from the files that WebFetch saved.

## Changed files: content

- `ensld-3a-dw-shared-fiber-fate.yaml`: **rewritten**, near-duplicate of `ensld-3a-dw-routed-protection` (same objective, both ended in unprotected wavelengths on two routes with ECMP). It now asks for the opposite case: a client that can't change path, so protection by the DWDM equipment, with the second channel on another fiber route. Source: https://www.cisco.com/c/dam/global/de_at/assets/docs/dwdm.pdf (page 3-9)
- `ensld-3b-multi-shared-risk.yaml`: the explanation said that all the other pairs share an element. Three pairs that aren't offered (C2 with C4, C2 with C5, C3 with C5) share none; the sentence now covers the pairs offered. Source: the exhibit of the question.
- `ensld-3c-de-manager-dr-two-dcs.yaml`: "with current data" replaced by "at most one hour old", because replication runs every 15 minutes by default; the explanation gives this interval. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/ha-scaling/ios-xe-17/high-availability-book-xe/m-disaster-recovery.html
- `ensld-3c-de-multicast-not-supported.yaml`: the stem now says that a centralized control policy creates the hub-and-spoke topology, the only hub-and-spoke form that supports multicast. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/multicast-overlay/multicast-overlay-routing-for-sd-wan.html
- `ensld-3a-dm-design-review.yaml`: explanation firmer: two spokes behind PAT "cannot" establish a session, says the guide. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-conn-dmvpn-dmvpn-0.html

## Changed files: references only

Title completed (" - Cisco", or the title of the cover page for the PDF guide), so that each URL has one title in this domain.

- `ensld-3a-dm-dd-phases.yaml`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_nhrp-switch-enhancemts-dmvpn-0.html (page of the 17.x guide, in place of the 16.12 one)
- `ensld-3a-dm-design-review.yaml`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_nhrp-switch-enhancemts-dmvpn-0.html (page of the 17.x guide, in place of the 16.12 one)
- `ensld-3a-dm-order-shortcut.yaml`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_nhrp-switch-enhancemts-dmvpn-0.html (page of the 17.x guide, in place of the 16.12 one) , https://www.cisco.com/c/en/us/support/docs/security-vpn/dynamic-multi-point-vpn-dmvpn/220217-consider-dmvpn-phase3-routing-for-multi.html
- `ensld-3a-dm-summary-phase2.yaml`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_nhrp-switch-enhancemts-dmvpn-0.html (page of the 17.x guide, in place of the 16.12 one)
- `ensld-3a-dm-two-clouds.yaml`: https://www.cisco.com/c/en/us/support/docs/security-vpn/ipsec-negotiation-ike-protocols/41940-dmvpn.html
- `ensld-3a-s2-one-vlan-two-sites.yaml`: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/vxlan/b_1718_bgp_evpn_vxlan_9300_cg/bgp_evpn_vxlan_overview.html
- `ensld-3b-backup-capacity-classes.yaml`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Mar2017/CVD-WANDesign-MAR2017.pdf
- `ensld-3b-backup-metered-cellular.yaml`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Mar2017/CVD-WANDesign-MAR2017.pdf
- `ensld-3b-backup-overlay-preferred.yaml`: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/8651-21.html
- `ensld-3b-backup-redistribution.yaml`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Mar2017/CVD-WANDesign-MAR2017.pdf
- `ensld-3b-backup-voice-guarantee.yaml`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Mar2017/CVD-WANDesign-MAR2017.pdf
- `ensld-3b-failover-branch-review.yaml`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Mar2017/CVD-WANDesign-MAR2017.pdf
- `ensld-3b-failover-dd-detection.yaml`: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html
- `ensld-3b-getvpn-any-to-any-mpls.yaml`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Mar2017/CVD-WANDesign-MAR2017.pdf
- `ensld-3b-getvpn-key-server-placement.yaml`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Mar2017/CVD-WANDesign-MAR2017.pdf
- `ensld-3b-getvpn-lost-key-server.yaml`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Mar2017/CVD-WANDesign-MAR2017.pdf
- `ensld-3b-getvpn-site-groups.yaml`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Mar2017/CVD-WANDesign-MAR2017.pdf
- `ensld-3b-gre-dd-encapsulation.yaml`: https://www.cisco.com/c/en/us/support/docs/ip/generic-routing-encapsulation-gre/25885-pmtud-ipfrag.html
- `ensld-3b-gre-dead-hub.yaml`: https://www.cisco.com/c/en/us/support/docs/ip/generic-routing-encapsulation-gre/118370-technote-gre-00.html
- `ensld-3b-gre-double-fragmentation.yaml`: https://www.cisco.com/c/en/us/support/docs/ip/generic-routing-encapsulation-gre/25885-pmtud-ipfrag.html
- `ensld-3b-gre-mss-dual-stack.yaml`: https://www.cisco.com/c/en/us/support/docs/ip/generic-routing-encapsulation-gre/25885-pmtud-ipfrag.html
- `ensld-3b-gre-recursive-routing.yaml`: https://www.cisco.com/c/en/us/support/docs/ip/enhanced-interior-gateway-routing-protocol-eigrp/22327-gre-flap.html
- `ensld-3b-gre-without-encryption.yaml`: https://www.cisco.com/c/en/us/support/docs/ip/generic-routing-encapsulation-gre/25885-pmtud-ipfrag.html
- `ensld-3b-multi-dd-models.yaml`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Mar2017/CVD-WANDesign-MAR2017.pdf
- `ensld-3b-multi-router-hairpin.yaml`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Mar2017/CVD-WANDesign-MAR2017.pdf
- `ensld-3b-single-downtime-budget.yaml`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Mar2017/CVD-WANDesign-MAR2017.pdf
- `ensld-3b-single-hidden-spof.yaml`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Mar2017/CVD-WANDesign-MAR2017.pdf
- `ensld-3b-single-incident-history.yaml`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Mar2017/CVD-WANDesign-MAR2017.pdf
- `ensld-3b-single-local-services.yaml`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Mar2017/CVD-WANDesign-MAR2017.pdf
- `ensld-3b-single-which-site.yaml`: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Mar2017/CVD-WANDesign-MAR2017.pdf

The " - Cisco" ending was read on the pages 118370, 25885, 220217, 41940 and 22327. For 8651-21, the BGP EVPN VXLAN overview and the 17.x shortcut switching page it follows the same pattern.

## Doubts of the Q reports, settled without a change

- 3c, SD-WAN defaults of the design guide (Manager 20.6 and below):
  - OMP graceful restart 43,200 s (12 hours), and BGP and external OSPF not advertised to OMP by default: confirmed for 26.x. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/OMP-routing-protocol-ref/configure-omp.html
  - Key lifetime 86,400 s (24 hours), at least twice the graceful restart time; pairwise keys off by default: confirmed for 17.x. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/security/ios-xe-17/security-book-xe/configure-security-param.html
  - Hello 1 s, poll interval 10 minutes, multiplier 6: confirmed for 26.x. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/policies/policies-configuration-guide/AAR/configure-the-monitoring-of-data-plane-tunnel-performance.html
  - A Manager cluster stays available after the loss of one instance; the loss of a Validator doesn't affect traffic: confirmed for 26.x. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/high-availability/high-availability-guide/high-availability/control-components-redundancy.html
  - 4 ms between cluster members, two Controllers per TLOC, Manager preference 0, VRRP tracking on the primary only, symmetric NAT: read again in the design guide only. https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html
- 3c, Plug and Play without DHCP: confirmed, with conditions (address learned from ARP). The two questions don't depend on DHCP. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/onboarding/sdwan-onboarding-guide/device-install-upgrade-17-2-later/pnp-workflow.html
- 3c, private colors: a NAT device between two sites excludes a private color. Confirmed. https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/network/network-configuration-guide/sdwan-tloc/color.html
- 3b, fail-close: the exceptions are for SSH and for the routing protocol that the router needs to reach the key server; BGP is therefore covered. The receive-only migration (receive-only, test on some members, then removal of the setting) is confirmed. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-get-vpn.html
- 3b, periodic dead peer detection: 10 s is the minimum interval, then five retries of 2 s, then the security associations are deleted: under one minute. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-ipsec-dead-peer-0.html
- 3b, static VTI with an access list as traffic selector, default "any any": confirmed. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-ipsec-virt-tunnl-0.html
- 3b, GRE keepalives with tunnel protection at both ends, and a tunnel that stays up without them: confirmed. https://www.cisco.com/c/en/us/support/docs/ip/generic-routing-encapsulation-gre/118370-technote-gre-00.html
- 3b, track delay: 1 to 180 s, confirmed in the 26.x guide. https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/26-x/configuration_guide/ip/b_26x_ip_9300_cg/configuring_enhanced___object_tracking.html
- 3a, two SIM cards: one active at a time, failover timer of 3 to 7 minutes. Confirmed. https://www.cisco.com/c/en/us/td/docs/routers/iot-antennas/cellular-pluggable-modules/b-cellular-pluggable-interface-module-configuration-guide/m-sim-cards-on-the-pim.html
- 3a, MACsec: the provider must be transparent to the control protocol, or the EAPOL destination address must be changed, which the stem excludes. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m-macsec-as-a-service.html
- 3a, VPLS limited to single-active multihoming: confirmed. https://www.rfc-editor.org/rfc/rfc7209.html
- Azure and AWS questions: preference of ExpressRoute for identical prefixes, order of the failover test, advice against a VPN backup for critical traffic, routing duties by provider type and the two-location model are all confirmed on the pages cited.
- No retired or renamed product is a correct answer in this domain.

## Near-duplicates

- One pair rewritten (see `dw-shared-fiber-fate`).
- `ensld-3a-ce-data-plan-standby` (keep the 5G tunnel down) and `ensld-3b-backup-metered-cellular` (keep the path up and probe it) give opposite advice: both are right, because the first has 300 MB of standby traffic per day and the second a probe every 10 minutes and a need to detect faults.
- `ensld-3a-s2-shape-each-branch` and `ensld-3c-de-per-tunnel-qos` share a principle, with different objectives (3.2.2 and 3.5.1) and features. Kept.
- `ensld-3b-failover-probe-path` and `ensld-3b-failover-tracked-static` test two different faults of the same mechanism. Kept.

## Chapter to complete / correct

- Chapter 34, table row "| Plug and Play | Cisco's cloud redirect service | DHCP, DNS and Internet access | Many branches, no engineer on site |" and key point "Plug and Play needs DHCP, DNS and Internet access; otherwise use a bootstrap file.": DHCP is the usual way, not a strict need. Some routers learn a /30 address from the ARP packets of the provider edge router. Write "an address obtained automatically (normally by DHCP)". Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/onboarding/sdwan-onboarding-guide/device-install-upgrade-17-2-later/pnp-workflow.html
- Chapter 35, sentence "Bidirectional PIM is not supported over the fabric, so an application that depends on it needs another solution.": add that IPv6 isn't supported either, and that hub-and-spoke multicast needs a topology made by a centralized control policy, without on-demand tunnels between spokes. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/multicast-overlay/multicast-overlay-routing-for-sd-wan.html
- Chapter 35, sentence "The plan is a second Manager, or cluster, at the other location, with replicated or restored data.": add that an administrator triggers the switchover and that replication runs every 15 minutes by default. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/ha-scaling/ios-xe-17/high-availability-book-xe/m-disaster-recovery.html
- Chapter 31, sentence "Two SIM cards from two operators protect against an operator failure, with a primary SIM and a failover to the second.": add that a modem uses one SIM card at a time and that the failover starts after 3 to 7 minutes; two modems are needed for two active connections. Source: https://www.cisco.com/c/en/us/td/docs/routers/iot-antennas/cellular-pluggable-modules/b-cellular-pluggable-interface-module-configuration-guide/m-sim-cards-on-the-pim.html
- Chapter 31, sentence "Either buy optical protection over a second route, or buy two unprotected wavelengths on different routes and let ECMP routing use both.": add when to choose each one (a client that can't change path needs protection by the DWDM equipment). Source: https://www.cisco.com/c/dam/global/de_at/assets/docs/dwdm.pdf
- Chapter 31, sentence "**Encrypt** with WAN MACsec if the service carries its frames transparently, or with IPsec.": name the EAPOL frames, and the option to change their destination address. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m-macsec-as-a-service.html
- Chapter 32, sentence "Run a routing protocol or dead peer detection over it.": say "periodic" dead peer detection; the on-demand mode, the default, sends nothing without traffic. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-ipsec-dead-peer-0.html
- Chapter 32, sentence "Keep it for a partner whose device supports nothing else.": add that a static VTI can carry an access list with several selectors, for a partner with a policy-based firewall. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-ipsec-virt-tunnl-0.html
- Chapter 32, sentence "If policy forbids that, configure fail-close; a branch without key server access is then isolated.": add the exceptions (SSH, routing protocol) and the receive-only mode for a gradual migration. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-get-vpn.html
- Chapter 32, link to the shortcut switching guide of release 16.12: replace it with the 17.x page, after a check of the figures that the sentence quotes. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-addressing/b-ip-addressing/m_nhrp-switch-enhancemts-dmvpn-0.html
- Chapter 32, to add: GRE keepalives don't work when both ends use tunnel protection. Source: https://www.cisco.com/c/en/us/support/docs/ip/generic-routing-encapsulation-gre/118370-technote-gre-00.html
- The other additions listed in `Q-ensld-3a.md`, `Q-ensld-3b.md` and `Q-ensld-3c.md` remain valid.

## Not confirmed / left as is

- Crypto maps: the IPsec page does say that, from 17.10, only transport mode is supported for them. It looks wrong for a site-to-site VPN. No answer depends on it. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-vpn-ipsec-0.html
- `ipsec-silent-branch`: the page confirms that the security associations are deleted, not that the tunnel interface goes down; the stem states it.
- `ar-controllers-lost-timeline`: Cisco describes the end of the cached routes after the graceful restart time. The end of the traffic is its consequence.
- `ar-pairwise-keys`: the lifetime of pairwise keys differs between guides. The question doesn't use it.
- `dm-dd-phases`: the description of phase 1 follows chapter 32; the page read describes phases 2 and 3.
- `dm-order-shortcut`: the elements are confirmed, not the whole sequence in one place.
- `me-macsec-service-fit`: the overhead of 32 bytes is given by the stem; the Cisco page gives no figure.
- `multi-shared-risk`: no page lists ducts and building entries; the answer follows from the exhibit.
- `gre-dead-hub`: the EIGRP hold time on a GRE tunnel wasn't read on a page.
- Pages not fetched again, because the answers that cite them raised no doubt on reading: sham link, EIGRP site of origin, allowas-in, next hop of static routes, BGP with two providers, administrative distance, BFD, forwarding and QoS, per-tunnel QoS, on-demand tunnels, Multi-Region Fabric, FEC, NAT DIA, service insertion, on-site bootstrap, data center interconnect guide, and the RFCs other than 7209.
- Deviation: `git status` (read-only) was run twice, although the task says no git. Nothing was staged, committed or changed by it.
