The same access point can be right in an office and wrong ten meters away, in the warehouse next door. The place decides: its height, its shape, its temperature, its stock and its country. This chapter goes from the place to the antenna, then to the model of access point. Antenna physics is in WLCOR, mounting and grounding in chapter 22, and antennas for an audience in chapter 28.

<!-- section: describe-place | objectives: 1.1.3 -->
## Describe the place before you choose

An access point is chosen last. First, fill in this sheet:

| Ask about the place | Because it decides |
| --- | --- |
| Height of the ceiling, or of the only possible support | Pattern of the antenna |
| Shape: open floor, corridor, aisles, atrium | Omnidirectional or directional |
| What stands between the antenna and the clients, today and in full season | Position of the antenna, number of access points |
| Lowest and highest temperature, water, dust | Indoor or outdoor model |
| Country | 6 GHz with this antenna, maximum radiated power |
| Clients: bands, streams, transmit power | Radios that are worth buying |
| Service: data, voice, location (chapter 12) | Number and place of access points |

One rule stays true everywhere. An antenna gives no power: it sends the energy where you point it, and it collects the signal of the clients from the same direction. Two kinds of mistakes follow:

- The energy goes where there is **no client**: over the racks, to the floor above, into the street.
- The energy goes to **another access point** on the same channel, or to too many clients.

More transmit power solves neither, and the client doesn't become louder. Antenna gain helps both directions, inside the beam.

<!-- section: internal-external | objectives: 1.1.3 -->
## Internal or external antennas

Access points exist in three forms. The radio may be the same; the antenna isn't.

| Form | Strengths | Limits | Typical place |
| --- | --- | --- | --- |
| **Internal, omnidirectional** | Discreet, nothing to connect, antenna matched to the radio | One pattern, made for a ceiling | Office, classroom, hospital ward |
| **Internal, directional** | A patch pattern without cables or connectors | One pattern, must be aimed | Atrium, high hall, wall of a large room |
| **External** | Omnidirectional or directional, chosen for the place | More parts, aiming, cable loss, limits in 6 GHz | Warehouse, special areas |

Cisco gives an example of the second form: the CW9176D1 contains patch antennas with a beam of about 70 by 70 degrees and a gain of 8 dBi in 5 and 6 GHz. For the third form, the CW9174E accepts an omnidirectional antenna or a patch with a beam of 75 by 75 degrees and a gain of about 6 dBi.

Two rules for external antennas:

- **Use an antenna that is certified for the access point.** Connectors that fit prove nothing. The outdoor CW9163E doesn't support older antennas made for 2.4 and 5 GHz. The indoor CW9174E accepts some of them, but its 6 GHz radio stays off.
- **Count the radiated power (EIRP).** Transmit power plus antenna gain, minus cable loss, must stay under the limit of the country.

An example with a limit of 30 dBm, given by the regulator for the channel in use:

```text
                              Omnidirectional    Patch
Antenna gain                       5 dBi         13 dBi
Cable loss                         1 dB           1 dB
Highest transmit power      30 - 5 + 1 = 26   30 - 13 + 1 = 18 dBm
```

Both can radiate 30 dBm in their best direction. The patch isn't "stronger" for the client in this direction. Its advantages: it hears these clients 8 dB better, and it disturbs less what stands behind it.

> **Exam trap.** A long antenna cable that keeps the access point easy to reach costs signal in both directions. Move the access point close to the antenna, and extend the Ethernet cable instead.

<!-- section: region-antenna | objectives: 1.1.3 -->
## The country can forbid the antenna in 6 GHz

Chapter 12 presents the power classes. For the choice of the model, they become a simple table:

| Access point | United States, 6 GHz | European Union, 6 GHz |
| --- | --- | --- |
| Indoor, integrated antenna | Low power, or standard power with AFC | Low power |
| Indoor, external antennas | Standard power with AFC only | Not permitted: 2.4 and 5 GHz only |
| Outdoor | Standard power with AFC only | Plan for 5 GHz |

The US rule says that a low-power indoor access point must have a permanently attached antenna. Cisco's guide for the CW9174 applies this to its external model: 6 GHz only in standard power mode, in the United States and Canada. In other countries, this access point is limited to two bands.

So a warehouse in Germany and a warehouse in Texas can have the same plan and different radios. If the German customer needs 6 GHz, look for a model with **integrated** directional antennas, approved in that country.

> **Exam tip.** When a stem says "external antennas" and "6 GHz", look for the country before anything else. It may eliminate two options at once.

<!-- section: by-height | objectives: 1.1.3 -->
## Office and high ceiling: the height decides

Cisco's guide for the CW9174 recommends 10 to 15 feet (about 3 to 4.5 m) between the access point and the users, and a connection test when the ceiling is above 18 feet (5.5 m). Meraki's guide for high density gives a choice by height:

| Height of the access point | Antenna |
| --- | --- |
| Below about 3 m | Integrated omnidirectional, or dipoles |
| 3 to 8 m | External omnidirectional antenna with downtilt |
| Above 8 m, or no ceiling | Directional |

Cisco's guide for large public networks is stricter: no omnidirectional antenna above **6 m**, except high-gain outdoor units. Above 6 m, plan a directional antenna.

**Office.** With a ceiling between 2.4 and 3 m, Meraki's guide plans one access point for 110 to 185 m2, with 12 to 15 m between two of them. Integrated omnidirectional antennas, flat under the ceiling, are right. The number of clients may ask for more (chapter 11).

