# C-ensld-2 — course chapters 14, 15, 16, 17 (ensld, English only)

Files: `content/ensld/course/chapters/14-ospf-design.en.md`, `15-bgp-policy-path-preference.en.md`, `16-bgp-scaling-load-sharing.en.md`, `17-ipv6-migration.en.md`. No other content file touched, no `.fr.md`.

Objectives: 14 → 1.4.1; 15 → 1.5.1, 1.5.2, 1.5.3; 16 → 1.5.4, 1.5.5; 17 → 1.6.1, 1.6.2, 1.6.3. Checker: 0 problem for the four chapters. Each is under 2,200 words (`wc -w`, whole file).

## Access

- `curl` downloads of `www.cisco.com` pages answered 403. That first attempt sent a generic browser User-Agent (`Mozilla/5.0`); it was refused, and it was not retried with other headers. The Cisco pages were then read with WebFetch, the tool the brief prescribes, which was served normally. RFCs were downloaded from www.rfc-editor.org.
- Two old Cisco URLs now return an index or a home page instead of the document: the OSPF Design Guide (tech note 7039) and "Deploying IPv6 in Campus Networks" (CampIPv6). Nothing is taken from them.
- WebFetch summarizes long pages and reads some only in part. Facts marked "search extract" below were seen only in the text returned by a search on www.cisco.com, not on the opened page.

## Traps of the profile, checked

| Trap | Result |
| --- | --- |
| "6to4/ISATAP retired" | **Corrected.** RFC 7526 deprecates only anycast 6to4 (192.88.99.1) and says that basic 6to4 and 2002::/16 are not deprecated. ISATAP (RFC 5214, Informational) has no deprecation; the IOS XE 17.x guide documents both. The chapter calls them legacy, with design reasons for not choosing them. Questions must not say "retired" or "removed" |
| OSPF area types, ABR placement, LSA scaling | Confirmed (RFC 2328, 3101, 6860, 6987, Cisco guides). Cisco publishes no number of routers per area on the pages read: the chapter says there is none |
| Full mesh, route reflectors (cluster ID, redundancy, path hiding), confederations | Confirmed (RFC 4456, 5065, 7911, 3345, Cisco guides). See the cluster ID doubt |
| LOCAL_PREF outbound; prepending, MED, communities inbound | Confirmed (RFC 4271, 1998, Cisco guide). Exception stated: LOCAL_PREF crosses sessions between confederation members |
| Accidental transit AS | Confirmed (Cisco note 217964, RFC 7454) |
| Dual stack, tunnels, NAT64/DNS64 | Confirmed (RFC 7381, 6180, 6146, 6147, 6052, 6877, 8925) |

## Main sources

- RFC 2328, 3101, 5709, 6860, 6987, 7166; 1998, 3345, 4271, 4456, 4760, 5065, 7454, 7911, 8212; 4213, 4798, 4966, 5214, 6052, 6146, 6147, 6180, 6296, 6877, 7381, 7526, 8200, 8305, 8683, 8925.
- OSPF: Areas and Virtual Links (13703), Multi-Area Adjacency (118879), Prefix Suppression (213404), default SPF timers (211432), OSPF command reference A, Link-State Database Overload Protection (IOS XE 17.x and Catalyst 9300 17.12).
- BGP: Best Path Selection (13753), Load Sharing (13762), Two Service Providers (217964), IOS XE 17.x guides (internal features, external SP, additional paths, diverse path, link bandwidth, PIC, eiBGP multipath), Catalyst 9300 17.14 "Configuring BGP", BGP command reference M.
- IPv6: IOS XE 17.x guides (6to4, ISATAP, 6RD, IPv6 over IPv4 GRE protection, stateful and stateless NAT64), NAT64 tech note (217208).
- Search extracts only: `max-metric router-lsa on-startup wait-for-bgp`, `redistribute maximum-prefix`, OSPFv2 HMAC-SHA key chain, IPv6 over DMVPN.

## Doubts and choices

- **Route reflector cluster ID.** Cisco guides say that all reflectors of one cluster must share the same ID. The comparison with different IDs, and the crossed session failure, are deduced from the RFC 4456 rules, not quoted from a Cisco page. A question should state the failure requirement that decides.
- **Multipath between two providers.** The Cisco pages for IOS XE require the same neighboring AS or AS path. `multipath-relax` was seen only for IOS XR and NX-OS (search extracts); its status on IOS XE is unverified. Avoid a question that depends on it.
- **ICMP with stateful NAT64.** The 17.x router guide says only TCP and UDP; a Catalyst 9600 guide says ICMP too (search extract); RFC 6146 covers all three. Avoid it in questions.
- **ABR black hole.** Deduced from RFC 2328 (active range, discard entry) and the Cisco discard route; no single Cisco page describes the scenario.
- **Metric of an area range.** The chapter gives the RFC 2328 rule (largest component cost). Behavior with RFC 1583 compatibility on IOS XE was not checked.
- **"About ten routers" for a full mesh** is an order of magnitude, said as such.
- **Provider B's community 64502:70** is invented, modeled on the values in RFC 1998.
- Question stems: `content/ensld/questions/` does not exist yet, and this task writes no question.
- `course.yaml` references are left empty (not in this task).
