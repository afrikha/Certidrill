A school replaces its access points with a tri-band Wi-Fi 7 model. The radio design is excellent, and the new units start on the old switches. Then the survey finds weak cells on one floor and silent access points on another: the watts were never counted. This chapter turns the consumption of an access point into a choice of port, switch and power supply. Speed and length of the cable are in chapter 22.

<!-- section: four-limits | objectives: 2.1.1 -->
## Four limits, four questions

Power fails at one of four places. A design checks them in this order:

| Limit | Question | Evidence when it fails |
| --- | --- | --- |
| **The access point** | How many watts for **every** function that the customer needs? | Works, but with fewer streams, a radio off or a slower port |
| **The port** | Which standard does the switch port support? | The same symptom on every access point of this switch model |
| **The switch** | How many watts for **all** the ports together? | The first devices work; the last ones get no power, or not enough |
| **The failure** | What remains when a power supply or a switch is lost? | Everything works, until the first failure |

The information to collect: the model and its maximum consumption, the model of the switch with its power supplies, the other powered devices (phones, cameras, badge readers), and the behavior expected after a failure.

> **Exam trap.** "The switch has 48 PoE+ ports, so it can feed 48 access points at 30 W" confuses the port and the switch. 48 x 30 = 1,440 W: check that the power supplies really give it.

<!-- section: standards | objectives: 2.1.1 -->
## The standards: what leaves the port, what arrives

| Name | Standard | Pairs | At the switch port | At the device |
| --- | --- | --- | --- | --- |
| PoE | 802.3af | 2 | 15.4 W | 12.95 W |
| PoE+ | 802.3at | 2 | 30 W | 25.5 W |
| Cisco UPOE | Cisco, before 802.3bt | 4 | 60 W | 51 W |
| 802.3bt, type 3 | 802.3bt | 4 | 60 W | 51 W |
| 802.3bt, type 4 | 802.3bt | 4 | 90 W | about 71 W |

The difference between the two columns is the worst-case loss in the cable. A very long or poor cable makes the switch supply more for the same access point.

**60 W isn't always 802.3bt.** Cisco states that its Wi-Fi 7 access points support the standards only, 802.3bt included, and not the proprietary UPOE. Some switches offer both. Several UPOE models of the Catalyst 9300 run in 802.3at mode by default: the command `hw-module switch 1 upoe-plus` turns on 802.3bt type 3, and power cycles the switch. On a 60 W switch with UPOE alone, such an access point may not start, or may run on reduced power. In a design, write "802.3bt", never "60 W port".

> **Exam trap.** The inventory says "UPOE, 60 W per port", and the new access points draw 39 W. The number is sufficient, the standard isn't proved. The missing information is whether this exact switch model supports 802.3bt, and whether this mode is on.

<!-- section: reduced | objectives: 2.1.1 -->
## With less power, what does the site lose?

An access point with too few watts doesn't simply stop. It gives up functions, in a way that depends on the model. Extracts of Cisco's power note:

| Model | Maximum | On 802.3at (30 W) | On 802.3af (15.4 W) |
| --- | --- | --- | --- |
| CW9171 | 30 W | All functions | 2.4 GHz with one stream, 1 Gbps, USB off |
| CW9172I | 32 W | 5 GHz with four streams turns 6 GHz **off**; USB off | Radios off |
| CW9176 | 39 W | 2.4 GHz with two streams, port at 2.5 Gbps, USB off; 5 and 6 GHz complete | Radios off |
| CW9166 | 30.5 W | USB off | Radios off |

Don't learn the rows: the note changes with the software. Learn the reasoning. **Reduced isn't automatically wrong.** Compare each loss with the requirements:

| Requirement of the site | Is 802.3at acceptable for the CW9176 above? |
| --- | --- |
| Laptops in 5 and 6 GHz, 2.4 GHz only for a few sensors | Yes: nothing required is lost |
| A USB device on the access point | No |
| A 5 Gbps link to the access point | No |
| "Full performance of the purchased model" | No: 802.3bt |

On 802.3af, the answer is always no for the last three models. The access point starts, joins the controller, and looks alive. No client can connect, because its radios are off.

> **Exam trap.** The access point is visible in the controller, its LED is on, and the survey finds no signal. Look at the power that the port gives, not at the antenna.

<!-- section: negotiation | objectives: 2.1.1 -->
## Getting the watts: negotiation, injector, other sources

An access point starts with a small amount of power. To go above 802.3af, it negotiates with **CDP or LLDP**, which must stay enabled on the switch and on the port. Above 30 W, Meraki's guide asks for both. A security policy that disables discovery protocols on every access port therefore has a cost in radios: ask for an exception on the ports of the access points.

When the switch can't deliver, three solutions exist:

| Solution | Good for | Limits |
| --- | --- | --- |
| **Another switch** | A floor full of access points | Cost, work in the closet |
| **Power injector** | A few access points, a site where the switch stays | One wall outlet and one box each, no negotiation with the switch, one more thing that fails. Many injectors limit the link to 1 Gbps, so check the speed of the model |
| **DC input**, on the models that have one | Outdoor units, vehicles, industrial cabinets | A suitable source near the access point |

Some outdoor models can also feed another device, such as a camera, through a **PoE output**. This power comes from the same cable. Cisco's table assumes that the output isn't used: add the camera to the consumption.

