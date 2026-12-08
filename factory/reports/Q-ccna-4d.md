# Q-ccna-4d — CCNA services, objectives 4.7.1–4.7.5 (2026-12-07)

## Output
- 40 standalone questions in `content/ccna/questions/services/`, prefix `ccna-4d-`, English only, `status: draft`.
- Per objective: 4.7.1 DHCP snooping 8, 4.7.2 DAI 8, 4.7.3 storm control 8, 4.7.4 RA guard 8, 4.7.5 port security 8.
- Types: single 29, multi 7 ("Choose two."), dragdrop 3 (`dd-dai-keywords`, `dd-storm-effects`, `dd-ps-violation-modes`), ordering 1 (`order-snoop-enable`). No scoring NOTE.
- Difficulty: 12 easy, 20 medium, 8 hard (30 / 50 / 20 %).
- Exhibits: 16 questions (configuration, `show` output, command sequence or AI recommendation); several more carry configuration in the stem. Four AI-assistant evaluation items: `snoop-ai-trust-all`, `storm-ai-level-zero`, `ra-ai-dhcpv6-server`, `ps-ai-errdisable-recovery`.
- Correct option ids of singles: a 7, b 7, c 9, d 6.
- Check: `CERT=ccna npx tsx factory/validate.ts --prefix ccna-4d-` → `40 files, 0 problem(s)`; `npm run content:validate -- --cert ccna --prefix ccna-4d-` → 0 problems, 0 warnings.
- Overlap check: grepped existing stems. `ccna-1e-rogue-server` (diagnose a rogue server), `ccna-1e-option82-relay-drop` (option 82 on the relay router), `ccna-2b-ai-hv-port-security` (default port security on a hypervisor trunk), `ccna-2d-multi-errdisable-reason` and `ccna-1a-order-errdisable-recover` (err-disable diagnosis and manual recovery) test other decisions; this batch avoids them (option 82 is neutralised in the stems with `no ip dhcp snooping information option`). Batches 4a/4b/4c had no files yet when this batch was written.

## Sources fetched (used as references)
- Catalyst 9300 IOS XE 17.12 Security Configuration Guide: "Port Security", "Configuring Dynamic ARP Inspection", "Port-Based Traffic Control" (storm control), "Configuring IPv6 First Hop Security" (RA guard).
- Catalyst 9300 IOS XE 17.12 IP Addressing Services Configuration Guide: "Configuring DHCP" (DHCP snooping defaults, drop conditions, database agent).
- "FHS and SISF Configuration Guide - DHCP Snooping [Cisco IOS XE 17]".
- Tech note 217055 "Operate and Troubleshoot DHCP Snooping on Catalyst 9000 Switches" (show outputs, trust of uplinks, rate-limit syslog messages).
- The Catalyst 9300 17.12 Security command reference was fetched but WebFetch returned only device-tracking sections, so no command reference page is cited.

## Doubts (facts not found word for word on the fetched pages)
- **DHCP snooping rate limit → err-disable** (`snoop-rate-starvation`): no fetched page says it in plain words. The tech note lists `%DHCP_SNOOPING-4-DHCP_SNOOPING_ERRDISABLE_WARNING` / `RATE_LIMIT_EXCEEDED`, and a search result quoted the Catalyst 9200 17.12 command reference ("Rate limit exceeded … the interface was put into the error-disabled state"). A Learning Network thread reports that detection depends on `errdisable detect cause dhcp-rate-limit` (enabled by default as far as known). Please confirm.
- **Port security, shutdown mode logging**: the 17.12 page contradicts itself (table: no trap/syslog; procedure: trap + syslog). No question depends on it; the dragdrop target for `shutdown` only says "error-disables the whole interface".
- **Port security commands entered before `switchport port-security`** (`ps-not-enabled`): accepted and not enforced until the feature is enabled. Matches course chapter 46 and classic IOS behaviour; the page shows the enable step first and does not state this.
- **Rejection of `switchport port-security` on a `dynamic auto` port** (`ps-dynamic-port`): the page says port security is not compatible with DTP ports and can be configured only on static access or trunk ports; the exact error text is not quoted (the stem only says the command is rejected). The `show interfaces switchport` lines are the standard format, not copied from a fetched page.
- **`show port-security interface` layout** (`ps-restrict-output`): the page gives no sample output; the excerpt uses the field names of course chapter 46 (standard IOS XE format) and omits lines not needed.
- **`show ip dhcp snooping binding`**: header and row format from tech note 217055; the "Total number of bindings" line is the standard trailer, not on the fetched page.
- **Phone counted against the port security maximum** (`ps-voice-maximum`): the page recommends a maximum of two on a voice VLAN port (phone + PC); the stem relies on the phone's address taking the single default slot.
- **RA guard**: `router-preference maximum` and `managed-config-flag on/off` semantics and the EtherChannel-member restriction are from the 17.12 FHS chapter. The `show ipv6 nd raguard policy` command is documented without sample output; no output is shown. The `(config-nd-raguard)` prompt follows course chapter 46, not a fetched sample.
- **Storm control**: the 1-second interval, rising/falling thresholds, 0.00 = block all, 100 = no limit, multicast blocking OSPF but not BPDUs/CDP, and unicast = known + unknown are all on the fetched page.
- **DHCP snooping ordering**: IOS XE accepts `ip dhcp snooping vlan` before `ip dhcp snooping`; the ordering item states Cisco's guideline (globally first, then VLANs, then ports) in the stem so that one order is defensible.
- Exhibits: 16 of 40 (40 %), slightly above "about a third"; four of them are AI recommendations.
