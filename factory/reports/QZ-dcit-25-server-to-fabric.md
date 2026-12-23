# QZ-dcit-25-server-to-fabric — end-of-chapter quiz, DCIT chapter 25 (2026-12-23)

`content/dcit/quizzes/25-server-to-fabric.yaml`: 10 questions, objective 2.3.1. `npx tsx factory/check-quiz.ts dcit 25-server-to-fabric`: 0 problem, 0 warning. Types: 8 single, 1 multi, 1 dragdrop (items can be reused). Right answer = longest option in 0 of 8 `single` questions.

The corrections of `Q-dcit-2b.md` for this chapter were followed. No question uses a MAC address learned on a Veth as a proof.

## Pages read

- www.cisco.com (WebFetch extracts): Ethernet switching modes white paper c11-701962; notes 217561 and 200519; UCS Manager 6.0 Network Management guide (CLI), LAN Connectivity.
- Intersight help, rendered with Playwright: fabric interconnects (operate), domain policies, server policies.

## Doubts

- Exhibits are summaries, except the `Veth812` extracts, which use the layout of note 217561 with other values.
- Question 7, hard pinned vNIC with fabric failover: the white paper says that the failover mechanism sends the traffic to fabric B, and that the system can't pin the vNIC again on fabric A. The UCS Manager CLI guide only says that the vNIC remains down, without a word about failover.
- Question 6: the page gives the case of a chassis connected to one fabric interconnect only. That links to both fabric interconnects make the force option unnecessary is the reverse of this sentence.
- Question 8: note 200519 doesn't say that the two vNICs must be on different fabrics. The exhibit proves it: both vNICs of the failing server are on the fabric interconnect that restarts.

## Chapter to complete / correct

- `25-server-to-fabric`, section `path`. Sentence: "**Admin Pin** 0/0 means that no uplink was imposed. **Oper Pin** 1/15 is the uplink in use." The CLI guide prints these columns without explaining them: keep it as a reading of the example, or find a page. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/CLI-User-Guides/Network-Mgmt/6-0/b_cli_ucsm_network_management_guide_6_0/m_cli_lan_connectivity_6-0.html
- `25-server-to-fabric`, section `forwarding-rules`. Row "Microsoft NLB in unicast mode fails | ... | Another NLB mode, or switch mode". The white paper names switch mode for this case; the other NLB modes aren't in the extract read. Source: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/unified-computing/whitepaper_c11-701962.html
- `25-server-to-fabric`, section `failover`. Sentence: "Either it has two vNICs, one on each fabric, and its operating system does the teaming. Or it has one vNIC with **fabric failover**". To complete: don't use both on the same vNICs. Source: https://www.cisco.com/c/en/us/support/docs/servers-unified-computing/ucs-b-series-blade-servers/200519-UCS-B-series-Teaming-Bonding-Options-wi.html
- `25-server-to-fabric`, section `failover`. Not in the chapter: with **Evacuation Mode** in IMM, the backplane ports or server ports are set to admin-down until the mode is disabled, and the action takes 7 to 10 minutes. Source: https://intersight.com/help/saas/operate/fabric_interconnects

## Access

No refusal, no page instruction addressed to an AI noticed. No git command, no sub-agent.

**Rule slip** ("a www.cisco.com fetch is the only call of its message"): two www.cisco.com fetches (LAN Connectivity CLI chapter; note 200519) were sent in the same message as a local shell command. The other fetches were alone. No refusal followed.
