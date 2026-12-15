# QZ-enarsi-45-netflow — report

Quiz `content/enarsi/quizzes/45-netflow.yaml`: 10 questions on 4.6.1, English only. Types: 5 single, 3 multi, 1 dragdrop, 1 ordering. Difficulty: 1, 1, 2, 2, 2, then 3 for positions 6 to 10. `npx tsx factory/check-quiz.ts enarsi 45-netflow` reports 0 problem(s) and 0 warning(s), both before and after the candidate reread.

## Sources fetched (WebFetch, 2026-12-15)
- IOS XE 17.x Network Services Configuration Guide:
  - Flexible Netflow Overview. Used for: key and non-key fields; the predefined original input and output records; "a monitor must be applied to at least one interface"; Status "allocated or not allocated"; the `show flow monitor` and `show flow interface` samples.
  - v9 Export Format. Used for: one destination per exporter; up to ten exporters per monitor; DSCP 0-63 with default 0; TTL 1-255.
  - IPFIX Export Format. Used for: the `output-features` description, the `dscp` wording and the `template data timeout` range.
  - NetFlow V5 Export Protocol. Used for: Version 5 only with the predefined netflow-original, original input and original output records.
  - Flow Sampling. Read, but not used by any question.
  - IPv4 Unicast Flows. Used for the predefined-record syntax.
- Catalyst 9300 17.15, Configuring Flexible NetFlow: Version 9 is the default format, and the timeout defaults.
- Tech note 226065, Troubleshoot Netflow on IOS XE. Used for the causes listed and the `show running-config | section flow record/exporter` layouts.
- RFC 3954: Informational; FlowSet IDs 0 and 1; no default port; periodic template refresh.
- RFC 7011: STD 77; version 0x000a; Set IDs 2 and 3, data sets 256 and above; SCTP MUST, UDP and TCP MAY; ports 4739 and 4740; UDP template retransmission and lifetime.
- curl gets HTTP 403 on www.cisco.com, so every page was read through WebFetch summaries.

## Exhibits and their layout source
- `show flow monitor` (Q3, Q10): the Overview sample (Flow Monitor / Description / Flow Record / Flow Exporter / Cache: Type, Status, Inactive, Active, Update Timeout). The blank line the sample shows after Status is left out.
  - Q3 shows "not allocated". The page names that status in its text, not in a sample.
  - Q10 shows one `Flow Exporter` line. I saw no sample of how several exporters are listed, so the exhibit shows the state with only one exporter.
- `show running-config | section flow exporter` and `| section flow record` (Q4, Q8, Q10): tech note 226065.

## Not repeated from the mock exam
I read the 24 `enarsi-4c-nf-*` questions first. Some quiz questions reuse a decision the bank already tests, but each uses a different trap or angle:
- Q2: predefined original output record.
- Q3: "not allocated" status.
- Q4: version 10 rejected by a Version 9 collector, with v5 as the trap. The bank's `ipfix-collector` question asks the opposite move.
- Q5: exporter `dscp`.
- Q6: v9 vs IPFIX RFC status, transport, port and set IDs. The two facts the bank's `multi-v9-ipfix` uses are left out: decoding needs the template, and the version is 10.
- Q7: the order of events after a collector restart. The bank's `template-timeout` question asks for the fix instead.
- Q8: aggregation when ports are not key fields, and protocol as a key.
- Q9: sent counter rising while the collector's own capture shows nothing. This excludes port mismatch and template causes; the bank's `multi-sent-zero` is the sent = 0 case.
- Q10: two faults, an exporter missing from the monitor and a `vrf` keyword copied by mistake. The bank's `exporter-vrf` question has the opposite fix.

## Doubts and unverified points
- No FIX note concerns chapter 45, and no answer depends on any of the contradictory defaults logged in the pipeline.
- Q4: Cisco does not say what happens when `export-protocol netflow-v5` is used with a user-defined record (error or silent refusal). The explanation says only that Version 5 is supported for the predefined original records, as the V5 page states.
- Q7: RFC 7011 does not say outright that a UDP collector loses its templates on restart, so the stem states it as a condition. The explanation of the "other" distractor says a template ID means something only for the exporter that defined it. That is my reading of RFC 7011's Transport Session and Observation Domain scoping; the summaries gave no single sentence for it.
- Q9: the chapter's table says `Successfully sent` stays at 0 without a route and increases when the export packets are routed, and the question relies on this. Tech note 226065 shows both states. The mistyped-destination case is my inference from that behaviour plus a default route.
- Q2: the hyphenated command `record netflow ipv4 original-output` did not appear in the parts of the Overview page that I could read. That is why the options name the records in prose, as the page's headings do.
- Chapter 45 agrees with every fetched page on the facts the quiz uses. It gives no default template timeout and no default UDP port, and the quiz uses neither.
