# C-spcor-8 — course chapters 36, 37, 41, 42 (2026-12-23)

SPCOR (350-501 v1.1), English only. Files in `content/spcor/course/chapters/`:

| Chapter | Objectives | Words (`wc -w`) |
| --- | --- | --- |
| `36-ti-lfa-flexible-algorithm.en.md` | 3.3.4, 3.3.6 | 2,159 |
| `37-srv6.en.md` | 3.3.7 | 2,134 |
| `41-l3vpn.en.md` | 4.3.1 | 2,015 |
| `42-shared-services-inter-as-csc.en.md` | 4.3.2, 4.1.2, 4.1.3 | 2,160 |

Check: `npx tsx factory/check-cert.ts spcor` with the four ids → 0 problem.

## Sources read

`www.cisco.com` pages were read with WebFetch, which returns extracts and sometimes a paraphrase: check the wording before quoting. `R-…` and `X-…` are the bases of R-cisco-32, section 3.6.

- **36**: `R-sr configure-ti-lfa.html`, `R-sr enabling-sr-flexible-algorithm.html`; RFC 9855, RFC 9350.
- **37**: `R-sr configure-srv6-micro-sid.html` (characters 0 to 100,000 and 280,000 to 380,000 of 401,285); RFC 8986, 9252, 9352, 9800, 9350. RFC 8754 wasn't opened: its statements come from RFC 9252 and 9352, which cite it, and from the SPRI chapter 48.
- **41**: `R-l3 implementing-mpls-layer-3-VPNs.html` (whole page, in two parts); `R-rt implementing-bgp.html` (100,000 to 300,000: label modes); Cisco 8000 BGP command reference https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/bgp/cumulative/command/reference/b-bgp-cr-cisco8000/m-bgp-commands-8k.html (`as-override`, `allowas-in`, `allocate-label`); "Verify MPLS Layer 3 VPN Forwarding" https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/mpls/220921-verify-mpls-layer-3-vpn-forwarding.html ; RFC 4364, 4577.
- **42**: route leak on IOS XR https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/ios-xr-software/218336-configure-route-leak-between-grt-and-vrf.html ; Internet access from a VPN on IOS https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/mpls/24508-internet-access-mpls-vpn.html ; option B https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/mpls/200557-Configuration-and-Verification-of-Layer.html ; option C https://www.cisco.com/c/en/us/support/docs/multiprotocol-label-switching-mpls/mpls/200523-Configuration-and-Verification-of-Layer.html ; `X-mpls m_mp-vpn-ias-optab.html` (A, B and AB compared), `X-mpls m_mp-vpn-connect-ipv4.html`, `X-mpls m_mp-carrier-ldp-igp.html` (first 100,000 characters); RFC 4364, sections 4.3, 9, 10 and 11.

## Doubts (no question may depend on them)

1. **OSPF domain identifier by default.** RFC 4577 says NULL; the default on IOS XE and IOS XR wasn't read, and may differ. Give the identifiers in the stem ("same" or "different").
2. **Labels on the CSC link on IOS XR.** One sentence of the L3VPN guide says that BGP is the only label distribution protocol supported on the CE–PE link, but the same page has an LDP example for CSC in IPv6. The chapter names both methods without a system. Don't ask which one IOS XR supports.
3. **`advertise-as-vpn`** (after `import from default-vrf route-policy`): seen only in search results. As they put it, without it the imported routes go to the CEs and not to the other PEs. Not taught; no question on Internet access through **another** PE with this command.
4. **`site-of-origin` under a BGP neighbor on IOS XR**: the pages opened show it under RIP; the BGP form was seen in search results only. The chapter explains the role without the command.
5. **`retain route-target all`**: seen in the option B tech note (IOS XR), not in the current command reference extract. The static /32 comes from the same note and from the current L3VPN guide. The note is old: put the configuration in the exhibit.
6. **IOS XE lines not opened today**: `as-override` in the VRF family, `router ospf 10 vrf`, the deletion of the address by `vrf forwarding`, `send-community extended`. The last two are already in the ENCOR and ENARSI courses, the first two are general knowledge of IOS XE. IOS XE may add `send-community extended` by itself when the neighbor is activated: show the missing line and the missing route targets in the exhibit.
7. **Same RD on two PEs and a route reflector**: the L3VPN guide only says that each VRF needs a unique RD for iBGP load balancing. The explanation (one prefix, one best path reflected) follows from the BGP rule. State that no additional paths are used.
8. **Sham link**: optional in RFC 4577; no Cisco page opened. Ask about the principle only.
9. **Option C "under one authority"**: from a search extract of the IOS multicast VPN guide. RFC 4364 orders the three options by scalability only. The trust ranking of the comparison table is the chapter's summary: give the constraint in the stem.
10. **Growth and trust of option A**: isolation, IP QoS and one session per subinterface are in the option AB page.
11. **TI-LFA tiebreaker index**: IS-IS and OSPF contradict each other on the IOS XR page. Not taught.
12. **Repair in less than 50 ms**: written by Cisco on the TI-LFA page; no question on the figure.
13. **SRv6 gateway on IOS XE "not supported"**: taken from R-cisco-33 and SPRI chapter 49, not reopened.
14. **Address translation before the Internet**: the tech note only says that its method isn't recommended for customers with private addresses only; RFC 4364 asks for globally unique addresses.

## Outputs and calculations

- The only `show` output (`show bgp vpnv4 unicast labels`, chapter 41) follows the format of the option B note, with our addresses, and is shortened. Fields of other commands are in tables.
- 36: ring with metric 10: R5 to R2 = 20, not less than 10 + 10, so no LFA; R4 to R2 = 20 through R3, 30 through R5. With R5–R4 = 50: R5 to R4 = 40 through R1, R2, R3. Flexible Algorithm: 0 = 30; delay 12 ms against 13, 14 and 15; without the red link 50 against 55 and 60; lower plane 60. Labels 16000 + 2, 802, 902, 1002.
- 37: (128 − 32) / 16 = 6; four segments: 16, 112, 96 and 40 bytes.
- 42: route targets checked pair by pair; the VPN label changes at both ASBRs in option B and nowhere in option C.

## For the question writers

- Chapters 36, 37 and the Inter-AS and CSC sections of 42 are "Describe": their extracts illustrate, no command is to be remembered.
- SPRI chapters 45, 48 and 49 use other topologies (square, delay in microseconds): don't reuse them.

## Access and rules

- Every www.cisco.com WebFetch was alone in its message; no `curl` on that site. Seven web searches limited to cisco.com, sent without any www.cisco.com fetch.
- Two addresses answered 404 (an old address of the Internet access note, found again by search, and the Cisco 8000 L3VPN guide 7.11.x, replaced by the ASR 9000 guide). No refusal, and no instruction addressed to an AI noticed.
- No git, no sub-agent, `course.yaml` not edited. RFC texts are in the private scratch folder.

## Chapter to complete / correct

None known.
