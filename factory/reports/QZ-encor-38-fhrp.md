# QZ-encor-38-fhrp — report

`content/encor/quizzes/38-fhrp.yaml` has 10 questions on 3.3.3. Types: single at positions 1–6 and 9, multi at 7, ordering at 8 and dragdrop at 10. Difficulty is 1, 1, 2, 2, 2, then 3 for positions 6 to 10. `npx tsx factory/check-quiz.ts encor 38-fhrp` reports 0 problems and 0 warnings, both before and after the reread.

## Pages fetched (2026-12-08)

- Network Services Configuration Guide, Cisco IOS XE 17.x: Configuring HSRP, and VRRPv3: Object Tracking Integration.
- IP Addressing Services Configuration Guide, Cisco IOS XE 17.17.x (Catalyst 9600): VRRPv3 Protocol Support.
- IP Addressing Services Configuration Guide, Cisco IOS XE Dublin 17.12.x (Catalyst 9500): Configuring HSRP. I read it to cross-check facts; no question cites it.
- RFC 5798, as text and as HTML. The HTML page has no `<title>`, so the reference uses the title format already used in the bank.

## How the quiz differs from the 27 mock-exam questions on 3.3.3 (encor-3f-fhrp-*)

- Q1 asks which verification command and which VRRP state show the forwarder (`show vrrp`, MASTER). No mock question asks this.
- Q2 computes the HSRP v2 virtual MAC address for a group above 255 (300 = 0x12C). `dd-virtual-mac` only uses group 10.
- Q3: a VRRPv3 IPv6 group needs a primary virtual link-local address. This is new.
- Q4: the hosts' DHCP gateway is a physical address, and preemption is not needed for a failover. This is new.
- Q5: decrements from several tracked objects add up. The mock questions use one tracked object only.
- Q6: `standby delay minimum 30 reload 60` fixes a reloaded switch that goes active before it has heard any hello. The same command is a distractor in `group-shutdown`. `preempt-delay` tests the preempt delay itself, which is a distractor here.
- Q7: in HSRP v1, millisecond timers are not learned; either configure them on every device or move to v2. This is new. The msec timers command is only a distractor in `preempt-delay`.
- Q8: the order of events in a VRRPv3 tracked failover, from the RFC 5798 state machine. This is new.
- Q9: two VRRPv3 groups for load sharing, `no preempt` on one of them, and two successive failures. This is new.
- Q10: HSRP and VRRPv3 groups with the same tracking on one switch, plus `standby track ... shutdown`. The HSRP no-preempt case (VLAN 10) is the same rule as the chapter example and `multi-failover`, but it is combined with two other behaviours, and the question asks for states, not for a fix.

## Facts beyond the chapter, or inferred

- Q6 rests on the HSRP 17.x guide (section "HSRP Preemption"): a reloaded device that has received no hello from the current active device can become active, because its preemption setting never comes into play. Cisco recommends `standby delay minimum 30 reload 60`, in particular on VLAN interfaces. Chapter 38 does not teach `standby delay`. The guide says this happens "on some larger hardware platforms"; the stem says so explicitly through the technician's note.
- Q7: the guide says that in v1 non-active devices learn the timers from the active device unless the timers are in milliseconds, and that "HSRP version 2 does not have this limitation; it advertises the timer values in milliseconds". The guide does not say in so many words that a v2 non-active device *learns* millisecond values; that is my reading of the sentence. With up to 20 % hold-time jitter (also in the guide), 750 ms stays below one second. Chapter 38 does not teach timer learning.
- Q8 follows RFC 5798, section 6.4: a backup with Preempt_Mode true discards advertisements whose priority is lower than its own, so its Master_Down_Timer expires. I did not verify that IOS XE behaves exactly like this; it might preempt sooner. That is why the stem asks "following the VRRPv3 state machine of RFC 5798". RFC 5798 does not cover object tracking; the RFC only defines that the master advertises its own priority.
- Q10, VLAN 30: the guide says that `shutdown` puts the group in Init. That DSW2, as standby, then becomes active follows from the general takeover rule (the active router stops sending hellos). Whether DSW1 sends a resign message first is not stated, and the result does not depend on it.

## Cisco documentation conflict (no question depends on it)

- Default tracking decrement: the IOS XE 17.x HSRP guide says the default decrement of 10 is *cumulative* when several tracked objects are down. The Catalyst 9500 17.12 guide (for `standby track` on interfaces) says it is *noncumulative*. Both say that configured decrements are cumulative, so Q5 uses explicit decrements only.

## Chapter 38-fhrp: points for FIX-course

- The troubleshooting table says: "Failover after a reload happens before routing is ready → add `preempt delay minimum`". This is incomplete. If the reloaded switch has not yet received any hello, it goes active without preempting, and the preempt delay does not apply. Cisco recommends `standby delay minimum 30 reload 60` as well, in particular on VLAN interfaces (17.x HSRP guide). The chapter could add this row.
- The default-decrement conflict above. The chapter's "default 10" is correct, but it does not say whether several default decrements add up; better to keep it that way.
- The VRRPv3 9600 guide adds a remark: with millisecond advertisement timers, `show vrrp` on backups always shows 1 second. The chapter does not cover millisecond VRRP timers; no change is needed unless they are added.

No error found in the mock-exam questions I read.
