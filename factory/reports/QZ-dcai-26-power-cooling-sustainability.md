# QZ-dcai-26-power-cooling-sustainability — end-of-chapter quiz, DCAI (2026-12-22)

10 questions in `content/dcai/quizzes/26-power-cooling-sustainability.yaml`, all 2.4.1: 7 single, 2 multi, 1 dragdrop. The correct option is the longest in 0 of the 7 singles. `check-quiz`: 0 problem, 0 warning. All figures recomputed by script.

## Sources and access

- ENERGY STAR: PDU page (definition of PUE), containment, air-side economizer. AWS Well-Architected, sustainability.
- Cisco: IT sustainability paper, C885A M8 specifications, AI POD training design guide (characters 0 to 200,000 of 235,327; its power table is an image and was not read). Each of the first two was fetched alone in its message.
- WebFetch returns extracts, not the full text. No site refused access. One guessed AWS address answered 404 and was not used.

## Doubts

1. All exhibits are invented (two data centers, limits of the site, plans for the job). Carbon intensities, PUE values and transfer times are given, not published.
2. Question 3: no page read says that the servers of a synchronous job peak together. The stem gives it as a test result.
3. Question 5: no page read says that PUE must be an annual value. The answer follows from the stem (estimate for a complete year) and from the ENERGY STAR page, which says that economizers use the cooler air of evenings and winter.
4. Question 7: the direction of the PUE follows from the percentages of the statements. The PUE falls or rises whatever the initial value.
5. Question 8 does not name the server: 11 kW and eight power supplies are not values of the C885A M8, which has six 3,000 W units in 4+2. The specifications page is cited for the principle of redundant power supplies.
6. The rule that the power drawn by IT equipment becomes heat is taught by the chapter; the C885A page read gives no value in BTU/h.

## Chapter to complete / correct

No error found in `26-power-cooling-sustainability`. Additions:

- Section `rack-power`, sentence "With 4+2 supplies split three and three between feeds A and B, the loss of one feed leaves three supplies, 9 kW, where four (12 kW) are needed for the full load.": add the two remedies tested by question 8, two supplies on each of three feeds, or eight supplies split four and four. Arithmetic on https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/hw/c885A/install/b_c885a-m8-server-hig/m_server-specifications.html
- Section `pue`, bullet "**Reducing the IT load can raise the PUE.**": add the opposite case, new servers in a half-empty room lower the PUE while the total energy rises. Tested by question 7. Arithmetic on the definition: https://www.energystar.gov/products/data_center_equipment/16-more-ways-cut-energy-waste-data-center/reduce-energy-losses-power-distribution-units-pdus
- Section `rack-power`: add that a room has several limits (electrical supply divided by the PUE, cooling, racks) and that the smallest one decides. Tested by question 9.

No mock-exam question found wrong. No git command, no sub-agent.
