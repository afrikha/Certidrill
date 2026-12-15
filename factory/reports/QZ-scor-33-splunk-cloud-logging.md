# QZ-scor-33-splunk-cloud-logging — end-of-chapter quiz, SCOR chapter 33 (English only), 2026-12-15

File: `content/scor/quizzes/33-splunk-cloud-logging.yaml`, 10 questions on 3.5.1 (6 single, 2 multi, 1 dragdrop, 1 ordering; positions 6–10: single, dragdrop, ordering, multi, multi). `npx tsx factory/check-quiz.ts scor 33-splunk-cloud-logging` → 0 problem(s), 0 warning(s), before and after the candidate reread.

## What each question tests (kept apart from the 23 mock-exam questions of 3.5.1)

1. Source type controls event breaks and timestamps. 2. Universal forwarder as the lightest, preferred forwarder (light forwarder deprecated). 3. Pub/Sub Viewer + Pub/Sub Subscriber for the GCP Pub/Sub input. 4. Secure Access Cisco-managed bucket: automatic AWS key rotation needs a Secure Access API key and secret. 5. Event Hub: inputs ≤ partitions, all on one heavy forwarder. 6. Network input below port 1024 needs root on UNIX: move syslog to TCP 1514. 7. Matching Cisco sources with the credentials/settings to prepare (eStreamer PKCS12, Secure Endpoint API, XDR region + client, Multicloud Defense HEC, Secure Access S3 keys; distractor: FMC user/password of the API method). 8. Data path UF → intermediate HF → Splunk Cloud: where parsing happens (HF parses, indexers only index). 9. Leaked HEC token: disable (not delete, not global switch) and issue a new token. 10. SQS-based S3 duplicates: visibility timeout under 5 minutes; several stateless inputs on one queue are fine.

The bank already covers the HEC header, Cloud HEC URI, incorrect index, Data Manager, eStreamer event types/Windows, Event Hub role and two forwarders, Pub/Sub subscription field, SQS-based S3 prerequisites/KMS/history/scale, syslog best practices, UDP remote server, Secure Access push: none of those decisions is reused.

## Sources fetched (2026-12-15)

help.splunk.com: Why source types matter; Types of forwarders; Components and the data pipeline; Use forwarders to get data into Splunk Cloud Platform; Get data from TCP and UDP ports; Enable a receiver; Set up and use HTTP Event Collector in Splunk Web; Troubleshoot HTTP Event Collector. splunk.github.io: SQS-Based S3, AWS troubleshooting, Configure Azure Event Hub input, GCP Pub/Sub input, GCP service permissions, GCP troubleshooting. cisco.com: Cisco Security Cloud App user guide, "Configure Cisco Products". developer.cisco.com: Cisco Secure Access Add-On for Splunk.

## Doubts and unverified points

- Q6: the page says root is needed to listen *below* 1024; that port 1514 needs no root is the direct inference, not a sentence of the page.
- Q10: the page gives the visibility-timeout cause of duplicates and the stateless scale-out; that a message in flight is hidden from the other inputs is standard SQS behaviour, not stated on the Splunk page (used only in a distractor explanation).
- Q9: "Disabling one token does not affect the others" and "deletion cannot be undone" are on the HEC page; that a disabled token is refused comes from the "Token disabled" status of the troubleshooting page.

## Chapter 33 points for FIX-scor-course (part 2)

- HEC URI on Splunk Cloud: the chapter gives only `http-inputs-<host>.splunkcloud.com` (port 443). The HEC page gives `http-inputs.<host>.splunkcloud.com` (dot) for stacks hosted on Google Cloud or Azure, `http-inputs.<host>.splunkcloudgc.com` for FedRAMP on AWS GovCloud, and port 8088 for free trials. The chapter's form is right for paid stacks on AWS only: say so.
- HEC security advice ("one token per source", "restrict each token's allowed indexes") is not on the fetched HEC setup or troubleshooting pages: source it or soften it. No quiz answer depends on it.
- Token creation path on Splunk Enterprise: the HEC page creates tokens under Settings > Add Data > monitor > HTTP Event Collector (Global Settings under Settings > Data Inputs > HTTP Event Collector); the chapter puts both under Data Inputs.
- The chapter says an add-on input's log is in `_internal`: confirmed for the AWS add-on (searches such as `index=_internal source=*cloudtrail*`, source type `aws:sqsbaseds3:log`); the GCP add-on page lists its log files and source types without naming `_internal`.
- The Cisco Security Cloud app guide still says the Multicloud Defense instance is created in "Cisco Defense Orchestrator (CDO)" (now Security Cloud Control); it also lists Secure Firewall "only one import method can be saved at a time" and "eStreamer tested and supported only on Linux" (the second is already used by a mock question).
- Already logged by C-scor-4 and still true: the GCP permissions page writes `roles/pubsub.subscribe`; the chapter names roles by display name only.

No mock-exam question of 3.5.1 was found wrong during this task (not a full audit).
