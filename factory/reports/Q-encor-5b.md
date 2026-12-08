# Q-encor-5b — ENCOR questions, objectives 5.2.1 (ACLs) and 5.2.2 (CoPP)

## Output
- 54 questions, all `status: draft`, English only, in `content/encor/questions/security/encor-5b-*.yaml`: 27 for 5.2.1, 27 for 5.2.2.
- Types: single 39, multi 9 ("Choose two.", 5 options), dragdrop 4, ordering 2. Difficulty: 14 easy, 27 medium, 13 hard. 18 questions have exhibits.
- Single-answer keys: a 9, b 9, c 10, d 11. `encor-5b-resequence-result` uses `shuffle: false` because its options are ordered sequence lists.
- Checks: `CERT=encor npx tsx factory/validate.ts --prefix encor-5b-` gives 54 files, 0 problem(s). `npm run -s content:validate -- --cert encor --prefix encor-5b-` gives 0 problem(s), 0 warning(s).
- Other batches: only NTP `access-group` (3e) and SPAN ACL filters (4a) mention ACL commands; no decision is repeated.

## Sources fetched (2026-12-08)
- Security Configuration Guide, IOS XE 17.x (Catalyst 9300): Configuring IPv4 ACLs; Configuring Control Plane Policing; Object Groups for ACLs.
- Command Reference, IOS XE 17.x (Catalyst 9300), Security commands (`show ip access-lists` layout, `ip access-list resequence`, `show platform hardware fed ... cpu policer`).
- IOS XE 17 Security Configuration Guides: IP Access List Overview; IP Access List Entry Sequence Numbering; Creating an IP Access List and Applying It to an Interface; Refining an IP Access List; IPv6 Access Control Lists.
- IPv6 Command Reference (ipv6-i1: `ipv6 traffic-filter`, implicit ND permits).
- QoS: Policing and Shaping Configuration Guide, IOS XE 16 (ASR 1000), Control Plane Policing.
- Tech note 13608-21, "Cisco Guide to Harden Cisco IOS Devices" (CoPP, CPPr subinterfaces, infrastructure ACLs).

## Doubts and deviations
1. **Router CoPP source.** The IOS XE 17 CoPP page returned 404; router facts (only `police` and `set` actions, `match input-interface` unsupported, output policy silent mode, class-default not policed unless configured, `show policy-map control-plane` layout) come from the IOS XE 16 ASR 1000 guide. The hardening guide's examples use a `drop` action, which the ASR guide does not list; questions use `police` only.
2. **IPv6 ND implicit permits.** ipv6-i1 documents implicit `permit icmp any any nd-na` / `nd-ns` before the implicit deny; the XE 17 IPv6 guide says ASR 1000 IPv6 ACLs lack them. `encor-5b-ipv6-nd-explicit-deny` is built on an explicit `deny ipv6 any any`, so it holds either way.
3. **vty `access-class`.** The fetched pages say vty lines accept numbered ACLs; chapter 52 shows a named ACL. `encor-5b-vty-access-class` uses numbered ACL 10. The chapter should be rechecked. The question may also touch 5a's device-access scope.
4. **Catalyst 9300 specifics avoided.** The guide says ICMP echo-reply cannot be filtered and that TCP fragments with incomplete L4 headers are dropped; the fragments question is therefore set on a router. The guide contradicts itself on PACL direction support; no question relies on it.
5. **CPPr** (host/transit/cef-exception subinterfaces) is documented only in the hardening guide (12.4T era). One question (`encor-5b-cppr-host-subinterface`) uses it, at concept level.
6. **Exhibits.** Layouts follow fetched pages: router `show policy-map control-plane`, Catalyst `show policy-map control-plane` and FED CPU policer/queue tables, `show ip access-lists` with "(N matches)", `%SEC-6-IPACCESSLOGP`, `show time-range`. Counters and rates are invented but arithmetically consistent. Other cases use a technician's note.
7. "Police class-default" in `encor-5b-copp-class-default` is presented as design advice, not as a documented default.
