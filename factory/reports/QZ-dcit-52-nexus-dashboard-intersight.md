# QZ-dcit-52-nexus-dashboard-intersight — end-of-chapter quiz, DCIT chapter 52 (2026-12-23)

`content/dcit/quizzes/52-nexus-dashboard-intersight.yaml`: 10 questions, objectives 5.2.1 (5) and 5.2.2 (5). `npx tsx factory/check-quiz.ts dcit 52-nexus-dashboard-intersight`: 0 problem, 0 warning. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Right answer = longest option in 1 of 7 `single` questions.

## Pages read

- WebFetch extracts, each www.cisco.com fetch alone in its message: Nexus Dashboard 4.3.1, inventory of LAN fabrics (first 100,000 characters) and troubleshooting; white paper on ACI fabrics with telemetry.
- Intersight SaaS help, claim targets and device connector: pages drawn by JavaScript, read in full with Playwright (HTTP 200).

No refusal, no page instruction addressed to an AI, no git command, no sub-agent.

## Doubts

1. Question 8: "the claim code changes every 10 minutes" isn't on the two pages read. It is in chapter 52 and in `dccor-2e-mon-claim-code-expired`; the stem gives it as a fact.
2. Question 9: the paper asks for a contract between the external EPG and the in-band EPG. The table and the ping results are mine.
3. Question 7: the page says that a switch that reloads before Nexus Dashboard has copied the new running configuration to the startup configuration loses it. The times are mine.
4. Question 10: the table is a summary made for the question. The rule (the name of the certificate must be the DNS name of the service) is on the device connector page.
5. No question depends on **Intersight Unreachable** together with a proxy, nor on the codes 401 and 403.

## Chapter to complete / correct

- Section `intersight-claim`. Sentence: "**Unclaiming isn't a test.** […] On a standalone rack server, the configuration stays." Add the UCS Manager domain (port modes, switching mode and server configuration are kept; its servers and chassis are unclaimed too), and that the domain profile and the policies stay in Intersight. Source: https://intersight.com/help/saas/getting_started/claim_targets
- Section `intersight-claim`. Row "The claim code is refused […] It changes every 10 minutes": the claim page doesn't give this value. Find the page that does.
- Section `intersight-connector`. Not in the chapter: the three causes of **Certificate Error** (expired or not yet valid, wrong name, untrusted authority), and the difference between an explicit and a transparent proxy. Source: https://intersight.com/help/saas/resources/configuring_device_connector
- Section `nd-config-status`. Not in the chapter: Out-of-Sync after a restart of the switch before the new configuration was saved. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-inventory-lan-ipfm.html

No error was found in the mock-exam questions of these objectives.
