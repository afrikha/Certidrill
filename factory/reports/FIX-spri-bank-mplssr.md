# FIX-spri-bank-mplssr — correction pass, domain 4 (lots 4a, 4b, 4c)

Date: 2026-12-23. 171 questions read in full; ids, objectives, types, difficulty and `status: draft` unchanged. `validate.ts --prefix spri-4`: 171 files, 0 problem(s). `content:validate -- --cert spri`: 0 problem(s), 0 warning(s). Right answers of the 124 `single` questions: a 28, b 31, c 34, d 31; the right answer is the only longest option in 23.

## Changed files: content

- `spri-4a-ldp-advertise-disable-scope`: exhibit rewritten with the documented form (`label advertise disable`, `label advertise for PE-LOOPS to PEER-PE1`), because the current guide shows no `disable` with `label local advertise`; the explanation of option d was wrong ("true without `disable`") and is corrected. Same answer. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-label-distribution-protocol-commands.html
- `spri-4a-sr-manual-adj-sid-lan`: explanation follows the wording of the page ("supported on point-to-point interfaces"); the `point-to-point` line is confirmed by its example. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-for-is-is-protocol.html
- `spri-4a-te-backup-on-protected-link`: explanation: a backup tunnel can't pass through the interface that it protects, and a tunnel with `fast-reroute` can't be a backup tunnel; the command reference replaces RFC 4090 as second reference. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-traffic-engineering-commands.html
- `spri-4b-border-router-changes-next-hop`: question changed (same decision as `why-policy-stays-empty`): R5 must stay the next hop, which policy does R1 need; answer a, a policy with color 300 and endpoint 10.0.0.5. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-choose-the-release-node`: new metrics (same ring and same release node B as `p-space-q-space-ring`): the only release node is now C, answer c; all distances recomputed by script. Source: https://www.rfc-editor.org/rfc/rfc9855
- `spri-4b-replace-or-add-color-xe`: explanation: `additive` exists since release 17.7.1a. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/segment-routing/segment-routing-guide/m-pce-delegated-asr-sr.html

## Changed files: reference title only

The title of the page ends with "- Cisco" ("[Support] - Cisco" on the IOS XE segment routing guide). One line per file, with the page or pages whose title was completed.

- `spri-4a-bgpfree-external-next-hop`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-forwarding-commands.html
- `spri-4a-bgpfree-label-filter-after-migration`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-forwarding-commands.html
- `spri-4a-bgpfree-sr-without-node-sid`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-for-is-is-protocol.html
- `spri-4a-dd-ldp-evidence`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-label-distribution-protocol-commands.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-ldp.html
- `spri-4a-dd-te-failing-stage`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-te.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-rsvp.html
- `spri-4a-dd-ubgp-sources`: https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/multiprotocol-label-switching-mpls/119191-config-unified-mpls-00.html
- `spri-4a-ldp-accept-filter-changed`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-label-distribution-protocol-commands.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-ldp.html
- `spri-4a-ldp-filter-reply-port`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-ldp.html
- `spri-4a-ldp-label-not-advertised`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-ldp.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-label-distribution-protocol-commands.html
- `spri-4a-ldp-loopback-requirement`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-label-distribution-protocol-commands.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-ldp.html
- `spri-4a-ldp-new-next-hop-label`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-ldp.html
- `spri-4a-ldp-over-te-tunnel`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-label-distribution-protocol-commands.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-ldp.html
- `spri-4a-ldp-protection-too-short`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-label-distribution-protocol-commands.html , https://www.cisco.com/c/en/us/td/docs/routers/xr12000/software/xr12k_r4-3/mpls/command/reference/b_mpls_cr43xxr12k/b_mpls_cr43xr12k_chapter_01.html
- `spri-4a-ldp-sync-conditions`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-label-distribution-protocol-commands.html
- `spri-4a-ldp-sync-one-direction`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-ldp.html
- `spri-4a-lsp-half-of-the-flows`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-forwarding-commands.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-oam.html
- `spri-4a-lsp-hidden-by-summary`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-ldp.html
- `spri-4a-lsp-one-prefix-unlabelled`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-forwarding-commands.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-ldp.html
- `spri-4a-lsp-other-direction`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-oam.html
- `spri-4a-lsp-ping-why-it-fails`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-oam.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-forwarding-commands.html
- `spri-4a-lsp-signs-of-break`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-forwarding-commands.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-oam.html
- `spri-4a-lsp-traceroute-broken-hop`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-oam.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-forwarding-commands.html
- `spri-4a-lsp-ttl-not-propagated`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-forwarding-commands.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-oam.html
- `spri-4a-order-labels-on-links`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-forwarding-commands.html
- `spri-4a-order-te-tunnel-setup`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-traffic-engineering-commands.html
- `spri-4a-sr-adj-sid-after-reload`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-for-is-is-protocol.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-for-ospf-protocol.html
- `spri-4a-sr-anycast-node-flag`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-for-is-is-protocol.html
- `spri-4a-sr-bgp-older-than-srgb`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-for-bgp.html
- `spri-4a-sr-bgp-peer-node-label`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-for-bgp.html
- `spri-4a-sr-isis-narrow-metrics`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-for-is-is-protocol.html
- `spri-4a-sr-isis-read-flags`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-for-is-is-protocol.html
- `spri-4a-sr-ospf-minimum-lines`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-for-ospf-protocol.html
- `spri-4a-sr-xe-missing-sid-map`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/segment-routing/segment-routing-guide/m_sr-ospf.html
- `spri-4a-te-cspf-bandwidth-affinity`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-traffic-engineering-commands.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-te.html
- `spri-4a-te-destination-is-link-address`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-traffic-engineering-commands.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-te.html
- `spri-4a-te-forwarding-adjacency-one-way`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-te-fwd-adjacency.html
- `spri-4a-te-only-one-prefix`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-te.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-traffic-engineering-commands.html
- `spri-4a-te-path-message-stops`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-rsvp.html
- `spri-4a-te-path-not-valid-causes`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-te-shared-risk.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-te.html
- `spri-4a-te-preemption-by-priority`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-te.html
- `spri-4a-te-rsvp-interface-missing`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-rsvp.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-te.html
- `spri-4a-ubgp-abr-loopback-in-igp`: https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/multiprotocol-label-switching-mpls/119191-config-unified-mpls-00.html
- `spri-4a-ubgp-abr-missing-lines`: https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/multiprotocol-label-switching-mpls/119191-config-unified-mpls-00.html
- `spri-4a-ubgp-labels-pushed-by-pe`: https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/multiprotocol-label-switching-mpls/119191-config-unified-mpls-00.html
- `spri-4a-ubgp-next-hop-not-enforced`: https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/multiprotocol-label-switching-mpls/119191-config-unified-mpls-00.html
- `spri-4a-ubgp-no-local-label`: https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/multiprotocol-label-switching-mpls/119191-config-unified-mpls-00.html
- `spri-4a-ubgp-xe-one-side`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-vpn-connect-ipv4.html
- `spri-4b-affinity-bit-mismatch`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-co-flag-choices`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-color-at-the-head-end`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-color-not-sent-xe`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/segment-routing/segment-routing-guide/m-pce-delegated-asr-sr.html
- `spri-4b-count-on-demand-policies`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-default-forward-class-down`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-dynamic-path-has-no-topology`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-index-in-second-range`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-srgb-srlb.html
- `spri-4b-interface-setting-wins-xe`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/segment-routing/segment-routing-guide/m_isis-tilfa-frr.html
- `spri-4b-label-actions-to-ldp-side`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-mapping-server.html
- `spri-4b-label-from-the-map`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-mapping-server.html
- `spri-4b-label-value-to-origin`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-srgb-srlb.html
- `spri-4b-latency-bound`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-ldp-label-still-used`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-for-is-is-protocol.html
- `spri-4b-links-for-include-all`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-local-block-still-pending`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-srgb-srlb.html
- `spri-4b-low-delay-without-red`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-map-across-levels`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-mapping-server.html , https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/segment-routing/segment-routing-guide/m_seg-routing-isis.html
- `spri-4b-map-stays-on-server`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-mapping-server.html
- `spri-4b-mapping-server-facts`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-mapping-server.html
- `spri-4b-one-direction-has-no-label`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-mapping-server.html
- `spri-4b-only-protected-segments`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-only-some-backups-xr`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-ti-lfa.html
- `spri-4b-order-ldp-to-sr`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-mapping-server.html
- `spri-4b-order-repair-events`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-ti-lfa.html
- `spri-4b-policy-identity`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-prefer-loss-to-igp-path`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-reload-on-one-router-only`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-srgb-srlb.html
- `spri-4b-repair-without-tunnel`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/segment-routing/segment-routing-guide/m_isis-tilfa-frr.html
- `spri-4b-required-removes-backups`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/segment-routing/segment-routing-guide/m_ospfv2-link-protection-ti-lfa-frr.html
- `spri-4b-same-binding-sid-twice`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-stack-with-adjacency-sid`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-ti-lfa.html
- `spri-4b-steer-igp-prefixes`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-swap-between-srgbs`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-srgb-srlb.html
- `spri-4b-te-metric-with-affinity`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-ti-lfa-properties`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-ti-lfa.html
- `spri-4b-too-many-repair-labels`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/segment-routing/segment-routing-guide/m_ospfv2-link-protection-ti-lfa-frr.html
- `spri-4b-valid-segment-lists`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-valid-sid-values`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-srgb-srlb.html , https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-for-is-is-protocol.html
- `spri-4b-which-candidate-path`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-which-routes-are-steered`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html
- `spri-4b-who-repairs`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-ti-lfa.html
- `spri-4b-why-policy-stays-empty`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html

