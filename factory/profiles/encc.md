# Cisco CCNP Enterprise concentration exam (300-440 ENCC v1.0) — exam profile

- **Format** (checked 2026-12-22): 300-440 ENCC v1.0, topics reworded July 2025, no newer version announced; 90 minutes; English and Japanese (Certidrill: **English only**); US$300; "performance-based questions, multiple choice, and drag-and-drop"; pass/fail; question count and passing score unpublished. Certidrill: 55–65 questions, pass at 80 %; single, multi, dragdrop, ordering, all or nothing. Exhibits ≤ 15 lines: requirement tables, IOS XE configuration, `show` and debug output, cloud-side settings as tables; SD-WAN Manager screens in prose. Only layouts seen in documentation.
- **Releases**: IOS XE 17.15 and later; Catalyst SD-WAN 20.15 / 26.x.
- **Level**: professional. ENCOR knowledge is assumed. Recommend, configure, diagnose.
- **Stems**: 2–5 sentences plus an exhibit, then a precise question. Domain 2: business and technical requirements, then the one model that follows from them. Domain 5: symptom and output. Provider values (speeds, limits) are given in the stem.
- **Core topics**: internet, private and SaaS access models; availability, bandwidth, compliance and cloud security choices; IKEv2 tunnels to AWS, Azure, Google Cloud, Catalyst 8000V and Secure Access, BGP, OSPF, static routes; Cloud OnRamp, SSE, SD-WAN policies; diagnosis of each.
- **Classic traps**:
  - Design: a private circuit isn't encrypted by default; private, public and transit virtual interfaces; private and Microsoft peering; ExpressRoute isn't the default advice for Microsoft 365; DIA against backhaul; a provider's FedRAMP status doesn't cover the customer's design.
  - Tunnels: an AWS VPN connection has two tunnels; no GRE inside AWS Site-to-Site VPN (GRE belongs to Transit Gateway Connect); IKE identity and UDP 4500 behind NAT; proposals, PFS; policy-based selectors against a VTI; MTU and MSS.
  - Routing: APIPA peers and eBGP multihop; with APIPA, the on-premises router starts BGP to Azure; ECMP and asymmetric return (AWS: transit gateway with BGP, not virtual private gateway); a more specific prefix beats AS-path prepending; route limits; iBGP routes aren't redistributed into OSPF by default; redistribution loops, tags; default route through the tunnel that carries it (recursive routing).
  - SD-WAN: service VPN against transport VPN; private colors and private addresses; centralized against localized policy; policy direction; a failed SIG tracker while IPsec stays up.
  - Cloud security: security groups (stateful) against network ACLs (stateless); hub inspection of east/west traffic and symmetric paths.
- **Out of scope**: application deployment, cloud certifications' own subjects, prices, hardware models, Oracle and Alibaba clouds, SD-WAN onboarding.
- **Difficulty**: 25 % easy, 50 % medium, 25 % hard (one detail decides).
- **Names checked on 2026-12-22**: SD-WAN Manager, Controller, Validator (formerly vManage, vSmart, vBond); Catalyst 8000V (replaces CSR 1000v); Cloud OnRamp for Multicloud (replaces Cloud OnRamp for IaaS); Cisco Secure Access (replaces Umbrella SIG, end of sale 2027-01-31); Cloud NGFW; Microsoft Entra ID. Former names are never a correct answer.
