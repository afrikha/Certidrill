# QZ-wlsd-35-mobility-control-path — quiz report (2026-12-23)

`content/wlsd/quizzes/35-mobility-control-path.yaml`: 10 questions, objective 3.3.2. Types: single 7, multi 1, dragdrop 1, ordering 1. Check: `npx tsx factory/check-quiz.ts wlsd 35-mobility-control-path` → 0 problem, 0 warning. The right answer is never strictly the longest option of a `single` question.

## Sources read

www.cisco.com pages were read with WebFetch, which returns extracts, often paraphrased: check the wording before quoting.

- 17.18 chapters Mobility (ports, DTLS, data encryption mismatch, hash of a 9800-CL, mobility MAC) and NAT Support on Mobility Groups (command with private, public address and group; one-to-one, unique addresses).
- Notes 221707 (NAT, four states, both ports), 213913 (values of a peer, keepalives lost although IP works, DTLS failure with the data path up) and 213912 (profiles that match between foreign and anchor, except the VLAN).
- Best practices guide (characters 0 to 300,000 of 324,861): explicit mobility MAC, new hardware changes the MAC address of the SVI.

## Calculations

- `04`: 3 + 1 = 4 new tunnels, 8 new entries; before the project 3 + 3 = 6 tunnels, 12 entries; after it 20.

## Doubts

- `07`: note 221707 names the four states but doesn't give their causes. The link between a blocked port and a state follows from the role of each port; the stem says that the firewall is the only cause.
- `08`: the rule on unique private addresses is written for NAT. On a routed line without NAT, two controllers with one address are an ordinary address conflict.
- `09`, t3: the best practices guide says that the MAC address changes on new hardware; that the peers' entries must follow is the consequence (note 213913 shows the refusal with a MAC mismatch). t1: that a new certificate changes the hash isn't a quoted sentence; the chapter says so.
- `10`: the guides say that the tunnel can fail after a switchover without an explicit mobility MAC, and that different encryption settings disable the data path. The states are given in the log, not asked.
- `06`: the order isn't a Cisco list. The stem gives the rules that fix it.

## Neighbors in the bank and in the quizzes

- `10` / `3c-pair-sheet-before-the-failover`, `3c-encryption-half-changed` (here, two faults to separate in time).
- `07` / `3c-dd-evidence-to-cause`; `08` / `3c-merger-address-sheet` (here, what remains once NAT is gone).
- `09` / `3c-new-management-address`, `3c-dd-sheet-line-to-purpose`; `03` / `3a-role-anchor-refuses-the-guests`.
- `04` / `3a-grp-split-removes-tunnels`, `3c-tunnels-through-the-dmz` and quiz question `wlsd-qz-31-08` (all counts, with other data).

## Chapter to complete / correct

- `35-mobility-control-path`, section `identity`: the addition asked for by Q-wlsd-3c (RSA certificates only, no ECDSA) is confirmed by https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_mobility.html
- No error found.

## Access and rules

Every www.cisco.com WebFetch was alone in its message. No refusal. No instruction addressed to an AI seen. No git command, no sub-agent.
