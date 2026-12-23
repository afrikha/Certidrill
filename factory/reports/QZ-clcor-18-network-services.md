# QZ-clcor-18-network-services — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/18-network-services.yaml`: 10 questions, 1.5.1 (2), 1.5.2 (1), 1.5.3 (2), 1.5.4 (3), 1.5.5 (2). Question 08 is a mixed one (CDP/LLDP, DHCP, NTP, DNS). Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 2 of the 7 `single` questions.

## Sources read

- www.cisco.com, through WebFetch, which returns extracts: System Configuration Guide 15, chapters 011111 (TFTP) and 011011 (LDAP); 8800 administration guide, chapter 01101 (status messages); Catalyst 9300 17.12, LLDP; notes 215437 and 215537; Expressway X15.2 MRA guide, requirements.
- help.webex.com nj8v6wg. RFC 2131, 2782, 4511, 5859 and 5905 (relevant passages).

## Doubts and choices

- **Office clients that use MRA** (10): the MRA guide says that with a single domain without split DNS, the clients that use service discovery connect only over MRA. The guide speaks of Jabber; the Webex App uses the same records (nj8v6wg). The stem says that the apps use MRA.
- **Order of a secure LDAP synchronization** (07): built from the protocol (TCP, TLS, then LDAP bind and search, RFC 4511) and from the guide (LDAPS, no StartTLS). No Cisco page lists these steps.
- **Port 389 still on the authentication page** (09): the two sets of settings are documented, not the symptom. The exhibit gives the evidence.
- **Reach 0** (04): note 215537 explains 377 only. The meaning of 0 comes from the shift register of RFC 5905 and from the capture in the exhibit.
- **Title of the LLDP page**: written with the release of the guide, as WebFetch gave a short title. Check it.
- No question on option 150 against 66, on CDP against LLDP for power (03 states which protocol negotiates), or on an LDAP server that can't be reached (doubts of C-clcor-3).
- Two ideas were dropped because `clcor-4a-` tests them: the order of SRV records and a port that turns off the SRV lookup.

## Access

- Every www.cisco.com WebFetch was alone in its message. No curl on that site, no git, no sub-agent, no refusal. No instruction addressed to an AI in what was read.

## Chapter to complete / correct

- **18-network-services**, section `dns-records`: complete after "Copying the internal zone to the public DNS breaks remote access." The opposite fault: without an internal version of the zone (split DNS), the clients in the office find only `_collab-edge` and use mobile and remote access too. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/expressway/config_guide/X15-2/mra/exwy_b_mra-deployment-guide-x152/exwy_m_requirements-for-mra.html
- **18-network-services**, section `ldap`: note 215437 also asks for a restart of Cisco CTIManager where it is used. Source: https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-communications-manager-callmanager/215437-configure-cucm-for-secure-ldap-directory.html
