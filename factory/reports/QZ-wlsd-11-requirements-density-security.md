# QZ-wlsd-11-requirements-density-security — quiz report (2026-12-23)

`content/wlsd/quizzes/11-requirements-density-security.yaml`: 10 questions: 1.1.1 = 7 (01, 03, 05, 06, 07, 09, 10), 1.1.5 = 3 (02, 04, 08). Question 10 also uses the security of the devices. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is never the longest option of a `single`; positions c, a, a, d, c, b. Every calculation was done again (radios of 06 and 10, subnet of 09).

## Sources read

- www.cisco.com with WebFetch (extracts): large public networks guide (222000, characters 0 to 100,000), 9800 best practices (0 to 300,000), iPSK note 216130.
- documentation.meraki.com, full text with curl: high density, RF design for enterprise, WPA3 guide.

## Doubts

1. 06 and 10: clients per radio, throughput per radio and number of channels are in the stem or the exhibit. The sum over groups and the "higher of the two, rounded up" rule are given.
2. 09: "at least three times the number of clients expected" is quoted from Cisco's guide and given in the stem.
3. 08: no page describes this exact outage. The answer rests on where each security type finds its key or its account (iPSK and 802.1X: RADIUS; SAE: passphrase of the WLAN; OWE: nothing). The stem says that there is no other server and no local account.
4. 10: every certified 6 GHz device supports WPA3. The exhibit therefore says that the supplier locks the tablets to WPA2.
5. 03: 60 is the only option under half of the maximum. The guide says "well below 50%"; no other figure is asked.

## Neighbors in the bank

- 09 and `wlsd-1a-conference-address-pool` (pool too small): here the subnet is calculated with Cisco's factor of three.
- 10 and `wlsd-1b-handhelds-stay-in-5ghz` (devices without 6 GHz): here the plan of radios and channels is chosen.
- 06 and `wlsd-1a-museum-audio-guides` (higher of two results for one room): here five areas are ranked.

## Chapter to complete / correct

No error found. Optional additions to chapter `11-requirements-density-security` (almost full: cut first):

- Section `associated-active`, row "**Associated** devices | IP addresses, DHCP, authentications…": add that Cisco's guide for large public networks asks for a DHCP pool of at least three times the number of clients expected. https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html
- Section `security-constraint`: a RADIUS server behind a WAN is a dependency of 802.1X and of identity PSK, not of WPA3-Personal. https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/216130-configure-catalyst-9800-wlc-ipsk-with-ci.html

## Access and rules

Each www.cisco.com WebFetch was alone in its message; no curl on that site. No refusal, no git command, no sub-agent, no page saved in the repository. Pages of docs.hamina.com carry a line for AI agents (an index of the documentation): ignored.
