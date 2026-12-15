# C-dccor-7 — course chapters 44, 45, 51 and 52 (350-601 DCCOR v1.2), English only

Date: 2026-12-15. Files written (English only, no `.fr.md`):

- `content/dccor/course/chapters/44-poap-nexus-dashboard-intersight-powershell.en.md` (4.2.3, 4.2.4, 4.2.7, 4.2.5; 5 sections + key points)
- `content/dccor/course/chapters/45-ai-networking.en.md` (4.3.1; 5 sections + key points)
- `content/dccor/course/chapters/51-aaa-rbac.en.md` (5.1.1, 5.2.1, 5.3.1; 5 sections + key points)
- `content/dccor/course/chapters/52-aci-contracts-microsegmentation.en.md` (5.1.2; 4 sections + key points)

Word counts (`wc -w`, then without code blocks): 44 = 2,203 / 2,144; 45 = 2,033 / 1,876; 51 = 2,124 / 1,983; 52 = 1,845 / 1,731.

Checks:
- `npx tsx factory/check-cert.ts dccor 44-poap-nexus-dashboard-intersight-powershell 45-ai-networking 51-aaa-rbac 52-aci-contracts-microsegmentation` → referential OK, 0 course problems in these chapters (0 in all chapters).
- `npm run content:validate -- --cert dccor --course --chapters 44-…,45-…,51-…,52-…` → 62/62 objectives covered, 0 problems.

## Sources fetched (2026-12-15, full pages downloaded and read)

- NX-OS 10.6(x) Fundamentals guide, "Using PowerOn Auto Provisioning" (`m-using-poap.html`).
- NX-OS 10.6(x) QoS guide: priority flow control, network QoS, queuing and scheduling chapters (prompts `config-cmap-qos`, `config-pmap-c-que`, `config-pmap-nqos-c`, `config-sys-qos` taken from them); policy-driven DLB chapter.
- NX-OS 10.6(x) Security guide: AAA, TACACS+, RADIUS, user accounts and RBAC chapters.
- Cisco Data Center Networking Blueprint for AI/ML Applications, its CVD (QoS configuration used for the chapter 45 exhibit), the Nexus 9000 AI clusters white paper and the Nexus Dashboard AI networking white paper; RFC 3168 (rfc-editor.org); IEEE 802.1Qbb page (standards.ieee.org).
- Nexus Dashboard 4.3.x deployment guide (overview and requirements), 4.3.1 articles: exploring ND, understanding fabrics, AI/ML VXLAN fabric settings, templates overview and operations, Intersight integration, MCP server.
- APIC 6.2(x) Security Configuration Guide: user access/AAA, AV pair, login domains, security domains, contracts security model, policy enforcement, taboos, ESG pages (overview, selectors, precedence, contracts); Cisco ACI Contract Guide white paper.
- UCS Manager 4.3 Administration Management Guide: role-based access configuration and remote authentication chapters; UCS Manager 4.3 Privileges reference.
- MDS 9000 9.x Security Configuration Guide: user accounts and RBAC, external AAA server chapters.
- Intersight: Virtual Appliance getting started guide (settings: roles, organizations, API keys, OAuth2, expiry defaults), compute hardening guide white paper (form factors, Device Connector, claim code, RBAC, API), data sheet (licensing tiers, SDKs), automation at-a-glance (workflow designer).
- UCS Manager PowerTool User Guide 3.x (introduction, getting started); github.com/CiscoDevNet/intersight-powershell README.

## Doubts and points for review

1. **No-drop class limit**: the 10.6 PFC chapter says "up to three no-drop classes", the network-QoS chapter says "NX-OS does not allow more than 2 no-drop classes per policy-map". Chapter 45 gives no number ("keep to one or two"). No correct answer may depend on the limit.
2. **WRED on a no-drop class**: the QoS guide warns "Do not enable WRED on a no-drop class because it results in drops in the egress queue", while the CVD configures `random-detect … ecn` on the no-drop queue q3. Chapter 45 reports both and reads the warning as WRED drop mode; a question must not hinge on this.
3. **RoCEv2 DSCP**: the CVD uses DSCP 24 for RoCEv2 (CNP 48); the Nexus Dashboard AI fabric user-defined default is 26 (CNP 48). Chapter 45 says the value must match the NICs.
4. **ND PFC watchdog range**: the ND AI fabric settings page reads "101–1000ms" with a 100 ms default; the NX-OS guide gives 100–1000 ms. Chapter 45 uses the NX-OS range. The ND 800G option text also reads "400 Gb" (Cisco typo); not used.
5. **RoCEv2 UDP port 4791** was not found on any accepted source and is not stated.
6. **POAP HTTPS**: the setup step of the POAP chapter says "HTTPS is not supported" for the script URL, while secure POAP (10.2(3)F) uses an HTTPS script server. Chapter 44 attributes HTTPS only to secure POAP. The guide also says IPv6 classic POAP used "options 77 and 15", which are the user-class options; chapter 44 only gives the IPv4 options 66/67 for classic POAP.
7. **`boot poap enable` mode**: the configuration mode of this command was not seen in an example; chapter 44 gives it in prose only, not with a prompt.
8. **Intersight Help Center** (intersight.com/help) is rendered with JavaScript and could not be read. Intersight RBAC, API key and expiry facts come from the cisco.com Virtual Appliance guide (appliance account settings: API key and OAuth2 default expiry 180 days, maximum 360) and the hardening guide. The name "Intersight Cloud Orchestrator" is not used: current Cisco pages say "workflow designer" (Advantage tier).
9. **Intersight.PowerShell filters**: the README shows `-Filter` with an unusual quoting; chapter 44 uses only `-Name`, `-Type`, `-Top` and `-Skip` examples seen in the README.
10. **MDS rule order**: the MDS 9.x guide says "rule 1 is applied before rule 2", while the Nexus 10.6 guide says rules are applied in descending order (higher number wins). Chapter 51 states the order only for Nexus. The MDS VSAN policy note still names the ENTERPRISE_PKG license (chapter 54 calls it the Advantage or Premier tier, formerly ENTERPRISE_PKG).
11. **RADIUS command authorization**: the NX-OS guide documents command authorization for TACACS+ only; chapter 51 says it is "not offered by the NX-OS guide" for RADIUS rather than "impossible".
12. **APIC default role for remote users** without an AV pair was not verified and is not stated.
13. **vzAny with preferred group**: a Multi-Site guide snippet says they must not be enabled together in the same VRF; not fetched in full and not stated in chapter 52.
14. **Zoning-rule exhibit**: chapter 52 shows four of the six rows of the Contract Guide `show zoning-rule` example, with its exact layout and values (prompt `Pod1-Leaf1#` kept from Cisco).
15. developer.cisco.com doc pages were not used (they redirect); the chapters cite cisco.com guides only, plus rfc-editor.org and github.com/CiscoDevNet.
