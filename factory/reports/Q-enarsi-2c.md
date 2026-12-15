# Q-enarsi-2c — questions ENARSI, domain `vpn`, objectives 2.3.1–2.3.5 (DMVPN single hub)

45 files `content/enarsi/questions/vpn/enarsi-2c-*.yaml`, all `draft`, English only. Validators: `CERT=enarsi npx tsx factory/validate.ts --prefix enarsi-2c-` → `45 files, 0 problem(s)`; `npm run content:validate -- --cert enarsi --prefix enarsi-2c-` → `0 problem(s), 0 warning(s)`.

- Per objective: 9 each for 2.3.1 (GRE/mGRE), 2.3.2 (NHRP), 2.3.3 (IPsec), 2.3.4 (dynamic neighbors), 2.3.5 (spoke-to-spoke).
- Types: single 32, multi 8 (all "Choose two.", 5 options), dragdrop 3, ordering 2. The task mix adds up to 46, so I wrote one single fewer.
- Difficulty: 11 easy, 23 medium, 11 hard (24 / 51 / 24 %).
- Single answers: a 8, b 8, c 8, d 8. I checked option lengths for giveaways; in two questions the correct option is still slightly longer than the others (`ipsec-psk-hub-only`, `ipsec-remove-protection-test`).
- Exhibits: 15 of 45. They show configuration extracts, `show ip nhrp nhs detail`, `show ip nhrp`, `show ip nhrp traffic`, `show dmvpn`, `show crypto isakmp sa`, `debug crypto isakmp`/`ipsec`, `show crypto ipsec transform-set`, `show crypto ipsec sa peer`, the EIGRP `%DUAL-5-NBRCHANGE` log and `show ip route nhrp`. Every output copies a layout seen on a fetched page (tech note 111976, DMVPN guide, NHRP guides), with the addresses changed. Lines were left out, never invented.

## Sources fetched (2026-12-15)

- Security and VPN Configuration Guide, IOS XE 17.x, these pages:
  - Dynamic Multipoint VPN
  - Configuring Internet Key Exchange Version 2
  - Sharing IPsec with Tunnel Protection
  - DMVPN Dynamic Tunnels Between Spokes Behind a NAT Device
  - IPsec NAT Transparency
- IP Addressing Configuration Guide, IOS XE 17.x: Configuring NHRP; Shortcut Switching Enhancements for NHRP in DMVPN Networks.
- IP Routing Configuration Guide, IOS XE 17.x: BGP Dynamic Neighbors; EIGRP Scale for DMVPN (no fact used).
- Cisco IOS IP Addressing Services Command Reference (ipaddr-i4): `ip nhrp authentication`, `holdtime`, `map`, `map multicast`, `map multicast dynamic`, `max-send`, `network-id`, `nhs`, `redirect`, `registration`, `shortcut`.
- Tech note "Troubleshoot DMVPN Issues" (111976, revision of 20 July 2026).
- RFC 3948 (port 4500; not cited, used only to keep a NAT-T port out of the questions, because no Cisco page fetched gives it).

## Contradictory or unverified defaults: no correct answer depends on them

- **NHRP holdtime default**: 7200 s in the command reference, 600 s (2400 s before 16.2.1) in the NHRP guide. The pipeline already logs this. No question uses a default; `nhrp-holdtime-advertised` gives every value.
- **Registration interval**: the NHRP guide says one third of the holdtime, then two thirds on the same page; the smart-defaults page says every 2 minutes for a 6-minute holdtime. Not used.
- **`ip nhrp max-send` default**: 5 packets, 100 packets (command reference) or 10000 packets (DMVPN guide) per 10 s. Not used. The `show ip nhrp traffic` exhibit shows the DMVPN guide's sample line `Max-send limit:10000Pkts/10Sec`; nothing depends on it.
- **`ip nhrp map multicast dynamic` default**: the command reference says not enabled; the DMVPN guide and the tech note say enabled by default since IOS XE 16.3. The hub question (`dyn-hub-multicast-dynamic`) only says that a clean-up removed the behavior (log and symptoms) and asks for the command.
- **`ip nhrp shortcut` default**: the command reference says enabled by default since IOS XE 16.6.2. Chapter 23 lists "`ip nhrp shortcut` missing on the spoke" as a cause of phase 3 failure. That is not true by default on current IOS XE, so no question uses it as the cause. The phase 3 stems say that the spokes are configured with `ip nhrp shortcut`. **The ch23 FIX note should say the shortcut is a default (or an explicit `no ip nhrp shortcut`).**
- **NHRP network ID**: the DMVPN and NHRP configuration guides say it is locally significant and not transmitted, and need not match. The command reference usage line says "in general, all NHRP stations ... must be configured with the same network identifier". The questions follow the configuration guides, as the chapter does (`mgre-tunnel-key-mismatch`, `multi-ipsec-spoke-match`, distractor explanations).
- **Tunnel key**: the DMVPN guide marks it optional (but identical on all routers when used). The NHRP guide's multipoint example says multipoint tunnels "require" a key. No question depends on whether a key is mandatory.
- **Default transform-set mode**: the IKEv2 smart-defaults text says transport, but the `show crypto ipsec transform-set default` sample on the same page shows Tunnel; the tech note sample shows Transport. Every question configures the mode explicitly.
- **Tunnel bandwidth default of 9 kbps**: taken from the IOS XE 17 DMVPN guide (`mgre-tunnel-bandwidth`). I did not check it against a current interface command reference.
- **IKEv1 policy syntax** `encryption aes 256` and `group 14` (`ipsec-psk-hub-only` exhibit): these follow chapter 23 and the tech note's `show crypto isakmp policy` (group 14, AES). I did not find the `encryption aes 256` keyword form on a command reference page.

## Other choices

- Out of scope and left out: dual-hub designs and `tunnel protection ... shared` as an answer (the profile excludes DMVPN with several hubs). One question has one hub with two separate clouds (`mgre-same-source-key`); its key fact comes from the NHRP guide and the sharing page note that "the pair tunnel source and tunnel key must be unique".
- GRE overhead figures (24 bytes, or 28 with a key) are not used; the MTU/MSS question uses only Cisco's recommended 1400/1360.
- Overlap with layer3 batch 1a: `enarsi-1a-lp-dmvpn-hub-split-horizon` and `enarsi-1a-lp-dmvpn-summary-instead` test split horizon. In this batch split horizon is never the answer: `s2s-phase2-next-hop-self` gives split horizon as already disabled and tests `no ip next-hop-self`.
- The fallback of traffic to the spoke-hub-spoke path while a spoke-to-spoke tunnel is not up (`s2s-show-dmvpn-ike`) rests on the NHRP guide and the NAT note ("packets continue via the spoke-to-hub-spoke path"). The meaning of the `IKE` state in `show dmvpn` comes from context; I found no field table (the same doubt as C-enarsi-4).
