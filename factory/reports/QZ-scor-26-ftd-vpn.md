# QZ-scor-26-ftd-vpn: end-of-chapter quiz, SCOR chapter 26-ftd-vpn

File: `content/scor/quizzes/26-ftd-vpn.yaml`, 10 questions, `scor-qz-26-01` to `-10`, English only. `npx tsx factory/check-quiz.ts scor 26-ftd-vpn` gave 0 problem(s) and 0 warning(s), both before and after the candidate reread.

- Objectives: 2.9.1 x6 (Q1, Q3, Q4, Q5, Q7, Q8), 2.10.1 x4 (Q2, Q6, Q9, Q10).
- Types: 6 single, 2 multi (Choose two, 5 options), 1 dragdrop (4 targets, 3 statuses, reuse), 1 ordering (5 of 7). Positions 6 to 10 are dragdrop, single, ordering, multi and multi.
- Difficulty: 1, 1, 2, 2, 2, then 3 x 5.
- Topics: hub-and-spoke choice; inbound IPsec counters; AD authentication with RADIUS authorization (the authorization server must be selected); access control rule for RA traffic (outside to inside, VPN pool as source); device certificate that identifies the gateway; dashboard statuses (route-based Active with no traffic, policy-based No Active Data, Inactive); sysopt permit-vpn plus a VPN filter to restrict by port; route-based P2P build order (sysopt and protected-network distractors); new subnet missing from the protected networks with an extranet peer (both sides must change); counters read on both peers (encaps 120 / decaps 0 against encaps 0 / decaps 120).
- Bank overlap: I read all 54 bank questions on 2.9.1 and 2.10.1. None of their decisions is reused. The bank already covers full mesh, extranet, automatic PSK, PFS, lifetimes, the IKE policy rules, NAT exemption for S2S, sysopt with inspection required, the backup VTI, DVTI, wizard order, address order, split tunneling, DAP, the notify mapping, encaps-only and decaps-only on one peer, UDP 500, the dashboard's 5-minute delay, packet tracer, DART and the syslog classes.

## Sources fetched (2026-12-15)

- FMC 7.6 device configuration guide: Site-to-Site VPN (secure-connections-s2s) and Remote Access VPN (secure-connections-remote-access), downloaded in full and read as text.
- FTD command reference "show c" (s_3: example outputs of `show crypto ikev2 sa detail` and `show crypto ipsec sa`) and "show s - sz" (s_8, not cited).
- RFC 7296 (TS_UNACCEPTABLE, section 2.9).

## Exhibits

The Q9 and Q10 exhibits use only lines that appear in the command reference examples of `show crypto ipsec sa`: interface, local/remote ident, current_peer, the #pkts encaps/decaps lines, and local/remote crypto endpt. with /500. As in the chapter, they are subsets of those lines with documentation addresses. The "Crypto map tag" line is left out.

## Doubts and choices

1. Q10, option e and the PAT question. I did not use "the peer's PAT translates the replies" as a correct cause. I could not confirm on a fetched Cisco page that dynamic PAT translates the replies of a connection that arrived through the tunnel. Bank question `scor-2e-ts-decaps-no-encaps` states it as its answer, so FIX-bank should check it against a Cisco tech note. The two correct causes in Q10 (access control drops on FTD2, server replies sent to another gateway) do not depend on NAT.
2. Q7 relies on the 7.6 sentence "The Firewall Threat Defense still applies the VPN Filter ACL and authorization ACL downloaded from the AAA server" with sysopt permit-vpn enabled, and on the VPN filter being supported on point-to-point (not on mesh). The stem does not state the ACL direction semantics of the VPN filter, and the answer does not depend on them.
3. Q3 relies on: "If you select the Authentication Server as RADIUS, by default, the Authorization Server has the same value… Whenever you select AD and LDAP… you must select the Authorization Server and Accounting Server manually."
4. Q6: the 7.6 guide also says that No Active Data "lists the policy-based and route-based VPNs that have been deployed with errors", while Inactive covers a VTI tunnel "with any configuration or connectivity issues". Because of this overlap, no target describes a route-based topology deployed with errors.
5. Address assignment from AAA. The 7.6 RA page contradicts itself: the wizard step says "supported only for realm and RADIUS authorization", while the Client Address Assignment section says "supported by RADIUS-based authorization server only. It is not supported for AD/LDAP". No question uses this.
6. Dynamic VTI tunnel source. The 7.6 guide says it is "(Optional for dynamic VTI)" in Add a VTI interface, but "mandatory for a dynamic VTI" in the hub-and-spoke endpoint procedure. No question uses this.

## Chapter 26 (for FIX-course)

- **Missing, and exam-relevant.** "For route-based VPNs, Bypass Access Control policy for decrypted traffic (sysopt permit-vpn) does not work. You must always create access control rules to allow route-based VPN traffic" (7.6 S2S guide, stated twice). The chapter presents sysopt permit-vpn as general. Add it to the s2s-configuration section and its exam trap. Bank questions `scor-2e-ts-vti-access-rules` and `scor-2e-policy-vs-route-match` already test it, and quiz Q8 uses it as a distractor explanation.
- **Dynamic VTI loopback sentence** (already logged). The 7.6 guide recommends configuring the dynamic VTI's Borrow IP from a loopback interface, and says not to use the borrow-IP interface as the tunnel source of any VTI. The chapter's "requires a tunnel source, and Cisco recommends borrowing its address from a loopback" reads as if the tunnel source were the loopback. Separate the two.
- **DfltGrpPolicy.** The 7.6 RA page says FTD "does not support inheriting system default attributes from the default group policy, DfltGrpPolicy". The chapter only calls it the system default, which is not wrong. Adding the non-inheritance note would prevent an ASA-style assumption.
- **Optional additions** used by the quiz explanations: RA access control rule direction (outside zone, VPN pool as source, inside as destination), and the dashboard rule that route-based tunnels are Active without traffic. The chapter's VPN type table already implies the second point.
