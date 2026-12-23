# FIX-spcor-bank-architecture: correction pass, SPCOR bank, domain `architecture` (2026-12-23)

165 questions reread (lots 1a, 1b, 1c), 73 files changed: 14 in their content or sources, 59 in reference titles only. `CERT=spcor npx tsx factory/validate.ts --prefix spcor-1`: 165 files, 0 problem(s). `content:validate -- --cert spcor`: 0 problem(s), 0 warning(s). No answer key was wrong.

Recomputed, no error: label 16045, DSCP and precedence values, MAM and RDM limits, EF rates, clock difference of 240 s, amplification, policer counters, wildcard masks, ACL order, uRPF and route lookups, LDP password options.

## Changed: content or sources (`content/spcor/questions/architecture/`)

- `spcor-1a-nfvi-refused-scale-out`: the explanation spoke of a third instance, the stem of a second one. https://www.etsi.org/deliver/etsi_gs/NFV-MAN/001_099/001/01.01.01_60/gs_NFV-MAN001v010101p.pdf (not reopened: internal contradiction only)
- `spcor-1a-xe-moved-subpackages`: the stem names a release earlier than 17.5, the explanation says that the subpackages are consolidated from 17.5. https://www.cisco.com/c/en/us/td/docs/routers/asr1000/software/configuration/xe-17/asr1000-sw-config-xe-17/software_packaging_architecture-1.html
- `spcor-1b-copp-class-order`: added the page that states the rule ("a packet belongs to the first class it matches"); title. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-mqc-0.html
- `spcor-1b-copp-acl-deny`: added the page that describes `class-default`; title. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-mqc-0.html
- `spcor-1b-ldp-password-precedence`: added the page that documents the `key-chain` form of the commands in the exhibit (the first page shows passwords only); title. https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-ldp-lossless-md5.html
- `spcor-1b-keychain-against-password`: the explanation no longer lends Cisco the words "even with the same secret"; titles. https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-bgp-session-security-mechanisms/c-bgp-keychains.html
- `spcor-1b-key-without-lifetime`: the guide says that a key without a lifetime is rejected during configuration, so it could not be in a running router: the exhibit is now the key chain of a change plan (stem, exhibit title, explanations); title. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/implementing-keychain-management.html
- `spcor-1b-pipe-early-label-removal`: explicit null is given as an example, no longer as "the usual answer"; title. https://www.rfc-editor.org/rfc/rfc3270 (2.6.2) and https://www.rfc-editor.org/rfc/rfc3032 (2.1)
- `spcor-1b-multi-tcp-ao-over-md5`: the stem names RFC 5925: the IOS XE page warns that a change of an existing key chain ends the session, the RFC allows a move from one key to another in the same connection; title. https://www.rfc-editor.org/rfc/rfc5925 and https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/configuration/xe-16-12/irg-xe-16-12-book/bgp-support-for-TCP-AO.html
- `spcor-1b-infrastructure-redistributed`: `redistribute connected` not found in the BGP guide (characters 100,000 to 300,000 read): reference replaced by a page that shows it in this address family. https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/216498-labeled-and-unlabeled-together-on-one-bg.html
- `spcor-1c-ddos-low-rate`: the explanation said "Few connections" while the exhibit shows the maximum, 1,000. https://sec.cloudapps.cisco.com/security/center/resources/guide_ddos_defense.html
- `spcor-1c-urpf-weight-backup-link`: explanation: why the other routers keep the path through PE2; titles. https://www.rfc-editor.org/rfc/rfc3704.txt (2.2)
- `spcor-1c-urpf-ipv6-forgotten`: the stem says that the line card supports uRPF for both protocols, because the guide contradicts itself on IPv6; title. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/Implementing-cisco-express-forwarding.html
- `spcor-1c-mac-fallback-log`: explanation: cause of the move to the fallback key as the guide gives it; title. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/implementing-macsec-encryption.html

## Changed: reference titles only (full title read on the page)

