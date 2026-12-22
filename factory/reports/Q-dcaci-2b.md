# Q-dcaci-2b — questions report (2026-12-22)

44 standalone questions in `content/dcaci/questions/forwarding/dcaci-2b-*.yaml`, English only, all draft.

- Objectives: 2.2.2 = 22, 2.2.3 = 22.
- Types: single 32, multi 7, dragdrop 3, ordering 2. Difficulty: 11 easy, 22 medium, 11 hard.
- Exhibits: 14 questions (about a third), all in the `exhibits:` field.
- Check: `CERT=dcaci npx tsx factory/validate.ts --prefix dcaci-2b-` → 0 problem(s); `content:validate` → 0 problem(s), 0 warning(s).

## Sources read

APIC Layer 2 guide 6.2(x) (bridge domains and subnets; flood in encapsulation), ACI Design Guide, Endpoint Learning white paper, Best Practices Quick Summary, tech notes 218035 (Layer 2 forwarding), 218037 (Layer 3 forwarding), 218013 (Multi-Pod, glean log), 222179 (ARP flooding and gleaning), 217712 (`moquery -c fvBD` layout), Ansible `cisco.aci.aci_bd`. The pages were downloaded with curl and read as text.

## Doubts for a human reviewer

1. **Flood with ARP Flooding disabled (sources disagree).** The Service Graph white paper (5.2) says that ARP flooding cannot be turned off when hardware proxy is off. The Design Guide and tech note 222179 make the option depend on unicast routing only. No question depends on a routed bridge domain in Flood mode with ARP Flooding disabled. The course (chapter 22) follows the Design Guide.
2. **Bridge domain defaults** (doubt 4 of `C-dcaci-3.md`: hardware proxy and ARP flooding off are read only on the Ansible module page). No answer depends on them: each stem or exhibit gives the values.
3. **Exhibits** use layouts read on Cisco pages, shortened and with names, addresses and values changed. The `moquery` excerpts keep a few attributes only. The five-row bridge domain table is a document of the engineer, not APIC output. The packet capture line and the `ip neigh` line are standard Linux formats, not read on a Cisco page. Nothing was run on a fabric.
4. **ELAM output** (`dcaci-2b-uu-flood-vpc-df`): the field name `sug_lub_latch_results_vec.lub4_1.vpc_df` belongs to the ASIC generation of the tech note (2019). The question tests only the designated forwarder.
5. **Clear Remote MAC Entries**: its `fvBD` attribute name was not found, so no question gives it.
6. **Dates of the sources**: the Endpoint Learning paper covers features up to 5.2(1), and most tech notes come from a book of 2019–2020. No contradiction was found with the 6.2(x) Layer 2 guide.

## Overlap

`dcaci-2a-` questions were not present when this batch was written. To compare: remote learning by VNID (`dcaci-2b-arp-vnid-remote-learning`), ARP glean and endpoint aging (2.1.1), missing subnet (2.2.1).
