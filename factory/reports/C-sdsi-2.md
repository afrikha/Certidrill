# C-sdsi-2 — course report (2026-12-22)

Chapters `14-hybrid-workers-saas` (1.2.1, 1.2.3), `15-iot-ot` (1.2.2), `16-data-center-multicloud` (1.2.4), `17-wan-vpn-tunnels` (1.3.1, 1.3.2), English only, each under 2,200 words. Check command of the task: 0 problem for these chapters.

## Rule slips

- **Git:** `git status --short` was run once, in the first command, before the "no git, not even git status" rule had been read. Read-only, nothing changed; no git command after that.
- `www.cisco.com` WebFetch calls were all alone in their message. WebSearch calls limited to Cisco hosts ran together, one of them beside a shell command.

## Sources

- Read with `curl` and searched for the point, not in full: SP 800-215, 800-46 Rev. 2, 800-207, 800-207A, 800-82 Rev. 3, 800-77 Rev. 1; RFC 2784, 4364, 8520; AWS (peering, transit gateway, PrivateLink); Microsoft (tenant restrictions, Microsoft 365 connectivity); the ISA 62443 page.
- Read with WebFetch, which returns extracts (reread before quoting): Zero Trust Access module, Secure Access data sheet, industrial security overview, OT remote access brief, MAB guide, Multicloud Defense white paper, Secure Workload data sheet, DMVPN guide, Catalyst SD-WAN security overview, OMP graceful restart.
- Not read: Industrial Security 3.1 design guide (PDF over the tool's size limit). Not cited.
- `learn.microsoft.com` carries a pointer to an index for language models (`llms.txt`): ignored.

## Doubts

No question may depend on these points.

- **Policy-based or route-based IPsec.** SP 800-77 recommends policies limited to subnets over routing-based VPNs (risk of clear-text leaks); Cisco material and ENSLD prefer tunnel interfaces. Chapter 17 teaches the leak risk only.
- **ZTNA limits.** Confirmed for Cisco's client: flows started by the client, no protocol that needs a unique client address. Not confirmed on a page: client-to-client traffic. The protocols of browser access differ by product: put them in the stem.
- **Loss of the DMVPN hub:** the extract doesn't say what happens to direct tunnels already up. Chapter 17 speaks only of registrations, lookups and hub traffic.
- **Loss of the SD-WAN controllers:** forwarding continues until a timer ends; the page gives no default duration. The chapter gives none.
- **Loss of the policy manager in multicloud** (gateways, agents): not checked per product. Chapter 16 tells the reader to verify it.
- **Zones and conduits:** the text of IEC 62443 is not free. The definitions are the usual ones; the content of parts 3-2 and 3-3 comes from the ISA page. Don't ask for the number or names of the security levels.
- **Purdue levels:** SP 800-82 places field devices at 0-2 and operations management at 3. The place of a given component (historian, operator screen) varies: give it in the stem.
- **OT zero trust access:** the claims against always-on VPNs are the vendor's.
- **General design knowledge, not cited to a page:** delivery time of MPLS circuits, label governance, fail-open or fail-closed behavior of a cloud security service, API connections acting after the event, attempts to remove an agent. Put the deciding fact in the stem.

## Notes for the question writers

- The worked examples are original; figures recomputed: 720 x 2 = 1,440 Mbit/s; full mesh 10, 190 and 9,730 tunnels for 5, 20 and 140 sites. Don't reuse these scenarios.
- Subjects left to others: MFA (12), endpoints (11), cloud tunnels (18), WAF and IPS or IDS (110), decryption (22), DLP (23), service mesh (24).
- GET VPN isn't named by the topics and isn't taught here.
