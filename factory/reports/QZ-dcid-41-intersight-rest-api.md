# QZ-dcid-41-intersight-rest-api (2026-12-23)

10 questions: 4.1.1 = 5 (1, 3, 5, 6, 7), 4.1.2 = 5 (2, 4, 8, 9, 10). Types: single 7, multi 1, dragdrop 1, ordering 1. The correct option is the longest in 1 of 7 `single` questions at most (question 4, equal with another). Check: `npx tsx factory/check-quiz.ts dcid 41-intersight-rest-api` gives 0 problem, 0 warning.

## Sources read today

- www.cisco.com, WebFetch (extracts, not full pages): NX-OS 10.6(x) Programmability Guide, chapters NX-API CLI (characters 0 to 100,000 of 106,000) and NX-API REST; Nexus Dashboard data sheet.
- Playwright (pages that need JavaScript and answered normally): Intersight API documentation (overview, runtime, security, methods); Help Center (Network, Servers, Automate - Getting Started, Workflow Designer, Emulator, Appliance overview).
- **Rule slip:** the fetch of the Nexus Dashboard data sheet went out in the same message as a local shell command. The two others were alone.
- No refusal, no instruction addressed to an AI, no git command, no sub-agent.

## Doubts

- Question 3: the data sheet speaks of guided workflows, templates and switch roles for NX-OS fabrics, without the words "VXLAN EVPN". The stem therefore gives the deciding requirements (guided workflows, templates, roles).
- Question 7: the Terraform target rests on the plan described in chapter 43; the two references cover the template, the workflow designer and the SDK.
- Question 8: the guide says that the cookie reduces the number of PAM authentications. The rule "one authentication on the AAA servers for each request without a valid cookie" is given in the exhibit, with the 600 seconds. All the other figures are invented and in the exhibit.
- Question 9: the order follows from the rules in the stem and from the documented difference between POST (property level) and PUT (whole subtree).

## Overlap

Nearest mock-exam questions, with another decision: `dcid-4a-ra-mu-shared-subtree` (question 9: procedure, not ownership), `dcid-4a-ra-interface-for-templates` (question 10: combined with the deployment form and the encoding), `dcid-4a-ra-vpc-pair-rollback` (question 4: opposite error option), `dcid-4a-is-concurrent-tags` (question 5: method, no array).

## Chapter to complete / correct

- `41-intersight-rest-api`, section `nx-api`, table row "Error in the middle of a change | `rollback` option: stop, continue, or roll back": say what each of the three options does, and that they apply to configuration commands only (question 4). Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-nx-api-cli.html
- Same section, sentence "one cookie, valid for 600 seconds, which avoids a complete authentication at each request": add the consequence for the AAA servers (question 8). And sentence "at most **10** consecutive show commands in a request": add that the 11th and the following ones are ignored. Same source.
- Section `intersight`, table row "Connected Virtual Appliance" and paragraph on Intersight Assist: add that a separate Assist appliance isn't needed with the Connected or Private appliance, because its services are included. Source: https://intersight.com/help/appliance/getting_started/overview
- Section `intersight-api`, table row "Methods GET, POST, PATCH and DELETE; no PUT": correct; add that a POST to an existing object is an update (question 5). Source: https://intersight.com/apidocs/introduction/methods/
