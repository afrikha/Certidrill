# Q-sncf-3b — questions report (2026-12-22)

58 questions in `content/sncf/questions/troubleshooting/`, prefix `sncf-3b-`, English only, all `status: draft`.

| Objective | Count | single | multi | dragdrop | ordering |
| --- | --- | --- | --- | --- | --- |
| 3.3.1 Packet capture | 15 | 10 | 3 | 1 | 1 |
| 3.3.2 Packet Tracer | 15 | 11 | 3 | 1 | 0 |
| 3.3.3 Firewall engine debug | 14 | 10 | 2 | 1 | 1 |
| 3.3.4 System Support Trace | 14 | 11 | 2 | 1 | 0 |

Difficulty 16 / 27 / 15 (28 / 47 / 26 %). 23 questions have an exhibit (40 %). Single-answer positions: a 10, b 11, c 12, d 9. No correct option is longer than all the others.

Check: `CERT=sncf npx tsx factory/validate.ts --prefix sncf-3b-` → 58 files, 0 problem(s).

## Sources

Read with WebFetch: Administration Guide 10.x, troubleshooting chapter; Threat Defense command reference (a - clear e, d - r, show c); tech notes 212321, 212474, 214574, 214575, 214576, 214577, 214609, 214610, 215092, 218196, 221881. **Deviation:** several requests were sent together, up to four, instead of one at a time. No page refused access; two addresses that I had guessed answered 404. WebFetch gives a summary with short quotations, not the raw page, and the ends of some long pages were not read.

## Doubts for the reviewer

1. **Exhibits are assembled.** The line formats come from the pages above, with our own names, addresses, ports and rule numbers; lines are left out. Compare with the full originals:
   - `ed-broader-rule-first`: `match rule order ..., action Allow` was not seen with Allow, only with Block, Audit, Trust and Interactive. For a rule with addresses and ports, the note also uses `using HW or preset rule order ..., action ... and prefilter rule 0` (used in `ed-reset-origin`).
   - System Support Trace lines use the `-` separator of the Trust sample; the Block and Allow samples have `>` on the `Firewall` and `NAP id` lines.
   - `tr-syn-without-answer`: lines from a normal SYN, repeated; no sample of this exact case was seen.
   - `pt-no-adjacency`: the text after `(no-v4-adjacency)` is shortened.
   - `cap-ack-lost`, `pt-valid-pcap` and the rule tables use our own layout.
2. **`pt-geolocation-mismatch`** rests on tech note 218196 (tested on 7.0.4) and Cisco bug CSCwd00446. Whether 10.x still behaves this way was not verified. The stem describes the output, so the answer does not depend on the bug, but the explanation quotes the limitation.
3. **`tr-tcp-anomaly`, `tr-drop-without-event`, `tr-would-drop`** rest on notes 214609 and 214610, written for Snort 2 ("Drop when Inline", "Inline Mode", inline normalization). Option names may differ with Snort 3; the reasoning (generator ID 129, suppression, detection only) is kept.
4. **`ed-no-output-next-tool`, `tr-syn-without-answer`**: the choice of the next tool combines several notes; it is not one Cisco sentence.
5. **`cap-failover-restart`**: that a capture is absent after a reload is deduced from "not saved to the running configuration".

## Chapter to complete

Facts tested but not taught in chapters 32 and 33:

- `show capture` keywords `detail`, `dump`, `access-list` (`cap-show-packet-trace`); `packet-length` (`cap-two-gigabytes`);
- a reset or a repeated SYN/ACK read on both captures (`cap-reset-from-outside`, `cap-ack-lost`, note 215092);
- drop reason `no-v4-adjacency` (`pt-no-adjacency`): the chapter names the ARP cause only for the egress capture;
- `FLOW-LOOKUP` phase, "using existing flow", and clearing the connection (`pt-existing-flow`);
- `icmp` syntax of `packet-tracer` (`pt-echo-request`);
- packet traces recorded in the audit log (`pt-trace-history`);
- geolocation, URL and application rules shown as permit entries in the ACCESS-LIST phase of Packet Tracer (`pt-geolocation-mismatch`);
- application tags in an application filter (`ed-blocked-by-tag`);
- `using HW or preset rule order` in the engine debug (`ed-reset-origin`).

## Avoided

Menu paths, default trace count on the CLI (50 in the notes, 128 in the Management Center), order of the trace prompts, reversed client and server, meaning of `Starting with minimum` and of `IPS id 0`, incomplete handshakes in connection logging, drop reason of an `asp-drop` capture with `all`, packets received by a cluster node that does not own the flow, order between decryption, identity and network analysis.
