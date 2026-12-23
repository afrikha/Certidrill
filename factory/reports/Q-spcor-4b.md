# Q-spcor-4b — 62 questions, domain `services` (SPCOR)

Date: 2026-12-23. English only. Files: `content/spcor/questions/services/spcor-4b-*.yaml`.

- Per objective: 4.2.1 = 20 (`svc-`), 4.2.2 = 14 (`brg-`, `ring-`), 4.2.3 = 14 (`oam-`), 4.2.4 = 14 (`tag-`).
- Types: 46 single, 10 multi, 4 dragdrop, 2 ordering. Difficulty: 16 / 32 / 14. Exhibits in 20 questions.
- The correct option is the longest (ties included) in 8 of 46 single questions. Positions of the right answer: a 12, b 13, c 12, d 9.
- Check: `CERT=spcor npx tsx factory/validate.ts --prefix spcor-4b-` → 62 files, 0 problem(s).

## Compared with the other batches

`spcor-4a-` was being written: its 47 files present at the end were compared by name, and its E-Tree, VPLS and EVPN-VPWS questions by content. The E-Tree questions with route targets or a leaf mark stay in 4a; this batch has the default role of a bridge domain and the limit of a split horizon group between two PEs. `spcor-4c-` and `spcor-4d-` had no file yet. `spcor-3b-dd-oam-tool-for-need` compares MPLS tests, `oam-dd-tools` compares OAM layers.

## Pages read (www.cisco.com pages through WebFetch, which returns extracts)

- IOS XR, ASR 9000 26.x: Carrier Ethernet Model, Point to Point Layer 2 Services (first part), Multipoint Layer 2 Services (first part), Configure EVPN IRB (E-Tree part), Configuring Ethernet OAM (whole page, in parts); Ethernet Interfaces Commands; tech note 116453; Cisco 8000 G.8032 page and Ethernet OAM command reference.
- IOS XE: Ethernet Virtual Connections, IEEE 802.1ad and G.8032 (ASR 900), Ethernet CFM (17.x).
- RFC texts: passages searched in 4762, 6136, 7041, 7152, 8214. IEEE 802.1ad and 802.1ah pages, Mplify Carrier Ethernet page.

## Doubts

1. **Exhibits are composed** on the format of Cisco samples; nothing was captured on a router. In `svc-mtu-keep-tag`, each exhibit joins a configuration and two lines of the detailed output. In `oam-one-direction-lost`, the row with `T` keeps the values that the sample shows for a live peer: for human review.
2. **`svc-epl-whole-port`, `svc-evpl-shared-port`**: the ASR 9000 page describes EPL as a Layer 1 service. The questions use the port-based and VLAN-based meaning of RFC 8214 and of the course.
3. **`svc-mac-withdrawal`**: the page says that an LDP withdrawal is sent when an attachment circuit goes down. That PE3 then floods and learns again is ordinary bridge behavior.
4. **`ring-two-cuts`, `ring-ports-blocked`**: the answer follows from the topology and the roles, which the stem gives. No page shows these rings.
5. **`ring-share-load`**: the pages say that a ring can have several instances whose VLANs don't overlap. The use of both directions is stated by the course.
6. **`ring-order-recovery`**: on the page, one of the two nodes can open its port earlier. The last event therefore speaks of "the port that is still blocked".
7. **`oam-ais-suppress`**: the purpose of AIS comes from RFC 6136 (suppression of alarms at the client layer). The Cisco extract gives only the direction of the messages.
8. **`tag-translate-form`**: 1-to-2 was read only as the help text of the command ("Replace the outermost tag with two tags"), so the options name the form and the tags, not the full syntax.
9. **`tag-legacy-outer-type`**: the command reference gives "0x8100 or 0x8200" as the default. The question uses 0x8100, which its usage guidelines name.
10. **Titles** of the IOS XE and Cisco 8000 command pages were rebuilt from the extracts: check them.

None of the doubts of C-spcor-9 is tested (no `timer wtr` value, G.8032 spelling, single-tagged frame with `second-dot1q any`, `translate` on IOS XE, E-Access configuration).

## Access and rules

- **One rule slip, mine**: the third WebFetch of tech note 116453 (offset 200000) went out in the same message as a local shell command (`true`, without effect). All the other www.cisco.com fetches were alone in their message. No `curl` on www.cisco.com.
- No refusal by any site. No instruction addressed to an AI noticed in the extracts.
- No git command, no sub-agent, no page saved in the repository. Private folder: RFC texts, three web pages and the scripts that wrote the files.

## Chapter to complete / correct

No error found. Optional additions, tested by the bank and missing from the chapters:

- `43-ethernet-services-vlan-tags`, after "To isolate attachment circuits too, put `split-horizon group` under each of them.": an access pseudowire goes directly under the bridge domain, not in the VFI, to exchange frames with the VFI. Also the backup pseudowire (`SB`) and the control word (a MAC address that starts with 4 or 6). Source: https://www.cisco.com/c/en/us/support/docs/routers/asr-9000-series-aggregation-services-routers/116453-technote-ios-xr-l2vpn-00.html
- Same chapter, section `e-lan-configuration`: the actions of the MAC limit (`flood`, `no-flood`, `shutdown`) and the LDP address withdrawal. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/l2vpn/configuration/guide/b-l2vpn-cg-asr9000-26xx/implementing-multipoint-layer-2-services.html
- Same chapter, section `tag-rewrite`: a bridge domain with a BVI needs `pop 1 symmetric` (tech note above).
- `44-provider-bridging-ring-oam`, after "Older equipment writes two `0x8100` tags, or uses `0x9100` or `0x9200` for the outer one: both sides of a link must agree.": `dot1q tunneling ethertype` on the main interface (IOS XR). Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/lxvpn/command/reference/b-lxvpn-cr-asr9000/ethernet-interfaces-commands.html
- Same chapter, section `cfm-configuration`: EFD puts the line protocol down, with down MEPs only. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/interfaces/configuration/guide/b-interfaces-hardware-component-cg-asr9000-26xx/configuring-ethernet-oam.html
- Same chapter, table of the timers: the wait-to-block timer, used after a forced or manual switch (an option of `ring-hold-off`). Source: https://www.cisco.com/c/en/us/td/docs/iosxr/cisco8000/l2vpn/l2vpn-config-cisco8000/traffic-engineering--load-balancing--and-protection-for-l2-services-w/g8032-ethernet-ring-protection-switching.html
