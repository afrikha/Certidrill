# Q-dcit-3a: 51 questions, DCIT, domain `storage` (2026-12-23)

Files: `content/dcit/questions/storage/dcit-3a-*.yaml`. `CERT=dcit npx tsx factory/validate.ts --prefix dcit-3a-`: 51 files, 0 problem.

| Objective | 3.1.1 | 3.1.2 | 3.1.3 | 3.1.4 |
|---|---|---|---|---|
| Questions | 13 | 15 | 13 | 10 |

- Types: single 36, multi 9, dragdrop 4, ordering 2 (the task asks for 37 singles, which would make 52). Difficulty: 12 easy, 26 medium, 13 hard. 29 questions have an exhibit, more than the third asked: most stems need output as evidence.
- Right answers of the `single` questions: a 8, b 9, c 10, d 9. The right answer is the longest option, ties included, in 7 of 36.

## Sources read on 2026-12-23

- www.cisco.com with WebFetch, which returns extracts and summaries, not full text. MDS 9.x guides: congestion management, interface buffers, interfaces (first 200,000 characters), NPV, trunking, port channels, VSANs, domain parameters, FSPF, FLOGI. Notes 226524 (congestion counters) and 217690 (trunk and port channel links). SAN-OS 3.x troubleshooting chapters on VSANs and NPV (read for context, not cited).
- Slow-drain white paper c11-737315 (2016): WebFetch couldn't read the PDF. I used the text that agent C-dcit-5 had extracted from the same PDF (private scratch folder).
- No page refused access, and no extract contained an instruction addressed to an AI. No git command, no sub-agent.
- **Rule slip, twice**: (1) two WebFetch calls for the congestion management chapter (start of the page, then offset 100000) were sent in one message; (2) one WebFetch of the VSAN chapter was sent in the same message as a local shell command. The other www.cisco.com fetches were alone. No effect on the facts.

## Doubts

- **Exhibits are built by hand** from documented layouts, with fictional values. No output was captured on a switch. Tables without a prompt (credit loss per member, edge port rates, discarded frames, port security entries, port channel settings, RCF-reject column) are summaries, not command output.
- `vs-trunk-protocol-disabled`: the page prints only "Trunk protocol is enabled". The line with "disabled" is my reading of the same layout. `nv-npiv-after-upgrade`: same case for `show feature` with `disabled`, already noted by C-dcit-5.
- `vs-operational-state-down`: the extract described the `show vsan` fields but didn't reproduce the `operational state:down` line. The layout comes from memory; the rule (active and at least one port up) is on the page.
- `vs-reserved-range-feature`: the trunking guide gives the reserved range as 3840 to 4078/4079, the VSAN guide as 3040 to 4078. The question uses VSAN 3900, which is in both ranges. No question may use a VSAN between 3040 and 3839 on an MDS switch.
- `fi-rcf-reject-one-port`: the page says that RCF frames are refused per interface and that auto-reconfigure works by a disruptive reconfiguration (RCF). It doesn't describe the resulting state of the link, so the stem gives it. The page also contradicts itself on whether RCF reject needs a restart: no question on it.
- `cr-receive-credits-remote-end`: the arithmetic follows the per-kilometer table of the buffer guide. That one direction only is slow follows from the credit rule (the receive credits of one end are the transmit credits of the other), not from a sentence about this symptom.
- `cr-slowport-oper-delay`: the calculation (events x average delay) is an example of the 2016 white paper, for 16-Gbps platforms. The stem gives the meaning of the two columns.
- `cr-order-congestion-isolation`: the pages don't impose an order between ER_RDY and the FPM feature. The stem gives the order of the plan.
- `nv-portguard-on-npv-uplink`: the guide says to avoid the disable, flap and isolate actions on an NPIV system. The policy that only raises alerts is my wording of the consequence.
- `nv-*`: the NPV state strings ("Waiting for External Interface"...) aren't used, as the pipeline notes ask. No 9.x page read prints them.
- `vs-third-party-between`: the guide describes the undetected merge with a third-party switch in between; the VSAN numbers are mine.
- Close questions of other batches, compared: `dcit-2b-san-uplink-repaired-uneven` (UCS, how to use the repaired uplink) and `nv-new-uplink-expected` (what is normal after adding one); `dcit-2b-san-pc-channel-mode` and `nv-port-channel-two-gaps` (the channel mode is one of the two gaps). A question on a server VSAN without an uplink was replaced because `dcit-2b-san-vsan-uplink-no-trunk` already tests it.

## Chapter to complete / correct

- `31-fabric-initialization-vsan`, section `domain-id-failures`, first row of the table, fix "Change one ID, or enable `fcdomain auto-reconfigure` on **both** switches", and section `worked-case-overlap`, sentence "Enabling auto-reconfigure on both sides would also end the isolation, but you would not choose which switch is renumbered.": the 9.x guide says that if the option is enabled after a domain is isolated by an overlap, "the fabric continues to be isolated". It must be enabled on both switches before the fabrics are connected. The key point "Domain overlap isolates the link unless auto-reconfigure is enabled on both sides" should add "before the connection". Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/system-management/cisco-mds-9000-nx-os-system-management-configuration-guide-9x/configuring_domain_parameters.html
- `31-fabric-initialization-vsan`, to add: `fcdomain optimize fast-restart` (15 seconds without it, a few milliseconds with a backup link) and the pending allowed domain list with CFS (same page); `fspf passive` on an ISL (https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/configuring_fc_routing_services.html); 8-Gbps fill pattern, IDLE on the MDS port toward a Nexus 9000 (https://www.cisco.com/c/en/us/support/docs/storage-networking/mds-9706-multilayer-director/217690-troubleshoot-mds-trunk-port-channel-li.html); the *initializing* list of a TF port before the first login, the reserved VSAN range and the undetected merge through a third-party switch (https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_trunking.html).
- `32-buffer-credits`, to add: credit loss on one member of a port channel (physical) against several members (congestion), and TxWait level 1.5 at 30 % (https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/congestion_avoidance_isolation.html); CRC errors with EOFa from a UCS fabric interconnect, and the BB_SCs and BB_SCr counters (https://www.cisco.com/c/en/us/support/docs/storage-networking/mds-9000-nx-os-san-os-software/226524-understanding-mds-congestion-counters.html); DIRL default steps (50 % down, 25 % up); ER_RDY needs a flap of the ISL.
- `33-npv-npiv-fcid`, to add: port security on the core must contain the login of the uplink; `show npv traffic-map proposed`; loop devices not supported; fabric WWN zoning too wide behind an NPV switch; NPIV also needed on the edge for a hypervisor; an upgrade keeps the previous NPIV state (https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_npv.html).