- `spcor-1b-accept-filter-after-change`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/mpls/command/reference/b-mpls-cr-asr9000/mpls-label-distribution-protocol-commands.html ; https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-ldp.html
- `spcor-1b-allocation-list-name`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/mpls/b-mpls/m_mp-ldp-alloc-filter.html
- `spcor-1b-cbts-member-down`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-te-tun-select-xe.html
- `spcor-1b-copp-output-unreachables`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-plcshp-ctrl-pln-plc-0.html
- `spcor-1b-dd-ldp-controls`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-ldp.html
- `spcor-1b-dd-te-qos-terms`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-te.html ; https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-te-tun-select-xe.html
- `spcor-1b-dd-tunneling-models`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-diffserv-tun-mode.html
- `spcor-1b-hidden-loopback`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_iro-pref-supp-v3.html
- `spcor-1b-key-accept-tolerance`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/implementing-keychain-management.html
- `spcor-1b-ldp-password-required`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-ldp-md5-global.html
- `spcor-1b-lpts-copp-unconfigured`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/implementing-lpts.html ; https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-plcshp-ctrl-pln-plc-0.html
- `spcor-1b-lpts-local-rate`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/implementing-lpts.html ; https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/ip-addresses/command/reference/b-ip-addresses-cr-asr9000/b-ipaddr-cr-asr9k_chapter_0111.html
- `spcor-1b-lpts-new-ssh-blocked`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/ip-addresses/command/reference/b-ip-addresses-cr-asr9000/b-ipaddr-cr-asr9k_chapter_0111.html ; https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/implementing-lpts.html
- `spcor-1b-mam-admission`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-te.html
- `spcor-1b-mam-no-preemption`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-te.html
- `spcor-1b-multi-allocation-benefits`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-ldp.html
- `spcor-1b-multi-ds-te-same-everywhere`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-te.html
- `spcor-1b-multi-lpts-facts`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/implementing-lpts.html
- `spcor-1b-multi-no-policy-on-pe`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/qos/configuration/b-qos-cg-asr9k-26xx/config-mod-qos-service-packet-classification.html
- `spcor-1b-multi-pipe-short-pipe-common`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-diffserv-tun-mode.html
- `spcor-1b-order-copp-deployment`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-plcshp-ctrl-pln-plc-0.html
- `spcor-1b-order-pipe-packet`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-diffserv-tun-mode.html
- `spcor-1b-pbts-second-site`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-te.html
- `spcor-1b-rdm-three-class-types`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/mpls/configuration/guide/b-mpls-cg-asr9000-26xx/implementing-mpls-te.html
- `spcor-1b-short-pipe-site-policy`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-diffserv-tun-mode.html
- `spcor-1b-tcp-ao-key-ids`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html
- `spcor-1b-ttl-security-multihop-error`: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-neighbor-0.html
- `spcor-1b-uniform-core-remark`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-diffserv-tun-mode.html
- `spcor-1b-uniform-single-operator`: https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/mpls/mpls/m_mp-diffserv-tun-mode.html
- `spcor-1c-aaa-dd-functions`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/configuring-aaa-services.html
- `spcor-1c-aaa-order-servers-down`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/configuring-aaa-services.html
- `spcor-1c-aaa-start-stop`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/configuring-aaa-services.html
- `spcor-1c-aaa-task-string`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/configuring-aaa-services.html
- `spcor-1c-aaa-xe-xr-authorization`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/configuring-aaa-services.html
- `spcor-1c-acl-entry-at-end`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/Implementing-access-lists-and-prefix-lists.html
- `spcor-1c-acl-ipv6-neighbor-discovery`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/Implementing-access-lists-and-prefix-lists.html
- `spcor-1c-acl-later-fragments`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/Implementing-access-lists-and-prefix-lists.html
- `spcor-1c-acl-name-mismatch`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/Implementing-access-lists-and-prefix-lists.html
- `spcor-1c-acl-read-packets`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/Implementing-access-lists-and-prefix-lists.html
- `spcor-1c-fs-all-conditions`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp-flowspec.html
- `spcor-1c-fs-dd-conditions`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp-flowspec.html
- `spcor-1c-fs-keep-service`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp-flowspec.html
- `spcor-1c-fs-police-not-drop`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp-flowspec.html
- `spcor-1c-fs-redirect-vrf`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp-flowspec.html
- `spcor-1c-fs-revalidation`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp-flowspec.html
- `spcor-1c-mac-first-side`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/implementing-macsec-encryption.html
- `spcor-1c-mac-scope`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/macsec/configuration/xe-17/macsec-xe-17-book/m_wan_macsec_MKA_support_enhancements.html ; https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/implementing-macsec-encryption.html
- `spcor-1c-mac-session-pending`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/implementing-macsec-encryption.html
- `spcor-1c-mac-tag-in-clear`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/macsec/configuration/xe-17/macsec-xe-17-book/m_wan_macsec_MKA_support_enhancements.html
- `spcor-1c-mac-zero-peers`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/implementing-macsec-encryption.html
- `spcor-1c-rtbh-dd-parts`: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-route-filtering-and-policy-enforcement/remotely-triggered-blackhole-filtering.html ; https://www.cisco.com/c/en/us/support/docs/routers/asr-9000-series-aggregation-services-routers/116386-configure-asr9000-00.html
- `spcor-1c-rtbh-not-discarded`: https://www.cisco.com/c/en/us/support/docs/routers/asr-9000-series-aggregation-services-routers/116386-configure-asr9000-00.html ; https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/bgp-config-cisco8000/r-wrapper-route-filtering-and-policy-enforcement/remotely-triggered-blackhole-filtering.html
- `spcor-1c-rtbh-source-no-urpf`: https://www.cisco.com/c/en/us/support/docs/routers/asr-9000-series-aggregation-services-routers/116386-configure-asr9000-00.html
- `spcor-1c-urpf-loose-limit`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/Implementing-cisco-express-forwarding.html
- `spcor-1c-urpf-loose-two-drops`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/Implementing-cisco-express-forwarding.html
- `spcor-1c-urpf-rpf-drops`: https://www.cisco.com/c/en/us/support/docs/routers/asr-9000-series-aggregation-services-routers/116386-configure-asr9000-00.html ; https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/Implementing-cisco-express-forwarding.html
- `spcor-1c-urpf-strict-allow-default`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/Implementing-cisco-express-forwarding.html
- `spcor-1c-urpf-strict-places`: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/ip-addresses/configuration/guide/b-ip-addresses-cg-asr9000-26xx/Implementing-cisco-express-forwarding.html
- `spcor-1c-urpf-xe-acl-not-read`: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/interface/command/ir-cr-book/ir-i1.html