```text
Open floor, 1,800 m2, ceiling at 2.8 m
Lowest density     1,800 / 185 = 9.7    -> 10 access points
Highest density    1,800 / 110 = 16.4   -> 17 access points
```

This is only a first estimate for the predictive survey.

**High hall or atrium.** At 12 m, an omnidirectional cell becomes very wide. Each access point hears all the others, and in an atrium the signal enters every floor. A patch that points straight down makes a limited cell. With devices at 1 m:

```text
width inside the 3 dB beam = 2 x distance x tan(beamwidth / 2)
Patch 70 degrees, distance 11 m:  2 x 11 x tan(35) = 15.4 m
Patch 30 degrees, distance 11 m:  2 x 11 x tan(15) =  5.9 m
```

The first one suits a hall with a normal density. The second one makes many small cells, for a crowd. Outside this width, the signal is weaker, not absent.

If a wall is the only support, aim the patch into the hall with a tilt toward the floor. A ceiling model fixed flat on a wall turns its pattern by 90 degrees: part of the energy goes to the floors above and below.

> **Exam trap.** Lowering the transmit power of omnidirectional access points at 12 m doesn't solve the problem. The signal on the floor falls as much as the signal between the access points.

<!-- section: warehouse | objectives: 1.1.3 -->
## Warehouse: aisles, stock and cold

A logistics company in the United States gives this case:

```text
Building        80 x 40 m, roof at 11 m, metal racks 9 m high
Aisles          40 m long, 3 m wide
Clients         Scanners at 1 m, 5 GHz, one stream, 14 dBm, -67 dBm required
Cold area       -15 C all year, same racks
Stock           Bottles of water, full from September to December
First proposal  Office model, integrated omnidirectional antennas,
                at 10 m, every 15 m, at maximum power
Operating range Office model 0 to 50 C, external-antenna model -20 to 50 C
```

Read the proposal against the facts:

1. **Pattern.** At 10 m, the office model stands above the racks. Its signal travels easily over them, from one access point to all the others, and reaches the bottom of the aisles badly. The site gets co-channel interference at the top and weak coverage at the bottom.
2. **Power.** Maximum power makes the access point louder than a scanner at 14 dBm. The scanner hears, and isn't heard.
3. **Cold.** At −15 °C, the office model is outside its range of 0 to 50 °C. This alone eliminates it from the cold area. The external-antenna model accepts −20 °C.
4. **Stock.** Water absorbs radio waves. A survey in July, with empty racks, is too optimistic for November (chapter 14).

A design that answers all four: the model with external antennas, patches above each aisle, pointing down into it, and a power close to that of the scanners.

```text
Patch 75 degrees at 10 m, devices at 1 m: distance 9 m
Width inside the beam   2 x 9 x tan(37.5) = 13.8 m
Aisle of 40 m           40 / 13.8 = 2.9   -> 3 access points per aisle
```

The racks then help the design: they separate the aisles, so channels can be used again sooner. Another possibility is a patch at the end of the aisle, aimed along it: fewer access points, but a longer distance to the last scanner. A survey with full racks decides.

If this customer adds 6 GHz one day, the external antennas will need standard power and AFC. Today, it isn't a requirement.

> **Exam trap.** A warehouse design that copies the distances of the office fails twice: the antenna is too high, and the racks aren't office walls. Meraki says that its office recommendations don't apply to warehouses.

<!-- section: outdoors | objectives: 1.1.3 -->
## Outdoors and semi-outdoors

Check three points:

- **The model.** It must resist water and stay within its operating temperature range, in the sun as in winter.
- **The pattern.** An omnidirectional antenna suits an access point in the middle of a yard. A patch or a sector on the façade covers a car park and keeps the energy out of the building.
- **The band.** In the United States, 6 GHz needs standard power and AFC. In the European Union, rely on 5 GHz.

A loading dock is a trap of its own: it has a roof, but winter air. Decide by temperature and humidity, not by the word "indoor". Grounding, lightning arrestors and cable entries are in chapter 22.

> **Exam trap.** A high-gain omnidirectional antenna on a mast of 10 m reaches far, but the clients at the foot of the mast are under the beam. Lower the antenna, or use a patch with a tilt.

<!-- section: model | objectives: 1.1.3 -->
## The model: buy what the clients can use

When the antenna is decided, choose the radios:

| Fact in the stem | Consequence |
| --- | --- |
| Clients with one or two streams | More streams on the access point improve reception, but don't multiply the rate of each client |
| No 6 GHz client before three years | 6 GHz is a wish for the future, not capacity for today |
| Many clients in one room | Models with two radios in 5 GHz: two channels from one position |
| Ports with 30 W or 1 Gb/s | A powerful model may turn functions off (chapters 21 and 22) |

Use the same model for the survey and for the installation. Another model has another antenna and another power, so its measurements describe another network.

> **Exam trap.** Mixing models at random in one area gives neighboring cells of different sizes and bands. If two models are necessary, separate them by area.

<!-- section: key-points -->
## Key points

- Describe the place first: height, shape, obstacles, temperature, country, clients.
- Office with a low ceiling: integrated omnidirectional. Above 6 m, or in an atrium: patch pointing down. Aisles: patch above or at the end of each aisle.
- Gain helps both directions inside the beam. Transmit power helps the client only.
- EIRP = transmit power + gain − cable loss. A higher gain can force a lower transmit power.
- US, 6 GHz: external antennas or outdoors mean standard power with AFC. EU: no external antennas and no outdoor service in 6 GHz.
- The operating range of the model eliminates options: read it for cold rooms, docks and roofs.
- Survey with the model, the antenna and the stock of real life.
