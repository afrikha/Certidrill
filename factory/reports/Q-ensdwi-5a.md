# Q-ensdwi-5a — questions ENSDWI, domain `security`, objectives 5.1.1, 5.2.1–5.2.6, 5.3.1

54 files `content/ensdwi/questions/security/ensdwi-5a-*.yaml`, all `draft`, English only (no `fr` key).
Checks: `CERT=ensdwi npx tsx factory/validate.ts --prefix ensdwi-5a-` → `54 files, 0 problem(s)`; `npm run content:validate -- --cert ensdwi --prefix ensdwi-5a-` → `54 files, 0 problem(s), 0 warning(s)`.

- Per objective: 5.1.1 = 20, 5.2.1 to 5.2.6 = 4 each, 5.3.1 = 10.
- Types: single 39, multi 9 (8 choose two, 1 choose three), dragdrop 4, ordering 2.
- Difficulty: 14 easy, 26 medium, 14 hard.
- Single answers spread: a 10, b 11, c 9, d 9. Checked that the correct option is not noticeably the longest one.
- Exhibits: 17 of 54 (```text blocks).
- Current names only (SD-WAN Manager, SD-WAN Controller, SD-WAN Validator); "formerly vSmart/vBond" appears only in ensdwi-5a-si-service-ids and ensdwi-5a-si-service-routes.

## Sources fetched (2026-12-22, release 26.x and later pages, plus the IOS XE qualified command reference)

Policies configuration guide 26.x: Service chaining in Cisco SD-WAN; Configure service chaining; Monitor service chaining; Service insertion; Restrictions for service insertion; Traffic steering to a service chain; Fall back and restrict behavior configuration for service chain traffic; Configure service chain actions in a data policy; Configure path preference; Service chaining trusted and untrusted traffic; Service insertion configuration methods; How service chains share across user VPNs.
Security configuration guide 26.x: Security Overview; Enterprise Firewall with Application Awareness; Intrusion Prevention System; URL Filtering; Advanced Malware Protection; SSL/TLS Proxy for Decryption of TLS Traffic; Cisco TrustSec Integration; Cisco Umbrella Integration (also read: Security Virtual Image, UTD resource profiles, Regular Expression for URL Filtering and DNS Security, OMP Prefixes for IP-SGT Binding).
Qualified command reference: Service Insertion Commands; Zone Based Firewall Commands.

## Exhibit layouts (each follows a layout seen on a fetched page)

- Control policy with `set service FW vpn 10` (si-site-list-wrong, si-route-rewrite): Configure service chaining.
- Traceroute hub → firewall → hub → spoke (si-traceroute): Monitor service chaining.
- Data policy and interface ACL with `set service-chain … {restrict|fallback}` (sc-restrict, sc-egress-acl): Traffic steering to a service chain / restrict and fallback templates.
- `Device(config-…)#` prompt sequences for `service-chain`, `service`, `sequence`, `service-transport-ha-pair`, `service-chain-affect-bfd` (sc-sequence, sc-ha-pair-rx, sc-affect-bfd): Service Insertion Commands examples.
- `attribute trust-posture` block (sc-trust-posture): Service chaining trusted and untrusted traffic (the example block repeated for a second HA pair).
- `zone security` / `zone-pair security … source self destination WAN` (fw-self-zone): ZBF command reference example and `zone-pair security` syntax (`self` allowed).
- `show sdwan zbfw zonepair-statistics` (fw-class-default): firewall guide output, counters lines trimmed.
- `show sslproxy status` (tls-expired-cert): TLS proxy guide output, excerpt.
- Subinterface with `cts manual` / `policy static sgt` and SGACL lines (ts-trusted-off, ts-egress-enforcement): TrustSec guide examples (addresses changed to RFC 1918, `trusted` removed on purpose in ts-trusted-off).
- `parameter-map type umbrella global` per-VRF block, `show umbrella config`, data policy with `redirect-dns umbrella` and `nat use-vpn 0` (dns-vrf-options, dns-dnscrypt-size, dns-redirect-order): Umbrella integration guide (sample token line left out; sequences swapped on purpose in dns-redirect-order).

## Deviations and doubts

- `policy static sgt 2` without `trusted` (ts-trusted-off): the guide shows the line with `trusted`; the version without it relies on the Propagate On / SGT / Trusted Off row of the TrustSec propagation table ("overrides the incoming SGT from LAN to WAN"). Reviewer should confirm the CLI form.
- The command reference example enters `service-chain-vrf` in `config-sdwan` mode in one sample and in `config-service-chain-SC1` in another; the exhibits use `config-service-chain-SC1`, as in the `service-chain-vrf` page.
- The service chaining page says the Validator applies the policy outbound; questions say SD-WAN Controller (pipeline note).
- The command reference says "up to 16 service chains in a Cisco Catalyst SD-WAN network" while the chapter says per device: no question uses that number. The 64 vs 256 limits (bypass list, FQDN) are not used either.
- "IDP" is kept as the service name only (service ID 3), without expanding it.
- IPS failure mode: the guide gives no default, so no question depends on one.
- The pxGrid distractor (ts-mechanisms) is explained with the identity-based firewall section of the firewall guide (pxGrid is how SD-WAN Manager and the Controllers retrieve user and user-group data from ISE).
- AMP keeps the "Threat Grid" name used by the 26.x guide.
- sc-restrictions: the "service chain sharing" distractor relies on "How service chains share across user VPNs" (a single service chain VPN can serve several user VPNs without extra configuration).
