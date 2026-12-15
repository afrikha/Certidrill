# QZ-scor-14-vpn-deployment-types — quiz report (2026-12-15)

File: `content/scor/quizzes/14-vpn-deployment-types.yaml`, 10 questions `scor-qz-14-01` to `-10`, objective 1.6.1, English only.

- Types: 7 single, 1 multi (choose three, position 6), 1 dragdrop (position 7), 1 ordering (position 8). Difficulty 1, 1, 2, 2, 2, then 3 × 5.
- Check: `npx tsx factory/check-quiz.ts scor 14-vpn-deployment-types` → 0 problem(s), 0 warning(s), before and after the candidate reread. `content:validate --cert scor` reports nothing for this file (its 21 problems are quizzes of other chapters not written yet).

## Decisions tested (none repeats one of the 22 mock-exam 1.6.1 questions)

1. Route-based classification of a static VTI with a static route (the chapter's "route-based is not routing protocol" trap).
2. NHRP's role in DMVPN with dynamic spoke addresses.
3. GETVPN redundancy: cooperative key servers.
4. DMVPN spokes behind NAT: IPsec transport mode (Cisco's NAT-transparency-aware DMVPN).
5. Dynamic VTI life cycle: features set on a virtual access interface are lost; they belong on the virtual template.
6. Firewall in front of an IKEv2 hub with NATed and non-NATed branches: UDP 500, UDP 4500, ESP (IP 50).
7. FTD remote access (SSL kept): DTLS, dynamic split tunneling by domain, split exclude by access list, SAML 2.0.
8. DMVPN phase 3 spoke-to-spoke sequence (single-subnet overlay).
9. Remote access with the Windows built-in IKEv2 client and EAP to RADIUS: FlexVPN server, not FTD (Secure Client only), not PSK.
10. FlexVPN spoke-to-spoke failure: the spoke lacks the virtual template named by `ip nhrp shortcut virtual-template 1` (config exhibit in the layout of TAC doc 223120).

## Sources fetched (2026-12-15)

IOS XE VTI guide (xe-16), DMVPN guide (xe-16), GET VPN guide (xe-16), FlexVPN server guide (17.x), TAC 223120 (FlexVPN), TAC 222760 (FlexVPN spoke to spoke via EIGRP), TAC 214728 (multi-SA VTI), TAC 220217 and 211292 (DMVPN phase 3), TAC 218427 (phase 3 redirects), FMC 7.6 remote access VPN and site-to-site VPN chapters, ASA 9.17 release notes, RFC 7296, RFC 4303, RFC 4302.

## Chapter and mock exam: points out of date or imprecise (for FIX-scor-course)

- **Crypto maps announced end of life.** TAC 214728 (updated 2022): "Cisco announced the end-of-life dates for the Cisco IPsec Static Crypto Map and Dynamic Crypto Map feature in Cisco IOS XE Release 17.6." Chapter 14 (and its "Choosing a deployment type" table, which offers "crypto map or VTI" for a third-party peer) presents crypto maps as a current option without this note. The quiz never makes a crypto map the correct answer.
- **Static VTI "single SA, IP any any" is no longer the whole story.** Since IOS XE 16.12, a multi-SA static VTI (`tunnel protection ipsec policy ipv4 <ACL>`) interoperates with crypto map and other policy-based peers (TAC 214728). The xe-16 VTI guide's restriction, which the chapter and mock question `scor-1c-vpn-svti-any-any-flow` repeat, applies to the plain static VTI only. The mock question stays correct (its exhibit has no IPsec policy), but the chapter's sVTI row and its exam tip ("a VTI if the partner supports route-based tunnels") should mention the multi-SA VTI. No quiz answer depends on it.
- **Reason given for DMVPN transport mode.** The chapter says transport mode is recommended "because GRE already provides the outer header"; the fetched DMVPN guide states the recommendation and ties it to NAT-transparency-aware DMVPN (NHRP learns the NAT public address only with transport mode), without giving the GRE reason. Question 4 uses only the documented reason.
- **FTD clientless access.** The chapter's trap says that browser-only access without a client "cannot be met by FTD remote access VPN". That is true of remote access VPN, but the mock question `scor-1c-zt-ftd-clientless-ztna` (1.8.1) teaches clientless ZTNA on FTD 7.6 (Zero Trust Application Policy). A learner may read the chapter as "FTD cannot give browser-only access at all": a cross-reference to the zero-trust chapter would help. I dropped a planned question on this for that reason.
- **FlexVPN examples use GRE with a transport-mode transform set** (TACs 222760 and 223120 virtual templates have no `tunnel mode ipsec ipv4`), while the chapter says a VTI's transform set must be in tunnel mode. Both are consistent (the tunnel-mode restriction is for IPsec-mode VTIs), but the chapter could say that FlexVPN tunnels default to GRE encapsulation. No quiz answer depends on it.

## Doubts and unverified points

- Question 9: the IOS XE 17.x FlexVPN server guide names the "Microsoft Windows7 IKEv2 client" in its list of supported remote access clients. The stem says "the IKEv2 VPN client built into Windows" and the explanation says the guide lists the Microsoft Windows IKEv2 client. I found no Cisco page naming a current Windows version.
- Question 8: the sequence follows TAC 211292 (hierarchical design, whose flow I reduced to a single hub) and TAC 220217 (in a single-subnet overlay the target spoke builds the IPsec tunnel and sends the resolution reply over it). In the FlexVPN variant (TAC 222760) both spokes send resolution requests; the DMVPN question only follows SPOKE1's side.
- Question 10: the fix (a Virtual-Template1 on the spoke plus `virtual-template 1` in its IKEv2 profile) is taken from TAC 223120, whose spoke-to-spoke spoke configuration adds exactly these lines ("Specify Virtual-Template1 for dVTIs that are created to support NHRP shortcuts"), and from TAC 222760 (the spoke receiving the resolution request uses the virtual template number to create the virtual access interface). No command reference was fetched for `ip nhrp shortcut virtual-template`. The pipeline note that `ip nhrp shortcut` is enabled by default since IOS XE 16.6.2 concerns the DMVPN interface command, not this keyword form; no answer depends on that default.
- Question 6 states in the stem that the routers send plain ESP when no NAT is detected: RFC 7296 lets either side choose UDP encapsulation in that case, so the constraint is needed for the answer to be unique.
- The pipeline's logged contradictions (NHRP holdtime and other NHRP defaults, RADIUS ports, `test aaa`, dynamic VTI tunnel source, UDP 4500 trap of ch13) are not used by any question.