## Doubts of the Q- reports, settled

- 1a-1: the long titles of the www.cisco.com HTML pages of lot 1a were checked on the pages: right. The two PDF titles weren't reopened.
- 1a-2: the page says that a second IOS process can be enabled on the ASR 1002 or 1004, and that it runs on the standby route processor when there are two. The stem places both processes on the same route processor.
- 1a-6: the command reference says that the Job Id stays constant, that the PID changes and that the first start counts as 1.
- 1a-7: DEPLOYED, ACTIVATED and RUNNING, and the two columns of the list, are on the page.
- 1a, `xr-rollback-target-id` and `xr-one-refused-item`: "existed before the configuration specified", pseudo-atomic default, and the refusal of a task group named `bgp` are on the page.
- 1b-1: `label remote accept from ... for ...` is in the 26.x guide. The reset after a wider filter is in the command reference only (see the human review).
- 1b-2: the guide defines `Local` as a rate set for one node, and `Global` as a rate set for all.
- 1b-3: `ssh-default` covers "Packets from a new or newly established SSH session".
- 1b-4, 1b-5: order of the classes and `class-default` found (MQC chapter).
- 1b-6: the tolerance applies to a key that isn't active yet or has expired, in seconds, from 1 to 8640000.
- 1b-7: stem and RFC agree, single label. 1b-10, 1b-11: the stems give the rule.
- 1b-8: PBTS is applied at the input interface, and a tunnel without a class belongs to the default class.
- 1b-9: `redistribute connected` found on a Cisco page.
- 1c-1: "the link is locally secured (Tx)", loss of the peer because no MKA packet arrives.
- 1c-2: the router moves to the fallback key when the main keys don't match.
- 1c-3: the page gives the tag in the clear for the multiplexing of carrier services.
- 1c-4: two implicit permits for neighbor discovery confirmed. The order of the entries decides the rest.
- 1c-5: the stem shows all the routes that match. 1c-6: RFC 3704 (2.2) names the weight for this use.
- 1c-7: the counter names (`Null0 drops`, `No route drops`, `RPF drops`) are in the ASR 9000 note.
- 1c-8, 1c-9: the stems name the RFC or the HTTP standard.
- `1c-aaa-start-stop`: a notice at the beginning and one at the end, against one at the end only, confirmed in the AAA chapter.
- DS-TE: "identical bandwidth constraint models must be configured on all nodes" (Cisco); same TE-class mapping (Cisco and RFC 4124).

