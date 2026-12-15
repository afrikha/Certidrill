# QZ-scor-41-sse-sase-private-access — end-of-chapter quiz, SCOR chapter 41

Date: 2026-12-15. File: `content/scor/quizzes/41-sse-sase-private-access.yaml`, 10 questions, English only, all `draft`.

- Objectives: 4.1.1 ×2 (Q1, Q3), 4.3.1 ×8.
- Types: 6 single (Q1, Q2, Q4, Q5, Q6, Q8), 2 multi "Choose two." (Q3, Q9), 1 ordering (Q7), 1 dragdrop (Q10). Positions 6–10: single, ordering, single, multi, dragdrop.
- Difficulty: 1, 1, 2, 2, 2, then 3 ×5.
- Check: `npx tsx factory/check-quiz.ts scor 41-sse-sase-private-access` → 0 problem(s), 0 warning(s), before and after the candidate reread.

## Not in the mock exam

All 44 bank questions on 4.1.1 and 4.3.1 (`content/scor/questions/sse/scor-4a-*`) were read. The quiz tests other decisions: Secure Access alone is SSE, not SASE (Q1); internal DNS server for an FQDN resource (Q2); Cisco's reasons to enable VPN alongside ZTA (Q3); browser-based posture profile options (Q4); connector DTLS/TLS fallback (Q5); per-tunnel 1 Gbps limit and ECMP (Q6); evaluation trace ending in an IPS block (Q7); empty private resource group drops the rule (Q8); certificate plus global decryption for IPS on client-based ZTA (Q9); most specific match enforcement mode (Q10).

## Sources fetched (2026-12-15)

Secure Access help as plain HTML (`https://securitydocs.cisco.com/docs/csa/olh/<id>.dita`): 118770, 118806, 118824, 118900, 118903, 118919, 118961, 118962, 119016, 119686, 119699, 119976, 119977, 119994, 120008, 120419, 120435, 120499, 120500, 120520, 120522, 120528, 120547, 120556, 120559, 120564, 120565, 120568, 120572, 120582, 120675, 120723, 120766, 121421, 122247, 140158, 154996, 160823, 169943, 169945. www.cisco.com: "What Is SASE? [Definition & core components]", "Cisco Secure Access" product page, SASE/SSE Architecture Guide.

## Pipeline notes respected

No answer uses the DLP classification count, IPS signature-list order, Investigate scores, RADIUS ports, Trust Monitor or zero-trust product mapping. The DPD values (156 s vs 150 s example) are not used. IPS profiles are given invented names (IPS-Corp), never a signature-list name.

## Doubts and points for review

1. **Q10, port in resource selection**: the most specific match page says duplicates are resources with "identical IP/FQDN, port and protocol", so port and protocol are part of a resource. Q10 t2 (SSH on TCP 22 to a host covered by Git = TCP 443 only and Eng-Net = any TCP port) assumes Git cannot be selected for TCP 22 traffic and Eng-Net is. This follows from the definition, but no page shows this exact example.
2. **Q7, IPS block**: "Her request carries a known threat that IPS-Corp is configured to block" stays generic; the per-signature actions of Secure Access IPS profiles were not checked. The Rule Action page confirms that an allowed flow that fails the rule's security controls is blocked.
3. **Q6**: the chapter gives "more with several tunnels (ECMP, up to 10 tunnels)". The ECMP page adds conditions the chapter lacks; the explanation mentions only the unique source IP / UDP source port per tunnel. The distractor "primary and secondary tunnels at the same time" is wrong by arithmetic (2 × 1 Gbps < 2.5 Gbps) and because ECMP spreads traffic across primary tunnels only.
4. **Q1**: "Meraki SD-WAN" comes from the Secure Access product page ("The integration of Meraki SD-WAN and Cisco Secure Access (SSE)…"); the SSE = security-services portion of SASE wording comes from the Cisco SASE page.

## Chapter 41 points for FIX-scor-course (not edited)

- **Menu path**: the chapter says the package is shown on Admin > Subscription; "About ZTA Private Access Enforcement" (120500) says Admin > Licensing. Check and correct.
- **Connectors, DTLS**: the chapter says connections fall back to TLS if UDP is blocked. Cisco also says DTLS and TLS connections must come from the same originating IP address, otherwise TLS is used with much lower throughput (120766). Worth adding (egress NAT with several public addresses).
- **ECMP** (154996): ECMP works only across tunnels of one network tunnel group (not across groups); network tunnel groups configured for NAT do not support ECMP for private access; each tunnel needs a unique source IP / UDP source port (or name suffix +1, +2…); stateless ECMP may return a flow on another tunnel. The chapter gives none of these.
- **Posture timeouts**: the 5-minute refresh and 15-minute stale values "are not applicable for mobile ZTA" (118919); the chapter states them without this limit.
- **Sources with ZTA-enrolled devices**: rule-level IPS and security profiles are not compatible with private access rules whose source is ZTA-enrolled devices, and Cisco does not recommend the combination (120556). The chapter lists endpoint devices as sources without this caveat.
- **Rule defaults**: a rule set to use a default keeps following the default when it changes (120564); possible addition to the troubleshooting table.
- **Unverified chapter statement**: "the action cannot be changed after saving (create a new rule)" was not found on the pages read (Rule Action 120547 does not say it). No quiz answer depends on it.
- **Supported IPsec Parameters** (120435): PFS may make the tunnel fail to rekey; IP fragmentation is not supported; IKE fragmentation (RFC 7383) is enabled. Optional additions to the tunnel table.

## Mock-exam questions

No bank question read for 4.1.1/4.3.1 was found wrong against the pages above.
