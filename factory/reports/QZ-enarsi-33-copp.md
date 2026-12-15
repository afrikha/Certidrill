# QZ-enarsi-33-copp — end-of-chapter quiz, ENARSI chapter 33-copp

File: `content/enarsi/quizzes/33-copp.yaml`. It has 10 questions (`enarsi-qz-33-01` to `-10`), all on objective 3.3.1, in English only, all `draft`.

- **Types:** 7 single, 1 multi, 1 dragdrop, 1 ordering. Positions 6–10 are ordering, single, single, dragdrop and multi.
- **Difficulty:** 1, 1, 2, 2, 2, then 3 for positions 6–10.
- **Check:** `npx tsx factory/check-quiz.ts enarsi 33-copp` reports 0 problems and 0 warnings. I ran it again after rereading the quiz.

## Decisions tested, and how they avoid the 34 mock-exam questions on 3.3.1 (enarsi-3b-copp-*)

1. CoPP is extended to the ICMP echo requests that the forwarding plane answers without punting them. In a mock question this appears only as a distractor.
2. Platform-specific restrictions are checked when the policy is attached under `control-plane`.
3. Catalyst 9300: `show running-config` omits system-cpp-policy classes left at their defaults, so the command to use is `show policy-map system-cpp-policy`.
4. ARP needs its own class with `match protocol arp`.
5. Catalyst 9300: a policer removed from a system-defined class goes back to its default rate at bootup.
6. Ordering of the input path: destination check, first matching class, policer, punt, process.
7. R1 as the SCP client: the file arrives from source port 22, so it falls into class-default. In the mock questions R1 is the SSH/SCP server, or the trap is about BGP.
8. Token bucket: a 5-minute offered rate well below the CIR can still produce drops, because the bursts exceed 1,500-byte buckets.
9. Dragdrop on class order. A `deny` sends the packet to a *later* class, not to class-default. The trusted-host deny covers port 22 only. The source-port-179 entry is present.
10. OSPF on a broadcast LAN where R1 is the DR. An ACL whose destination is the router's interface address matches only unicast OSPF packets. Hellos to 224.0.0.5 and DROTHER updates and acks to 224.0.0.6 fall into class-default.

## Sources fetched (2026-12-15)

All were read with WebFetch, and also downloaded as text to read them in full:
- the IOS XE 17.x QoS guide pages: Control Plane Policing, QoS Packet Policing, and Applying QoS Features Using the MQC;
- the Catalyst 9300 17.15 page Configuring Control Plane Policing;
- the IOS XE 17.x Security and VPN page Secure Copy;
- the QoS command reference N–P: `police (policy map)` and `police rate (control-plane)`;
- the tech note Harden IOS Devices;
- RFCs 2328, 4271, 7868 and 3417.

## Exhibits

- **Q8:** copies the `show policy-map control-plane` layout of the 17.x CoPP page (bps policer, "limit / extended limit"). The numbers are internally consistent: packets and bytes add up, and 75,000 + 3,000 + 18,000 = 96,000 bps offered, with a drop rate of 21,000 bps.
- **Q7, Q9, Q10:** configurations are shown as typed commands with prompts, as in the chapter. Running-config output is not shown.
- **Q7:** `police 4000000 200000 200000 conform-action ... exceed-action ... violate-action ...` follows the `police bps [bc] [be] conform-action ...` syntax of the command reference. The burst values are within its valid range of 1000 to 2,000,000,000 bytes.

## Doubts and unverified points

- **`drop` action.** The 17.x CoPP page says only `police` and `set` are supported, but its examples use `drop` (the contradiction is already logged). No question uses `drop` as a class action.
- **Default police burst.** The chapter says the normal burst "defaults to 1,500 bytes". The 17.x QoS Packet Policing page says the default burst is 250 ms of the CIR. This is contradictory, so no question relies on a default: Q8 states its burst sizes explicitly. **FIX-course:** check the chapter 33 sentence about the default burst.
- **Q4 (ARP).** The CoPP page lists `match protocol arp` as a supported criterion. That ARP floods reach the router CoPP path is inferred from this. The stem therefore states only the CPU symptom, with no counter output.
- **Cisco output example on the 17.x CoPP page.** In the output-policy ICMP example, the trusted networks are written as the **source** of the port-unreachable messages, although the router sends those messages **to** the trusted networks. The second entry also reads `10.0.0.1 0.0.0.255`. The example looks wrong. Nothing in the quiz depends on it, and the chapter does not reproduce it.
- **Catalyst 9300 page.** Its running-config example shows classes with no police line, both disabled ones and others, and rates such as 100 or 500 pps that contradict the rounding to multiples of 200. Q3 therefore asks only which command shows the applied rate. It does not say whether the class is disabled or at its default rate.
- **Q7.** The exact syntax of the router's SCP-client `copy` command is not shown. The Secure Copy page says only that files are copied to and from a router "by using the copy command". I found no mistake in the chapter that would affect this quiz.
