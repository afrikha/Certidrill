# QZ-encor-14-qos — report

`content/encor/quizzes/14-qos.yaml`: 10 questions on 1.4.1. Types: single at positions 1, 2, 3, 5 and 8; multi at 4, 7 and 9; ordering at 6; dragdrop at 10. Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. `npx tsx factory/check-quiz.ts encor 14-qos` reports 0 problems and 0 warnings.

## Pages fetched (2026-12-08)

- IOS XE 17.x QoS guide, routers: QoS Scheduling, Applying QoS Features Using the MQC, QoS Packet Marking, QoS Packet Policing, Queue Limits and WRED, Congestion Avoidance Overview.
- Catalyst 9300 IOS XE 17.12 QoS guide (Configuring QoS).
- RFC 2474. The HTML page has no `<title>`, so the reference uses the title format already used in the bank.

## How the quiz differs from the 41 mock-exam questions (encor-1c-*)

- Q7 (a `set dscp` in an egress policy does not change the class or queue) is close to `police-only-class-queue` and `first-match-class`, but it tests a different rule.
- Q8 (WRED in precedence mode cannot tell AF11, AF12 and AF13 apart; the fix is `dscp-based`) is next to `wred-default-mode`, which asks which field WRED reads. Q8 tests what that default does to AF drop precedence.
- Q9 (Catalyst 9300: a two-rate policer on a priority queue is refused, and a policy cannot mix `bandwidth percent` with kbps) is next to `multi-c9k-restrictions` and `c9k-priority-levels`, but it tests other restrictions.
- The other questions test decisions that no mock question tests: CoS lost at a routed hop; `bandwidth` is not a ceiling; match-all with two DSCP lines; precedence of DSCP values with `match precedence`; `match ip dscp` matches IPv4 only; the order in which the scheduler serves queues; and an input two-rate markdown that decides the output class, including a conforming guest EF packet that reaches the priority queue.

## Doubts and unverified points

- Q10 uses `set-dscp-transmit cs1`. The IOS XE guides show DSCP names (`af41`, `af42`) in policer actions, but no page I fetched shows `cs1` there. The chapter uses the number `8`.
- Q8: I did not find the default DSCP-mode WRED thresholds for AF11, AF12 and AF13 on a fetched page. The question therefore asks which change *allows* a different drop probability, and does not claim that the defaults already put AF13 first. The fetched page confirms that DSCP mode has 64 curves.
- Q3: the guide states that match-all is the default only in the Catalyst 9300 guide. The router MQC chapter shows the syntax without saying which keyword is the default.
- Q1 cites the Catalyst 9300 guide for where CoS is carried (the 802.1Q TCI user priority bits; other frame types carry no CoS).
- Router scheduler behaviour (Q2, Q6) comes from the IOS XE 17.x guide, which is written around the ASR 1000 three-parameter scheduler. This is the same caveat as Q-encor-1c.

## Chapter 14-qos: points for FIX-course

- The `show policy-map interface` output for the two-rate policer in section "Policing and shaping" does not follow the layout of the IOS XE 17.x policing guide. The guide prints `cir 20000000 bps, bc 625000 bytes` and `pir 40000000 bps, be 1250000 bytes` on separate lines, then `conformed N packets, N bytes; actions:` with the action on the next line, then `conformed … bps, exceeded … bps, violated … bps`. The chapter prints `conform-burst`/`peak-burst` and `; action: transmit` on one line, and `exceed 2000000 bps violate 1000000 bps`.
- In the WAN-OUT example, the chapter shows `R1(config-pmap-c)# police cir 30000000` followed by `R1(config-pmap-c)# exit`. I did not check whether IOS XE enters a police submode there, which would change the next prompt.
- Catalyst 9300 sentence: "a policy cannot mix bandwidth types (`bandwidth`, `bandwidth percent`, `bandwidth remaining percent`)". The guide's only example of mixing is percent with kbps.
- The Catalyst 9300 guide contradicts itself in two places, so neither point should be relied on:
  - "You can configure a priority only with a level", while its syntax also shows `priority [Kb/s]`.
  - "one class level 1 and the other level 2", while it also says several priorities at the same level are allowed if all are policed.

No mock-exam question was found to be wrong.
