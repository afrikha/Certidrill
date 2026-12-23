# QZ-dcit-41-eem-scheduler-shells — end-of-chapter quiz, DCIT chapter 41 (2026-12-23)

`content/dcit/quizzes/41-eem-scheduler-shells.yaml`: 10 questions (4.1.1: 4; 4.1.2: 3; 4.2.1: 3). `npx tsx factory/check-quiz.ts dcit 41-eem-scheduler-shells`: 0 problem, 0 warning. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. The right answer is alone as the longest option in 2 of 7 `single` questions (two others have options of equal length).

## Pages read (WebFetch extracts, each www.cisco.com fetch alone in its message)

- Nexus 9000 10.6(x), System Management guide: EEM (first 100,000 of 120,825 characters) and Scheduler.
- Nexus 9000 10.6(x), Programmability guide: Shells and Scripting (Bash), Guest Shell (first 100,000 of 106,239 characters).

## Doubts

- Question 5: the guide gives an example (interval of one minute, run of two minutes: start at 22:00, end at 22:02, next start at 22:03). The quiz applies the same rule to 10 and 14 minutes.
- Question 7: the guide says that an override without an event statement overrides all the possible events of the system policy. That a limited event statement leaves the other modules to the system policy is the reverse reading of this sentence, not a sentence of the guide.
- Question 9: the exhibit is a table of results written for the quiz, not a real output. The guide says that the networking state can be monitored but not changed; it does not print the refusal of `ip link set`.
- Question 10: the way the period is counted (sliding or fixed) is not in the guide. The result is the same with both readings, and four flaps never fit in 80 seconds. The action "error-disable the port" is given in the stem.
- Avoided, as the notes ask: what the screen shows when EEM blocks a command, shortened keywords in `event cli`, scope of `terminal event-manager bypass`.

## Chapter to complete / correct

- `41-eem-scheduler-shells`, section `scheduler`. Table row "Every second run is missing | The run lasts longer than the interval | The next run waits for the end of the previous one": say that the next run starts at the next time of the timetable, not at the end of the previous run. Source: https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-the-scheduler-10x.html
- `41-eem-scheduler-shells`, section `eem-blocked-command`. The exhibit with a silent return to the prompt after `configure terminal` still has no source (already in the FIX notes): describe the effect in prose. Source read: https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m-configuring-eem.html
- Mock-exam questions of these objectives: nothing wrong found.

## Access

No refusal, no page instruction addressed to an AI in the extracts read. No git command, no sub-agent.
