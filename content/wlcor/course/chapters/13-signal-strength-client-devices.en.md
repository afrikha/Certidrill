"Full bars, and the call still drops." The access point was loud enough; the phone wasn't. A Wi-Fi link has two directions, and each one depends on three values: the power that the sender puts in, the level that arrives, and the weakest level that the receiver can still decode. This chapter explains these values, shows where to read them, and describes what phones, tablets and laptops can and can't do. Noise and SNR follow in chapter 14.

<!-- section: three-values | objectives: 1.2.1 -->
## Transmit power, RSSI and receive sensitivity

| Value | What it is | Where it exists | Typical sign |
| --- | --- | --- | --- |
| **Transmit power** | The power that the radio sends, before the antenna gain | At the sender | Positive dBm, for example 17 dBm |
| **RSSI** (received signal strength indicator) | The level of the signal that arrives | At the receiver | Negative dBm, for example −65 dBm |
| **Receive sensitivity** | The weakest level that the receiver decodes correctly at a given data rate | A property of the receiver | Negative dBm, for example −78 dBm |

The link budget of chapter 12 joins them: transmit power, plus gains, minus losses, gives the RSSI, which must be above the receive sensitivity.

Read negative numbers carefully:

- For an **RSSI**, closer to zero is stronger: −55 dBm is better than −70 dBm.
- For a **sensitivity**, farther from zero is better: a radio with −95 dBm hears weaker signals than a radio with −85 dBm.

> **Exam trap.** "A receiver of −70 dBm is more sensitive than a receiver of −90 dBm" is false. The second one decodes a signal that is a hundred times weaker.

<!-- section: reading-rssi | objectives: 1.2.1 -->
## Reading an RSSI

An RSSI belongs to **one receiver and one direction**. The client measures the beacons of the access point (AP): this is the downlink. The AP measures the frames of the client: this is the uplink. The two numbers are rarely equal.

On a Catalyst 9800, the controller shows what the AP measured for the client:

```text
WLC-1# show wireless client mac-address 0000.5e00.5301 detail
...
Protocol : 802.11ax - 6 GHz
Channel : 69
Current Rate : m11 ss2
...
Radio Signal Strength Indicator : -44 dBm
Signal to Noise Ratio : 49 dB
```

`m11 ss2` means modulation and coding scheme (MCS) 11 with two spatial streams. The signal is very strong, so the client uses the fastest scheme of 802.11ax.

On the Meraki dashboard, the page of a client gives the signal strength as an **SNR in dB**, a positive number. With a noise floor of −90 dBm, "25 dB" corresponds to a received level of −65 dBm.

| You read | It is | Compare it with |
| --- | --- | --- |
| −67 dBm | A level | Another level, a sensitivity, the noise floor |
| 25 dB | An SNR | The SNR that an application needs |
| "4 bars", "80 %" | A display chosen by the maker of the device | Nothing on another device |

The best-known design target is a cell edge at **−67 dBm with an SNR of 25 dB** for voice. For data only, Meraki recommends an SNR of at least 20 dB. These aren't limits of the hardware: a client can stay connected far below them, at a low data rate.

> **Exam trap.** A strong RSSI proves that the signal arrives, not that it is usable. It says nothing about noise, multipath or a busy channel.

<!-- section: transmit-power | objectives: 1.2.1 -->
## What transmit power changes

More transmit power raises the RSSI at the other end, decibel for decibel. Three facts limit its use:

- **It helps one direction only.** When the AP goes from 14 to 20 dBm, the client receives 6 dB more. The AP doesn't hear the client any better.
- **It falls when the data rate rises.** A radio reduces its power for complex modulations, to keep the signal clean. The table of the next section shows it: 23 dBm for the slowest scheme, 17 dBm for the fastest one.
- **It has a legal limit**, applied to the EIRP (chapter 21).

On a Catalyst 9800, the power of a radio is set by level, and Cisco APs change it in steps of 3 dB, so each step doubles or halves the power. Radio Resource Management normally chooses the level (chapter 23).

<!-- section: sensitivity-data-rate | objectives: 1.2.1 -->
## Receive sensitivity and data rate

A receiver has no single sensitivity. It has one for each combination of modulation, channel width and number of streams. The values below come from the installation guide of one Cisco Wi-Fi 6E access point (5 GHz radio, one spatial stream). Learn the direction, not the numbers.

| Scheme | Transmit power, 20 MHz | Sensitivity, 20 MHz | Sensitivity, 80 MHz |
| --- | --- | --- | --- |
| MCS 0 (slowest) | 23 dBm | −95 dBm | −89 dBm |
| MCS 4 | 21 dBm | −85 dBm | −80 dBm |
| MCS 7 | 19 dBm | −78 dBm | −73 dBm |
| MCS 9 | 17 dBm | −72 dBm | −67 dBm |
| MCS 11 (fastest) | 17 dBm | −66 dBm | −61 dBm |

Three lessons:

1. **A faster rate needs a stronger signal.** Between MCS 0 and MCS 11, the need grows by 29 dB in 20 MHz.
2. **A wider channel needs a stronger signal.** The same scheme asks for 5 or 6 dB more in 80 MHz than in 20 MHz, because a wider channel lets more noise in.
3. **The fast cell is small.** Slow rates reach far, fast rates only work near the AP.

A frame arrives at −75 dBm. In 20 MHz, MCS 7 is possible (sensitivity −78 dBm, margin 3 dB). In 80 MHz, it isn't (−73 dBm): the sender must fall back to a lower scheme. This is **rate shifting**: as the client moves away, the data rate goes down step by step, and each frame occupies the channel longer.

