# QZ-ensdwi-33-omp-tlocs — report

`content/ensdwi/quizzes/33-omp-tlocs.yaml`: 10 questions, all `status: draft`. `check-quiz.ts ensdwi 33-omp-tlocs`: 0 problems, 0 warnings.

| Position | Objective | Type | Topic |
| --- | --- | --- | --- |
| 01 | 3.3.1 | single | The Controller reflects routes |
| 02 | 3.4.1 | single | Color of a TLOC with no color configured |
| 03 | 3.3.1 | single | `send-backup-paths` |
| 04 | 3.3.1 | single | `no graceful-restart` |
| 05 | 3.4.1 | single | 7-second return from a circuit of last resort |
| 06 | 3.4.1 | single | Preference and weight, before and during a failure |
| 07 | 3.4.1 | dragdrop | Circuit role to tunnel setting |
| 08 | 3.3.1 | multi (3) | Global and per-VRF `advertise`, `aggregate-only` |
| 09 | 3.3.1 | ordering | Ranking five OMP paths |
| 10 | 3.3.1 | multi (3) | Send path limit, TLOC preference and ECMP limit together |

## Sources

Read with WebFetch on 2026-12-22. Direct downloads from www.cisco.com returned 403, so the pages were read through WebFetch answers (summaries and short quotes), not as full text.

- 26.x routing guide: Configure OMP, OMP route redistribution, OMP graceful restart, OMP route advertisements, OMP paths, OMP vRoute advertisement optimization using system path.
- 26.x interfaces guide: Configure VPN ethernet interface.
- Qualified command reference: SD-WAN Tunnel Interface Commands, OMP Commands.
- Cisco Catalyst SD-WAN Design Guide.

Reference titles follow the form already used in the bank for the same URLs.

## Points for the reviewer

- **No `show` exhibit.** The OMP sections of the Troubleshooting Commands page could not be read (the text returned did not contain them). The exhibits are attribute tables and one configuration.
- **04.** Cisco documents `no graceful-restart` as the way to disable the feature. That Edge6 then stops using the learned routes when its sessions go down is the deduced consequence, not a quoted sentence.
- **07.** "Dormant" follows the command reference (modem online, no traffic sent). Whether BFD sessions exist on a dormant circuit was not checked; the pairing for the satellite role relies on "tunnels and BFD sessions stay active".
- **08.** Connected and static routes are configured explicitly in the exhibit because Cisco contradicts itself on their default (see below). OSPF external routes are left out for the same reason. That a VRF-level aggregate combines with a globally configured `advertise connected` follows from the rule that global settings apply to every VRF; no page read shows this exact combination.
- **09.** The exhibit lists paths that a branch would not all receive with default Controller settings (only the best ones are advertised). The stem says that Edge5 "has learned" them.
- **10.** The stem states that the Controllers advertise one path per TLOC, so the answer does not depend on the system-path optimization of 17.18.2.
- **Overlap with other questions.** 06 uses the same rule as `ensdwi-3b-tloc-pref-over-weight` (preference before weight) but adds a weight ratio and a failure. 10 combines limits tested separately in `ensdwi-3b-omp-ecmp-limit` and `ensdwi-1a-omp-send-path-limit`.

## Chapter 33 (for FIX-ensdwi-course)

1. **`port-hop`**: the 26.x interfaces guide marks the Port Hop field as deprecated from 17.18.1a and says to use Full Port Hop. The chapter only gives `port-hop`, on by default.
2. **One path per TLOC**: the chapter's `send-path-limit` paragraph ("a router with eight TLOCs … many tuples") does not mention that, from 17.18.2, a Controller can send one advertisement per system IP to peers that support it. The default state is not given on the page.
3. **Best-path step 9**: the page words the tie-break as "if the router IDs are equal", then the lower private IP address, and lists it for edge devices and the Controller. The chapter limits it to the WAN Edge and leaves out the router ID condition.

No wrong answer was found in the mock-exam questions of 3.3.1 and 3.4.1. They were read for overlap (stem, options, answer), not re-verified.

## Contradictions on Cisco pages (no answer depends on them)

- **Connected and static into OMP**: on by default in the feature template and the redistribution page, off by default in the configuration group section of Configure OMP.
- **`ecmp-limit`**: the command reference says that it applies only to vEdge routers, while the 26.x guide and the design guide document it for WAN Edge routers. 10 follows the guides.
- **Administrative distance step**: listed for edge devices only in the best-path table, for the Controller or the router in another section of the same page.
- **Graceful restart timer range**: from 0 in the guide, from 1 in the command reference.
