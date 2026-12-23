Wireless engineers add and subtract instead of multiplying and dividing. The decibel makes this possible, and it turns a radio link into a simple account: what the transmitter gives, what the cable, the air and the walls take, what the antennas return, and what is left for the receiver. This chapter teaches the units, two rules of mental arithmetic, the EIRP and the link budget. Chapter 21 gives the legal limits that apply to an EIRP, and chapter 13 explains the receive sensitivity used at the end.

<!-- section: decibels | objectives: 1.3.1 -->
## Decibels: ratios and levels

A **decibel** (dB) is a ratio between two powers, on a logarithmic scale:

```text
dB = 10 x log10(P2 / P1)
```

A ratio has no absolute value. "3 dB" means "twice as much", never a number of milliwatts. To write a real power, you compare it with a fixed reference, and the unit says which one:

| Unit | Compared with | Used for |
| --- | --- | --- |
| dB | Another power | Loss of a cable, a wall or the path; difference between two levels; SNR |
| dBm | 1 mW | Transmit power, received signal, noise floor, sensitivity, EIRP |
| dBi | An isotropic antenna, a perfect theoretical point that radiates equally in all directions | Antenna gain |
| dBd | A half-wave dipole antenna | Antenna gain on some data sheets |

Two rules are enough for every conversion:

| Change | Up | Down |
| --- | --- | --- |
| 3 dB | Power × 2 | Power ÷ 2 |
| 10 dB | Power × 10 | Power ÷ 10 |

Start from **0 dBm = 1 mW** and build the value that you need with steps of 10 and 3:

| Level | Steps from 0 dBm | Power |
| --- | --- | --- |
| 30 dBm | 10 + 10 + 10 | 1,000 mW (1 W) |
| 26 dBm | 10 + 10 + 3 + 3 | 400 mW |
| 23 dBm | 10 + 10 + 3 | 200 mW |
| 20 dBm | 10 + 10 | 100 mW |
| 17 dBm | 10 + 10 − 3 | 50 mW |
| 14 dBm | 10 + 10 − 3 − 3 | 25 mW |
| 7 dBm | 10 − 3 | 5 mW |
| −10 dBm | −10 | 0.1 mW |

The rule of 3 is a very good approximation: 3 dB is a factor of 1.995. Any whole number can be built this way: 15 dBm is 30 dBm minus five steps of 3 dB, so 1,000 mW divided by two five times, about 31 mW.

A negative dBm value isn't a negative power: it is a power below 1 mW, like every signal that a Wi-Fi client receives. **−60 dBm is ten times stronger than −70 dBm.**

> **Exam trap.** "The power goes from 20 dBm to 23 dBm, an increase of 15 %" is false. The level rises by 3 dB, so the power doubles, from 100 mW to 200 mW. Never calculate a percentage on dBm values.

<!-- section: add-subtract | objectives: 1.3.1 -->
## What you may add and what you may not

| Operation | Result | Example |
| --- | --- | --- |
| dBm + dB (or dBi) | dBm | 17 dBm + 6 dBi = 23 dBm |
| dBm − dB | dBm | 17 dBm − 2 dB = 15 dBm |
| dBm − dBm | dB | −65 dBm − (−92 dBm) = 27 dB |
| dB + dB | dB | 3 dB + 10 dB = 13 dB |
| dBm + dBm | Not allowed | Convert to mW, add, convert back |

The last line catches many candidates. Two transmitters of 20 dBm don't give 40 dBm, which would be 10 W. They give 100 mW + 100 mW = 200 mW, so 23 dBm. The same reasoning applies to an access point (AP) with several transmit chains: if each chain sends 14 dBm, two chains send 17 dBm in total and four chains send 20 dBm.

> **Exam trap.** "To double the range, double the power" is false. In free space, doubling the distance costs 6 dB (chapter 11), so it takes four times the power, or 6 dB more antenna gain. +3 dB multiplies the range by about 1.4 only. Indoors, more than 6 dB is needed, because walls and furniture add their losses.

<!-- section: antenna-gain | objectives: 1.3.1 -->
## Antenna gain: dBi and dBd

An antenna adds no energy. It concentrates the energy of the transmitter in some directions, as a reflector does with the light of a lamp. The gain compares the best direction with an isotropic antenna.

A half-wave dipole already has a gain of 2.14 dBi. An antenna rated in dBd is compared with this dipole, so:

```text
dBi = dBd + 2.14
```

Some Cisco pages round the difference to 2.2. An antenna of 6 dBd has a gain of 8.14 dBi, more than an antenna of 7 dBi, although its number is smaller. Convert to dBi before you compare antennas or calculate an EIRP.

The gain is **reciprocal**: it works in both directions. 6 dBi on the AP send 6 dB more towards the client and receive the client 6 dB better. More transmit power helps in one direction only.

<!-- section: eirp | objectives: 1.3.1 -->
## EIRP: what really leaves the antenna

The **equivalent isotropically radiated power** (EIRP) is the power that an isotropic antenna would need to give the same signal in the best direction. Regulators usually limit it, because it includes the antenna.

```text
EIRP (dBm) = transmit power (dBm) - cable and connector loss (dB) + antenna gain (dBi)
```

| Case | Transmit power | Cable loss | Antenna gain | EIRP |
| --- | --- | --- | --- | --- |
| AP with internal antennas | 17 dBm | 0 dB | 5 dBi | 22 dBm |
| AP with a short cable and a patch antenna | 17 dBm | 2 dB | 9 dBi | 24 dBm |
| Same antenna, longer cable | 17 dBm | 5 dB | 9 dBi | 21 dBm |

In the third line, the longer cable takes 3 dB more, so half of the radiated power is lost. The cable weakens the received signal too.

