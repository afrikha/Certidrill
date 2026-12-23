# QZ-wlsd-22-cabling-ports-mounting-grounding — quiz report (2026-12-23)

`content/wlsd/quizzes/22-cabling-ports-mounting-grounding.yaml`: 10 questions. Objectives: 2.1.2 six, 2.1.3 four. Types: single 7, multi 2, dragdrop 1. Check: `npx tsx factory/check-quiz.ts wlsd 22-cabling-ports-mounting-grounding` → 0 problem, 0 warning. The right answer is the longest option in 1 of 7 `single` questions. All lengths, watts and rates recomputed.

## Sources read

www.cisco.com pages were read with WebFetch, which returns extracts: check the wording before quoting.

- Catalyst 9200 hardware guide, Product Overview: speeds per cable category, 55 m for Cat6 at 10 Gbps, 45 m in a bundle for Cat5e at 5 Gbps, 10 m of patch cords.
- Catalyst 9124AX install guide: ground before power, 100 m from the switch with the injector, SFP port with a DC source.
- Wireless RF Reference Guide (both parts): 2 m between radios, arrestor for cables entering a building, purpose of the arrestor, direct strike, fiber not conductive.
- Access Point Mounting Instructions: grounding of indoor units, with and without antennas outside.
- Campus LAN and WLAN design guide (characters 100,000 to 200,000): tunnel of client traffic in local mode, local switching in FlexConnect.
- UPOE+ white paper: Cat5e as the minimum for 60 W.

## Doubts

- `04`: that about 930 Mbps points to a link at 1 Gbps is general Ethernet knowledge and the exam trap of the chapter; the reference only confirms the speeds of the ports. The question asks what to check first.
- `05`: "crosses the WAN twice" follows from the central switching described by the design guide; WebFetch says that the guide implies, but doesn't write, that locally switched traffic stays off the WAN.
- `08`: "build a closet" for 15 access points against "bring a fiber" for one pole is design reasoning. The ports named in the targets decide.
- `09`: the 9124AX guide says that an arrestor for antenna cables can be installed indoors or outdoors, whereas the RF guide speaks of cables that enter the building. The question only says "where it enters the building", which both accept.
- `10`: 260 Mbps per access point, the growth and the 1.2 Gbps are data of the case.
- No question on Cat6 at 5 Gbps (unsettled).

## Neighbors in the bank

- `08` and `wlsd-2a-cab-dd-speed-of-each-run`: the bank asks for the speed, the quiz asks for the decision. `10` and `wlsd-2a-cab-local-server-local-mode` share the fact about local mode; here it is one step of a sizing. `09` and `wlsd-2a-gnd-which-installation` share one fact.

## Chapter to complete / correct

- `22-cabling-ports-mounting-grounding`, section `grounding`, sentence "It goes where the cable is about to enter the building": correct for the RF guide. Could add that Cisco's 9124AX guide allows the arrestor of an antenna cable indoors or outdoors. Source: https://www.cisco.com/c/en/us/td/docs/wireless/access_point/9124ax/install-guide/b-hig-9124ax/installation-overview.html
- No error found.

## Access and rules

- Each www.cisco.com WebFetch made for this chapter was alone in its message. The UPOE+ page was read for chapter 21 (see that report for the slip).
- No refusal. No instruction addressed to an AI seen. No git command, no sub-agent. Pages kept in the private scratch folder only.
