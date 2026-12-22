# QZ-dcai-31-congestion-control — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/31-congestion-control.yaml`, all on 3.1.1: 6 single, 3 multi, 1 dragdrop. The correct option is the longest in 1 of the 6 singles. `check-quiz`: 0 problem, 0 warning.

The DCCOR bank (`dccor-4c-*`) and the DCCOR quiz 45 already test many facts of this chapter (cable length, tagged frames, `disable-action`, `forward-nonecn`, threshold order). Their stems were read first. Where the same command appears here, the decision is different (two independent solutions, a change plan, several watchdog settings compared).

## Sources and access

- Cisco, one WebFetch per message: PFC and queuing chapters of the NX-OS 10.6(x) QoS guide, networking blueprint for AI/ML. The exact sentences were checked in the text of the same pages saved earlier in the shared scratch folder.
- IEEE 802.1Qaz page (ETS).
- No site refused access.

## Doubts

1. All exhibits are invented. The configurations use the syntax of the guide and were not entered on a switch.
2. Question 6: the guide writes the formula of the interface multiplier with the keyword `internal-interface-multiplier`, which it defines elsewhere as the setting of the HiGig links. The workflow section of the same page says that the interface multiplier replaces the shutdown multiplier, and the question follows it. The page also says that the interface multiplier is disabled when the command is entered again without it (Ethernet1/2).
3. Question 7: the guide does not give the rule for sharing unused bandwidth, so the stem states it. The rest is arithmetic (595 Gbps, checked by script).
4. Question 9: that PFC acts before the queue limit is stated in the exhibit, as well as the support of a second no-drop class. The guide only says that with `forward-nonecn` the packets are dropped at the queue limit.
5. Question 4: "some" packets are marked or dropped. No rate is asked, because the guide describes the drop probability but not the curve.
6. Question 5: the default state of the watchdog and the number of no-drop classes are not tested.

## Chapter to complete / correct

No error found. Additions for `31-congestion-control`:

- Section `pfc-watchdog`, table line "`watch-dog-interval on interface-multiplier` (interface) | None | 1 to 10 | Replaces the shutdown multiplier on that port": entering `priority-flow-control watch-dog-interval on` again without the multiplier disables it (tested by question 6). https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-priority-flow-control.html
- Same section, table line "`auto-restore multiplier` … Restores it after 200 × 10 = **2 s** without pause frames": a pause frame during the interval starts the timer again. Same page.
- Section `pfc-configuration`, after "Apply the same interface QoS policy on all PFC interfaces": the interface QoS policy takes precedence over the system policy, and the PFC priority follows it (tested by question 8). Same page.
- Section `ets`, table line "`shape min 0 gbps max 100 gbps`": shaping is independent of the priority or bandwidth setting of the class, so both can be in the same class (tested by questions 7 and 10). https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-queuing-and-scheduling.html

No mock-exam question found wrong. No git command, no sub-agent.
