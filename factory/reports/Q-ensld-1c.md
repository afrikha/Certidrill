# Q-ensld-1c — questions 1.4.1, 1.5.1, 1.5.2, 1.5.3 (ensld, English only)

55 questions in `content/ensld/questions/routing/`, prefix `ensld-1c-`: 1.4.1 = 28, 1.5.1 = 9, 1.5.2 = 9, 1.5.3 = 9.
Types: 40 single, 9 multi, 4 dragdrop, 2 ordering. Difficulty: 13 easy, 29 medium, 13 hard. 18 questions with an exhibit. Checker: 0 problem.

## Sources

RFCs were read from www.rfc-editor.org as `.txt`; the references give the `.html` address of the same RFC (each one downloaded, HTTP 200). Cisco pages were read with WebFetch, which summarizes long pages, some only in part.

## Doubts to review

- **ABR black hole (`ospf-abr-pair-black-hole`)**: deduced from RFC 2328 (active range, discard entry), as in chapter 14. No Cisco page read describes this exact scenario. The multiarea adjacency is documented (tech note 118879, RFC 5185).
- **Direct link between two ABRs (`ospf-direct-link-two-blocks`)**: the answer rests on RFC 2328, section 16.2 (a router attached to several areas examines only backbone summaries). Not tested on a device.
- **Stub router (`ospf-drain-before-upgrade`)**: a link at 0xFFFF stays usable for routers that follow RFC 1583 or later (RFC 6987, section 4). The stem says that all routers follow RFC 2328 and are in area 0, because `max-metric` alone doesn't change the type 3 LSAs of an ABR.
- **Internet default route (`ospf-internet-default`)**: the option says that the default route depends on the Internet routes, without naming a command.
- **Size of the IPv4 Internet table**: `filter-partial-routes` and `filter-maximum-prefix-value` rely only on "far more than 300,000 routes"; no figure is given and no source was opened for it.
- **`filter-list` direction**: read in the OSPF command reference. The dedicated guide page (15M&T) now shows only a retirement notice, so it isn't cited.
- **Community values** 64511:70, 64511:90 and 64496:70 are invented, modeled on RFC 1998.
- **`bgp safe-ebgp-policy`**: the IOS XE guide gives the default (routes are exchanged without a policy) and the check per address family. The stem says "default BGP behavior".

## Overlap

- `path-strict-backup-community` uses the same case as the worked example of chapter 15, with other numbers; it also tests the choice between the values 90 and 70.
- Batch 1a covers point-to-point links and the overload bit for IS-IS, batch 1b a summary black hole and a fixed summary metric for EIGRP. The OSPF questions here test the OSPF mechanisms. `ensld-1d-` had no file yet when this batch was written.

## Chapter to complete

- 15: `send-community` appears only in a table cell. Conditional advertisement is described ("announce through one provider only if the other fails") but not named.
- 15: the effect of a shared session on the IPv6 next hop is only implied.
- 14: the rule that an ABR ignores summaries received in nonbackbone areas isn't stated; it explains why a direct link in a nonbackbone area carries traffic in one direction only.
- 14: `max-lsa` is taught without its `warning-only` keyword. `area nssa default-information-originate` isn't named ("no default unless you configure it").
