# QZ-encor-44-catalyst-center — end-of-chapter quiz, ENCOR chapter 44 (Catalyst Center)

File: `content/encor/quizzes/44-catalyst-center.yaml`, 10 questions `encor-qz-44-01` to `-10`, all on 4.5.1, English only, `status: draft`.

- Types: 6 single (1–5), 2 dragdrop (6, 9), 2 multi (7, 10), 1 ordering (8). Positions 6–10 use multi, dragdrop and ordering.
- Difficulty: 1, 1, 2, 2, 2, then 3 for 6–10.
- Check: `npx tsx factory/check-quiz.ts encor 44-catalyst-center` → 0 problem(s), 0 warning(s), before and after the candidate reread.

## Decisions tested (none of them is a decision of the 18 mock-exam questions on 4.5.1)

1. Northbound Intent API for an ITSM integration
2. Treatment of Business Irrelevant applications (CS1 Scavenger)
3. Where to override a network setting: building override, inherited by its floors
4. Discovery type when CDP is disabled and the addresses are unknown (LLDP)
5. Network Reasoner missing → Machine Reasoning package
6. Compliance check that reports each finding: Software Image, EoX, PSIRT or CLI Template
7. Issues still open after their conditions clear: auto-resolution on condition vs 24 h after last occurrence
8. Plug and Play provisioning sequence: image, system configuration, onboarding template, inventory; no prechecks or postchecks
9. Mechanism behind each capability: AINA, MRE, AI Endpoint Analytics, standard issue trigger condition
10. After Plug and Play: Provision Device to push the site's settings, and enable wired endpoint data collection (IPDT)

## Pages fetched (2026-12-08)

- DevNet "Introduction - Cisco Catalyst Center API 3.1.6"
- Catalyst Center 3.3.x User Guide chapters:
  - Configure Network Settings
  - Compliance Audit
  - Configure Application Policies
  - Plug and Play
  - Discover Your Network
  - Network Reasoner
  - Proactive Remediation
  - AI Endpoint Analytics
- Catalyst Assurance 3.3.x pages:
  - About issues
  - Automatic issue resolution
  - Manage global issue settings
  - Machine Reasoning Engines
  - About Cisco AI Network Analytics
  - The telemetry settings page
  - Trace the Path of a Device (summary only; not used)
- The article "Cisco Catalyst Center AI Assistant".

## Doubts and inferences

- **Q8 order.** The Plug and Play page gives the provisioning actions as a numbered list after "When a device is provisioned, Catalyst Center does these actions:": image, system configuration, onboarding template, then QoS, NETCONF, telemetry and inventory. The page never says in words that the list is chronological. The question takes it as the order.
- **Q3 inheritance.** The network settings page says that site settings override global settings, and that a building override is inherited by its floors. That second sentence sits in the wireless/SSID part of the page. Applying it to a DHCP server is an inference, but the chapter states the same rule in general terms.
- **Q4 CIDR.** The discovery page only says that CIDR discovery uses a seed IP address and a prefix, with no further detail. The distractor relies on CIDR covering one prefix and not following neighbors. The page also gives no guidance on choosing CDP or LLDP; LLDP is chosen here only because the stem says CDP is disabled.
- **Q10.** No fetched page says whether Plug and Play itself enables IPDT. To avoid depending on that, the stem states that the wired endpoint data collection setting was never changed. The telemetry page gives "disabled" as the default.
- **Q2.** The application policies page gives the favorites TCAM rank as both 1000 and 10,000. No question uses that value.
- **Names.** Pages still say "golden image" (Plug and Play, compliance), "Cisco DNA Connect" (proactive remediation) and "Help > Cisco DNA Sense" (AI Assistant article). The quiz writes "standard (golden)" in Q8 and "golden (standard)" in Q6. "Cisco DNA Connect" appears only as the cloud's current documented name, in a distractor of Q5.
- **New fact for the chapter's AI section (FIX-course).** The AI Assistant article (updated 2026-05-14) says customer content and system information are processed and stored mainly in the United States, whatever the customer's location. This is a privacy and data residency point. The chapter does not mention it, and no question uses it.
- **No errors found** in the chapter for the facts used.
- **Mock exam.** No mock-exam question was found to be wrong.