The formula also works backwards. Suppose that the EIRP limit given in the stem is 30 dBm, the antenna has 13 dBi and the cable loses 1 dB. The highest transmit power allowed is 30 − 13 + 1 = **18 dBm**.

Some limits are given as a **power spectral density**, a power for each megahertz. The total is then:

```text
EIRP (dBm) = density (dBm/MHz) + 10 x log10(channel width in MHz)
```

Example: in the United States, a low-power indoor AP in 6 GHz may radiate 5 dBm/MHz. For 20 MHz, the total is 5 + 13 = 18 dBm. Each time the channel width doubles, the total grows by 3 dB: 21 dBm for 40 MHz, 24 dBm for 80 MHz, 27 dBm for 160 MHz.

On the Meraki dashboard, the transmit power of an AP doesn't include the antenna gain. Meraki's EIRP formula also adds a term for beamforming, 10 × log10 of the number of spatial streams,. Use the formula with three terms, unless the stem gives a value for beamforming.

> **Exam trap.** Transmit power isn't EIRP. Two APs that both show 17 dBm don't radiate the same power if one has an antenna of 4 dBi and the other a patch antenna of 9 dBi.

<!-- section: link-budget | objectives: 1.3.1 -->
## The link budget

A link budget follows the signal from one radio to the other:

```text
Received level = transmit power - cable loss + antenna gain      (this part is the EIRP)
                 - free space path loss - obstacles
                 + receive antenna gain - receive cable loss
```

Then compare the received level with the **receive sensitivity**, the weakest signal that the receiver can decode at a given data rate:

```text
Link margin (dB) = received level (dBm) - receive sensitivity (dBm)
```

A positive margin means that the link works at this data rate. With a margin of zero, any passer-by breaks it. The reserve that a design keeps for such variations is the **fade margin**.

**Worked case: a classroom.** An AP with an external antenna serves a tablet 20 m away in 5 GHz, behind one drywall and one brick wall:

```text
                               AP          Tablet
Transmit power                 17 dBm      14 dBm
Cable loss                     2 dB        0 dB
Antenna gain                   6 dBi       0 dBi
Free space path loss           73 dB (same path in both directions)
Walls                          13 dB (3 + 10)
Sensitivity for the wanted     -82 dBm     -73 dBm
data rate
```

**Downlink**, from the AP to the tablet:

1. EIRP: 17 − 2 + 6 = 21 dBm.
2. Received level: 21 − 73 − 13 + 0 = **−65 dBm**.
3. Margin: −65 − (−73) = **8 dB**.

**Uplink**, from the tablet to the AP:

1. EIRP: 14 − 0 + 0 = 14 dBm.
2. Received level: 14 − 73 − 13 + 6 − 2 = **−68 dBm**.
3. Margin: −68 − (−82) = **14 dB**.

Compare the two levels: the AP hears the tablet 3 dB lower than the tablet hears the AP. This is exactly the difference between the two transmit powers (17 − 14). The path, the cable and the antenna gains count in both directions, so they create no difference. The AP keeps a good margin because its receiver is more sensitive.

**Worked case: a bridge between two buildings.** Both ends are identical: 20 dBm, 1 dB of cable loss, an antenna of 13 dBi. In 5 GHz, the path loss for 1 km is 107 dB. The sensitivity is −79 dBm, and the design asks for a fade margin of 10 dB.

- Received level at 1 km: 20 − 1 + 13 − 107 + 13 − 1 = −63 dBm. Margin: 16 dB. The design is valid.
- At 2 km, the path loss grows by 6 dB, to 113 dB. Received level: −69 dBm. Margin: 10 dB. Still valid, with nothing to spare: 4 km would fail.

> **Exam tip.** To find how much farther a link can go, take the margin above the fade margin. Each 6 dB is one doubling of the distance in free space.

<!-- section: method | objectives: 1.3.1 -->
## A method for every calculation

1. **Write the units** next to each number of the stem: dBm for levels, dB for losses, dBi for gains. Convert mW to dBm and dBd to dBi first.
2. **Follow the path once**: radio, cable, antenna, air, walls, antenna, cable, radio. Subtract the losses, add the gains.
3. **Check the sign and the size.** A received level is a negative number, usually between −30 and −90 dBm.
4. **Answer the question asked**: a level in dBm, a margin in dB or a power in mW? Convert to mW at the end only.

| The stem asks | Calculate |
| --- | --- |
| "What is the radiated power?" | EIRP, with the antenna |
| "What does the client receive?" | EIRP minus path loss and obstacles, plus the client's antenna gain |
| "Which transmit power respects the limit?" | Limit minus antenna gain plus cable loss |
| "Which antenna is needed?" | Missing dB = target level minus calculated level; add it to the present gain |

Example for the fourth line. A client receives −73 dBm with an antenna of 4 dBi on the AP, and the target is −67 dBm. Six dB are missing. An antenna of 10 dBi gives the target level, if the EIRP limit allows it and if the narrower beam still covers the area.

> **Exam trap.** A loss already written with a minus sign ("−2 dB of cable") must not be subtracted a second time: subtracting −2 dB adds 2 dB.

<!-- section: key-points -->
## Key points

- dB is a ratio; dBm is a level compared with 1 mW; dBi and dBd are antenna gains, and dBi = dBd + 2.14.
- 0 dBm = 1 mW; ±3 dB doubles or halves the power; ±10 dB multiplies or divides it by ten.
- Never add two dBm values: two equal signals give 3 dB more.
- +3 dB doubles the power, +6 dB doubles the distance in free space.
- EIRP = transmit power − cable loss + antenna gain.
- Received level = EIRP − path loss − obstacles + receive gain − receive cable loss.
- Margin = received level − sensitivity; keep a fade margin.
- Antenna gain helps both directions, transmit power only one.
