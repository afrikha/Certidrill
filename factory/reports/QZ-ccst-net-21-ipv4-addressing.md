# QZ-ccst-net-21-ipv4-addressing — report

File: `content/ccst-net/quizzes/21-ipv4-addressing.yaml`. 10 questions in English and French. `npx tsx factory/check-quiz.ts ccst-net 21-ipv4-addressing` gives 0 problems and 0 warnings, both before and after the reread.

## Layout

| # | Obj. | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 2.2.1 | 1 | single | Meaning of /20 (network bits) |
| 2 | 2.1.1 | 1 | single | A reply from ping 127.0.0.1 tests only the local stack (loopback) |
| 3 | 2.1.1 | 1 | single | Documentation block vs shared, private and link-local blocks |
| 4 | 2.1.1 | 2 | single | Two homes reuse the same RFC 1918 address; PAT gives each a different public source |
| 5 | 2.2.1 | 2 | single | Broadcast domains = VLANs that span two switches (3), not switches or VLANs per switch |
| 6 | 2.1.1 | 3 | dragdrop (reuse) | Cisco NAT terms applied to the addresses of one PAT connection; outside local = outside global when outside addresses are not translated |
| 7 | 2.2.1 | 3 | multi (choose three) | Assignable addresses in a /21 given as a dotted mask; .255 and .0 are valid hosts inside the block |
| 8 | 2.1.1 | 3 | single | Port forwarding conflict on one public address: use another public port mapped to local port 443 (Meraki MX) |
| 9 | 2.2.1 | 3 | dragdrop (reuse) | Network, broadcast or host address for /23, /22, /27 and /25 cases |
| 10 | 2.2.1 | 3 | single | Wrong mask on a static PC: /22 fixes it; the /23 and /21 masks and a new gateway are near misses |

Positions 6–10 use three formats: dragdrop, multi and single. No ordering question was written, because the bank's two ordering items already cover the subnet-finding steps and the PAT flow.

## Sources fetched (2026-12-08)

- Cisco "Configure IP Addresses and Unique Subnets for New Users" (13788-3).
- Cisco "Use Local and Global NAT Terms" (4606-8). It states that outside local and outside global can be the same address when only inside translation is configured.
- Meraki "Port Forwarding and NAT Rules on the MX" (new URL under /SASE_and_SD-WAN/...). The old /MX/... URLs return 404. The page lists the Public port and Local port fields and confirms that the local port can differ from the public port. It also says a single TCP/UDP port cannot be forwarded to multiple LAN devices, and that 1:1 NAT sends a public address to one internal IP.
- RFC 1122 §3.2.1.3(g), loopback must not appear outside a host. RFC 6890, the special-purpose blocks. RFC 1918, address reuse and no inter-enterprise routing. RFC 3022, NAPT and static mapping for inbound sessions.
- Catalyst 9300 IOS XE 17.12 VLAN guide: broadcasts flood only within the VLAN, and traffic between VLANs must be routed.

## Doubts and notes

- **Q6 (outside local = outside global).** The chapter says only that outside local and outside global "describe the remote host". It does not say that they are equal when no outside translation is configured. The Cisco page states it, and the stem says R1 translates no outside address. Proposal for FIX-ccst-net-course: add one sentence on this to chapter 21.
- **Q8.** The question uses a Meraki MX so that the answer rests on a fetched page: a public port mapped to a different local port, and one public port to one LAN device. The chapter teaches port forwarding as "a public address and port to one inside host and port" but never says the two ports may differ. Proposal for FIX-ccst-net-course: add it.
- **Q10.** The question asks which settings are correct, not which symptoms will appear. With a gateway outside the subnet, what actually happens depends on the operating system: some Windows versions accept such a gateway and still ARP for it. Cisco IOS also enables proxy ARP by default, which could hide the effect of a /21 mask that is too short. The chapter (section subnet-masks) and the bank question `ccstnet-2a-gateway-outside-subnet` both say flatly that "the host could not reach any remote network". That is true for the settings logic, but it is OS-dependent in practice. Proposal for FIX-ccst-net-course / FIX-ccst-net-bank-addressing: soften the wording or state the condition.
- **Exhibits.** Q7 and Q10 use technician's notes, not `ipconfig` layouts, because no fetched page showed that layout.
- **Closeness to the mock bank.** Q7 (assignable addresses) is the same family as `ccstnet-2a-m-hosts-in-28`. It uses a different prefix (/21 given as a dotted mask) and a different trap (.255 and .0 are valid hosts), and the checker's similarity test passes. Q5 counts broadcast domains like `ccstnet-2a-count-broadcast-domains`, but the trap is different: VLANs spread over two switches, not router interfaces.
- **Arithmetic.** Each answer was checked twice:
  - Q7: 172.16.16.0/21 runs from .16.0 to .23.255.
  - Q9: 172.16.2.0/23, 10.0.4.0/22, a .96 block of 32, and 192.168.20.0/25.
  - Q10: /23 gives 10.1.6.0–10.1.7.255, /22 gives 10.1.4.0–10.1.7.255, and /21 gives 10.1.0.0–10.1.7.255.
- No error was found in chapter 21 or in the mock questions apart from the Q10 wording point above.
