# QZ-dcid-24-adapter-policies: quiz of chapter 24 (2026-12-23)

`content/dcid/quizzes/24-adapter-policies.yaml`: 10 questions, English only, draft. `npx tsx factory/check-quiz.ts dcid 24-adapter-policies`: 0 problem, 0 warning.

- Objectives: 2.3.2 (02, 04, 06, 07), 2.3.3 (01, 03, 05, 08, 09, 10).
- Types: 7 single, 1 multi, 1 ordering, 1 dragdrop. Right answers of the single: a 1, b 2, c 2, d 2. The right answer is never the longest option.
- Calculations redone: 03 (16 x 1,024 = 16,384), 07 (1,024 / 116 = 8.8), 09 (20 hosts, 8 per port, one spare port), 10 (2,048 / 8 = 256).

## Sources read today

UCS Manager 4.2 storage guide (storage-related policies), 4.3 network guide (network-related policies, first 100,000 characters), VIC 15000 Ethernet fabric paper (first 100,000 characters), Intersight VIC guide (guidelines), fNIC tunables guide; Intersight Help Center (server policies, servers) with Playwright.

## Doubts

- Invented and given in the stem or exhibit: limits of the array ports, pending I/Os, the 512 interrupts required by a vendor, the disk array vendor that refuses FCP Error Recovery.
- 08: close to `dcid-2b-sp-intersight-change-window` for its last two steps (deploy, then activate). The decision here is the separate policy and the whole order.
- 10: P3 also appears as a correction in `dcid-2c-fc-mu-windows-san-boot`; here it is one of four matches.
- 06: the pages forbid SR-IOV and GENEVE offload "on the same vNIC". No plan puts them on two vNICs of one server, because no page says explicitly that this is supported.
- Interrupts on ESXi, and RoCEv2 with GENEVE on one adapter (doubts of C-dcid-5): no question.

## Chapter to complete / correct

1. **24-adapter-policies**, section `queues-and-interrupts`, table line "Interrupts, current Linux driver | The larger of the two queue counts, + 2": add that RoCEv2 on Linux needs at least 8 interrupts. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/4-3/b_UCSM_Network_Mgmt_Guide_4_3/b_UCSM_Network_Mgmt_Guide_chapter_01010.html
2. **24-adapter-policies**, section `receive-scaling`, sentence "**TCP offloads** (checksum, large send, large receive) move work from the CPU to the adapter.": say the direction (large send for outgoing traffic, large receive joins incoming segments), tested by 04. Same page.
3. **24-adapter-policies**, section `start-from-defaults`, sentence "In Intersight, … the server profile must be deployed again.": add that the deployment stages the change and that *Activate* restarts the server, tested by 08. https://intersight.com/help/saas/configure/servers
4. **24-adapter-policies**, section `receive-scaling`, table line "**VMQ** (NetQueue on ESXi) | It assigns a queue to a machine": add the limit of 16 VMQs per vNIC on the VIC 15000, and that Cisco recommends VMMQ there. https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/unified-computing-system-adapters/ucs-vic-15000-series-ether-fabric-wp.html

## Access

Each `www.cisco.com` page was fetched with WebFetch, alone in its message. No refusal, no instruction addressed to an AI, no git command, nothing downloaded into the repository.
