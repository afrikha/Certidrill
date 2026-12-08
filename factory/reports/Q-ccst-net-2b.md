# Q-ccst-net-2b — 22 questions, CCST Networking 2.3.1 (IPv6 address types and prefixes), EN + FR, 2026-12-08

## Output
- 22 files in `content/ccst-net/questions/addressing/ccstnet-2b-*.yaml`, all objective `2.3.1`, `status: draft`.
- Types: single 15, multi 4 ("Choose two." / « Choisissez deux réponses. »), dragdrop 2 (reuse false), ordering 1 (5 of 7 actions). No scoring NOTE.
- Difficulty: 8 easy, 11 medium, 3 hard (expand-full, vlan-hex-subnet-id, slash60-members).
- Exhibits in 6 questions: Windows `ipconfig` (3), Windows `ping ::1` (1), Linux `ip address show` (2).
- Decisions tested (one each): only link-local → no RA prefix; shortest form; full form; subnet of a /64 address; groups in a /64; /64 count in a /48; hex subnet ID from VLAN number; same-/64 check; loopback ping; ULA for internal routing; anycast; link-local default gateway; modified EUI-64; temporary addresses; link-local not routed; invalid notation (multi); IPv6 vs IPv4 type facts (multi); /60 membership (multi); /64 statements incl. SLAAC (multi); address → type (dragdrop); special addresses (dragdrop); SLAAC order (ordering).
- Checks: `CERT=ccst-net npx tsx factory/validate.ts --prefix ccstnet-2b-` → 22 files, 0 problem(s); `npm run content:validate -- --cert ccst-net --prefix ccstnet-2b-` → 0 problem(s), 0 warning(s).
- No other ccst-net question existed when the batch started (the `ccstnet-2a-` batch covers other objectives).

## Sources fetched (2026-12-08)
- RFC 4291 (types table, `::` once, prefix notation, loopback/unspecified rules, link-local not forwarded, anycast, multicast ff02::1/ff02::2, no broadcast, 64-bit IIDs, Appendix A modified EUI-64 ff:fe + u bit).
- RFC 5952 (leading zeros, longest run, lowercase), RFC 4193 (ULA fc00::/7, L bit, not routed on the internet, routable inside a site), RFC 3587 (global routing prefix / 16-bit subnet ID / 64-bit IID, 2000::/3), RFC 3849 (2001:db8::/32), RFC 6177 (/48, /56 for homes), RFC 4862 (link-local → DAD → RS to all-routers → RA prefix), RFC 4861 (RA source = router link-local; RA to all-nodes; RS to all-routers), RFC 8981 (temporary addresses: randomized IID, change over time, typically used for outgoing sessions).
- Microsoft Learn `ipconfig` page (/renew6, /release6, default display); man7 `ip-address(8)` (scope global/link/host); Cisco IPv6 Addressing and Basic Connectivity guide (IOS XE 16, ASR 1000) — read, not cited.

## Doubts / not verified on a fetched page
- Exhibit output formats (Windows `ipconfig` labels such as "Temporary IPv6 Address", `ping ::1` reply lines, Linux `ip address show` lines) written from the known formats, consistent with chapter 22; not copied from a fetched sample. The French versions keep the English tool output (as chapter 22 does).
- gateway-link-local: "hosts use the RA source (router link-local) as default router" rests on RFC 4861 (RA source must be link-local; default router list) — the default-router-list clause itself was not quoted in the fetched part (first 100,000 characters).
- eui64-interface-id: many current Linux distributions use stable-privacy IIDs by default; the exhibit shows an EUI-64 address, so the answer depends only on the shown ff:fe pattern.
- dd-classify-addresses: 2001:db8:acad:5::20 is labelled global unicast; the stem says documentation addresses stand for the company's public prefix (project rule: documentation addresses only).
- French terms follow chapter 22 (« monodiffusion globale », « lien local », « locale unique », « multidiffusion », « bouclage », « non spécifiée », « annonce de routeur », « index de zone »); « sollicitation de routeur » and « détection d'adresse dupliquée » are not in chapter 22 or the glossary (standard French renderings, to confirm in review).
