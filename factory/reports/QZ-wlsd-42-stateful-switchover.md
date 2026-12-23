# QZ-wlsd-42-stateful-switchover — quiz report (2026-12-23)

`content/wlsd/quizzes/42-stateful-switchover.yaml`: 10 questions, objective 4.1.2. Types: single 7, multi 1, dragdrop 1, ordering 1. Check: `npx tsx factory/check-quiz.ts wlsd 42-stateful-switchover` → 0 problem, 0 warning. The right answer is the longest option in 1 of 7 `single` questions; positions a 2, b 2, c 2, d 1.

## Sources read

www.cisco.com pages were read with WebFetch, which returns extracts: check the wording before quoting.

- 17.18 High Availability chapter, characters 0 to 200,000 of 224,803: limits of the redundancy link, clients not in RUN, gateway check (about 8 seconds, static route), standby recovery and return without a restart, two active controllers when RP and RMI are down.
- SSO deployment guide 17.6 (PDF; WebFetch couldn't read it, its text was extracted locally from the copy that WebFetch stored outside the repository): one CAPWAP tunnel, gratuitous ARP, no preemption, no pair between copper and fiber redundancy ports, crash while the standby isn't hot, fault table.
- 17.18 mesh chapter, first 100,000 characters: only root access points support SSO, MAPs disconnect and join again.
- Best practices guide, characters 200,000 to 300,000: explicit mobility MAC address, copper up to 30 m.

## Calculations

- 09: 2,100 + 80 = 2,180; with the guests 2,480; with the mesh 2,330; all in RUN 2,630.
- 10: 35 + 10 + 45 = 90 minutes; 20 + 10 + 30 = 60; 35 + 45 = 80; 90 + 40 = 130.

## Doubts

- `04`: the sentence "both units are reloaded and there will be no SSO" is in the 17.6 guide, not in the 17.18 extracts, which only ask to wait for the end of the synchronization.
- `10`: the results "RP up, RMI down: switchover possible" and "RP down, RMI up: no takeover before a restart" come from the fault table of the 17.6 guide. The question names no recovery state. The times are data of the case.
- `09`: "the mobility tunnel will go down after SSO" is documented; that the traffic of the anchored guests stops with it follows from the path of this traffic (note 226071, read for chapter 36).
- `06`: the need for the same management VLAN follows from the shared address and the rules of RMI. For the client VLANs, no sentence of Cisco was found (doubt of C-wlsd-7): the only place without client VLANs also lacks the management VLAN, so the answer doesn't depend on them.
- Not asked: the switch that carries a redundancy link that isn't direct, the exact time of a failover, the default state of the gateway check (the stems say that it is enabled).

## Neighbors in the bank

- `06` and `wlsd-4a-sso-fact-still-missing`, `wlsd-4a-sso-one-duct-for-two-paths`: here five places are compared on all the conditions.
- `08`: each pair is close to a bank question (gateway check, larger model, third controller); here one matching.
- `09` and `wlsd-4a-sso-cranes-on-the-mesh`, `wlsd-4a-sso-hour-of-the-planned-switchover`: here a count that combines three rules.
- `10` and `wlsd-4a-sso-dd-lost-path-to-result`, `wlsd-4a-sso-work-on-the-power-feed`: here the duration without protection.

## Chapter to complete / correct

- `42-stateful-switchover`: nothing wrong found. Optional, section `what-is-kept`, after "A failure during this time isn't covered.": "If a process of the active controller crashes before the standby is hot, both controllers restart." Source: https://www.cisco.com/c/dam/en/us/td/docs/wireless/controller/9800/17-6/deployment-guide/c9800-ha-sso-deployment-guide-rel-17-6.pdf

## Access and rules

- Every www.cisco.com WebFetch of this chapter was alone in its message. No `curl` on that site.
- No refusal. No instruction addressed to an AI seen. No git command, no sub-agent, no page saved in the repository.