## Doubts of the Q- reports that are settled (no change needed)

- 4a, doubt 4 (`ubgp-xe-one-side`): the page says that `send-label` is issued on both routers, which then negotiate the labels. The result with one side only stays in the stem.
- 4a, doubt 8 and `ldp-protection-too-short`: the output lines (`Enabled, state: Ready`, `Duration: 30 seconds`) and the meaning of the duration are in the XR 12000 reference.
- 4a, `te-rsvp-interface-missing`, `te-path-message-stops`: RSVP bandwidth required for nonzero bandwidth, not for zero; PSB and RSB on each router. Confirmed by the RSVP chapter.
- 4a, `sr-bgp-peer-node-label`, `sr-bgp-older-than-srgb`: SID from the SRLB (index 600 gives 15600) and restart of BGP confirmed by the BGP chapter.
- 4b, doubt 1: all the titles checked on the pages and completed.
- 4b, doubt 2: CO flags 00 and 01, and the return to the IGP path, confirmed by the SR-TE chapter.
- 4b, doubt 3 (`same-binding-sid-twice`): `fallback-dynamic` confirmed, also when another SR policy already uses the label.
- 4b, doubt 4 (`reload-on-one-router-only`): the page gives the same line, `mpls label range 15000 1048575`, as the case that disables the preservation.
- 4b, doubt 7 (`repair-without-tunnel`): the IS-IS page of IOS XE says that a local alternate on the post-convergence path is preferred, because it needs no additional SID.
- 4b, `index-in-second-range`: several blocks, `global-block index 1` and the order by index confirmed. `own-sid-against-map`: RFC 8661, section 3.2. `same-index-twice`: RFC 8660, section 2.5.
- 4c, `srlg-remote-link-backup`: the global weighted mode on the protecting router and the SRLG flooding on the remote routers confirmed by the TI-LFA chapter. Static and dynamic Tree SID commands, label from the SRLB and no redundancy for static trees: confirmed by the Tree SID chapter.
- Paths, labels, prefixes, bandwidths and MTU values were recomputed while reading; no error found.
- Close pairs kept, because the decisions differ: `lsp-one-prefix-unlabelled` / `bgpfree-label-filter-after-migration`, `sr-xe-missing-sid-map` / `prefer-sr-on-xe`, `sr-bgp-peer-node-label` / `valid-sid-values`, `ubgp-abr-missing-lines` / `ubgp-next-hop-not-enforced`, `cp-routes-without-sid` / `gw-dual-pe-sends-label`.