## Close pairs

Compared by objective across the three lots: `lpts-copp-unconfigured` / `multi-lpts-facts`, `external-link-next-hop` / `hidden-loopback`, `uniform-core-remark` / `uniform-single-operator`, `mam-admission` / `mam-no-preemption`, `urpf-loose-limit` / `urpf-loose-two-drops`, `rtbh-destination-effect` / `fs-keep-service` / `ddos-dd-reaction`, `xe-architecture-facts` / `xe-protocols-one-process`, `cnt-lost-measurements` / `cnt-ten-from-one-image`. The decision or the facts differ each time, and no pair gives opposite answers. Nothing rewritten.

## Not confirmed / left as is

- `1c-urpf-rpf-drops`: the counter `No Adjacency drops` wasn't in the extract. It decides nothing.
- `1b-allocation-list-name`, option b: the page says that a filter is removed without a reset of the session; it doesn't speak of its creation. The exhibit gives the cause.
- `1c-fs-all-conditions`: the page shows the length range with and without spaces around the dash. The answer doesn't depend on it.
- `1c-mac-session-pending`: the page doesn't name a key mismatch as a cause of `Pending`. It says that the CKN and the CAK must match on both ends, which is what the question asks.
- The PDFs, the ETSI, 3GPP and Docker pages and `namespaces(7)` weren't reopened: no doubt pointed to them.

## Priority for the human review

1. `1b-accept-filter-after-change`: the reset of the session comes from an older command reference (`label accept`); the 26.x guide documents the command of the exhibit without mentioning a reset.
2. `1c-urpf-weight-backup-link`: the method is in RFC 3704, no IOS XR page shows it with uRPF.
3. `1c-rtbh-default-route`: the scenario is composed; the Cisco paper only says that its variant by next hop is for routers without a default route.
4. `1a-xe-second-ios-process`: that both processes stop with their route processor or their kernel follows from their place.

## Chapter to complete / correct

- `16-control-plane-security`, section `bgp-authentication`: if the sentence "a key without a lifetime is invalid" is added (Q-spcor-1b), say also that IOS XR rejects it during configuration. https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/system-security/configuration/guide/b-system-security-cg-asr9000-26xx/implementing-keychain-management.html
- `12-ios-xe-ios-xr`, section `ios-xe-architecture`, sentence "The router can start from this single file, or from the extracted subpackages." (raised by QZ-spcor-12): confirmed that the page says that the subpackages are consolidated into a monolithic package from IOS XE 17.5. It doesn't say whether starting from subpackages remains possible: limit the sentence to earlier releases. https://www.cisco.com/c/en/us/td/docs/routers/asr1000/software/configuration/xe-17/asr1000-sw-config-xe-17/software_packaging_architecture-1.html

## Access and rules

Each www.cisco.com WebFetch was alone in its message. The WebFetch tool returns extracts, not the full text. No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
