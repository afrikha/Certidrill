# Q-dccor-5a — questions DCCOR, domain `security`, objectives 5.1.1–5.1.5

55 files `content/dccor/questions/security/dccor-5a-*.yaml`, all `draft`, English only. Validator: `55 files, 0 problem(s). Types: single=40 multi=9 dragdrop=4 ordering=2`.

- Per objective: 11 each for 5.1.1, 5.1.2, 5.1.3, 5.1.4 and 5.1.5.
- Types: single 40, multi 9 (8 "Choose two." with 5 options, 1 "Choose three." with 6 options), dragdrop 4 (AAA login controls, ACI filter options, keychain types, MACsec policy commands), ordering 2 (DHCP exchange then IPSG binding, type-6 key encryption procedure).
- Difficulty: 14 easy, 27 medium, 14 hard.
- Single answers spread: a 9, b 10, c 11, d 10.
- Exhibits: 18 questions. Configuration exhibits and entered commands, plus output exhibits that follow layouts seen on the fetched pages: `show role name`, `show zoning-rule` (Contract Guide), `show ip arp inspection statistics vlan`, `show ip dhcp snooping binding`, `show macsec policy`, `show macsec mka session interface`.
- No overlap with the dccor-5b (UCS) and dccor-5c (MDS) batches: questions only cover NX-OS, APIC and the ACI Contract Guide.

## Sources fetched

- Nexus 9000 NX-OS Security Configuration Guide 10.6(x): Configuring AAA, Configuring TACACS+, Configuring RADIUS, Configuring User Accounts and RBAC, Configuring DHCP, Configuring Dynamic ARP Inspection, Configuring IP Source Guard, Configuring IPv6 First Hop Security, Configuring Keychain Management, Configure MACsec.
- Nexus 9000 NX-OS Unicast Routing Configuration Guide 10.6(x): OSPFv2, Configuring HSRP, Configure VRRP, EIGRP, BGP (TCP-AO).
- Cisco APIC Security Configuration Guide 6.2(x): user access/authorization, AV pairs, login domains, security domains, taboo contracts, security policy enforcement, ESG pages (ESG, selectors, contracts, guidelines), first-hop security.
- Cisco ACI Contract Guide White Paper.

## Contradictions in the sources (no correct answer depends on them)

- TACACS+ dead timer: written `tacacs-server deadtime` (1–1440) and `tacacs-server dead-time` (0–1440). Not asked.
- AAA bypass user: written `aaa bypass user` and `aaa bypass-user`. Not asked.
- MACsec on port channels: the guidelines list Layer 2 and Layer 3 port channels as supported, but another passage says that since 9.3(1) MACsec cannot be applied directly on the port-channel interface. Not asked.
- MACsec AES_128_CMAC interoperability: one passage names 9.2(1), another 7.0(3)I7(2). Not asked.
- Contract Guide inter-VRF scope: "must be application, tenant, or global" next to "must be tenant or global" for EPGs of different application profiles. dccor-5a-aci-scope-global uses the cross-tenant case (Global, stated in both places); dccor-5a-aci-vzany-intervrf uses Tenant scope inside one tenant, which both passages allow.
- DAI `ip` validation: the page lists the invalid addresses as "192.0.2.1, 192.0.2.2" (looks like a placeholder). Not quoted; dccor-5a-dai-validate uses only src-mac and dst-mac.
- OSPFv2 key ID: 1–255 for `ip ospf message-digest-key`, 0–255 for keychain keys used by OSPFv2. dccor-5a-ospf-keyid-range uses keys 300/301, outside both ranges, and quotes the keychain note (0–255).
- APIC fallback login domain: "APIC#fallback\\username" in the guide, `apic#fallback\\admin` in the course chapter. Not asked.
- `encryption re-encrypt obfuscated` is shown at the global configuration prompt on the keychain page and at the EXEC prompt on the BGP page. dccor-5a-order-type6-keys follows the keychain page steps (key config-key, configure terminal, feature, re-encrypt, copy).
- Pipeline items avoided: NX-API defaults, RoCE/PFC (the MACsec PFC limitation is not used either), MDS rule order, APIC default role without AV pair, vzAny with preferred group, IPv6 FHS prompts and show outputs, IPv6 snooping default level, MACsec user-policy cipher default (only the system-default policy value, GCM-AES-XPN-256 as displayed, is used in dccor-5a-macsec-basics), `arp-ether` double-wide, classic keychain "youngest key".

## Points to review

- dccor-5a-aaa-console-override relies on one sentence of the AAA guide: modifying the default login method without `local` overrides the console method.
- dccor-5a-ospf-keychain-cmds: the guide example uses `ip ospf authentication message-digest` plus `ip ospf authentication key-chain`; the guide does not say whether the first command is strictly required.
- dccor-5a-dai-stats: the meaning of the DHCP Drops counter is taken from the Cisco example (ARP for an address with no binding raises DHCP Drops and a DHCP_SNOOPING_DENY log); the guide has no counter definitions.
- dccor-5a-hsrp-keychain states that the switches run HSRP version 2, because the guide says version 2 adds MD5 support.
- dccor-5a-macsec-fallback-status reuses the MAC address and layout of the guide's `show macsec mka session interface` example.
- dccor-5a-aci-zoning-isolation and dccor-5a-aci-taboo-direction reuse the Contract Guide zoning-rule examples (aligned columns, leaf renamed Leaf101).
