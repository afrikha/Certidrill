# C-wlsi-9 — chapters 82 and 83 (2026-12-23)

## Files
- `content/wlsi/course/chapters/82-ap-authentication-dot1x.en.md` (8.2.1): 2173 words.
- `content/wlsi/course/chapters/83-control-plane-protection.en.md` (8.3.1): 2138 words.
- `npx tsx factory/check-cert.ts wlsi 82-ap-authentication-dot1x 83-control-plane-protection`: referential OK, 0 problem for the two chapters.

## Sources opened (WebFetch: extracts chosen by a tool, not whole pages)
`CG/` = `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/`, `SD/` = `https://www.cisco.com/c/en/us/support/docs/`.
- `CG/m_data_dtls.html` (802.1X for access points: methods, limits, commands, `show` fields, two-port models)
- `SD/wireless/catalyst-9800-series-wireless-controllers/217848-configure-802-1x-supplicant-for-access-p.html`
- `SD/wireless/catalyst-9100-access-points/221127-configure-locally-significant-certificat.html`
- `CG/m_locally_significant_certificates.html` (first 100,000 characters)
- `SD/wireless/catalyst-9800-series-wireless-controllers/213916-catalyst-9800-wireless-controllers-ap-au.html`
- `CG/m_dns_based_acls.html` (where an ACL applies; punt ACL)
- `SD/ios-nx-os-software/ios-xe-17/221107-filter-traffic-destined-to-cisco-ios-xe.html` (`ip http access-class`, 403, guests)
- `CG/m_eff_image_upgrade_ewlc.html` (access point subnets in the HTTP access class)
- `CG/m-acl-and-traffic-filtering-on-ap.html` (ACL pushed to the access point)
- `SD/wireless/catalyst-9800-series-wireless-controllers/221965-troubleshoot-wireless-lan-controller-cpu.html` (punt policers, wireless CAC, exclusion)
- `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/release-notes/rn-17-18-9800.html` (port matrix)
- `https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html` (characters 0 to 200,000)
- `SD/ip/telnet/200718-Configure-Telnet-SSH-Access-to-Device-wi.html` (`vrf-also`)
- `https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1715/b_1715_programmability_cg/netconf-and-restconf-service-level-acls.html`
- `https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-plcshp-ctrl-pln-plc-0.html`, `https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/https/configuration/xe-17/https-xe-17-book/HTTP_1-1_Web_Server_and_Client.html`, `https://sec.cloudapps.cisco.com/security/center/resources/IOS_XE_hardening`

## New for the question writers
- 8.3 has documented 9800 material after all: punt policers (`show platform software punt-policer`, `drop-only`), wireless CAC (80 / 85 / 89 %), client exclusion, HTTP access class, NETCONF ACL. **Still no CoPP configuration command for the 9800**: chapter 83 gives CoPP as an IOS XE principle, without a command.
- ACL form by service: VTY IPv4 = numbered (as in ENCOR), HTTP = number or `ipv4` with a name, NETCONF = named only.

## Doubts (no question may depend on them)
1. **Host mode for 802.1X**: note 217848 says multi-host only when the access point switches locally; the 17.18 guide requires it for every model with two Ethernet ports, and for a trunk. State the switching mode and "one Ethernet port" or "two" in the stem.
2. **SVI ACL and traffic to the controller itself**: the guide says that an ACL on an SVI is evaluated "only against traffic routed through the interface", and that the physical interface method "also restricts traffic on the controller management plane, along with SVI interface application". It isn't clear whether an SVI ACL filters packets sent to the SVI address. The best practices guide recommends ACLs on client SVIs so that wired clients can't connect to the controller. No question on an ACL on the management SVI.
3. **Port channel**: the guide shows `ip access-group` on `GigabitEthernet1` only. No question with an ACL on a port channel or on `GigabitEthernet0`.
4. **HTTP access class and the service port**: no page read says whether a VRF keyword is needed. `vrf-also` was read for VTY lines only, in an IOS / IOS XE note, not a 9800 page.
5. **VTY access class and the web interface**: the best practices guide says that the web interface uses VTY lines. No page read says what a VTY access class does to web sessions.
6. **EAP-PEAP and `dot1x lsc-ap-auth-state`**: no page read gives the value needed for PEAP. Ask about it with EAP-TLS only.
7. **`capwap ap dot1x` recovery**: the 17.18 guide says "Use the ap dot1x command for recovery" without syntax. Safe recovery: disable 802.1X on the switch port.
8. **Same credentials "on the switch port"**: the guide's prerequisite says so; the credentials are checked by the RADIUS server (217848). Follow 217848.
9. **Wireless CAC**: the page doesn't say which messages are dropped at which level.
10. **NMSP** is UDP 16113 in the 17.18 port matrix, TCP in `A-wlsi.md`: left out of chapter 83, no question on the transport.
11. **Redirect ACL**: the ACL chapter says that its implicit deny drops traffic; note 213920 (chapter 62) says deny = no redirection. Follow chapter 62.
12. Access point output: the four lines in chapter 82 are extracts of the guide's samples with our names; `show authentication sessions` and the punt policer table are described in prose because their layout wasn't read exactly.

## Judgement of the author (not quoted from a page)
- Default single-host mode "is enough" for a local mode access point with a single cable: derived from 217848.
- The PEAP line of the requirement table, the rollout order, the method in section "Applying filters", and all cases and names.
- The infrastructure ACL of chapter 83 follows the pattern of the hardening guide, with invented addresses.

## Access and rules
- Every www.cisco.com page was fetched alone in its message, except one slip: the fetch of `m_eff_image_upgrade_ewlc.html` went with a local grep. No `curl` on that site, no refusal, no page saved. No instruction addressed to an AI in the extracts. No git, no sub-agent, `course.yaml` not edited.

## For the correction pass
- `references: []` in `course.yaml` for 82 and 83: the first three and the `221107`, `221965`, `m_dns_based_acls` pages are the best candidates.
