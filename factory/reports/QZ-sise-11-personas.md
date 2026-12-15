# QZ-sise-11-personas — end-of-chapter quiz, SISE chapter 11-personas

File: `content/sise/quizzes/11-personas.yaml`. It has 10 questions, `sise-qz-11-01` to `sise-qz-11-10`, all on objective 1.1.1. They are English only and `status: draft`.

- Difficulty: 1, 1, 2, 2, 2, then 3 for positions 6 to 10.
- Types: single ×8, multi ×1 (position 6, "Choose two."), dragdrop ×1 (position 7). Positions 6 to 10 therefore use two formats other than single. There is no ordering question (see below).
- Check: `npx tsx factory/check-quiz.ts sise 11-personas` gives 1 quiz file, 0 problem(s), 0 warning(s). I ran it again after the candidate reread.

## Sources fetched (2026-12-15, www.cisco.com)

- ISE 3.5 Administrator Guide:
  - "Deployment of Cisco ISE" (downloaded in full and read as text);
  - "Cisco pxGrid";
  - "Maintain and Monitor", which gives the Live Logs path and says RADIUS Live Logs are viewable only on the primary PAN.
- ISE 3.5 Installation Guide port pages: all personas, Administration node, Policy Service node, pxGrid service.

## How the quiz avoids the mock exam

I read all 17 mock-exam questions on 1.1.1. I also read the 1.2.1 questions on the same topics: `sise-1a-pan-down-features`, `sise-1a-replace-corrupted-pan`, `sise-1a-node-group-statements`, `sise-1a-pxgrid-ha` and `sise-1a-health-check-two-dc`.

Because of them, the quiz does not test:
- which services survive a PAN outage;
- the corrupted-PAN recovery order;
- the facts about node groups and the CoA client;
- automatic failover needing three nodes, poll timing and health check placement;
- Dedicated MnT, keeping data on a deregistered PSN, or the internal CA on the secondary PAN;
- the registration prerequisites and CA-signed trust;
- the Device Admin, Passive Identity and Session/EST services.

This is also why there is no ordering question: the only clean procedures in the chapter (registration, recovery of a corrupted PAN) are already mock-exam questions. Other procedures, such as a hostname change, are not taught in the chapter.

## Doubts and choices

- **MnT failover.** No question depends on whether the secondary MnT is promoted automatically. This contradiction is already logged.
- **Node status (Q3).** The Deployment Nodes List table describes "Orange (In Progress)" as also covering a node that is out of sync. The node status table lists "Not in Sync" as a separate status. To keep one answer:
  - the stem asks for "Cisco's node status definitions";
  - the options leave out In Progress and Not in Sync;
  - the correct answer is Replication Stopped, which the guide defines as reachable on ports 443 and 12001 with replication stopped.
- **JGroups port (Q7).** The all-personas port page gives "Data synchronization and replication (JGroups)" on TCP 12001. The PSN port page lists "Node groups or JGroups: TCP port 7800". The target for 12001 therefore says "replication protocol that does not use HTTPS" and never says "JGroups". TCP 443 is not among the items, because replication also uses HTTPS (SOAP) on 443.
- **pxGrid approval (Q8).** The guide says that with password-based account creation enabled, "pxGrid clients are not automatically approved". It does not say whether this also applies to certificate-based clients. The question uses a password-based client, so it is correct under either reading.
  - The pxGrid chapter writes the label "Allow password based account creation"; the Deployment chapter writes "password-based". The exhibit uses the pxGrid chapter label.
  - The approval window is not named in the options, because the guide gives two paths: "Administration > pxGrid Services" with Approve, and the client list under Client Management > Clients.
- **Restarts (Q6).**
  - That a health check node does not restart is in the guide ("does not involve any application restart"), not in the chapter. The chapter lists the restart events, and a health check change is not one of them.
  - That registration does not restart the other nodes is inferred: the guide only says the registered node restarts.
- **Q9.** Disabling the Administration persona on the primary PAN is offered as a wrong option for its claimed effect: ISE2 would take over without a promotion. The guide does not say whether that persona change is allowed on the primary PAN; the explanation only states that no automatic takeover exists without failover.
- **Q10.**
  - The guide's warning ("enabling or disabling services restarts the application server; automatic failover might get initiated; turn it off") is general. Applying it to a primary PAN that also runs Policy Service is my scenario.
  - The PAN Failover exhibit follows the mock-exam rendering: field labels from the guide, dot leaders. It is not a copied screenshot.
- **TC-NAC roles.** ISE 3.5 patch 3 adds primary and secondary TC-NAC roles. Q1 asks about personas, so TC-NAC does not change its answer. The chapter's statement that roles apply only to Administration and Monitoring stays true for personas.

## Chapter remarks (not edited)

- The chapter's port table is accurate. It could add TCP 6379, which the all-personas port page lists as "Profiler endpoint ownership synchronization and replication"; this would match the Endpoint Owner Directory.
- The chapter's MnT paragraph still says "not promoted automatically" without citing the Installation Guide. This is already logged for FIX-sise-course.