## Not confirmed / left as is

- The SR-PCE, SRv6 micro-SID and Flexible Algorithm chapters and the IOS XE SRv6 page were not opened again: the reports note no contradiction on them, and their titles were already complete. `cp-locator-inheritance`, `cp-routes-without-sid`, `us-anycast-locator` and `gw-ios-xe-choice` rest on the reading of the Q-spri-4c batch.
- `three-colors-one-down`: the stem names RFC 9256. The IOS XE page says something else (when no policy exists for the highest color, BGP uses the interface path), so the name of the RFC must stay in the stem.
- `affinity-bit-mismatch`: no page says that the maps must agree between routers. The stem gives the rule (IS-IS announces the bit positions).
- `pce-state-sync-one-way`: the part of the Tree SID chapter read again doesn't say that `state-sync` is needed on both sides. The stem gives the one-way symptom.
- `label-value-to-origin` and the other questions on dynamic labels: the MPLS command reference still gives 16000 as the default start of the label range; the bank follows the segment routing guide and the course (24000).
- `srlg-two-numbers-one-duct`: the page gives the purpose of an SRLG, but no sentence says that the number must be the same on both links.
- `Unlabelled` in the exhibits: the current reference writes "Unlabeled" in its table of fields. The spelling of the course is kept.
- The WebFetch tool returns extracts, not whole pages.

## Priority for the human review

- `spri-4a-te-path-not-valid-causes`: composed IOS XE output; the message `PCALC:: No path to destination` wasn't found on a page read in this pass.
- `spri-4b-order-ldp-to-sr`: the order follows from the dependencies (RFC 8661), no Cisco page gives the whole procedure.
- `spri-4c-gw-one-way-routes`: the effect of the missing export target is deduced from the ordinary import rule.
- `spri-4b-choose-the-release-node` and `spri-4b-border-router-changes-next-hop`: rewritten in this pass.

## Chapter to complete / correct

- `41-ldp-lsp-faults`: the command reference documents `label advertise`, `label accept` and `label allocate`, and the 26.x guide documents `label local advertise to`, `label remote accept from` and `label local allocate for`. `disable` is documented with `label advertise` only. Optional: one sentence after the table of label filters. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-label-distribution-protocol-commands.html
- `43-rsvp-te-tunnels`, optional: "A tunnel with `fast-reroute` can't be used as a backup tunnel, and a backup tunnel can't pass through the interface that it protects." Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-traffic-engineering-commands.html

## Access and rules

- 32 www.cisco.com WebFetch calls, each one alone in its message. No refusal, no `curl` to www.cisco.com, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
