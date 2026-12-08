# Q-ccna-1c — CCNA questions, domain infrastructure (1.4.1, 1.5.1)

## Result

- 63 files in `content/ccna/questions/infrastructure/`, prefix `ccna-1c-`, English only, all `status: draft`.
- 1.4.1: 50 questions. 1.5.1: 13 questions.
- Types: single 46, multi 11 (all "Choose two.", 5 options), dragdrop 4, ordering 2. No scoring NOTE.
- Difficulty: easy 19, medium 31, hard 13 (30 / 49 / 21 %).
- 19 questions have a `text` exhibit (configuration, `show ipv6 interface`, `show ipv6 interface brief`, `show interfaces`, assistant output, survey table). 3 questions evaluate an AI assistant's recommendation.
- Correct options spread over positions a–d. The fixed-order numeric questions (`shuffle: false`) have their answers in different positions.
- Checks: `CERT=ccna npx tsx factory/validate.ts --prefix ccna-1c-` gives 63 files, 0 problem(s). `npm run content:validate -- --cert ccna --prefix ccna-1c-` gives 0 problem(s), 0 warning(s).
- No CCNA question existed before this batch, so there was nothing to compare stems against. Course chapter `13-ipv6-addressing` does not exist yet. The 1.5.1 questions agree with `14-wireless-principles.en.md`.

## Sources fetched (2026-12-07)

- Cisco IOS IPv6 Command Reference: `ipv6-i1` (ipv6 address, autoconfig [default], dhcp, eui-64, link-local), `ipv6-i3` (ipv6 nd managed-config-flag, other-config-flag, prefix no-autoconfig, ra suppress [all], ra lifetime 0, ra interval 200 s, lifetime 1800 s, DAD one attempt), `ipv6-s2` (show ipv6 interface [brief], tags ANY/CAL/DEP/DUP/EUI/OOD/PRE/TEN, "Hosts use stateless autoconfig for addresses.").
- Catalyst 9300 IOS XE 17.12 "Configuring IPv6 Unicast Routing": a configured address creates the link-local address automatically, and eui-64 is computed from the switch MAC address.
- ASR 1000 XE 16 "IPv6 Addressing and Basic Connectivity": ipv6 enable and a sample show ipv6 interface.
- RFC 4291, 4862, 4861, 4193, 5952 (rfc-editor.org).
- Meraki: Channel Planning Best Practices, High Density Wi-Fi Deployments, Wi-Fi 6E FAQ.

## Doubts and points to review

1. **Reference titles.** For the command-reference chapters `ipv6-s2` and `ipv6-i3`, the titles follow the pattern of `ipv6-i1`, which was read as "Cisco IOS IPv6 Command Reference - IPv6 Commands: ipv6 a to ipv6 g". The chapter names ("show ipv6 cef tr to show ipv6 in", "ipv6 mo to ipv6 ospf da") come from the book's table of contents. The exact `<title>` of these two pages was not shown. These references are classic IOS (IOS XE 3S-era) books. I found no IOS XE 17 command reference page for the `ipv6 nd` commands.
2. **`ipv6 address fe80::1 link-local` without a prefix length** (`ll-same-on-two-ints`). The fetched pages summarised the syntax as `ipv6-address/prefix-length link-local`. The form without a prefix length is what IOS accepts in practice, but the fetch did not confirm it.
3. **`ipv6 address autoconfig` on a router with `ipv6 unicast-routing`** (`wan-autoconfig-default`, `autoconfig-address-calc`). The command reference says that `ipv6 nd autoconfig default-router` "is enabled in host mode". It does not say whether the `default` keyword still installs a default route when unicast routing is enabled. The stems do not mention unicast routing on R2. Please check.
4. **Facts without a fetched Cisco source:**
   - IOS advertises every configured on-link prefix of an interface (`two-prefixes-ra`).
   - The `ipv6 address` command has no `secondary` keyword (`multiple-gua`).
   - The `show interfaces` header "Hardware is ISR4331-3x1GE" (`eui64-ll-calc`).
   These are standard behaviours, but no fetched Cisco page states them.
5. **Not used, because they could not be verified:**
   - DHCPv6 relay (`ipv6 dhcp relay destination`): no Cisco page loaded.
   - The `show ipv6 interface` line for a set M flag ("Hosts use DHCP to obtain routable addresses.").
   - /127 point-to-point links (RFC 6164 not fetched).
   - Windows temporary or random interface IDs.
6. **5 GHz channel count.** The Meraki channel-planning page says 23 channels (8 of them without DFS). Course chapter 14 says 25 for the US, which includes 144 and 165. No question depends on the exact count. The course owner may want to align the two figures.
7. **6 GHz PSC list** (5, 21, 37 … 229). The fetched Wi-Fi 6E FAQ gives only the spacing ("4 x 20MHz channels apart"). Meraki installation guides list the channel numbers, but I saw them in search results only, not in a fetched page. Question `w6-psc-manual` relies on channel 37 being a PSC.
8. **WPA3 transition mode on 6 GHz.** Meraki search results mention a change in MR 31.1.x. This belongs to objective 1.5.3 (batch `ccna-1e-`) and is not tested here. The course text ("no mixed mode on 6 GHz") may need a check.