The sensitivity can also be reduced on purpose. The **receive start of packet** threshold (RX-SOP) tells an AP to ignore frames below a level. With −75 dBm, the AP has a smaller receive cell than with −85 dBm. It is a tool for very dense places; set too high, it creates coverage holes.

> **Exam trap.** RX-SOP changes what the AP **hears**, transmit power changes what the AP **sends**. Neither changes the transmit power of the client.

<!-- section: client-devices | objectives: 1.2.3 -->
## What client devices can do

An AP often has four antennas per radio. According to Meraki's design guide, most phones and tablets have only one or two, to save battery and space.

| Capability | Why it matters | Smartphone or tablet | Laptop |
| --- | --- | --- | --- |
| Antennas and spatial streams | Each stream adds its data rate; more receive antennas hear better | One or two | More room for antennas, up to three streams |
| Transmit power | Decides whether the AP hears the client | Often lower than the AP | Varies with the adapter |
| Bands | A device without a 6 GHz radio never sees a 6 GHz network | 6 GHz only with Wi-Fi 6E or Wi-Fi 7 | The same rule |
| Channel width | A wide channel is useless if the client doesn't support it | Depends on the model | Depends on the adapter |
| Way of use | The body absorbs the signal | In the hand, at the ear, in a pocket | On a desk, farther from the body |

The link always uses what **both** sides support. In 802.11ac with an 80 MHz channel, one stream gives up to 433 Mbps, two streams 866 Mbps and three streams 1,300 Mbps. A phone with one stream stays at 433 Mbps in front of an AP with four. For the same file, it occupies the channel three times longer than a laptop with three streams.

Extra antennas on the AP still help a simple phone: the AP combines what they receive. According to Cisco, four receive antennas bring about 6 dB (10 × log10 of 4). The user's hand and head take back up to 9 dB, according to Cisco's voice guide.

**Where to find the capabilities of a client:**

| Where | What you learn |
| --- | --- |
| Catalyst 9800, `show wireless client mac-address <mac> detail` | Protocol, band, present rate with its streams, RSSI and SNR |
| Catalyst 9800, device analytics | Model and operating system that some Apple, Samsung and Intel devices send themselves |
| Meraki dashboard, details of the client | Capabilities of the client, band and SNR |
| Windows, `netsh wlan show drivers` | Properties of the Wi-Fi adapter and its driver |

Device analytics has a condition for Intel adapters: protected management frames (PMF) must be optional or required on the WLAN. An iPhone or iPad that doesn't send its information is classified from its HTTP and DHCP traffic.

> **Exam trap.** The present rate isn't the maximum capability. A client shown with one stream at the edge of the cell may support two; look at it near the AP before you conclude.

<!-- section: unbalanced-link | objectives: 1.2.1, 1.2.3 -->
## The unbalanced link

A hospital raises the power of its APs from 14 to 20 dBm to "remove a dead zone". The nurses' phones send at 14 dBm. At the edge of the ward, the survey gives:

```text
                                  Before        After
AP transmit power                 14 dBm        20 dBm
Phone hears the AP at             -73 dBm       -67 dBm
Phone transmit power              14 dBm        14 dBm
AP hears the phone at             -73 dBm       -73 dBm
```

The phones now show a good signal, so they stay connected to a distant AP. But the uplink hasn't changed, and it is 6 dB weaker than the downlink. In a call, the nurse hears the other person, who hears nothing: this is **one-way audio**. Data suffers as well, because the AP misses frames and acknowledgments.

Cisco's guidance is clear: the AP shouldn't use more power than the clients can. The right repair is more APs at a moderate power, or a better position for the existing ones. An antenna with more gain is also valid, because it helps both directions.

| Symptom | Likely cause | Remedy |
| --- | --- | --- |
| Client shows a strong signal, AP reports a weak one | AP power above client power | Lower the AP power, add APs |
| Weak in both directions | Distance or obstacles | Move or add an AP |
| Strong in both directions, low rate | Noise, multipath or a simple client | SNR (chapter 14), then the client's capabilities |
| One type of device is weak everywhere, others are fine | The device itself | Design for this device, update its driver |

In 6 GHz, the regulation itself creates a difference. In the United States, a client connected to a low-power indoor AP is limited to 24 dBm EIRP, 6 dB below the 30 dBm of the AP.

<!-- section: weakest-client | objectives: 1.2.1, 1.2.3 -->
## Design for the weakest client

A survey adapter often hears better than a phone, so its map is too optimistic. Meraki's method is a **device offset**:

1. Put both devices at the same place. The adapter reads −60 dBm, the phone −64 dBm.
2. The phone hears 4 dB less, so the offset is 4 dB.
3. The phone needs −67 dBm. The map of the adapter must therefore show at least −67 + 4 = **−63 dBm** everywhere.

> **Exam tip.** When a stem lists several devices, look for the least capable one that must work: lowest transmit power, fewest streams, no 6 GHz. It decides the AP power, the cell size and the bands of the design.

<!-- section: key-points -->
## Key points

- Transmit power belongs to the sender, RSSI to the receiver at one moment, sensitivity to the receiver's design.
- An RSSI near zero is strong; a sensitivity far from zero is good.
- The 9800 shows RSSI in dBm and SNR in dB; the client page of the dashboard shows an SNR.
- Voice target: −67 dBm and 25 dB of SNR at the cell edge.
- A faster rate or a wider channel needs a stronger signal, and the radio sends fast rates with less power.
- Phones and tablets have one or two antennas, often less power, and a hand around them.
- Raising the AP power repairs the downlink only and can cause one-way audio; match the AP to the client.
- Survey with an offset for the weakest device.
