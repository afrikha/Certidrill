# QZ-ccst-it-22-ports-cables — report

Quiz `content/ccst-it/quizzes/22-ports-cables.yaml`: 10 questions en+fr, all on objective 2.3.1. Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Types: 6 single, 2 multi (positions 6 and 10), 1 dragdrop (7), 1 ordering (8). `npx tsx factory/check-quiz.ts ccst-it 22-ports-cables` gives 0 problems and 0 warnings. `content:validate --cert ccst-it` reports nothing for this file. Its 7 problems are quizzes that other tasks have not written yet.

## What the quiz tests, and how it avoids the 21 mock-exam questions on 2.3.1

| # | Decision | Mock questions with nearby topics, and the difference |
|---|---|---|
| 1 | The switch port LED is off (STAT mode): there is no link, so check the cabling or a shut-down port | None of them reads a port LED |
| 2 | What a Thunderbolt 4 port looks like (USB-C plus the bolt symbol) | `port-usbc-video` and `port-tb4-usbc` test video support and compatibility, not identification |
| 3 | The monitor's input source does not match the port in use | none |
| 4 | A data-only USB-C cable does not charge | `port-usbpd-240w` tests PD wattage, not data-only cables |
| 5 | Describe the Ethernet port in plain words to a non-technical user | `port-rj45` asks only for the connector name |
| 6 | VGA to HDMI: an active converter is needed, and VGA carries no audio | `port-dvid-vga` and `port-usbc-vga` go digital to analog, or use Alt Mode |
| 7 | Matching: HDMI to VGA needs an active converter, DVI-I to VGA a passive adapter, USB-C (Alt Mode) to DisplayPort a cable, USB-C to Ethernet an adapter. The wrong-direction converter is a distractor | `dd-video-connectors` matches signal types, not adapters |
| 8 | Ordering: the problem-solving steps applied to an underpowered charger | `order-console` covers the console procedure |
| 9 | USB-to-serial console: wrong COM port, 115200 instead of 9600, XON/XOFF instead of no flow control | `port-usb-console` covers the USB mini-B console, `order-console` the native DB-9 |
| 10 | MacBook Neo: a Thunderbolt-only device fails on both ports; USB 3 speed and the display share the rear port | `port-usbc-video` (symbol and video) is related; this question combines different facts |

## Sources fetched (2026-12-08)

- Cisco Catalyst 9200 HIG: Switch LEDs (STAT mode: Off = "No link, or port was administratively shut down"; Amber = blocked by STP), Product Overview, Configuring the Switch (console 9600/8/1/none/none, PuTTY/TeraTerm, COM port shown in Device Manager).
- Apple 109523 (Identify the ports on your Mac), 102477 (Adapters), 102464 (USB-C adapter not charging: "Some USB-C cables only support data transfer"), 102397 (Charge your Mac laptop: minimum wattage, Slow Charger), 125994 (MacBook Neo: no Thunderbolt; rear port USB 3 and display; front port USB 2).
- Microsoft: "Connect Surface to an external display" (VGA analog only, HDMI and DisplayPort audio and video, input source, active adapters recommended), "Troubleshoot external monitor connections in Windows" (not cited).

## Facts not verified on a fetched page (taken from the chapter or general knowledge)

- Q7: a passive DVI-I-to-VGA adapter works because DVI-I carries an analog signal. No fetched page covers DVI-I (the Surface page names only DVI-D), so this relies on the chapter.
- Q6, Q7: an analog-to-digital or digital-to-analog conversion needs an active converter. The fetched pages only give the signal types and Microsoft's advice to prefer active adapters. Q6's explanation also gives "a converter that also takes the computer's audio output" as an example, and no page confirms that such converters exist.
- Q9: the Windows Device Manager category "Ports (COM & LPT)" and the PuTTY Serial settings (XON/XOFF option) are from general knowledge. Cisco's page only says to look up the COM port in Device Manager.
- Q10: the exhibit says no Thunderbolt symbol is next to either MacBook Neo port. This is inferred from "ports don't support Thunderbolt", not read on a page.
- Q5: RJ-45 sockets are "a little wider than a phone socket", with link lights and a latch click. This is chapter material.

## Chapter and mock-exam observations (for FIX-ccst-it-course or FIX-ccst-it-bank)

- Chapter 22 says Category 5e or better is needed for 1 Gbit/s. The Catalyst 9200 guide says "Category 5 or higher" for 1000BASE-T. Cat 5e is the usual recommendation, so a small nuance at most.
- Chapter 22 gives 10 Gbit/s on Cat 6A over 100 m but does not say that Cat 6 is limited to 55 m at 10 Gbit/s. Cisco states it (Product Overview). It could be added as an exam tip.
- Chapter 22 does not say that the USB console takes precedence over the RJ-45 console when both are connected (Cisco 9200 Product Overview). This is optional detail.
- The mock-exam question `ccstit-2a-dd-video-connectors` cites the Surface page for DVI-I, but that page describes only DVI-D. It needs another source for DVI-I.
