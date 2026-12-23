Buffer credit starvation makes a Fibre Channel fabric slow without breaking it: hosts that share nothing but an ISL time out together, and every zone, VSAN and login looks correct. Topic 3.1 expects you to read the credit counters, to tell a slow-drain device from an overloaded one, and to follow the congestion to the port where it starts. Facts follow the Cisco MDS 9000 NX-OS 9.x interfaces guide, the note on [MDS congestion counters](https://www.cisco.com/c/en/us/support/docs/storage-networking/mds-9000-nx-os-san-os-software/226524-understanding-mds-congestion-counters.html) and the Cisco [slow-drain white paper](https://www.cisco.com/c/dam/en/us/products/collateral/storage-networking/mds-9700-series-multilayer-directors/whitepaper-c11-737315.pdf).

<!-- section: normal-credits | objectives: 3.1.2 -->
## How credits work, and which side you read

**Normal state.** At login, each end of a link announces how many frames it can buffer: its **receive** BB_credits. The other end uses that number as its **transmit** credits. Each frame sent takes one credit, and each **R_RDY** received gives it back. A healthy port returns to zero credits only for very short moments.

```text
MDS-1# show interface fc1/7 bbcredit
fc1/7 is up
        Transmit B2B Credit is 32
        Receive B2B Credit is 32
        Receive B2B Credit performance buffers is 0
            32 receive B2B credit remaining
            0 transmit B2B credit remaining
```

Read it from the switch: zero **transmit** credits remaining means that the *attached device* is not giving credits back. Zero **receive** credits remaining means that the *switch* is not giving them back, because it cannot forward the frames it holds. One reading is only a snapshot, so repeat the command or use the counters.

| Direction | Who withholds the credits | What it means |
| --- | --- | --- |
| **Tx** at zero | The device or switch at the other end | Congestion is on the other side of this link |
| **Rx** at zero | This switch | Congestion is behind another port of this switch |

Credits are local to one link. A host never exchanges credits with its storage array; it exchanges them with its switch port. That is why congestion travels hop by hop.

<!-- section: counters-by-level | objectives: 3.1.2 -->
## The counters, by severity

**Normal state.** No credit loss, no timeout discards, and a TxWait percentage near zero. Cisco recommends troubleshooting from the most severe level down:

| Level | Counter | What it records | Command |
| --- | --- | --- | --- |
| 3, extreme delay | **Credit loss recovery** | No Tx credit for **1 second (F port)** or **1.5 seconds (E port)**: the switch sends a link reset (LR) | `show process creditmon credit-loss-events` |
| 2, retransmission | **Tx timeout discards** | Frames dropped after waiting for the congestion-drop time, **500 ms** by default | `show interface counters`, `show logging onboard error-stats` |
| 1, latency | **tx-credit-not-available** | No Tx credit for **100 ms** | `show system internal snmp credit-not-available` |
| 1, latency (**1.5** from 30 percent of TxWait) | **TxWait** | Time without Tx credit while frames wait, in units of **2.5 microseconds** | `show interface counters detailed`, `show logging onboard txwait` |
| Weak hint | **Credit transitions to zero** | *How often* zero was reached, not for how long | `show interface counters` |

Consequences to recognize:

- A **link reset** restores the credits and does **not** flap the link when it succeeds. If the peer does not answer, the link goes down.
- One discarded frame aborts a whole SCSI exchange, so the host logs I/O errors and retries.
- **TxWait** converts to time: 4,000,000 units × 2.5 microseconds = 10 seconds. In a 20-second sample, that is 50 percent of congestion.

In `show logging onboard error-stats`, `FCP_SW_CNTR_CREDIT_LOSS` is level 3 and `FCP_SW_CNTR_TX_WT_AVG_B2B_ZERO` counts the 100 ms events in the Tx direction (`RX_WT` in the Rx direction). The prefix changes with the module.

> **Exam trap.** Millions of transitions to zero on a busy port can be harmless. A few credit loss events never are. Do not rank ports by the transition counter.

<!-- section: slow-drain-or-overutilization | objectives: 3.1.2 -->
## Slow drain, over-utilization or a short supply of credits

**Normal state.** Each device drains its link as fast as the fabric delivers. Three problems break this and look the same to the other hosts:

| Problem | Evidence | Cause | Fix |
| --- | --- | --- | --- |
| **Slow drain** | High TxWait on the F port, and a **low** Tx data rate | The device withholds R_RDY: overloaded host, faulty HBA or driver | Repair or isolate the device |
| **Over-utilization** | Tx data rate of the F port close to the link speed, for example `TX_DATARATE_RISING` in `show logging onboard datarate`; little or no TxWait on that port | The device asks for more data than its link can carry (many targets, or a slower link than the array) | Faster or additional links, fewer concurrent targets, or DIRL |
| **Lost credits** | Credit loss events on one link, or on **one member** of a port channel, with errors such as invalid words | Frames or R_RDYs corrupted on the way | Optic, cable; BB_SCN recovers lost credits |
| **Too few credits for the distance** | A long ISL that never reaches its speed, TxWait on the ISL, no congested F port behind it | Credits return too late | More receive credits on **both** ends |

The 9.x [congestion guide](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/congestion_avoidance_isolation.html) insists that over-utilization can look identical to slow drain in the fabric. The difference is on the **edge port**: an over-utilized device does not withhold credits. Only the data rate tells them apart.

Two comparisons help. In a port channel, credit loss on **one** member points to its physical components; on several members, to congestion. For a device connected to fabrics A and B, congestion on both sides at the same times points to the device itself.

**Distance.** The [buffer guide](https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_interface_buffers.html) gives the minimum per kilometer (one way) for full-size frames: 4 credits at 8 Gbps, 8 at 16 Gbps, 16 at 32 Gbps and 32 at 64 Gbps. Smaller frames need more: multiply by 2150 and divide by the average frame size.

| Link | Average frame | Credits needed |
| --- | --- | --- |
| 16 Gbps, 50 km | Full size | 8 × 50 = 400 |
| 16 Gbps, 50 km | 1,075 bytes | 400 × 2150 / 1075 = 800 |
| 32 Gbps, 50 km | 1,075 bytes | 16 × 50 × 2 = 1,600 |

`switchport fcrxbbcredit` sets only the **receive** credits of the local port, so the transmit side is limited by the *peer's* configuration. A value above the regular maximum needs `feature fcrxbbcredit extended`. Changing credits on an active link is disruptive.

> **Exam trap.** You cannot give a switch port more transmit credits toward a slow host from the switch: they are the receive credits that the HBA announced at login.

<!-- section: follow-the-congestion | objectives: 3.1.2 -->
## Follow the congestion to its source

**Normal state.** No port shows Tx congestion. When there is some, the port that complains is often a victim. The method uses one rule: **frames stuck on the Rx side of a port are waiting for another port of the same switch.**

1. Start on the switch where the victims are and find the port with **Tx** congestion.
2. If it is an **F port**, the attached device is the source. Stop.
3. If it is an **E port**, the congestion is on the next switch. Log in to it.
4. There, the ISL shows **Rx** congestion. Find the egress port that these frames wait for: it has Tx congestion. Go back to step 2.

**The link that flaps is not the culprit.** This message shows the most common misreading:

```text
%PORT-5-IF_DOWN_LINK_FAILURE: %$VSAN 10%$ Interface fc1/3 is down (Link failure Link Reset failed nonempty recv queue)
```

The neighbor on fc1/3 had no credits left and sent a link reset. The switch could not answer within 90 ms, because the frames received on fc1/3 were still waiting for a congested egress port. The device on fc1/3 is a **victim**. Look at the zoning: which targets does it reach, through which egress F or E port? If several links fail with this message, the egress port that they have in common is the likely source.

Compare with the plain "Link Reset failed": there the switch itself had no Tx credit and its reset got no answer. In that case the attached device *is* suspect.

> **Exam trap.** *Nonempty recv queue* sends you to another port. Replacing the HBA or the optic of the port in the message changes nothing.

<!-- section: worked-case-credits | objectives: 3.1.2 -->
## Worked case: twenty slow hosts, one source

MDS-1 connects twenty hosts, MDS-2 connects the array, and one ISL (fc1/49 on both sides) joins them. All twenty hosts report slow reads. The array shows no load problem.

```text
MDS-2# show logging onboard txwait
| Interface | Delta TxWait Time     |Congestion| Timestamp               |
|           | 2.5us ticks | seconds |          |                         |
| fc1/49    |   3200000   |    8    |   40%    | Tue Dec 22 14:05:12 2026|

MDS-1# show logging onboard txwait
| Interface | Delta TxWait Time     |Congestion| Timestamp               |
|           | 2.5us ticks | seconds |          |                         |
| fc1/7     |   5600000   |    14   |   70%    | Tue Dec 22 14:05:10 2026|
```

On both switches, `show logging onboard datarate` has no entry for these ports, and the 5-minute transmit rate of fc1/7 is far below the link speed.

1. Read data flows from the array to the hosts. On MDS-2, the port that cannot send is fc1/49, an **E port**: the source is on MDS-1.
2. On MDS-1, the only port with Tx congestion is fc1/7, an **F port**. Its host is the source.
3. The figures agree: 5,600,000 × 2.5 microseconds = 14 seconds out of 20, or 70 percent.
4. It is slow drain and not over-utilization: the data rate of fc1/7 is low, and credits are withheld.
5. Bandwidth is not the problem: the ISL has no data rate alarm either. A faster or a second ISL would not make the host return its credits.

The fix is on the host of fc1/7 (HBA, driver, load). Until then, limit the damage with one of the reactions below.

<!-- section: reactions | objectives: 3.1.2 -->
## What the switch can do about it

These features protect the fabric. None of them repairs the device.

| Feature | Effect | Facts to check |
| --- | --- | --- |
| **congestion-drop** timeout | Drops frames that have waited too long in the switch | On by default, 500 ms, down to 200 ms |
| **no-credit-drop** timeout | Drops the frames for an **edge** port that has had no Tx credit for the configured time | **Off by default**; set it lower than congestion-drop |
| **Port monitor** | Watches counters such as `txwait` and `credit-loss-reco` and raises alerts or actions | The action applies only if the policy is active |
| **Congestion isolation** | Moves the traffic for the slow device to a low-priority virtual link on the ISLs | ISLs must be in ER_RDY mode, which an ISL takes only after a flap |
| **DIRL** | Limits the ingress rate of the congested **F port**, so the device requests less data | Uses the fabric performance monitor (FPM) feature |
| **FPIN** | Tells the end devices about the congestion | The devices must register for it |

If hosts report I/O errors after someone lowered a timeout, the drops are the feature at work: the frames for the slow device are discarded so that the others can pass.

<!-- section: key-points -->
## Key points

- Tx credits at zero: the other end withholds them. Rx credits at zero: this switch withholds them, because of another port.
- Levels: credit loss (1 second on F, 1.5 seconds on E), timeout discards (500 ms), then 100 ms events and TxWait (2.5 microsecond units).
- Slow drain: high TxWait and low data rate on the F port. Over-utilization: high data rate and no withheld credits.
- E port with Tx congestion: go to the next switch. F port with Tx congestion: you have the source.
- "Link Reset failed nonempty recv queue" names a victim.
- Credit loss on one member of a port channel: optic or cable. On several: congestion.
- Long ISL: size the receive credits on both ends, from speed, distance and average frame size.
