# QZ-dcid-12-ai-network-needs-sustainability: end-of-chapter quiz, DCID, chapter 12

File: `content/dcid/quizzes/12-ai-network-needs-sustainability.yaml`, 10 questions. `npx tsx factory/check-quiz.ts dcid 12-ai-network-needs-sustainability`: 0 problem, 0 warning.

- Objectives: 1.1.4 (1, 3, 4, 7, 9, 10), 1.1.5 (2, 5, 6, 8). Types: 7 single, 1 dragdrop, 1 multi, 1 ordering.
- Right answers of the `single` questions: a 1, b 1, c 3, d 2. The right answer is the longest option in 1 of the 5 with worded or different options (tie of two); questions 7 and 10 have numbered designs of the same length.
- Calculations redone: 4 adapters (3); 1.5, 1.33, 1.2 and 1:1 after the loss of a spine (7); 57,600 and 55,020 kWh, 640 and 655 kW (8); 6.25, 12.5, 25, 50 and 100 Gbps (9); 32 + 32 ports per leaf, 48 of 64 ports per spine, 7 switches (10).

## Sources read on 2026-12-23

- www.cisco.com (WebFetch, extracts): AI/ML network challenges; AI/ML networking blueprint; Cisco IT data center sustainability; Nexus Dashboard data sheet.
- curl: ENERGY STAR (PUE).

## Doubts

- No question on the definition of operational sustainability. Question 5 uses "sustainable for this team", with the criteria in the stem (one tool, one view of the energy).
- Question 6: day and night use of the same servers and jobs at cleaner hours are levers of the chapter, not of the Cisco paper. The facts that decide are in the statements.
- Question 4: the halt of the job is stated by Cisco's paper. The restart from a checkpoint is general practice.
- All the rates, powers and durations are invented and given in the stems or exhibits.
- `dcid-1a-tr-mu-failure-effects` and question 4 both rest on the dependence of the GPUs; here the failure is a single port, not a server.

## Chapter to complete / correct

- `12-ai-network-needs-sustainability`, section `sizing-failure`, sentence "The loss of a leaf disconnects its GPUs, and Cisco's paper warns that the whole training job stops.": the paper is stronger. The job halts even if a single GPU is disconnected by a failure of the link between its adapter and the leaf. Source: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-addressing-ai-ml-network-challenges.html
- Same section: the loss of a single link between a leaf and a spine isn't covered. The paper describes it: a spine can receive more traffic than it can send to a leaf, and weighted ECMP answers this. Same source.
- Section `sustainability-operations`, sentence "containment of the cold air, outside air when the climate allows it": Q-dcid-1a proposes to present containment as only evaluated. The extract that I read today gives "Cold-air supply containment with direct hot-air exhaust ducting into the return plenum" as a design element, and liquid immersion as evaluated. The two extracts differ: open the page before any change. Source: https://www.cisco.com/c/en/us/solutions/collateral/enterprise/cisco-on-cisco/cisco-it-dc-sustainability-wp.html
- Section `sustainability-operations`, sentence on Nexus Dashboard: confirmed today (energy use and carbon impact by site and by device, ECN and PFC counters). The title of the data sheet is now "On-Premises Managed Nexus One Cisco Nexus Dashboard Data Sheet". Source: https://www.cisco.com/c/en/us/products/collateral/data-center-analytics/nexus-dashboard/datasheet-c78-744371.html

## Access

- Each www.cisco.com page was fetched alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent. Pages are only in the private scratch folder.