A model with **two Ethernet ports** doesn't necessarily add two sources. Meraki's guide for the CW9178 says that it doesn't combine them: two 30 W ports don't replace one 802.3bt port. The second port serves for redundancy or link aggregation.

<!-- section: budget | objectives: 2.1.1 -->
## The power budget of the switch

The school has one 48-port switch per floor. Every port supports 802.3bt at 60 W. The switch has 740 W for PoE with one power supply, and 1,440 W with two. The consumptions to count are given by the customer:

```text
24 access points   x 39 W  =   936 W
16 phones          x  7 W  =   112 W
 6 cameras         x 13 W  =    78 W
Total                        1,126 W

One supply      740 - 1,126 = -386 W    refused
Two supplies  1,440 - 1,126 =  314 W    accepted, 314 W free
```

With one supply, how many of the new access points could the switch feed, if nothing else were connected?

```text
740 / 39 = 18.97   -> 18 access points (round down)
18 x 39  = 702 W   -> 38 W left, less than one access point
```

Round **down** when you count devices for a given power, and **up** when you count switches or power supplies. Then check the margin for growth against both limits: 314 W allow eight more access points at 39 W (312 W), but 24 + 16 + 6 = 46 ports are in use, so only two ports remain.

**Allocated isn't consumed.** The switch reserves the power that the device asks for, or that its class allows, even if it uses less at this moment. Judge the budget on the reserved power. On a Catalyst switch:

```text
SW1# show power inline
Module   Available     Used     Remaining
          (Watts)     (Watts)    (Watts)
------   ---------   --------   ---------
1           740.0       702.0        38.0
```

"Remaining 38 W" looks like free power. The next access point at 39 W can't have its full consumption.

What happens when the budget is exceeded? On a Catalyst 9300, a port in `auto` mode, the default, is served in the order of arrival. If the next device goes over the budget, the switch refuses the power and logs a message. A port in `static` mode reserves its power in advance, even with nothing connected: this suits a few critical access points, and wastes watts on the others.

> **Exam trap.** After a power cut, a **different** group of access points can stay dark each time. With a budget that is too small, the last ones to ask lose.

<!-- section: failure | objectives: 2.1.1 -->
## Designing for the failure

The customer adds: "The floor must keep its Wi-Fi if a power supply fails." The switch with two supplies feeds everything today. After a failure, 740 W remain for 1,126 W: 386 W are missing. **Two supplies that are both needed aren't redundant.**

Two switches solve the problem, and give free ports too:

```text
Per switch   12 access points x 39 = 468 W
              8 phones        x  7 =  56 W
              3 cameras       x 13 =  39 W
             Total                  563 W   for 23 devices

Both supplies working    1,440 - 563 = 877 W free
One supply lost            740 - 563 = 177 W free   -> everything stays on
One switch lost          12 access points of 24 stay on
```

For the last line to help the users, connect **neighboring** access points to different switches. With the left half of the floor on one switch, its loss leaves a dark half. With alternating connections, it leaves wider cells and less capacity. The survey should then verify the coverage with one switch off.

| Mechanism on a Catalyst 9300 | Effect | What to remember |
| --- | --- | --- |
| StackPower, **power-sharing** mode (default) | All the supplies of the power stack form one budget | Nothing is reserved: a failure can switch devices off |
| StackPower, **redundant** mode | The largest supply is subtracted from the budget | Less power on paper, but a failure is covered |
| Port priority in StackPower | Low-priority ports are switched off first, and all ports are low priority by default | Give access points the high priority |

The **UPS** must follow. One hour for the first design needs 1,126 Wh for the powered devices alone, before the switch itself and the losses.

> **Exam trap.** "Add a second power supply" is right if the stem asks for more watts **or** for redundancy. It rarely gives both. Do the subtraction with one supply less.

<!-- section: review | objectives: 2.1.1 -->
## Reviewing a design

```text
Branch office, one switch, 24 ports 802.3at, 370 W for PoE
10 access points, maximum 39 W, USB not used, 5 and 6 GHz required
 8 phones at 7 W
CDP and LLDP disabled on all access ports (security policy)
```

- **Port**: 30 W at most. According to the note, this model keeps 5 and 6 GHz complete at 30 W. Acceptable, if the customer accepts two streams in 2.4 GHz.
- **Switch**: 10 x 30 + 8 x 7 = 356 W for 370 W. It passes with 14 W free: no growth.
- **Negotiation**: no CDP, no LLDP. The access points stay at 802.3af, with all their radios off. **This is the flaw.** The cheapest correction is a policy exception, not a new switch.

If the customer then requires "all functions of the model", 802.3at is eliminated: ten 802.3bt sources are needed, with 10 x 39 + 56 = 446 W on the switch.

<!-- section: key-points -->
## Key points

- Four limits: functions of the access point, standard of the port, budget of the switch, state after a failure.
- 802.3af 15.4 W, 802.3at 30 W, 802.3bt 60 or 90 W at the port; less at the device.
- Wi-Fi 7 access points need 802.3bt for all functions if they draw more than 30 W. Proprietary UPOE doesn't replace it.
- Reduced power removes streams, radios, Ethernet speed or USB. Compare the loss with the requirements.
- On 802.3af, many recent models join the controller with their radios off.
- Without CDP or LLDP, no power above 802.3af.
- Budget: add all the devices, round devices down, count ports too.
- Redundant means that everything required still runs with one supply less.
- Alternate neighboring access points between two switches.
