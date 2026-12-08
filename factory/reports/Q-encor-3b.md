# Q-encor-3b — ENCOR questions, objective 3.1.2 (static and dynamic EtherChannels)

## Output
- 37 questions, all `status: draft`, English only, in `content/encor/questions/infrastructure/encor-3b-*.yaml`.
- Types: single 27, multi 6, dragdrop 3, ordering 1. Difficulty: 9 easy, 19 medium, 9 hard. 11 questions have exhibits.
- Checks: `CERT=encor npx tsx factory/validate.ts --prefix encor-3b-` gives 37 files, 0 problem(s). `npm run -s content:validate -- --cert encor --prefix encor-3b-` gives 0 problem(s), 0 warning(s).
- I grepped the existing ENCOR stems first. Only `encor-1a-*` (architecture) mentions EtherChannel: cross-stack and StackWise Virtual design. None of these questions repeats one of its decisions.

## Sources fetched (2026-12-08)
- Layer 2 Configuration Guide, IOS XE 17.15.x (Catalyst 9300), Configuring EtherChannels. Used for: modes and combinations; on mode; compatibility rules (native VLAN, allowed VLAN range, speed and duplex, STP cost not a blocker); defaults; load balancing; LACP priorities; max-bundle and min-links; 1:1 redundancy; standalone mode; auto-LAG and `port-channel N persistent`; stacks; PAgP learn method; the `show etherchannel summary` and `show etherchannel auto` layouts.
- Command Reference, IOS XE 17.15.x (Catalyst 9300), Layer 2/3 Commands. Used for: `channel-group` and `channel-protocol`; `lacp max-bundle` (1–8, default 8, must be greater than min-links); `port-channel min-links` (2–8, default 1); `lacp rate` (timeout 90 s or 3 s); `lacp system-priority` and `lacp port-priority`; `port-channel load-balance` keywords; the layouts of `show lacp internal`, `show lacp neighbor` and `show lacp sys-id`, with the internal state values.
- Layer 2 Configuration Guide, IOS XE 17.15.x (Catalyst 9300), Configuring Optional Spanning-Tree Features. Used for EtherChannel guard: the command, err-disable, PVST+/Rapid PVST+/MSTP, and recovery with shutdown/no shutdown on the port channel.
- Tech note 220367, "Troubleshoot EtherChannels on Catalyst 9000 Switches". Used for: the LACP flag bits and 0x3D; the layouts of `show lacp 1 neighbor`, `show lacp sys-id` and `show lacp counters`; the syslog `%ETC-5-L3DONTBNDL2 ... suspended: LACP currently not enabled on the remote port`; `debug lacp` keywords and `debug condition`.
- Tech note 12023-4, "Understand EtherChannel Load Balance and Redundancy on Catalyst Switches". Used for: a deterministic hash keeps a flow on one link. It is written for Catalyst 6500; I used only that general statement, not its 8-bucket ratio table.

## Doubts and deviations
1. **No LACP partner: suspended (`s`) or stand-alone (`I`)?** Chapter 31 (C-encor-3) says members show `I` when no LACP partner answers. The 17.15 guide disagrees:
   - "LACP standalone mode is disabled by default"; with no response from the peer, ports are moved to the suspended state.
   - Tech note 220367 logs "suspended: LACP currently not enabled on the remote port".
   - The same guide paragraph also says "by default, standalone mode is enabled" (CSCtn96950), so the guide contradicts itself.

   The questions follow the explicit "disabled by default → suspended" statements (`encor-3b-lacp-standalone`, `encor-3b-dd-lacp-states`, `encor-3b-multi-remote-not-lacp`), and no question rests on the `I` flag. The chapter should be rechecked: its Po3 example and its "All members `I`" row.
2. **PAgP across stack members.** The configuration guide says "PAgP can be enabled on cross-stack EtherChannels". The command reference (`channel-protocol`, `channel-group`) says PAgP cannot be configured on cross-stack configurations. I left this out.
3. **LACP "Expired" bit.** Tech note 220367 defines Expired as "0 = PDU is expired, 1 = PDU is valid", yet it gives 0x3D (Expired = 0) as the healthy value. No question relies on bit 7.
4. **Exhibits.** Every `show` output follows a layout seen on the fetched pages. The legends are trimmed, `<output omitted>` is used as the tech note does, and the 0x3F value for a fast-rate port is derived from the documented bit meanings. The Port-channel3 min-links case uses a technician's note, because no page shows the flags of a port channel below min-links. I wrote no `show etherchannel load-balance` or `show interfaces status err-disabled` output, because I saw no layout for them.
5. **EtherChannel guard default state** (enabled or not by default on Catalyst 9300) was not found on the fetched page. No question states it.
6. `encor-3b-lb-router-mac`, option b: says only "source-MAC-based load distribution on R1", because I did not verify the router's command syntax.
